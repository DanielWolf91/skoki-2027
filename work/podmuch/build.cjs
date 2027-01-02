const path=require('node:path');
const fs=require('node:fs');
const {deflateSync}=require('node:zlib');
const esbuild=require('esbuild');

const root=__dirname;
const versionData=JSON.parse(fs.readFileSync(path.join(root,'version.json'),'utf8'));
const gameVersion=`${versionData.major}.${versionData.minor}.${versionData.patch}`;
const markup=fs.readFileSync(path.join(root,'dist','index.html'),'utf8').replaceAll('__GAME_VERSION__',gameVersion);
const placeholder='<!-- PODMUCH_RENDERER -->';
if (!markup.includes(placeholder)) throw new Error('Brak miejsca na kod renderera w HTML.');
const careerCode=esbuild.buildSync({
  entryPoints:[path.join(root,'career.mjs')],bundle:true,minify:true,globalName:'PodmuchCareer',
  format:'iife',target:'es2020',charset:'utf8',write:false
}).outputFiles[0].text.replace(/<\/script/gi,'<\\/script');
const multiplayerCode=esbuild.buildSync({
  entryPoints:[path.join(root,'multiplayer.mjs')],bundle:true,minify:true,globalName:'PodmuchMultiplayer',
  format:'iife',target:'es2020',charset:'utf8',write:false
}).outputFiles[0].text.replace(/<\/script/gi,'<\\/script');
const careerImage=fs.readFileSync(path.join(root,'career-hill.webp')).toString('base64');
const careerGear=fs.readFileSync(path.join(root,'career-gear-variants.webp')).toString('base64');
const careerStories=fs.readFileSync(path.join(root,'career-story-scenes.webp')).toString('base64');
const careerStyle=fs.readFileSync(path.join(root,'career.css'),'utf8');
const packed=esbuild.buildSync({
  entryPoints:[path.join(root,'render3d.mjs')],
  bundle:true,minify:true,globalName:'PodmuchGraphics',format:'iife',target:'es2020',
  charset:'utf8',legalComments:'inline',write:false
}).outputFiles[0].text.replace(/<\/script/gi,'<\\/script');
const model=name=>deflateSync(fs.readFileSync(path.join(root,name)),{level:9}).toString('base64');
const asset=model('athlete.glb');
const v27=model('athlete-kit/v27.glb');
const v28=model('athlete-kit/v28.glb');
const v29=model('athlete-kit/v29.glb');
const v29Gemini=model('athlete-kit/v29gemini.glb');
const boot=model('athlete-kit/boot.glb');
const goggles=model('athlete-kit/goggles.glb');
const face=model('athlete-kit/face.glb');
const helmet=model('athlete-kit/helmet.glb');
const surfaces=fs.readFileSync(path.join(root,'surface-tiles.bin.z')).toString('base64');
const venue=fs.readFileSync(path.join(root,'venue-tiles.bin.z')).toString('base64');
const skiMap=fs.readFileSync(path.join(root,'ski-topsheet.webp')).toString('base64');
const mountainRelief=fs.readFileSync(path.join(root,'mountain-relief.bin')).toString('base64');
const skies=['snow_field_puresky','qwantani_sunset_puresky'].map(name=>
  'data:image/webp;base64,'+fs.readFileSync(path.join(root,name+'.webp')).toString('base64'));
const mountainDiffuse=fs.readFileSync(path.join(root,'mountain-diffuse.webp')).toString('base64');
const recordMusic=fs.readFileSync(path.join(root,'record-music.mp3')).toString('base64');
const logo=name=>fs.readFileSync(path.join(root,name),'utf8').trim();
const flags={POL:'pl',AUT:'at',GER:'de',NOR:'no',JPN:'jp',FIN:'fi',USA:'us',EST:'ee',KAZ:'kz',
  BUL:'bg',CHN:'cn',UKR:'ua',SVK:'sk',SLO:'si',SUI:'ch',FRA:'fr',ITA:'it'};
const flagImages=Object.fromEntries(Object.entries(flags).map(([code,id])=>{
  const svg=fs.readFileSync(path.join(root,'flag-icons',id+'.svg'),'utf8').replace('<svg ','<svg width="640" height="480" ');
  return [code,'data:image/svg+xml;base64,'+Buffer.from(svg).toString('base64')];
}));
const flagLicense=fs.readFileSync(path.join(root,'flag-icons','LICENSE'),'utf8');
const flagStyles=Object.entries(flagImages).map(([id,src])=>
  `.podium-results .flag[data-flag="${id}"]{background: url("${src}") center/100% 100% no-repeat;width:20px;height:15px}`).join('');
const html=markup.replace('</head>',()=>`<!-- flag-icons v7.3.2
${flagLicense} --><style>${flagStyles}.podium-results .flag::after{display:none}</style></head>`).replace('<!-- PODMUCH_CAREER_STYLE -->',()=>`<style>.career-cover{--career-image:url(data:image/webp;base64,${careerImage})}\n.career-loadout{--career-gear-image:url(data:image/webp;base64,${careerGear})}\n.career-story-art{--story-image:url(data:image/webp;base64,${careerStories})}\n${careerStyle}</style>`)
  .replace('<!-- PODMUCH_RECORD_MUSIC -->',()=>`<script id="podmuch-record-music">window.PodmuchRecordMusic="${recordMusic}";</script>`)
  .replace('<!-- PODMUCH_CAREER -->',()=>`<script id="podmuch-career">${careerCode}</script>`)
  .replace('<!-- PODMUCH_MULTIPLAYER -->',()=>`<script id="podmuch-multiplayer">${multiplayerCode}</script>`)
  .replace(placeholder,()=>`<script id="podmuch-renderer">${packed}\nwindow.PodmuchFlags=${JSON.stringify(flagImages)};\nwindow.PodmuchAthlete="${asset}";\nwindow.PodmuchV27="${v27}";\nwindow.PodmuchV28="${v28}";\nwindow.PodmuchV29="${v29}";\nwindow.PodmuchV29Gemini="${v29Gemini}";\nwindow.PodmuchBoot="${boot}";\nwindow.PodmuchGoggles="${goggles}";\nwindow.PodmuchFace="${face}";\nwindow.PodmuchHelmet="${helmet}";\nwindow.PodmuchSurfaceTiles="${surfaces}";\nwindow.PodmuchVenueTiles="${venue}";\nwindow.PodmuchSkiMap="data:image/webp;base64,${skiMap}";\nwindow.PodmuchMountainRelief="${mountainRelief}";\nwindow.PodmuchSkies=${JSON.stringify(skies)};\nwindow.PodmuchMountainDiffuse="data:image/webp;base64,${mountainDiffuse}";\nwindow.PodmuchSponsorLogo=${logo('sello-nx.json')};\nwindow.PodmuchInsertLogo=${logo('insert-logo.json')};</script>`);
fs.writeFileSync(path.join(root,'Podmuch-built.html'),html);
console.log(`${(Buffer.byteLength(html)/1024/1024).toFixed(2)} MB, jeden plik offline`);
if(process.argv.includes('--pages')) {
  require('./web/build.cjs')({markup,flagStyles,flagLicense,flagImages,logo,careerStyle,careerCode,multiplayerCode});
}
