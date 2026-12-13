// Optional source regeneration with Basis Universal 1.16.4. Release builds use the baked array.
const fs=require('node:fs');
const path=require('node:path');
const os=require('node:os');
const {execFileSync}=require('node:child_process');
const {inflateSync}=require('node:zlib');
const source=inflateSync(fs.readFileSync(path.join(__dirname,'venue-tiles.bin.z')));
const temp=fs.mkdtempSync(path.join(os.tmpdir(),'skoki-venue-'));
const size=1024, pixels=size*size;
try {
  const inputs=[];
  for(let layer=0;layer<4;layer++) {
    const data=Buffer.alloc(18+pixels*4);
    data[2]=2;
    data.writeUInt16LE(size,12);
    data.writeUInt16LE(size,14);
    data[16]=32;
    data[17]=40;
    for(const [index,channel] of [2,1,0,3].entries()) {
      const start=(4*layer+channel)*pixels;
      for(let i=0;i<pixels;i++)data[18+4*i+index]=source[start+i]*8;
    }
    const file=path.join(temp,layer+'.tga');
    fs.writeFileSync(file,data);
    inputs.push('-file',file);
  }
  execFileSync(process.argv[2]||'basisu',['-ktx2','-tex_type','2darray','-tex_array','-linear',
    '-mipmap','-mip_filter','box','-uastc','-uastc_level','2','-uastc_rdo_l','0.5',
    '-output_file',path.join(__dirname,'venue.ktx2'),...inputs],{stdio:'inherit'});
} finally {
  fs.rmSync(temp,{recursive:true});
}
