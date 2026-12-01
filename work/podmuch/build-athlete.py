"""Generate Podmuch's original, weighted glTF athlete and fitted equipment."""
import json
import struct
from pathlib import Path

import numpy as np

root = Path(__file__).parent
materials = []
primitives = []
rig = {
    "torso": ([0, .91, 0], [.026, 1.475, 0]),
    "head": ([.026, 1.475, 0], [.031, 1.679, 0]),
    "neck": ([.026, 1.475, 0], [.029, 1.605, 0]),
}
for side in (-1, 1):
    tag = "L" if side < 0 else "R"
    upper = [.026, 1.433, side*.208]
    elbow = [.002, 1.164, side*.345]
    wrist = [.016, .915, side*.432]
    hand = [.036, .835, side*.455]
    hip = [0, .91, side*.125]
    knee = [.021, .528, side*.154]
    ankle = [-.016, .143, side*.175]
    rig.update({
        "arm"+tag: (upper, elbow), "forearm"+tag: (elbow, wrist),
        "hand"+tag: (wrist, hand), "thigh"+tag: (hip, knee),
        "shin"+tag: (knee, ankle), "boot"+tag: (ankle, [.224, .143, side*.175]),
    })

names = list(rig)
color = lambda r,g,b: np.array([r,g,b])/255


def material(name, metallic=0, roughness=.7, coat=0):
    m = {"name":name, "pbrMetallicRoughness":{
        "baseColorFactor":[1,1,1,1],"metallicFactor":metallic,"roughnessFactor":roughness}}
    if coat:
        m["extensions"]={"KHR_materials_clearcoat":{"clearcoatFactor":coat,"clearcoatRoughnessFactor":.23}}
    materials.append(m)
    return len(materials)-1


def ellipsoid(p, center, axes):
    q=p-np.asarray(center)
    r=np.asarray(axes)
    k0=np.linalg.norm(q/r,axis=-1)
    k1=np.linalg.norm(q/(r*r),axis=-1)
    return np.divide(k0*(k0-1),k1,out=np.full(k0.shape,-r.min()),where=k1>1e-10)


def bone_dist(p,a,b):
    a,b=np.asarray(a),np.asarray(b)
    axis=b-a
    t=np.clip(np.sum((p-a)*axis,axis=-1)/np.dot(axis,axis),0,1)
    return p-a-t[...,None]*axis,t


def tapered(p,a,b,r0,r1,squash=1):
    delta,t=bone_dist(p,a,b)
    delta[...,0]/=squash
    return np.linalg.norm(delta,axis=-1)-(r0+(r1-r0)*t)


def union(a,b,soft):
    k=np.maximum(soft-np.abs(a-b),0)/soft
    return np.minimum(a,b)-k*k*soft*.25


def box(p,c,r,rounding):
    q=np.abs(p-np.asarray(c))-r+rounding
    return np.linalg.norm(np.maximum(q,0),axis=-1)+np.minimum(np.max(q,axis=-1),0)-rounding


def suit(p):
    x,y,z=np.moveaxis(p,-1,0)
    d=ellipsoid(p,[-.021,.952,0],[.130,.183,.190])
    for center,axes in [
        ([.019,1.095,0],[.105,.188,.150]),
        ([.018,1.290,0],[.135,.231,.193]),
        ([-.003,1.407,0],[.111,.108,.205]),
        ([.026,1.461,0],[.069,.055,.077]),
    ]:
        d=union(d,ellipsoid(p,center,axes),.035)
    for tag in "LR":
        for limb,r0,r1,squash in [
            ("arm",.070,.045,.93),("forearm",.050,.032,.93),
            ("thigh",.103,.059,1.01),("shin",.058,.040,.93),
        ]:
            a,b=rig[limb+tag]
            d=union(d,tapered(p,a,b,r0,r1,squash),.032 if limb in ("arm","thigh") else .024)
        for joint,center,axes in [
            ("arm",[.006,-.049,.011],[.073,.095,.075]),
            ("thigh",[-.012,-.149,.004],[.093,.165,.086]),
            ("shin",[-.008,-.095,-.004],[.057,.115,.045]),
        ]:
            origin=rig[joint+tag][0]
            offset=[center[0],center[1],center[2]*(1 if tag=="R" else -1)]
            d=union(d,ellipsoid(p,np.add(origin,offset),axes),.021)
    elbows=np.exp(-((y-1.159)/.066)**2)*np.clip((np.abs(z)-.25)*15,0,1)
    knees=np.exp(-((y-.54)/.073)**2)*np.clip((x-.012)*22,0,1)
    hips=np.exp(-((y-.924)/.095)**2)*np.clip((np.abs(x)-.03)*13,0,1)
    return d-.0036*np.cos(105*y+15*x+38*z)*elbows-.0037*np.sin(92*y-19*z)*knees-.003*np.cos(94*y+55*np.abs(z)+21*x)*hips


def rgb_suit(p):
    x,y,z=p.T
    zabs=np.abs(z)
    mat=np.broadcast_to(color(30,46,57),(len(p),3)).copy()
    shoulder=y-1.34+.42*x
    taper=np.clip((.19-zabs)*20,0,1)
    upper=np.clip((shoulder+.04)*18,0,1)*np.clip((y-1.22)*12,0,1)
    mat=mat*(1-upper[:,None])+color(54,91,105)*upper[:,None]
    spine=np.exp(-((zabs-.178-.14*x)/.015)**2)*np.clip((1.09-y)*7,0,1)*np.clip((y-.22)*7,0,1)
    mat=mat*(1-spine[:,None])+color(34,80,87)*spine[:,None]
    piping=np.maximum(np.exp(-((shoulder+.015)/.007)**2)*(1-taper)*np.clip((y-1.25)*12,0,1),
                      np.exp(-((zabs-.184-.14*x)/.0048)**2)*np.clip((1.045-y)*10,0,1)*np.clip((y-.29)*12,0,1))
    mat=mat*(1-piping[:,None])+color(243,113,86)*piping[:,None]
    cuff=np.exp(-((y-.943-.06*np.abs(z))/.014)**2)*np.clip((zabs-.24)*15,0,1)
    mat=mat*(1-cuff[:,None])+color(83,188,183)*cuff[:,None]
    # The number tabard wraps the front and back and follows the deformed cloth.
    bib_upper=1.365-.11*zabs
    box_dist=np.maximum.reduce([1.105-y,y-bib_upper,zabs-.132,.072-np.abs(x)])
    bib=np.clip(.5-box_dist/.018,0,1)
    shoulder_straps=np.clip((.026-np.abs(zabs-.10))/.016,0,1)
    shoulder_straps*=np.clip((y-1.30)*30,0,1)*np.clip((np.abs(x)-.038)*17,0,1)
    bib=np.maximum(bib,shoulder_straps)
    white=color(225,232,224)
    cloth=np.broadcast_to(white,mat.shape).copy()
    ribbon=np.clip((.014-np.abs(y-(1.328-.15*z)))/.011,0,1)
    cloth=cloth*(1-ribbon[:,None])+color(37,111,113)*ribbon[:,None]
    mat=mat*(1-bib[:,None])+cloth*bib[:,None]
    grain=np.sin(465*x+135*z)*np.sin(443*y-219*z)
    return np.clip(mat+grain[:,None]*.012,0,1)


def weights(p):
    eligible=[n for n in names if not n.startswith(("head","neck","hand","boot"))]
    distances=np.stack([np.linalg.norm(bone_dist(p,*rig[n])[0],axis=-1) for n in eligible],axis=1)
    for i,n in enumerate(eligible):
        if n=="torso":
            distances[:,i]-=.065
        if n.startswith("thigh"):
            distances[:,i]-=.013
        if n!="torso":
            side=-1 if n.endswith("L") else 1
            distances[:,i]+=np.maximum(-side*p[:,2],0)*1.8
    order=np.argsort(distances,axis=1)[:,:4]
    nearest=np.take_along_axis(distances,order,axis=1)
    knee=np.exp(-((p[:,1]-.53)/.10)**2)
    elbow=np.exp(-((p[:,1]-1.16)/.08)**2)*np.clip((np.abs(p[:,2])-.23)*14,0,1)
    spread=.030+.010*np.maximum(knee,elbow)
    influence=np.exp(-(nearest-nearest[:,0,None])/spread[:,None])
    influence/=influence.sum(axis=1)[:,None]
    return np.array([names.index(n) for n in eligible],dtype="u1")[order],influence


def rgba_to_linear(rgb):
    rgb=np.asarray(rgb)
    return np.where(rgb<=.04045,rgb/12.92,((rgb+.055)/1.055)**2.4)


def surface(sdf, ranges, step, mat, shade, joint=None, detail=None):
    def axis(low, high, region):
        if region is None:
            return np.linspace(low, high, round((high-low)/step)+1)
        start, end, finer = region
        intervals = [(low, start, step), (start, end, finer), (end, high, step)]
        return np.concatenate([np.linspace(a, b, round((b-a)/spacing)+1)[:-1]
                               for a,b,spacing in intervals]+[np.array([high])])

    axes=[axis(low,high,region) for (low,high),region in zip(ranges,detail or (None,)*3)]
    grid=np.stack(np.meshgrid(*axes,indexing="ij"),axis=-1)
    values=sdf(grid)
    steps=np.array([[0,0,0],[1,0,0],[1,1,0],[0,1,0],[0,0,1],[1,0,1],[1,1,1],[0,1,1]])
    shape=values.shape
    corners=np.stack([values[a:shape[0]-1+a,b:shape[1]-1+b,c:shape[2]-1+c] for a,b,c in steps],axis=-1)
    boundary=np.argwhere((corners.min(axis=-1)<0)&(corners.max(axis=-1)>=0))
    tetrahedra=[(0,5,1,6),(0,1,2,6),(0,2,3,6),(0,3,7,6),(0,7,4,6),(0,4,5,6)]
    edge_idx={}
    vertices=[]
    tris=[]
    outward=[] if detail is not None else None
    for start in boundary:
        ids=start[None,:]+steps
        v=values[tuple(ids.T)]
        code=(ids[:,0]*shape[1]+ids[:,1])*shape[2]+ids[:,2]
        def edge(a,b):
            key=tuple(sorted((int(code[a]),int(code[b]))))
            i=edge_idx.get(key)
            if i is None:
                t=v[a]/(v[a]-v[b])
                p=grid[tuple(ids[a])]
                q=grid[tuple(ids[b])]
                i=len(vertices)
                edge_idx[key]=i
                vertices.append(p+(q-p)*t)
            return i
        for tet in tetrahedra:
            inside=[i for i in tet if v[i]<0]
            outside=[i for i in tet if v[i]>=0]
            first=len(tris)
            if len(inside)==2:
                a,b=inside
                c,d=outside
                e,f,g,h=edge(a,c),edge(a,d),edge(b,d),edge(b,c)
                tris.extend([(e,f,g),(e,g,h)])
            elif len(inside)==1 or len(outside)==1:
                point,others=(inside[0],outside) if len(inside)==1 else (outside[0],inside)
                tris.append(tuple(edge(point,i) for i in others))
            if outward is not None and len(tris)>first:
                # A tetrahedron edge crosses the interpolated surface even at a sharp SDF cut.
                direction=grid[tuple(ids[outside[0]])]-grid[tuple(ids[inside[0]])]
                outward.extend([direction]*(len(tris)-first))
    if not tris:
        raise ValueError("An empty surface was generated")
    p=np.asarray(vertices)
    normals=np.stack([(sdf(p+axis*.001)-sdf(p-axis*.001)) for axis in np.eye(3)],axis=-1)
    normals/=np.maximum(1e-10,np.linalg.norm(normals,axis=-1)[:,None])
    indices=np.asarray(tris)
    paths=p[indices]
    directions=np.asarray(outward) if outward is not None else normals[indices[:,0]]
    inv=np.sum(np.cross(paths[:,1]-paths[:,0],paths[:,2]-paths[:,0])*directions,axis=1)<0
    indices[inv]=indices[inv][:,[0,2,1]]
    if joint is None:
        joints,w=weights(p)
    elif callable(joint):
        joints,w=joint(p)
    else:
        joints=np.zeros((len(p),4),dtype="u1")
        w=np.zeros((len(p),4))
        joints[:,0]=names.index(joint)
        w[:,0]=1
    colors=rgba_to_linear(shade(p) if callable(shade) else np.broadcast_to(shade,(len(p),3)))
    primitives.append((p,normals,colors,joints,w,indices,mat))


fabric=material("Kombinezon • matowa tkanina",roughness=.79)
helmet=material("Kask • lakier",roughness=.30,coat=.61)
skin=material("Twarz",roughness=.69)
rubber=material("Rękawice",roughness=.76)
chinstrap=material("Pasek kasku",roughness=.79)
surface(suit,[[-.22,.23],[.064,1.57],[-.52,.52]],.0147,fabric,rgb_suit)


def lip_line(z):
    width=np.clip(np.abs(z)/.028,0,1)
    return 1.607+.0025*width**2-.0011*np.exp(-(z/.0058)**2)


def nostril_centres():
    return [(.151,1.635,side*.012) for side in (-1,1)]


def face_shape(p):
    d=ellipsoid(p,[.026,1.689,0],[.100,.109,.084])
    d=union(d,ellipsoid(p,[.064,1.625,0],[.066,.054,.072]),.023)
    d=union(d,ellipsoid(p,[.091,1.590,0],[.044,.032,.052]),.023)
    d=union(d,ellipsoid(p,[.112,1.583,0],[.026,.019,.036]),.015)
    for side in (-1,1):
        cheek=ellipsoid(p,[.094,1.644,side*.044],[.035,.026,.026])
        hollow=ellipsoid(p,[.108,1.612,side*.069],[.031,.024,.014])
        d=-union(-union(d,cheek,.016),hollow,.009)

    x,y,z=np.moveaxis(p,-1,0)
    bridge=np.stack([x+.63*(y-1.666),y,z],axis=-1)
    d=union(d,ellipsoid(bridge,[.135,1.666,0],[.019,.031,.012]),.012)
    d=union(d,ellipsoid(p,[.155,1.646,0],[.017,.011,.013]),.010)
    for _,_,side in nostril_centres():
        wing=ellipsoid(p,[.139,1.640,side],[.015,.009,.0085])
        d=union(d,wing,.006)
    for centre in nostril_centres():
        d=-union(-d,ellipsoid(p,centre,[.0095,.0047,.0045]),.0025)

    upper=ellipsoid(p,[.130,1.611,0],[.013,.0057,.026])
    lower=ellipsoid(p,[.130,1.603,0],[.0135,.0057,.024])
    d=union(union(d,upper,.006),lower,.006)
    curve=np.stack([x,y-lip_line(z),z],axis=-1)
    crease=ellipsoid(curve,[.1458,0,0],[.0065,.0022,.026])
    d=-union(-d,crease,.0028)
    neck=ellipsoid(p,[.027,1.525,0],[.053,.092,.059])
    nape=ellipsoid(p,[-.003,1.567,0],[.048,.061,.054])
    return union(d,union(neck,nape,.014),.020)


def face_weights(p):
    x,y,_=p.T
    shoulder=np.clip((1.502-y)/.039,0,1)
    jaw=np.clip((x-.066)/.046,0,1)*np.clip((y-1.549)/.048,0,1)
    skull=np.maximum(np.clip((y-1.554)/.067,0,1),jaw)
    shoulder=shoulder*shoulder*(3-2*shoulder)
    skull=skull*skull*(3-2*skull)
    joints=np.tile(np.array([names.index("torso"),names.index("neck"),names.index("head"),0],dtype="u1"),(len(p),1))
    return joints,np.column_stack((shoulder,1-shoulder-skull,skull,np.zeros(len(p))))


def face_tint(p):
    x,y,z=p.T
    front=np.clip((x-.110)/.023,0,1)
    mouth=np.exp(-((y-lip_line(z))/.0027)**2)*front*np.exp(-(z/.024)**4)
    lips=np.exp(-((y-1.606)/.0075)**2)*front*np.exp(-(z/.024)**4)
    cheek=np.exp(-((y-1.639)/.024)**2-((np.abs(z)-.052)/.028)**2)
    nose=np.exp(-((y-1.646)/.015)**2-((x-.157)/.028)**2-(z/.024)**2)
    beard=np.exp(-((y-1.586)/.026)**2)*np.clip((x-.043)/.060,0,1)*(1-lips*.8)
    grain=np.sin(594*x+239*y)*np.sin(398*y-607*z)
    nostrils=sum(np.exp(-((x-a)/.008)**2-((y-b)/.0049)**2-((z-c)/.0055)**2)
                 for a,b,c in nostril_centres())
    tones=(color(192,148,121)+cheek[:,None]*color(18,3,1)+nose[:,None]*color(10,1,1)
           -beard[:,None]*color(16,12,10)-lips[:,None]*color(5,25,24)
           -mouth[:,None]*color(41,44,39)-nostrils[:,None]*color(30,31,29)
           +grain[:,None]*(.004+.009*beard[:,None]))
    return np.clip(tones,0,1)


def shell(p):
    x,y,z=np.moveaxis(p,-1,0)
    d=ellipsoid(p,[.000,1.709,0],[.139,.125,.103])
    cut=np.minimum(x-.035+(y-1.66)*.29,1.726-y)
    return -union(-d,-cut,.011)


def helmet_tint(p):
    x,y,z=p.T
    block=np.clip((x+.056+(y-1.76)*.52+np.abs(z)*.30)*92,0,1)
    crest=np.clip((.018-np.abs(z-.020))/.006,0,1)*np.clip((y-1.775)*32,0,1)
    stripe=np.exp(-((x+.056+(y-1.76)*.52+np.abs(z)*.30)/.007)**2)
    paint=block[:,None]*color(221,232,224)+(1-block[:,None])*color(39,70,83)
    pigment=np.maximum(crest,stripe)
    return paint*(1-pigment[:,None])+color(244,114,83)*pigment[:,None]


def helmet_strap(p):
    chin=[.106,1.565,0]
    straps=[]
    for side in (-1,1):
        a=[.033,1.634,side*.087]
        b=[.076,1.575,side*.050]
        straps.append(union(tapered(p,a,b,.006,.005,.78),
                            tapered(p,b,chin,.005,.0046,.78),.0035))
    return union(*straps,.0035)


surface(face_shape,[[-.093,.186],[1.421,1.814],[-.108,.108]],.008,skin,face_tint,face_weights,
        detail=((.118,.176,.0045),(1.570,1.674,.0045),(-.039,.039,.0045)))
surface(shell,[[-.153,.155],[1.565,1.852],[-.116,.116]],.0095,helmet,helmet_tint,"head")
surface(helmet_strap,[[.020,.12],[1.545,1.646],[-.10,.10]],.0048,
        chinstrap,color(23,32,39),"head",
        detail=((.056,.116,.0032),None,None))
for tag in "LR":
    a,b=rig["hand"+tag]
    z=a[2]
    side=-1 if tag=="L" else 1
    def glove(p):
        palm=tapered(p,a,b,.042,.031,.85)
        thumb=tapered(p,[.036,.878,z], [.062,.847,z-side*.015],.020,.011,.91)
        cuff=ellipsoid(p,[.015,.907,z+side*.004],[.043,.025,.044])
        return union(union(palm,thumb,.015),cuff,.013)
    surface(glove,[[-.06,.093],[.79,.97],[z-.086,z+.092]],.013,rubber,color(24,31,42),"hand"+tag)

buffer=bytearray()
views=[]
accessors=[]


def accessor(array, dtype, typ, component, bounds=False, normalized=False):
    array=np.asarray(array,dtype=dtype)
    while len(buffer)%4:
        buffer.append(0)
    raw=array.tobytes()
    views.append({"buffer":0,"byteOffset":len(buffer),"byteLength":len(raw)})
    buffer.extend(raw)
    out={"bufferView":len(views)-1,"componentType":component,"count":len(array),"type":typ}
    if bounds:
        out.update(min=array.min(axis=0).tolist(),max=array.max(axis=0).tolist())
    if normalized:
        out["normalized"]=True
    accessors.append(out)
    return len(accessors)-1


meshes=[]
for p,n,c,j,w,i,m in primitives:
    nw=np.round(w*65535).astype("<u2")
    delta=65535-nw.astype(np.int64).sum(axis=1)
    nw[:,0]=(nw[:,0]+delta).astype("<u2")
    meshes.append({
        "attributes":{
            "POSITION":accessor(p,"<f4","VEC3",5126,True),
            "NORMAL":accessor(n,"<f4","VEC3",5126),
            "COLOR_0":accessor(np.rint(c*65535),"<u2","VEC3",5123,normalized=True),
            "JOINTS_0":accessor(j,"u1","VEC4",5121),
            "WEIGHTS_0":accessor(nw,"<u2","VEC4",5123,normalized=True)
        },
        "indices":accessor(i.reshape(-1),"<u2" if len(p)<65536 else "<u4","SCALAR",5123 if len(p)<65536 else 5125),"material":m
    })
joint_nodes=[]
inverse=[]
for name,(start,end) in rig.items():
    joint_nodes.append({"name":name,"translation":start,"extras":{"restEnd":end}})
    bind=np.eye(4)
    bind[:3,3]=-np.asarray(start)
    inverse.append(bind.T.reshape(-1))
joints=list(range(1,len(names)+1))
gltf={
    "asset":{"version":"2.0","generator":"SKOKI 2027 • original athlete"},
    "extensionsUsed":["KHR_materials_clearcoat"],
    "scene":0,"scenes":[{"nodes":[0]}],
    "nodes":[{"name":"Skoczek SKOKI 2027","children":[*joints,len(names)+1]},*joint_nodes,{"name":"Skoczek","mesh":0,"skin":0}],
    "meshes":[{"primitives":meshes}],"materials":materials,
    "skins":[{"joints":joints,"inverseBindMatrices":accessor(inverse,"<f4","MAT4",5126)}],
    "buffers":[{"byteLength":len(buffer)}],"bufferViews":views,"accessors":accessors
}
description=json.dumps(gltf,ensure_ascii=False,separators=(",",":")).encode()
description+=b" "*(-len(description)%4)
buffer.extend(b"\0"*(-len(buffer)%4))
output=root/"athlete.glb"
output.write_bytes(struct.pack("<4sII",b"glTF",2,28+len(description)+len(buffer))+
                   struct.pack("<I4s",len(description),b"JSON")+description+
                   struct.pack("<I4s",len(buffer),b"BIN\0")+buffer)
print(output.name, output.stat().st_size, "bytes,", sum(len(m[0]) for m in primitives), "vertices,", len(rig), "joints")
