import {readFile,stat,rm,mkdir,cp} from 'node:fs/promises';
const catalog=JSON.parse(await readFile('apps/catalog.json','utf8'));
const ids=new Set();
for(const app of catalog.apps){
 if(ids.has(app.id)) throw new Error('Duplicate app ID');ids.add(app.id);
 const shots=app.screenshots||{};if(Object.keys(shots).length&&!shots.en)throw new Error(`Missing English screenshots for ${app.id}`);
 for(const path of [app.icon,...Object.values(shots).flatMap(group=>group.paths)]) await stat('apps/'+path);
 if(!Object.keys(app.stores).length)throw new Error(`No store link for ${app.id}`);
 for(const lang of ['en',...Object.keys(app.copy)]) if(!app.copy[lang]?.name || !app.copy[lang]?.description) throw new Error(`Missing ${app.id}/${lang}`);
 for(const url of Object.values(app.stores)){const parsed=new URL(url);if(parsed.protocol!=='https:'||!['apps.apple.com','play.google.com'].includes(parsed.hostname))throw new Error('Invalid store URL');}
}
const {storeBadge}=await import('../apps/state.mjs');
for(const lang of Object.keys(catalog.languages))for(const platform of ['ios','android'])await stat('apps/'+storeBadge(platform,lang));
await rm('dist',{recursive:true,force:true});await mkdir('dist');
for(const path of ['index.html','styles.css','lp.css','lp.js','article.css','favicon.svg','CNAME','robots.txt','llms.txt','sitemap.xml','privacy','support','apps','batting-log','calculadora-promedio-bateo','batting-average-calculator','batting-log-ko','starting-xi','soccer-lineup-maker','escalacao-futebol','alineacion-futbol','composition-foot','fussball-aufstellung','formazione-calcio','baseball-order','alineacion-beisbol','baseball-lineup-card','baseball-lineup-ko','bowling-note','volley-scoreboard','marcador-voleibol','placar-volei','volleyball-scoreboard','dartlog','cierres-dardos','darts-checkout-calculator','motiontag','video-form-analysis','kansen-album','live-log-apps-android','bowling-average-score','past-live-record']) await cp(path,'dist/'+path,{recursive:true});
console.log(`Static build verified: ${catalog.apps.length} apps / ${Object.keys(catalog.languages).length} languages`);
