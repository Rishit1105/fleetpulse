const fs=require('node:fs');
const path=require('node:path');
const root=path.join(__dirname,'..'),web=path.join(root,'web');
const read=f=>fs.readFileSync(path.join(web,f),'utf8');
const mediaTypes={'.webp':'image/webp','.mp4':'video/mp4','.vtt':'text/vtt'};
const assets=Object.fromEntries(fs.readdirSync(path.join(web,'assets')).map(name=>[name,'data:'+mediaTypes[path.extname(name)]+';base64,'+fs.readFileSync(path.join(web,'assets',name)).toString('base64')]));
const modules=['ui','geography','mapview','tata','twin','operations','fleet','safety','app'];
const scripts=modules.map(name=>{
 let source=read(name+'.js');
 const exposed=[];
 source=source.replace(/^import \{([^}]+)\} from '\.\/(\w+)\.js';$/gm,(_,names,module)=>`const {${names}} = modules.${module};`);
 source=source.replace(/^export (const|function) (\w+)/gm,(_,kind,key)=>{exposed.push(key);return `${kind} ${key}`});
 source=source.replace(/^export \{([^}]+)\};$/gm,(_,names)=>{exposed.push(...names.split(',').map(n=>n.trim()));return ''});
 return `modules.${name}=(()=>{\n${source}\nreturn {${exposed.join(',')}};\n})();`;
}).join('\n');
const css=['styles.css','instruments.css','exploration.css','tata.css'].map(read).join('\n').replace(/url\(assets\/([\w.-]+)\)/g,(_,asset)=>`url("${assets[asset]}")`);
let markup=read('index.html').replace(/<link rel="stylesheet"[^>]+>/g,'').replace('</head>',()=>`<style>${css}</style></head>`);
markup=markup.replace('<script type="module" src="./app.js"></script>',()=>`<script>window.FLEETPULSE_ASSETS=${JSON.stringify(assets)};\n{const modules={};\n${scripts}\n}</script>`);
fs.writeFileSync(path.join(root,'FleetPulse.html'),markup);
