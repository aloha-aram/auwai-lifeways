const document={querySelector(){}}
const fs=require('fs'),assert=require('assert')
eval(['network','data','app'].map(n=>fs.readFileSync(n+'.js','utf8')).join('\n').split('window.onhashchange')[0]+
`for(let home=0;home<8;home++)for(let travel=0;travel<3;travel++)for(let g=0;g<8;g++){
state={...init(),home,travel,g}
for(let r=0;r<3;r++){state.r=r;for(let page of [passion,place,plan,compare,life,evidence]){
let out=page();assert(!out.includes('undefined'));for(let [,js] of out.matchAll(/on(?:click|change)="([^"]+)"/g))new Function(js)
}}
}console.log('passed')`)
