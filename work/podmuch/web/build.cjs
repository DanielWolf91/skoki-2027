const fs=require('node:fs');
const path=require('node:path');
const esbuild=require('esbuild');
const {createHash}=require('node:crypto');
const {deflateSync,inflateSync}=require('node:zlib');
const root=path.resolve(__dirname,'..');
const pages=path.resolve(root,'../..');
const read=file=>fs.readFileSync(path.join(root,file));
const hash=value=>createHash('sha256').update(value).digest('hex').slice(0,16);
const files=[];
const output='game-assets';
function write(filename,content) {
  const relative=output+'/'+filename;
  const target=path.join(pages,relative);
  fs.mkdirSync(path.dirname(target),{recursive:true});
  fs.writeFileSync(target,content);
  files.push(relative);
  return relative;
}
function asset(filename,content=read(filename)) {
  return write(hash(content)+'-'+path.basename(filename),content);
}
function bundle(file,name) {
  return esbuild.buildSync({entryPoints:[path.join(root,file)],bundle:true,format:'iife',globalName:name,
    define:{'import.meta.url':'document.baseURI'},minify:true,target:'es2020',charset:'utf8',write:false,
    legalComments:'inline'}).outputFiles[0].text;
}

// Average the four source channels exactly as the offline renderer does, once per build.
function profiles(filename,side,layers) {
  const packed=inflateSync(read(filename+'-tiles.bin.z'));
  return [4,2,1].map(stride=>{
    const size=side/stride;
    const rgba=Buffer.alloc(size*size*4*layers);
    let at=0;
    for(let layer=0;layer<layers;layer++)for(let y=0;y<side;y+=stride)for(let x=0;x<side;x+=stride) {
      for(let c=0;c<4;c++) {
        const start=(layer*4+c)*side*side+y*side+x;
        let sum=0;
        for(let i=0;i<stride;i++)for(let j=0;j<stride;j++)sum+=packed[start+i*side+j];
        rgba[at++]=Math.round(sum*8/(stride*stride));
      }
    }
    return asset(filename+'-'+size+'.bin',deflateSync(rgba,{level:7}));
  });
}
module.exports=function buildPages({markup,flagStyles,flagLicense,flagImages,logo,careerStyle,careerCode,multiplayerCode}) {
  const wasm=read('node_modules/three/examples/jsm/libs/basis/basis_transcoder.wasm');
  const wrapper=read('node_modules/three/examples/jsm/libs/basis/basis_transcoder.js');
  const folder='basis-'+hash(Buffer.concat([wasm,wrapper]))+'/';
  write(folder+'basis_transcoder.wasm',wasm);
  write(folder+'basis_transcoder.js',wrapper);
  const cover=asset('loading.webp');
  const config={
    renderer:asset('graphics.js',bundle('web/graphics.mjs','PodmuchGraphics')),
    worker:asset('decoder.js',bundle('web/worker.js')),
    career:asset('career.js',careerCode),
    multiplayer:asset('multiplayer.js',multiplayerCode),
    music:asset('record-music.mp3'),
    careerCSS:asset('career.css',careerStyle+
      ['cover','loadout','story-art'].map((selector,i)=>{
        const image=asset(['career-hill.webp','career-gear-variants.webp','career-story-scenes.webp'][i]);
        const key=['image','gear-image','story-image'][i];
        return '.career-'+selector+'{--'+(i===2?'':'career-')+key+':url('+path.basename(image)+')}';
      }).join('\n')),
    models:Object.fromEntries(['Athlete','Boot','Face','Helmet','Goggles','V27','V28','V29','V29Gemini'].map(name=>{
      const file=(name==='Athlete'?'':'athlete-kit/')+name.toLowerCase()+'.glb';
      return [name,asset(file+'.bin',deflateSync(read(file),{level:9}))];
    })),
    surface:profiles('surface',256,11),venue:profiles('venue',1024,4),
    ktx:asset('venue.ktx2'),basis:output+'/'+folder,
    images:{
      SkiMap:asset('ski-topsheet.webp'),MountainDiffuse:asset('mountain-diffuse.webp'),
      Skies:[asset('snow_field_puresky.webp'),asset('qwantani_sunset_puresky.webp')]
    }
  };
  const globals={Flags:flagImages,MountainRelief:read('mountain-relief.bin').toString('base64'),
    SponsorLogo:JSON.parse(logo('sello-nx.json')),InsertLogo:JSON.parse(logo('insert-logo.json'))};
  const source=markup.match(/<script>([\s\S]*?)<\/script>/)[1];
  config.game=asset('game.js',source);
  const css=read('web/splash.css').toString();
  const boot=bundle('web/boot.js');
  const html=markup.replace(/<!-- PODMUCH_[A-Z_]+ -->/g,'')
    .replace('</head>',()=>'<link rel="preload" as="image" href="'+cover+'"><!-- '+flagLicense+' --><style>'+
      flagStyles+'\n:root{--cover:url('+cover+')}\n'+css+'</style></head>')
    .replace('<body>',()=>'<body>'+read('web/splash.html'))
    .replace(/<script>[\s\S]*?<\/script>/,()=>'<script>window.SkokiAssets='+JSON.stringify(config)+
      ';window.SkokiData='+JSON.stringify(globals)+';'+boot.replace(/<\/script/gi,'<\\/script')+'</script>');
  const sw='const files='+JSON.stringify(files)+';\n'+read('web/service-worker.js');
  fs.writeFileSync(path.join(pages,'sw.js'),sw);
  fs.writeFileSync(path.join(pages,'index.html'),html);
  // Only prune files from an earlier manifest produced by this builder.
  const manifest=path.join(pages,output,'manifest.json');
  if(fs.existsSync(manifest))for(const old of JSON.parse(fs.readFileSync(manifest))) {
    if(!files.includes(old)&&/^game-assets\/(basis-[a-f0-9]+\/)?[a-zA-Z0-9._-]+$/.test(old)&&!old.includes('..'))
      fs.rmSync(path.join(pages,old),{force:true});
  }
  fs.writeFileSync(manifest,JSON.stringify(files,null,2)+'\n');
  console.log('GitHub Pages',Buffer.byteLength(html),'bytes HTML,',files.length,'assets');
};
