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


def material(name, metallic=0, roughness=.7):
    m = {"name":name, "pbrMetallicRoughness":{
        "baseColorFactor":[1,1,1,1],"metallicFactor":metallic,"roughnessFactor":roughness}}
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


def smooth(a,b,t):
    f=np.clip((t-a)/(b-a),0,1)
    return f*f*(3-2*f)


def form(p, rings):
    # Horizontal tailoring sections: height, centre, half-depth and half-width.
    y=p[...,1]
    h,cx,cz,rx,rz=np.asarray(rings).T
    # Monotone cubic profiles avoid hard horizontal ridges between the sections.
    def profile(v):
        slope=np.diff(v)/np.diff(h)
        tangent=np.zeros_like(v)
        a,b=slope[:-1],slope[1:]
        tangent[1:-1]=np.divide(2*a*b,a+b,where=a*b>0,out=np.zeros_like(a))
        tangent[0],tangent[-1]=slope[0],slope[-1]
        height=np.linspace(h[0],h[-1],700)
        i=np.clip(np.searchsorted(h,height)-1,0,len(h)-2)
        step=h[i+1]-h[i]
        t=(height-h[i])/step
        curve=v[i]+(v[i+1]-v[i])*t*t*(3-2*t)+step*t*(1-t)*((1-t)*tangent[i]-t*tangent[i+1])
        return np.interp(y,height,curve)
    x,z,depth,width=[profile(v) for v in (cx,cz,rx,rz)]
    radial=(np.hypot((p[...,0]-x)/depth,(abs(p[...,2])-z)/width)-1)*np.minimum(depth,width)
    return np.maximum(radial,np.maximum(h[0]-y,y-h[-1]))


def suit(p):
    x,y,z=np.moveaxis(p,-1,0)
    w=abs(z)
    # The upper back is rounder than the front. The waist has enough ease for a deep tuck.
    body=form(p,[
        (.764,-.035,0,.009,.038),(.799,-.027,0,.085,.134),
        (.862,-.028,0,.119,.182),(.92,-.022,0,.136,.196),
        (.965,-.009,0,.132,.193),(1.05,.001,0,.117,.164),
        (1.11,.009,0,.111,.154),(1.19,.015,0,.121,.167),
        (1.295,.017,0,.139,.191),(1.35,.014,0,.136,.200),
        (1.40,.008,0,.121,.213),(1.437,.003,0,.108,.216),
        (1.464,.002,0,.092,.183),(1.49,.008,0,.074,.118),
        (1.51,.018,0,.056,.073),(1.52,.022,0,.03,.043)])
    # Keep a nearly straight outer seam over the knee, with shaping at calf and heel.
    legs=form(p,[
        (.10,-.016,.175,.038,.033),(.144,-.016,.175,.059,.055),
        (.213,-.014,.174,.059,.058),(.285,-.021,.17,.066,.059),
        (.374,-.021,.165,.078,.067),(.418,-.008,.161,.078,.068),
        (.477,.013,.157,.069,.064),(.53,.019,.154,.073,.067),
        (.56,.018,.152,.073,.068),(.62,.016,.148,.085,.074),
        (.702,.014,.141,.098,.086),(.786,.006,.136,.108,.093),
        (.847,-.002,.127,.115,.098),(.905,-.008,.117,.114,.098),
        (.962,-.011,.108,.106,.091),(1.024,-.009,.095,.073,.052)])
    sleeve=form(p,[
        (.891,.016,.438,.026,.031),(.935,.016,.425,.046,.048),
        (.99,.012,.406,.049,.054),(1.073,.008,.376,.061,.061),
        (1.152,-.002,.347,.056,.060),(1.187,.002,.333,.057,.061),
        (1.286,.017,.284,.064,.071),(1.365,.014,.246,.071,.079),
        (1.414,.009,.218,.077,.081),(1.447,.006,.205,.068,.071),
        (1.473,.002,.192,.053,.054),(1.492,.002,.177,.019,.024)])
    d=union(union(body,legs,.041),sleeve,.029)
    # Shallow compression folds, concentrated on the inside of the joints.
    def fold(line,spread):
        f=line/spread
        return np.exp(-f*f)-.53*np.exp(-(f-1.42)**2)
    elbow=smooth(.214,.304,w)*(1-smooth(.012,.065,x))
    knee=1-smooth(-.025,.072,x)
    hip=smooth(.01,.097,x)
    d-=.0042*elbow*(fold(y-1.18+.28*x-.41*(w-.34),.015)+.7*fold(y-1.135-.5*x,.016))
    d-=.0044*knee*(fold(y-.535+.41*(w-.15),.015)+.67*fold(y-.494-.35*(w-.15),.013))
    d-=.004*hip*(fold(y-.977+.45*w,.018)+.76*fold(y-.953+.29*w,.015))*(1-smooth(.22,.28,w))
    d-=.0038*fold(y-.253-.39*x,.014)
    return d


def bib_distance(p):
    # Cut a curved neck and armholes in the front and back of a wraparound race bib.
    x,y,z=p.T
    # Taper below the armpit and open around the shoulder on both sides.
    # Front and rear panels narrow toward the shoulders but meet over the top.
    width=.196-.057*smooth(1.196,1.323,y)+.015*smooth(1.39,1.49,y)
    side=abs(z)-width
    cut=side+.027*(1-smooth(.015,.102,abs(x-.012)))*smooth(1.164,1.246,y)*(1-smooth(1.368,1.447,y))
    neck=np.minimum(.080-abs(z),y-1.382-.063*(abs(z)/.083)**2)
    return np.maximum.reduce([cut,neck,1.063+.012*np.sin(14*z)-y])


def rgb_suit(p):
    x,y,z=p.T
    torso=smooth(1.00,1.11,y)
    return color(28,36,49)+torso[:,None]*color(17,21,24)


def weights(p):
    # Separate anatomical regions before blending adjacent joints. A sleeve must never
    # acquire a hip weight just because the athlete's hand passes close to his thigh.
    x,y,z=p.T
    w=abs(z)
    arm=smooth(.143,.267,w+.23*np.maximum(0,1.4-y))*smooth(.856,.915,y)
    arm*=1-(1-smooth(.232,.28,w))*(1-smooth(1.23,1.39,y))
    elbow=smooth(1.099,1.212,y)
    thigh=(1-smooth(.849,.997,y))*(1-arm)
    knee=smooth(.453,.596,y)
    right=smooth(-.045,.045,z)
    influence=np.zeros((len(p),len(names)))
    influence[:,0]=1-thigh-arm
    for side,f in [('L',1-right),('R',right)]:
        for joint,total,split in [('arm',arm,elbow),('forearm',arm,1-elbow),
                                  ('thigh',thigh,knee),('shin',thigh,1-knee)]:
            influence[:,names.index(joint+side)]=f*total*split
    order=np.argsort(-influence,axis=1)[:,:4]
    w=np.take_along_axis(influence,order,axis=1)
    return order,w/w.sum(axis=1,keepdims=True)


def race_bib():
    # Clip each boundary triangle at the pattern edge. Interpolate the suit's skin
    # weights there so the new garment follows the body through every jump phase.
    pos,n,_,j,w,tri,_=primitives[0]
    distance=bib_distance(pos)
    points=[]
    links={}
    faces=[]
    def vertex(i,k):
        if i>k:i,k=k,i
        key=(i,k)
        if key not in links:
            links[key]=len(points)
            t=0 if i==k else distance[i]/(distance[i]-distance[k])
            points.append((i,k,t))
        return links[key]
    for corners in tri[distance[tri].min(axis=1)<=0]:
        face=[]
        for a,b in zip(corners,corners[[1,2,0]]):
            if distance[a]<=0:face.append(vertex(a,a))
            if (distance[a]<=0)!=(distance[b]<=0):face.append(vertex(a,b))
        for i in range(2,len(face)):faces.append((face[0],face[i-1],face[i]))
    a,b,t=zip(*points)
    a,b,t=np.array(a),np.array(b),np.array(t)[:,None]
    interp=lambda v:v[a]+(v[b]-v[a])*t
    p=interp(pos)
    normal=interp(n)
    normal/=np.linalg.norm(normal,axis=1,keepdims=True)
    dist=bib_distance(p)
    x,y,z=p.T
    hem=np.exp(-((y-1.074-.012*np.sin(14*z))/.006)**2)
    ripples=np.cos(y*78+z*24)*np.exp(-((y-1.126)/.064)**2)
    thickness=.005+.002*hem+.0017*ripples+.0018*np.exp(-((dist+.005)/.003)**2)
    p=p+normal*thickness[:,None]
    influence=np.zeros((len(pos),len(names)))
    np.put_along_axis(influence,j,w,axis=1)
    influence=interp(influence)
    joints=np.argsort(-influence,axis=1)[:,:4]
    weights=np.take_along_axis(influence,joints,axis=1)
    weights/=weights.sum(axis=1,keepdims=True)
    colors=np.where((y>1.317)[:,None],color(242,146,26),color(238,244,249))
    colors[y<1.111]=color(17,36,56)
    mat=material("Plastron",roughness=.69)
    materials[mat]["doubleSided"]=True
    primitives.append((p,normal,rgba_to_linear(colors),joints,weights,np.asarray(faces),mat))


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
rubber=material("Rękawice",roughness=.76)
chinstrap=material("Pasek kasku",roughness=.79)
collar=material("Kołnierz",roughness=.83)
surface(suit,[[-.22,.23],[.064,1.57],[-.52,.52]],.0132,fabric,rgb_suit)
race_bib()


def add_collar():
    # The closed cross-section follows the neck, with a higher back and a rounded top seam.
    profile=np.array([
        [.044,1.450],[.063,1.451],[.068,1.475],[.065,1.501],[.062,1.528],
        [.057,1.540],[.051,1.541],[.046,1.538],[.043,1.529],[.043,1.479],
    ])
    sides=96
    theta=np.arange(sides)*2*np.pi/sides
    radial=profile[:,0,None]
    vertical=profile[:,1,None]
    dx,dz=np.cos(theta)*1.27,np.sin(theta)
    vertices=np.stack((.017+radial*dx,vertical-.075*radial*dx,radial*dz),axis=-1)

    tangents=np.roll(vertices,-1,axis=0)-np.roll(vertices,1,axis=0)
    around=np.roll(vertices,-1,axis=1)-np.roll(vertices,1,axis=1)
    normals=np.cross(tangents,around)
    normals/=np.linalg.norm(normals,axis=-1,keepdims=True)
    ids=np.arange(len(profile)*sides).reshape(-1,sides)
    after=np.roll(ids,-1,axis=0)
    next_angle=np.roll(ids,-1,axis=1)
    after_next=np.roll(after,-1,axis=1)
    triangles=np.stack((ids,after,after_next,ids,after_next,next_angle),axis=-1).reshape(-1,3)
    p=vertices.reshape(-1,3)
    neck=np.clip((p[:,1]-1.476)/.039,0,1)
    neck=neck**2*(3-2*neck)
    joints=np.tile([names.index("torso"),names.index("neck"),0,0],(len(p),1))
    w=np.column_stack((1-neck,neck,np.zeros((len(p),2))))
    edge=.22*np.exp(-((profile[:,1]-1.539)/.004)**2)
    rib=.96+.04*np.cos(32*theta)
    strength=(edge[:,None]+rib).reshape(-1,1)
    colors=rgba_to_linear(strength*color(29,40,47))
    primitives.append((p,normals.reshape(-1,3),colors,joints,w,triangles,collar))


add_collar()


def helmet_strap(p):
    # Follow the jaw from the padded earpiece around the underside of the chin.
    q=p.copy()
    q[...,2]=np.abs(q[...,2])
    arc=[[.031,1.621,.068],[.059,1.598,.057],[.077,1.584,.045],
         [.092,1.578,.032],[.107,1.574,.016],[.111,1.573,0]]
    band=tapered(q,arc[0],arc[1],.006,.0057)
    for a,b in zip(arc[1:],arc[2:]):
        band=union(band,tapered(q,a,b,.0057,.0053),.0014)
    return band


surface(helmet_strap,[[.018,.132],[1.556,1.634],[-.086,.086]],.0033,
        chinstrap,color(23,32,39),"head")
for tag in "LR":
    side=-1 if tag=="L" else 1
    def glove(p):
        # The palm faces the thigh. Four lightly curved fingers and a separate thumb.
        q=p.copy()
        q[...,2]=side*q[...,2]-.432+.25*(q[...,1]-.915)
        palm=ellipsoid(q,[.027,.861,0],[.043,.056,.023])
        cuff=box(q,[.015,.912,0],[.045,.031,.041],.028)
        d=union(palm,cuff,.016)
        thumb=tapered(q,[.054,.873,-.007],[.077,.82,-.024],.018,.011)
        d=union(d,thumb,.013)
        for k,length in enumerate([.061,.077,.082,.075]):
            x=-.003+k*.021
            d=union(d,tapered(q,[x,.841,0],[x+.009,.841-length,-.012],.0128,.0098),.003)
        return d
    def glove_ink(p):
        x,y,z=p.T
        # Stretch patches over the knuckles and on the inside of the palm.
        tip=smooth(.864,.805,y)
        return color(22,28,40)+tip[:,None]*color(13,15,20)
    surface(glove,[[-.055,.101],[.734,.958],[side*.45-.1,side*.45+.1]],.0058,rubber,glove_ink,"hand"+tag)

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
