
const $=id=>document.getElementById(id),f=n=>+n.toFixed(3),sq=Math.sqrt,sin=a=>Math.sin(a*Math.PI/180),cos=a=>sin(90-a)
const groups=['Tracks','Pendulum','Loop','Friction','Springs','Work & time','Motors'],sets=[[1,3],[2],[4],[5,6,7],[8,9,10],[11,12],[13,14]]
const cases=[null,
['Curved track','A 2 kg particle starts from rest at A. Find its speed at B on the smooth track.',['Height A (m)',12,9,20,1],['Height B (m)',4,0,8,1]],
['Pendulum','A 2 kg bob on a 1 m cord swings from rest. How high above B was it released?',['Speed at B (m/s)',2,1,4.4,.1]],
['Smooth incline','A 1 kg block slides from rest to the bottom. Find its final speed.',['Vertical drop (m)',6,1,15,.5]],
['Inside a loop','A particle slides from rest at A. Find its speeds at B, C and D on a smooth loop of radius 1 m.',['Release height (m)',5,2.5,8,.1]],
['Smooth or rough?','A 2 kg block travels down a 30 m ramp with a vertical drop of 20 m. Compare its final speeds.',['Initial speed (m/s)',5,0,10,.5],['Friction (N)',2,0,12,.5]],
['Stopping distance','A 3 kg block starts from rest on a smooth ramp. How far does it slide on the rough horizontal section?',['Drop (m)',.6,.1,2,.1],['μₖ on flat',.3,.1,.8,.05]],
['Rough incline','A 3 kg block slides from rest down a rough 30° ramp onto a smooth floor. Find its speed at C.',['Drop (m)',.5,.1,2,.1],['μₖ on ramp',.3,.05,.55,.05]],
['Spring on a ramp','A 2 kg block slides from rest down a smooth 30° ramp. Find the gap d before spring contact.',['Compression x (cm)',10,5,20,1],['k (N/m)',1000,500,1500,50]],
['Vertical spring','A 2 kg block falls from rest onto a spring of natural length L = 0.50 m. Find the initial gap d. Ignore drag.',['Compression x (cm)',20,10,35,1],['k (N/m)',1000,500,1500,50]],
['Rough ramp to spring','A 10 kg block starts from rest 2 m above the floor. Only the 30° ramp is rough. Find the constant friction force.',['Compression x (cm)',15,5,50,1],['k (N/m)',500,200,1000,50]],
['Average power','A machine performs work W over a time interval. Find its average power.',['Work (J)',500,100,1200,50],['Time (s)',10,1,30,1]],
['Motor energy','A motor draws constant electrical power. Find its energy consumption in joules.',['Power (W)',600,100,1500,50],['Time (h)',2,.5,6,.5]],
['Vertical lift','A motor lifts a 40 kg load vertically at constant speed. Find its speed using the mechanical output power.',['Power (W)',800,100,1600,50]],
['Inclined lift','A motor pulls a 100 kg load parallel to a smooth incline at constant speed. Find its speed.',['Power (W)',746,100,1500,1],['Angle (°)',40,10,80,1]]]
let n=1
function openTracks(){location.href='lab_01.html'}
function openPendulum(){location.href='lab_02.html'}
function openLoop(){location.href='lab_03.html'}
function openFriction(){location.href='lab_04.html'}
function openSprings(){location.href='lab_05.html'}
function openPower(){location.href='lab_06.html'}
function openMotors(){location.href='lab_07.html'}
function nav(g){$('tabs').innerHTML=[...groups,'Practice quiz'].map((s,i)=>'<button class="'+(g==i?'on':'')+'" onclick="'+(i===0?'openTracks()':i===1?'openPendulum()':i===2?'openLoop()':i===3?'openFriction()':i===4?'openSprings()':i===5?'openPower()':i===6?'openMotors()':i==7?'quiz()':'lab('+sets[i][0]+')')+'">'+(i<7?i+1+' · ':'')+s+'</button>').join('')}
function lab(i){window.scrollTo(0,0);n=i;let g=sets.findIndex(s=>s.includes(i)),[title,q,...controls]=cases[i];nav(g)
$('app').innerHTML=`<nav>${sets[g].map(j=>'<button class="'+(j==i?'on':'')+'" onclick="lab('+j+')">Ex. '+j+' · '+cases[j][0]+'</button>').join('')}</nav><div class=grid><article><b>Example ${i} of 14</b><h2>${title}</h2><p>${q}</p><div id=fig></div>${controls.map(([l,v,min,max,step],j)=>`<label>${l}<output id=o${j}></output><input aria-label="${l}" id=v${j} type=range min=${min} max=${max} step=${step} value=${v} oninput="update()"></label>`).join('')}<button onclick="lab(n)">Reset to slides</button></article><article><b>Predict before calculating</b><p id=hint></p><details id=sol><summary>Show result & worked solution</summary><div id=steps></div></details><hr style="border:1px solid #f4ece3"><button onclick="n===14?quiz():lab(n+1)">${i==14?'Practice quiz':'Next example'} →</button></article></div>`;update()}
function path(d,c='#553244'){return '<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="3"/>'}
function txt(x,y,t){return `<text x="${x}" y="${y}" text-anchor="middle" fill="#492636">${t}</text>`}
function dot(x,y){return `<circle cx="${x}" cy="${y}" r="8" fill="#bd5023"/>`}
function spring(x,y,h){return path('M'+x+' '+y+Array.from({length:16},(_,i)=>' l'+(i%2? -18:18)+' '+h/16).join(' '),'#167569')}
function figure(i,a,b){
let d='',Y=158
if(i==9){let y=90+120*a/100;d=path('M50 150H310 M80 30V90 M74 30H86 M74 90H86 M80 90V'+y+' M74 '+y+'h12 M194 90V150 M188 90h12 M188 150h12')+spring(118,90,60)+spring(253,y,150-y)+path('M90 90H300','#d39e76')+txt(62,64,'d')+txt(62,(90+y)/2+5,'x')+txt(177,126,'L')+txt(136,25,'▰  2 kg')+txt(265,y-5,'▰')+txt(128,174,'Release')+txt(263,174,'Max. compression')}
else if(i==2){let r=118,h=a*a/20*r,x=125+sq(2*r*h-h*h);d=path('M125 140V22L'+x+' '+(140-h))+dot(x,140-h)+dot(125,140)+txt(110,160,'B')+txt(x+12,130-h,'A')+path('M265 140v-'+h,'#197268')+txt(280,143-h/2,'h')}
else if(i==4)d=path('M32 32Q83 150 188 150a48 48 0 1 1 .1 0')+dot(32,32)+txt(65,25,'A · '+a+' m')+txt(186,170,'B')+txt(251,105,'C')+txt(188,42,'D')+txt(188,107,'1 m')
else if(i==11||i==12){let v=i==11?a/b:a*b*3600,max=i==11?1200:32400000;d=txt(170,49,i==11?'Work per second':'Energy consumed')+path('M30  ninetyH310'.replace(' ninety','90'),'#dcc9ad')+`<rect x="30" y="80" height="20" rx="5" width="${280*v/max}" fill="#197268"/>`+txt(170,137,i==11?'0 – 1200 W':'0 – 32.4 MJ')}
else if(i==13)d=path('M100 22H240 M170 22V129 M205 115V55l-6 9m6-9l6 9')+dot(170,129)+txt(170,156,'40 kg')+txt(235,83,'v')
else {let z=i==14?155-125*sin(b):40,end=i==14?50+125*cos(b):215;d=path(i==1?'M50 40Q80 135 290 135':`M50 ${z}L${end} 155H323`,[7,10].includes(i)?'#b65029':'#553244')+dot(50,z)+txt(49,z-14,i==14?'↑':'A')+txt(i==1?289:end,i==1?123:174,'B')
if(i==1)d+=txt(104,36,a+' m')+txt(284,162,b+' m')
if(i==3||i==5||i==6||i==7||i==10)d+=txt(47,120,(i==5?20:i==10?2:a)+' m')
if(i==6||i==7||i==10)d+=path('M215 155H323',i==6?'#b65029':'#167569')+txt(273,133,i==6?'rough':'smooth')+txt(317,174,'C')
if(i==8)d+=txt(110,62,'d')+path('M149 109l12 -5 -4 15 14 -6 -5 14 15 -6 -4 14 13 -6 0 9','#167569')+txt(214,111,'x = '+a+' cm')
if(i==10)d+='<g transform="translate(320 139) rotate(90)">'+spring(0,0,56)+'</g>'
if(i==14)d+=txt(255,130,b+'° incline')
}
return '<svg viewBox="0 0 340 184" role="img" aria-label="'+cases[i][0]+'">'+d+'</svg>'}
function update(){let [a,b]=cases[n].slice(2).map((_,j)=>+($('o'+j).value=$('v'+j).value));$('fig').innerHTML=figure(n,a,b)
function show(h,r,...s){$('hint').innerText=h;$('steps').innerHTML='<div class=answer>'+r+'</div>'+s.map((t,i)=>'<div class=step><b>'+(i+1)+'. </b>'+t+'</div>').join('')}
let x=a/100,u=b*x*x/2
if(n==1||n==3){let h=a-(b||0);show('Would doubling the mass change the final speed?',f(sq(20*h))+' m/s','mghₐ = ½mvᵦ² + mghᵦ','Δh = '+a+' − '+(b||0)+' = '+h+' m','Cancel m. The speed is independent of mass.','vᵦ = √(2gΔh) = √'+20*h+' m/s')}
if(n==2)show('If the speed doubles, by what factor does the height change?',f(a*a/20)+' m','mgh = ½mvᵦ²','h = vᵦ²/(2g)','h = '+a+'²/20 m. Doubling v requires four times the height.')
if(n==4)show('Which point after release has the smallest speed?','B · '+f(sq(20*a))+' m/s<br>C · '+f(sq(20*(a-1)))+' m/s<br>D · '+f(sq(20*(a-2)))+' m/s','vₐ = 0. Choose B as zero height.','v = √[2g(hₐ − h)]','B, C and D are at 0, 1 and 2 m respectively. D is slowest.','Contact at D requires vᴅ² ≥ gR. This holds for hₐ ≥ 2.5R.')
if(n==5)show('Does the friction force act over 20 m or 30 m?','Smooth · '+f(sq(a*a+400))+' m/s<br>Rough · '+f(sq(a*a+400-30*b))+' m/s','Kₐ + mgh = '+(a*a+400)+' J','Smooth ramp → Kᵦ = Kₐ + mgh','Rough ramp → Wfr = −fₖs = −'+f(30*b)+' J over the 30 m path','Kᵦ = '+f(a*a+400-30*b)+' J','vᵦ = √(2Kᵦ/m)')
if(n==6)show('Will increasing μₖ shorten the stopping distance?',f(a/b)+' m','Kᵦ = mgh = '+f(30*a)+' J','0 − Kᵦ = −μₖmgd','d = h/μₖ = '+a+'/'+b+' m. More friction shortens the slide.')
if(n==7)show('Does the speed change between B and C?',f(sq(20*a*(1-b*sq(3))))+' m/s','s = h/sin 30° = '+f(2*a)+' m','fₖ = μₖmg cos 30° = '+f(b*30*cos(30))+' N','Kᵦ = mgh − fₖs = '+f(30*a*(1-b*sq(3)))+' J','vᵦ = √(2Kᵦ/m). The smooth floor gives vᴄ = vᵦ.')
if(n==8||n==9){let t=n==8?10:20;show('How much farther does the block travel after touching the spring?','d = '+f(u/t-x)+' m','x = '+a+' cm = '+x+' m','At both endpoints v = 0. Choose the final position as zero gravitational potential.','mgh = ½kx² = '+f(u)+' J',n==8?'h = (d + x) sin 30°':'h = (L + d) − (L − x) = d + x. The natural length cancels.',t+'(d + '+x+') = '+f(u),'d = '+f(u)+'/'+t+' − '+x+' m')}
if(n==10)show('Which part of the path contributes to frictional work?',f((200-u)/4)+' N','s = 2/sin 30° = 4 m','x = '+x+' m. Spring energy = ½kx² = '+f(u)+' J','½kx² − mgh = −fₖs','fₖ = (200 − '+f(u)+')/4 N')
if(n==11)show('What happens if the same work takes twice as long?',f(a/b)+' W','Pavg = W/Δt','Pavg = '+a+' J / '+b+' s','1 W = 1 J/s. Twice the time halves the power.')
if(n==12)show('What unit of time gives energy in joules?',Math.round(a*b*3600).toLocaleString('en-US')+' J','Δt = '+b+' × 3600 = '+b*3600+' s','E = PΔt','E = '+a+' × '+b*3600+' J')
if(n>=13){let T=n==13?400:1000*sin(b);show('Can the motor deliver power when acceleration is zero?',f(a/T)+' m/s','Constant speed → net force along the path is zero.',n==13?'T = mg = 400 N':'T = mg sin '+b+'° = '+f(T)+' N','The motor works against gravity. P = Tv','v = P/T = '+a+' / '+f(T)+' m/s')}
}
const bank=[
['A smooth track drops from 12 m to 4 m. A particle starts from rest. What is its final speed?','12.65 m/s','15.49 m/s','8.94 m/s','8 m/s','v = √[20(12 − 4)] m/s.',1,12,4],
['Two blocks of different masses slide from rest through the same vertical drop without friction. Which is faster at the bottom?','Neither. Their speeds are equal.','The heavier block','The lighter block','It depends on the track length.','Mass cancels from mgh = ½mv².'],
['A pendulum reaches 2 m/s at its lowest point after release from rest. What was its vertical drop?','0.20 m','0.40 m','2 m','0.10 m','h = v²/(2g) = 4/20 m.',2,2],
['A particle starts from rest 5 m above B. The smooth loop has radius 1 m. What is its speed at D?','7.75 m/s','10 m/s','8.94 m/s','6.32 m/s','D is 2 m above B. The drop is 3 m, so v = √60 m/s.',4,5],
['A block slides 30 m down a ramp, dropping 20 m vertically. A constant 2 N friction force opposes it. What is the work of friction?','−60 J','−40 J','60 J','40 J','Use the distance along the ramp. W = −2 × 30 J.'],
['A block slides from rest down a smooth ramp of height 0.60 m. The flat floor has μₖ = 0.30. How far does it travel on the floor before stopping?','2 m','0.18 m','0.90 m','6 m','mgh = μₖmgd gives d = h/μₖ.',6,.6],
['A block slides down a rough 30° incline. Only gravity and the surface forces act. What is the normal force?','mg cos 30°','mg sin 30°','mg','μₖmg','The normal balances the perpendicular component of weight.'],
['A block slides a gap d along a smooth 30° incline and then compresses a spring by x along the incline. What is the total vertical drop?','(d + x) sin 30°','d sin 30°','d + x','(d − x) sin 30°','Both stages contribute to vertical displacement.',8,10],
['A 2 kg block falls from rest onto a vertical spring with k = 1000 N/m. Maximum compression is 20 cm. Find the initial gap d.','0.80 m','1.00 m','1.20 m','0.20 m','20(d + 0.20) = ½(1000)(0.20)². Hence d = 0.80 m.',9,20],
['At maximum compression of a vertical spring, what must be zero for the falling block at that instant?','Kinetic energy','Acceleration','Spring force','Elastic potential energy','The block momentarily stops. The net force can still be upward.'],
['A spring has k = 500 N/m and is compressed 15 cm. How much energy is stored?','5.625 J','11.25 J','37.5 J','56.25 J','½kx² = 250(0.15)² J.'],
['A machine does 500 J of work in 10 s. Find its average power.','50 W','5000 W','5 W','0.02 W','P = 500/10 W.'],
['A 600 W motor runs for 2 h. How much energy does it consume?','4.32 MJ','1.2 MJ','0.60 MJ','8.64 MJ','E = 600 × 7200 J = 4.32 MJ.'],
['A motor delivers 800 W to lift 40 kg vertically at constant speed. Find the speed.','2 m/s','20 m/s','0.5 m/s','8 m/s','v = P/(mg) = 800/400 m/s.'],
['A motor pulls a 100 kg block parallel to a smooth 40° incline at constant speed with 746 W of mechanical power. Find the speed.','1.16 m/s','0.746 m/s','0.974 m/s','7.46 m/s','v = 746/(1000 sin 40°) m/s.',14,746,40],
['A force acts perpendicular to the instantaneous velocity. What power does this force deliver?','0 W','Fv','−Fv','½Fv','P = Fv cos 90° = 0.']]
function shuffle(a){a=[...a];for(let i=a.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
let questions,pos,score,locked
function quiz(){nav(7);questions=shuffle([...shuffle(bank.slice(0,4)).slice(0,3),...shuffle(bank.slice(4,7)).slice(0,2),...shuffle(bank.slice(7,11)).slice(0,2),...shuffle(bank.slice(11)).slice(0,3)]);pos=score=0;ask()}
function ask(){window.scrollTo(0,0);locked=false;if(pos==10){$('app').innerHTML=`<article><h2>Score · ${score}/10</h2><p>Each attempt draws 10 distinct questions from 16.</p><button onclick="quiz()">New attempt</button></article>`;return}
let [q,r,s,t,u,e,i,a,b]=questions[pos];$('app').innerHTML=`<article style="max-width:680px;margin:auto"><b>Question ${pos+1} / 10　·　Score ${score}</b><p>${q}</p>${i?'<div style="max-width:360px;margin:auto">'+figure(i,a,b)+'</div>':''}${shuffle([r,s,t,u]).map(x=>'<button class=choice onclick="pick(this)">'+x+'</button>').join('')}<div id=feedback aria-live=polite></div></article>`}
function pick(btn){if(locked)return;locked=true;let q=questions[pos],ok=btn.innerText===q[1];if(ok)score++;document.querySelectorAll('.choice').forEach(el=>{el.disabled=true;if(el.innerText===q[1])el.classList.add('good');else if(el===btn)el.classList.add('bad')});$('feedback').innerHTML='<p><b>'+(ok?'Correct.':'Correct answer · '+q[1])+ '</b> '+q[5]+'</p><button onclick="pos++;ask()">'+(pos==9?'See score':'Next question')+' →</button>'}