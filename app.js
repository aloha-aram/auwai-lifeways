const pages=['Passion','Place','Plan','Compare','Life Ways','Evidence']
const main=document.querySelector('main'), nav=document.querySelector('nav')
const paths=['M16 29V15Q5 16 4 5Q16 4 16 15Q16 5 28 4Q28 16 16 15M6 28Q16 22 26 28','M4 15H28Q27 26 16 26T4 15M3 15H29M10 11Q6 8 11 4M18 11Q14 8 19 4M10 28H22','M2 21L12 6L18 15L22 10L30 21M3 26Q10 22 16 26T29 26','M3 12Q9 6 16 12T29 12M3 19Q9 13 16 19T29 19M3 26Q9 20 16 26T29 26','M16 11C2 3 1 22 11 28L16 26L21 28C31 22 30 3 16 11Q16 3 23 3Q23 9 16 9','M4 13L8 5H24L28 13Q25 20 20 14Q16 20 12 14Q8 19 4 13M6 17V27H26V17M13 27V20H19V27','M22 13A9 9 0 1 1 4 13A9 9 0 1 1 22 13M20 20L28 28M9 13H17M13 9V17','M3 12L16 4L29 12ZM6 15V24M13 15V24M19 15V24M26 15V24M3 28H29']
let state,tab
const init=()=>({i:[],home:0,work:0,travel:0,g:0,r:0,p:[],kind:0,site:0,e:0,factor:0})
const join=(arr,fn)=>arr.map(fn).join('')
const btn=(s,a,c='',on)=>`<button class="${c}" onclick="${a}" ${on===undefined?'':'aria-pressed="'+on+'"'}>${s}</button>`
const go=(n,s,c='primary')=>btn(s||pages[n]+' →','move('+n+')',c)
const link=(u,t='Source')=>`<a href="${urls[u]||u}" target="_blank" rel="noopener">${t} ↗</a>`
const select=(k,t,arr)=>`<label>${t}<select onchange="change('${k}',+this.value)">${join(arr,(s,i)=>`<option value="${i}" ${state[k]===i?'selected':''}>${s}</option>`)}</select></label>`
const title=(k,h,p)=>`<span class="tag">UH ʻAuwai &nbsp; / &nbsp; ${k}</span><h1>${h}</h1><p class="hint">${p}</p>`
const step=(t,p)=>`<div class="step"><b>${t}</b><p>${p}</p></div>`
const tag=s=>`<span class="tag">${s}</span>`
function move(n){tab=n;render(true)}
function change(k,v){state[k]=v;if(['home','kind','travel'].includes(k))state.site=0;if(k==='g'){state.p=[];state.factor=0};render(false)}
function toggle(k,v){let a=state[k];state[k]=a.includes(v)?a.filter(x=>x!==v):[...a,v];render(false)}
function choose(i,n=2){state.g=i;state.p=[];state.factor=0;move(n)}
const rank=()=>goals.map((g,i)=>[i,state.i.filter(v=>g[2].includes(v))]).sort((a,b)=>b[1].length-a[1].length)
const scenario=(g,h,t)=>{state={...init(),g,home:h,work:h,travel:t,i:goals[g][2].slice(0,2).split('').map(Number)};move(2)}
function passion(){
let hits=rank().filter(x=>!state.i.length||x[1].length)
return `<div class="hero"><section>${title('Food systems explorer','Where could your interests take you?','Find a way into Hawaiʻi’s food systems through the work you love and the places you call home.')}</section></div>
<div class="between"><h2>What draws you in?</h2><small>Choose as many as you like</small></div><div class="tiles">${join(interests,(s,i)=>btn(`<svg aria-hidden="true" viewBox="0 0 32 32" style="--tone:${['#e1edbd','#ffddae','#cbe8da','#c4e7ed','#ffd6c2','#f6e8af','#d9e7f6','#e2e6d0'][i]}"><path d="${paths[i]}" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg>${s}<span>${state.i.includes(i)?'✓':'+'}</span>`,'toggle(\'i\','+i+')','pick',state.i.includes(i)))}</div>
<div class="row">${btn('Explore '+hits.length+' futures ↓',"document.querySelector('#matches').scrollIntoView()",'primary')}${go(1,'Start with place →','')}${state.i.length?btn('Clear',"change('i',[])",'flat'):''}</div>
<h2 id="matches">Possible futures</h2><p aria-live="polite">${state.i.length?hits.length+' options share at least one interest. More shared interests appear first.':'Pick a future to work backward from a role.'}</p>
<div class="grid">${join(hits,([i,match])=>{let g=goals[i];return `<article class="box">${tag((match.length?match:[+g[2][0]]).map(v=>interests[v]).join(' + '))}<h3>${g[0]}</h3><p>${g[3]}.</p><p><small>${programs[g[7]][1]} · Life Ways with ${people[g[8][0]][0]}</small></p>${btn('Plan backward →','choose('+i+')')}</article>`})}</div>`}
const settings=()=>`<div class="filters">${select('home','I live on',islands)}${select('work','I want to work on',islands)}${select('travel','Learning access',['Stay on my island','Can travel between islands','Online only'])}</div>${state.home!==state.work?`<p>Working on ${islands[state.work]} would require a separate move, travel or remote arrangement. Check local access and build relationships there first.</p>`:''}`
const where=s=>s[0]===-1?'Online':s[0]===-2?'Multi-island history':islands[s[0]]
const siteLabel=s=>s[1]+' · '+where(s)
function place(){
let list=sites.map((s,i)=>[s,i]).filter(([s])=>(!state.kind||s[2]===['','Campus','Community','Online'][state.kind])&&(state.travel===2?s[0]===-1:state.travel===1||s[0]===state.home||s[0]<0)).sort(([a],[b])=>Number(b[0]===state.home)-Number(a[0]===state.home))
let specific=state.site?list.filter(a=>a[1]===state.site-1):list
return title('Place','Where can you learn?','Start with home. Allow travel to include other islands. Online only shows verified remote options in this sample.')+settings()+`<div class="grid two">${select('kind','Type of learning',['All settings','Campus','Community','Online'])}<label>Campus or site<select onchange="change('site',+this.value)"><option value="0">All matching places</option>${join(list,([s,i])=>`<option value="${i+1}" ${i+1===state.site?'selected':''}>${siteLabel(s)}</option>`)}</select></label></div><p role="status">${specific.length} record${specific.length===1?'':'s'} · ${state.travel===2?'Only verified online options are included.':specific.some(([s])=>s[0]===state.home)?'Check local transportation and intake.':'No matching home-island site in this sample. Other options may exist.'}</p>
<div class="grid">${join(specific,([s,i])=>`<article class="box">${tag(s[0]===-1?'Online · Registration required':where(s)+' / '+s[2])}<h3>${s[1]}</h3><p>${s[3]} ${link(s[4])}</p>${s[0]>=0&&s[0]!==state.home?'<p>Inter-island access to check</p>':''}${btn('Explore · '+goals[s[6]][0]+' →','choose('+s[6]+')')}</article>`)}</div>
<h2>Try a learner scenario</h2><div class="row">${tests()}</div>`}
const tests=()=>btn('Farm on Maui','scenario(0,0,0)')+btn('School meals on Oʻahu','scenario(1,1,0)')+btn('Limu from Kauaʻi','scenario(2,2,0)')
const future=()=>select('g','I want to…',goals.map(g=>g[0]))
const routes=['Stay local','Formal study','Work + study']
function options(){
let g=goals[state.g],p=programs[g[7]],h=state.home,home=islands[h],remote=state.travel===2,away=h!==p[0],camp=p[1]+' · '+islands[p[0]]
let s=sites.find(s=>s[0]===h&&s[5].split(' ').includes(g[6])&&s[2]==='Community')||sites.find(s=>s[0]===h&&s[5].split(' ').includes(g[6]))
let intro=g[6]==='farm',limu=g[6]==='limu',start=intro?'Register for '+link('farm','GoFarm AgCurious'):limu?'Read '+link('limu','KUA’s gathering history')+' and request a local introduction':g[6]==='school'?'Review the '+link('school','school meals project')+' and ask a local food provider about shadowing':g[6]==='policy'?'Read the '+link('scfs','food policy curriculum')+' and identify a local decision to follow':'Ask a local stewardship group about observation or a supervised project'
let barrier=remote?'Online completion unverified. Check any required site or lab attendance.':away?(state.travel===0?'Outside your travel limit unless remote study and local practice are approved.':'Budget travel or relocation if attendance is required.'):'Same island. Confirm commute, meeting times and delivery.'
if(remote&&!intro)start='Request an online conversation first. '+start
let practice=s&&!remote?s[3]+' '+link(s[4],s[1]):remote?'No remote fieldwork confirmed. Ask whether a remote project is possible.':'No specific host confirmed on '+home+'. Ask a community organization for a referral.'
let course=link(p[6],p[4]),time=p[3]+(p[5]==='ba'?' '+link('field','Hours'):' '+link(p[5],'Program'))
return [
[remote?'Online from '+home:home+' · minimize travel',start+'.',intro?'AgCurious is free, online and two hours. Later steps unknown.':s?.[4]==='pond'&&!remote?'Community workdays run 8:30 am–noon. RSVP required.':'Ask about volunteer or observation hours.','No award assumed',practice,'Designed to limit expenses. Savings unverified. '+g[5],intro?start+'. Ask about fees for later training.':start+'. Ask about access and fees.'],
[camp,course,time,link(p[5],p[2]),p[5]==='ba'?'Propose a faculty-approved '+link('field','farm practicum')+'.':p[5]==='wind'?'Cultivation lab and capstone. Confirm site.':'Ask how to use field training for a crop trial.',barrier+' '+p[7],'Ask '+p[1]+' for prerequisites, a term schedule and total fees. '+p[7]],
[(remote?'Online requested from ':'')+home+' + '+camp,'Pair shifts or mentoring with '+course, intro&&!remote?'Optional '+link('farm','AgXposure')+' runs five weeks with a weeknight online and Saturdays. Competitive entry. Add class time.':'Negotiate shift and course hours before enrolling.','Individual course credit subject to enrollment. No degree assumed.',practice+' Seek feedback on a work sample.',barrier+' No mentor, wages or credit for work confirmed.','Ask a prospective host on '+home+' and '+p[1]+' whether shifts can fit the class.']]
}

const labels=['Geography','Learning opportunity','Time or study load','Credential target','Practice & partners','Barriers','First action']
function destination(){
let g=goals[state.g],w=state.work,related=sites.filter(s=>s[0]===w&&s[5].split(' ').includes(g[6]))
return '<aside class="soft"><b>Work connections to check · '+islands[w]+'</b><p>'+(related.length?related.map(s=>link(s[4],s[1])).join(' · ')+'. Ask about local practice and contacts. Employment is unverified.':'No matching employer or host in this sample. Ask a local practitioner who supervises this work before committing to study.')+'</p></aside>'
}
function plan(){
let g=goals[state.g],o=options()[state.r]
return title('Plan backward','What would it take?','Choose a future, then trace the skills and experiences that could support it.')+future()+settings()+`<div class="row">${join(routes,(r,i)=>btn(r,"change('r',"+i+")",'',i===state.r))}</div>
${tag('Proposed route · '+routes[state.r])}
${step('Possible role on '+islands[state.work],g[1])}
${step('Capabilities to develop',g[3]+'.')}
${step('A project to try',g[4])}
${step('Where to seek practice',o[0]+' · '+o[4])}
${step('Learning and credentials',o[1]+'<br>'+o[3]+'<br>'+o[2])}
${step('Check before committing',o[5]+(state.r?' '+g[5]:''))}
<div class="soft"><h3>Start here</h3>${o[6]}</div>
${disclaimer}${destination()}<div class="row">${go(3,'Compare all three →') }${go(4,'Follow Life Ways →','')}${go(5,'Check evidence','flat')}</div>
<h2>Related histories</h2><div class="row">${join(g[8].split(''),i=>btn(people[i][0]+' ↗','profile('+i+')'))}</div>`}
const disclaimer='<small>These are planning scenarios. Full duration, total cost, aid, transfer credit and employment outcomes are unknown. A source supports the linked step only.</small>'
function compare(){
let o=options()
return title('Compare','Three ways to start','Each option works toward the same goal. Look for the first step that depends on travel, permission or money.')+future()+settings()+select('factor','Compare by',['All factors',...labels])+disclaimer+`<div class="grid">${join(o,(a,i)=>`<article class="box t${i}">${tag('Scenario '+['A','B','C'][i])}<h3>${routes[i]}</h3>${join(a,(v,j)=>state.factor&&state.factor!==j+1?'':`<p><b>${labels[j]}</b>${v}</p>`)}${btn('Use this route →',"state.r="+i+";move(2)",'primary')}</article>`)}</div>${go(4,'Compare with real lives →')}`}
function profile(i){state.p=[i];move(4)}
function life(){
let g=goals[state.g],a=state.p.length?state.p:g[8].split('').map(Number),o=options()[state.r]
return title('Life Ways','How did they get here?','Compare published accounts with your plan. Dates can overlap. Shared subjects are editorial connections, with no implied mentorship or personal motivation.')+future()+`<div class="row">${join(people,(p,i)=>btn(p[0],"state.p=["+a.join(',')+"];toggle('p',"+i+")",'',a.includes(i)))}</div><small>Suggested profiles follow your goal. Deselecting the last profile restores suggestions.</small>
<div class="soft">${tag('Your scenario · '+routes[state.r])}<h3>${g[1]} · ${islands[state.work]}</h3><p>${g[4]} ${o[6]}</p>${go(2,'Edit plan','')} ${go(3,'Compare routes','flat')}</div>
<div class="grid two">${join(a,i=>{let [name,topic,d,events]=people[i];return `<article class="box">${tag(topic)}<h3>${name}</h3><p>${g[8].includes(i)?'Related to your goal':'A different field to compare'} · Published history</p><div>${join(events,([t,s,u])=>step(t,s+' '+link(u)))}</div><p><b>Consider for your plan</b>${['Who could help move a recipe from a restaurant into a public kitchen?','Could field teaching and research fit together in your week?','Where could you connect evidence from a farm to a policy decision?','Who might help you try one semester or find work during study?'][i]}</p>${btn('Try a related goal →','choose('+d+')')}</article>`})}</div>`}
function evidence(){
let filters=['All','documented','reported','historical'],list=edges.filter(e=>!state.e||e.status===filters[state.e])
return title('Evidence','What connects these places?','The original network sample keeps a separate source for each relationship. Documented means a source describes the connection. Reported links need confirmation. Historical agreements may have expired.')+
`<p class="hint">The explorer adds hypothetical routes and selected public biographies. Course availability, admission, placement and present roles need direct confirmation. Missing records indicate gaps in this sample.</p>
<details><summary>Research checks and three test journeys</summary><p>December 2026 · Static snapshot of 25 entities and 23 links. Profile milestones link to public records. No private interview notes are included. Time figures refer to individual components.</p>
<p>Try finding a local farming introduction on Maui. On Oʻahu, distinguish a school kitchen collaboration from an internship. On Kauaʻi, check whether the Windward lab fits a stay-local plan. Record the first unanswered question in each journey.</p><div class="row">${tests()}</div></details>
${select('e','Relationship status',filters)}<h2>${list.length} connections</h2>${join(list,e=>`<div class="rule">${tag(e.status+' · '+e.type)}<div class="line"><b>${node(e.source)} → ${node(e.target)}</b>${e.label} ${link(e.url)}</div></div>`)}`}
function render(top){
let active=document.activeElement,idx=[...main.querySelectorAll('select,button')].indexOf(active)
nav.innerHTML=join(pages.slice(0,5),(s,i)=>`<a href="#${i}" ${tab===i?'aria-current="page"':''}>${s}</a>`)
main.innerHTML=[passion,place,plan,compare,life,evidence][tab]()
document.title=pages[tab]+' · ʻAuwai | Hawaiʻi food pathways'
if(top){if(location.hash!=='#'+tab)history.pushState(null,'','#'+tab);main.focus({preventScroll:true});scrollTo(0,0)}
else if(idx>=0)main.querySelectorAll('select,button')[idx]?.focus({preventScroll:true})
}
function start(){tab=/^#[0-5]$/.test(location.hash)?+location.hash.slice(1):0;render(true)}
state=init()
window.onhashchange=start
start()

