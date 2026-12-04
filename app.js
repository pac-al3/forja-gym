'use strict';
(()=>{
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>Math.round(n).toLocaleString('es-ES');
const LV=['Principiante','Intermedio','Avanzado'];
const COL=['var(--red)','var(--blue)','var(--yel)','var(--grn)'];
// ejercicio: [nombre, patrón, equipos, músculo principal, secundarios, evitar si lesión, compuesto]
const EX=[
['Sentadilla con barra','sq','g','cuadriceps',['gluteos'],['rodilla','lumbar'],1],
['Prensa de piernas','sq','g','cuadriceps',['gluteos'],[],1],
['Sentadilla goblet','sq','gm','cuadriceps',['gluteos'],['lumbar'],1],
['Sentadilla a banco (box squat)','sq','gmc','cuadriceps',['gluteos'],[],1],
['Sentadilla con peso corporal','sq','c','cuadriceps',['gluteos'],[],1],
['Sentadilla búlgara','sq2','gmc','cuadriceps',['gluteos'],['rodilla'],1],
['Zancadas hacia atrás','sq2','gmc','cuadriceps',['gluteos'],[],1],
['Step-up a banco','sq2','gmc','cuadriceps',['gluteos'],[],1],
['Peso muerto rumano','hg','gm','isquios',['gluteos','espalda'],['lumbar'],1],
['Peso muerto convencional','hg','g','isquios',['gluteos','espalda'],['lumbar'],1],
['Hip thrust','hg','gm','gluteos',['isquios'],[],1],
['Puente de glúteo a una pierna','hg','c','gluteos',['isquios'],[],1],
['Peso muerto rumano a una pierna','hg','mc','isquios',['gluteos'],[],1],
['Press banca con barra','hp','g','pecho',['triceps','hombros'],['hombro'],1],
['Press banca con mancuernas','hp','gm','pecho',['triceps','hombros'],[],1],
['Press de pecho en máquina','hp','g','pecho',['triceps'],[],1],
['Flexiones','hp','mc','pecho',['triceps','hombros'],['muneca'],1],
['Flexiones con agarre en mancuernas','hp','m','pecho',['triceps'],[],1],
['Flexiones con puños o agarres neutros','hp','c','pecho',['triceps','hombros'],[],1],
['Press de hombro con mochila o garrafas','vp','c','hombros',['triceps'],['hombro'],1],
['Press militar con barra','vp','g','hombros',['triceps'],['hombro','lumbar'],1],
['Press de hombro con mancuernas sentado','vp','gm','hombros',['triceps'],['hombro'],1],
['Press landmine a una mano','vp','g','hombros',['pecho','triceps'],[],1],
['Flexiones en pica','vp','c','hombros',['triceps'],['hombro','muneca'],1],
['Press Arnold','vp','m','hombros',['triceps'],['hombro'],1],
['Remo con barra','hpl','g','espalda',['biceps'],['lumbar'],1],
['Remo en polea baja','hpl','g','espalda',['biceps'],[],1],
['Remo con mancuerna a una mano','hpl','gm','espalda',['biceps'],[],1],
['Remo invertido bajo mesa','hpl','c','espalda',['biceps'],[],1],
['Dominadas','vpl','gc','espalda',['biceps'],[],1],
['Jalón al pecho','vpl','g','espalda',['biceps'],[],1],
['Pullover con mancuerna','vpl','m','espalda',['pecho'],['hombro'],0],
['Dominadas negativas','vpl','c','espalda',['biceps'],[],1],
['Aperturas en polea','chest','g','pecho',[],[],0],
['Aperturas con mancuernas','chest','m','pecho',[],['hombro'],0],
['Flexiones con pausa abajo','chest','c','pecho',['triceps'],['muneca'],0],
['Elevaciones laterales','lat','gm','hombros',[],[],0],
['Face pull en polea','lat','g','hombros',['espalda'],[],0],
['Pájaros con mancuernas','lat','m','hombros',['espalda'],[],0],
['Elevaciones en Y boca abajo','lat','c','hombros',['espalda'],[],0],
['Curl con barra Z','bi','g','biceps',[],['muneca'],0],
['Curl con mancuernas','bi','gm','biceps',[],[],0],
['Curl martillo','bi','gm','biceps',[],[],0],
['Curl con mochila cargada','bi','c','biceps',[],[],0],
['Extensión de tríceps en polea','tri','g','triceps',[],[],0],
['Press francés con mancuernas','tri','m','triceps',[],['muneca'],0],
['Extensión de tríceps sobre la cabeza','tri','gm','triceps',[],['hombro'],0],
['Fondos en banco','tri','c','triceps',['pecho'],['hombro'],0],
['Flexiones diamante','tri','c','triceps',['pecho'],['muneca'],0],
['Extensión de cuádriceps','quad','g','cuadriceps',[],['rodilla'],0],
['Sentadilla con pausa','quad','mc','cuadriceps',['gluteos'],['rodilla'],0],
['Spanish squat con goma','quad','gc','cuadriceps',[],[],0],
['Curl femoral en máquina','ham','g','isquios',[],[],0],
['Curl nórdico asistido','ham','mc','isquios',[],[],0],
['Patada de glúteo en polea','glute','g','gluteos',[],[],0],
['Abducción de cadera','glute','gmc','gluteos',[],[],0],
['Hip thrust a una pierna','glute','mc','gluteos',['isquios'],[],0],
['Plancha frontal','core','gmc','core',[],[],0],
['Pallof press','core','g','core',[],[],0],
['Dead bug','core','mc','core',[],[],0],
['Elevaciones de piernas colgado','core','g','core',[],['hombro'],0],
['Plancha lateral','core','gmc','core',[],[],0],
['Elevación de gemelos','calf','gmc','gemelos',[],[],0]];
const DAY={
 fbA:['Cuerpo completo A',['sq','hp','hpl','hg','vp','core','lat','bi']],
 fbB:['Cuerpo completo B',['hg','vpl','vp','sq2','hp','core','tri','calf']],
 fbC:['Cuerpo completo C',['sq','vp','vpl','hg','hp','core','bi','tri']],
 torA:['Torso A',['hp','hpl','vp','vpl','lat','bi','tri','chest']],
 torB:['Torso B',['vp','vpl','hp','hpl','chest','lat','tri','bi']],
 pieA:['Pierna A',['sq','hg','quad','ham','calf','core','glute']],
 pieB:['Pierna B',['hg','sq2','glute','quad','ham','core','calf']],
 emp:['Empuje',['hp','vp','chest','lat','tri','core']],
 tir:['Tirón',['vpl','hpl','hg','lat','bi','core']],
 pie:['Pierna',['sq','hg','quad','ham','glute','calf']]};
const SPLIT={2:['fbA','fbB'],3:['fbA','fbB','fbC'],4:['torA','pieA','torB','pieB'],5:['torA','pieA','emp','tir','pieB'],6:['emp','tir','pie','emp','tir','pie']};
const SNAME={2:'Cuerpo completo ×2',3:'Cuerpo completo ×3',4:'Torso / Pierna',5:'Torso / Pierna / Empuje / Tirón',6:'Empuje / Tirón / Pierna ×2'};
const DAYS_AT={2:[0,3],3:[0,2,4],4:[0,1,3,4],5:[0,1,2,4,5],6:[0,1,2,3,4,5]};
const WD=['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'];
const ZONE={pecho:['chest'],espalda:['hpl'],hombros:['lat'],brazos:['bi','tri'],piernas:['quad'],gluteos:['glute'],abdomen:['core']};
const ZMUS={pecho:['pecho'],espalda:['espalda'],hombros:['hombros'],brazos:['biceps','triceps'],piernas:['cuadriceps','isquios'],gluteos:['gluteos'],abdomen:['core']};
const FITS={fb:Object.keys(ZONE),tor:['pecho','espalda','hombros','brazos','abdomen'],pie:['piernas','gluteos','abdomen'],emp:['pecho','hombros','brazos'],tir:['espalda','brazos']};
const MUS=[['pecho','Pecho'],['espalda','Espalda'],['hombros','Hombros'],['biceps','Bíceps'],['triceps','Tríceps'],['cuadriceps','Cuádriceps'],['isquios','Isquios'],['gluteos','Glúteos'],['core','Core'],['gemelos','Gemelos']];
const OBJN={musculo:'Ganar músculo',grasa:'Perder grasa',fuerza:'Ganar fuerza',salud:'Estar en forma',resistencia:'Resistencia'};

function readForm(){
  const v=id=>$(id).value;
  return {nombre:v('nombre').trim(),sexo:v('sexo'),edad:+v('edad'),peso:+v('peso'),altura:+v('altura'),meses:+v('meses'),dom:+v('dom'),sq1:+v('sq1')||0,
    obj:(document.querySelector('input[name=obj]:checked')||{}).value||'musculo',
    zonas:[...document.querySelectorAll('#zonas input:checked')].map(i=>i.value),
    dias:+v('dias'),min:+v('min'),equipo:v('equipo'),les:[...document.querySelectorAll('#les input:checked')].map(i=>i.value)};
}
function fillForm(p){
  for(const k of ['nombre','sexo','edad','peso','altura','meses','dom','dias','min','equipo'])if(p[k]!=null)$(k).value=p[k];
  $('sq1').value=p.sq1||'';
  document.querySelectorAll('input[name=obj]').forEach(i=>i.checked=i.value===p.obj);
  document.querySelectorAll('#zonas input').forEach(i=>i.checked=(p.zonas||[]).includes(i.value));
  document.querySelectorAll('#les input').forEach(i=>i.checked=(p.les||[]).includes(i.value));
}
function level(p){
  const why=[];const sc=[];
  sc.push(p.meses<6?0:p.meses<24?1:2);
  why.push(p.meses===0?'Empiezas desde cero':p.meses<6?'Llevas menos de 6 meses':p.meses<24?'Llevas entre 6 meses y 2 años':'Llevas más de 2 años');
  if(p.equipo!=='m'||p.dom>0){sc.push(p.dom===0?0:p.dom<8?1:2);why.push(p.dom===0?'Aún no haces dominadas':p.dom<8?'Haces algunas dominadas':'Haces 8 o más dominadas');}
  if(p.sq1>0&&p.peso>0){const r=p.sq1/p.peso;sc.push(r<1?0:r<1.6?1:2);why.push('Sentadilla de '+r.toFixed(1).replace('.',',')+'× tu peso');}
  let l=Math.round(sc.reduce((a,b)=>a+b,0)/sc.length);
  if(p.meses<6)l=Math.min(l,0); else if(p.meses<24)l=Math.min(l,1);
  return {l,why};
}
function body(p){
  const h=p.altura/100,imc=p.peso/(h*h);
  const bmr=10*p.peso+6.25*p.altura-5*p.edad+(p.sexo==='h'?5:-161);
  const tdee=bmr*(1.25+0.06*p.dias);
  const adj={grasa:-0.17,musculo:0.08,fuerza:0.05}[p.obj]||0;
  const prot=(p.obj==='grasa'||p.obj==='musculo'?2:1.6)*p.peso;
  return {imc,kcal:Math.round(tdee*(1+adj)/50)*50,prot:Math.round(prot/5)*5};
}
function dose(obj,l,comp){
  const R={
    fuerza:comp?['4','3–5','2–3 min']:['3','8–10','90 s'],
    musculo:comp?['3','6–10','2 min']:['3','10–15','60–90 s'],
    grasa:comp?['3','8–12','90 s']:['3','12–15','45–60 s'],
    salud:comp?['3','8–12','90 s']:['2','12–15','60 s'],
    resistencia:comp?['3','12–15','45 s']:['2','15–20','30 s']}[obj];
  let s=+R[0];if(l===0&&!comp)s=Math.max(2,s-1);if(l===2&&comp&&obj!=='salud')s+=1;
  return {s,reps:R[1],rest:R[2]};
}
function build(p){
  const {l}=level(p);const keys=SPLIT[p.dias];const maxN={45:5,60:6,75:7,90:8}[p.min]+(p.obj==='resistencia'?1:0);
  const rir=['2–3','1–2','0–2'][l];
  const days=keys.map((k,di)=>{
    const [name,pats0]=DAY[k];const type=k.replace(/[A-C]$/,'').replace(/^fb.*/,'fb').replace(/^tor.*/,'tor').replace(/^pie.*/,'pie');
    let pats=[...pats0];
    for(const z of p.zonas)if((FITS[type]||[]).includes(z))for(const zp of ZONE[z])if(!pats.slice(0,maxN).includes(zp))pats.splice(Math.min(3,pats.length),0,zp);
    const pri=new Set(p.zonas.flatMap(z=>ZMUS[z]));
    const used=new Set();const out=[];
    for(const pt of pats){
      if(out.length>=maxN)break;
      const opts=EX.filter(e=>e[1]===pt&&e[2].includes(p.equipo)&&!e[5].some(x=>p.les.includes(x))&&!used.has(e[0]));
      if(!opts.length)continue;
      const e=opts[(di+(p.les.length?0:l)+((state.swap||{})[di+'-'+pt]||0))%opts.length];used.add(e[0]);
      const d=dose(p.obj,l,e[6]);if(pri.has(e[3]))d.s+=1;
      out.push({pt,alt:opts.length>1,n:e[0],m:e[3],sec:e[4],s:d.s,reps:d.reps,rest:d.rest,pri:pri.has(e[3])});
    }
    let fin='';
    if(p.obj==='grasa')fin='Final: 10–15 min de intervalos (bici, remo o cuesta) 30 s fuerte / 60 s suave.';
    else if(p.obj==='resistencia')fin='Haz los accesorios en superseries (A1/A2) y termina con 15 min de cardio continuo moderado.';
    else if(p.obj==='salud')fin='Termina con 10 min de cardio suave y 5 min de movilidad de cadera y hombros.';
    return {name,type,ex:out,fin};
  });
  return {days,rir,l};
}
function volume(plan){
  const v={};MUS.forEach(m=>v[m[0]]=0);
  plan.days.forEach(d=>d.ex.forEach(e=>{v[e.m]+=e.s;e.sec.forEach(s=>v[s]+=e.s*0.5)}));
  return v;
}
function target(obj,l){
  if(obj==='musculo')return [[6,10],[10,16],[12,20]][l];
  if(obj==='fuerza')return [[5,9],[8,14],[10,16]][l];
  return [[4,8],[6,12],[8,14]][l];
}
function preview(){
  const p=readForm();if(!(p.peso>0&&p.altura>0&&p.edad>0))return;
  const {l,why}=level(p),b=body(p);
  $('cName').textContent=p.nombre?'Ficha de '+p.nombre:'Tu ficha';
  $('cLvl').textContent=LV[l];
  $('cWhy').innerHTML=why.map(w=>'<li>'+esc(w)+'</li>').join('');
  $('cImc').textContent=b.imc.toFixed(1).replace('.',',');
  $('cKcal').textContent=fmt(b.kcal);
  $('cProt').textContent=b.prot+' g';
  $('cG').style.left='calc('+Math.max(0,Math.min(100,(b.imc-16)/(35-16)*100))+'% - 2px)';
  $('cSplit').innerHTML=SPLIT[p.dias].map((k,i)=>'<span style="background:'+COL[i%4]+'">'+esc(DAY[k][0])+'</span>').join('');
}


let state={profile:null,done:{},swap:{},log:{}};
const KEY='entrenador-v1';
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}}
function today(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
const fkg=n=>String(n).replace('.',',');
function fdate(s){const [y,m,d]=s.split('-');return d+'/'+m}
function render(){
  const p=state.profile;if(!p){$('vForm').hidden=false;$('vPlan').hidden=true;return;}
  $('vForm').hidden=true;$('vPlan').hidden=false;
  const plan=build(p),b=body(p);
  $('title').textContent=p.nombre?'Rutina de '+p.nombre:'Tu rutina';
  $('lead').textContent=SNAME[p.dias]+' · '+OBJN[p.obj]+' · nivel '+LV[plan.l].toLowerCase()+' · '+p.min+' min por sesión';
  const at=DAYS_AT[p.dias];
  $('week').innerHTML=WD.map((w,i)=>{const di=at.indexOf(i);return di<0?'<div>'+w+'<small>Descanso</small></div>':'<div class="on" style="background:'+COL[di%4]+'">'+w+'<small>'+esc(plan.days[di].name)+'</small></div>'}).join('');
  const doneN=plan.days.filter((d,i)=>state.done[i]).length;
  $('stats').innerHTML=[[LV[plan.l],'tu nivel'],[doneN+' / '+plan.days.length,'sesiones hechas esta semana'],[fmt(b.kcal),'kcal al día aprox.'],[b.prot+' g','proteína al día'],['RIR '+plan.rir,'reps en recámara por serie']].map(s=>'<div><b>'+esc(s[0])+'</b><small>'+s[1]+'</small></div>').join('');
  $('days').innerHTML=plan.days.map((d,i)=>'<article class="day'+(state.done[i]?' done':'')+'"><div class="dh" style="background:'+COL[i%4]+'"><h3>'+WD[at[i]]+' · '+esc(d.name)+'</h3><label><input type="checkbox" data-d="'+i+'"'+(state.done[i]?' checked':'')+'>Hecho</label></div>'+
    '<p class="wu">Calentamiento: 5 min de cardio suave + 2 series de aproximación ligeras del primer ejercicio.</p>'+
    '<div style="overflow-x:auto"><table><thead><tr><th>Ejercicio</th><th>Series × reps</th><th>Descanso</th></tr></thead><tbody>'+
    d.ex.map(e=>'<tr><td>'+esc(e.n)+(e.alt?' <button type="button" class="swap" data-k="'+i+'-'+e.pt+'" title="Cambiar por otro ejercicio similar">Cambiar</button>':'')+'<span class="m">'+esc(MUS.find(m=>m[0]===e.m)[1])+(e.pri?' · prioridad':'')+'</span></td><td class="n">'+e.s+' × '+e.reps+'</td><td class="n">'+e.rest+'</td></tr>').join('')+
    '</tbody></table></div>'+(d.fin?'<p class="fin">'+esc(d.fin)+'</p>':'')+'</article>').join('');
  const v=volume(plan),[lo,hi]=target(p.obj,plan.l),max=Math.max(hi+4,...Object.values(v));
  const pri=new Set(p.zonas.flatMap(z=>ZMUS[z]));
  $('vol').innerHTML=MUS.filter(m=>m[0]!=='gemelos'||v.gemelos>0).map(m=>'<span>'+m[1]+'</span><div class="track"><div class="band2" style="left:'+lo/max*100+'%;width:'+(hi-lo)/max*100+'%"></div><div class="bar'+(pri.has(m[0])?' pri':'')+'" style="width:'+v[m[0]]/max*100+'%"></div></div><span class="v">'+(Math.round(v[m[0]]*2)/2).toString().replace('.',',')+'</span>').join('');
  const n=[
    'Doble progresión: cuando hagas todas las series en el tope de repeticiones con buena técnica, sube el peso un 2,5–5 % y vuelve al mínimo del rango.',
    'Deja '+plan.rir+' repeticiones en recámara (RIR) en cada serie. La última serie de cada ejercicio puede ir más cerca del fallo.',
    'Apunta pesos y repeticiones de cada sesión. Si dos semanas seguidas no subes nada, duerme más, come algo más o cambia la variante.',
    'Cada '+(plan.l===0?'8':'5–6')+' semanas haz una semana de descarga: mismos ejercicios, la mitad de series.'];
  if(p.obj==='grasa')n.push('Para perder grasa manda la dieta: unas '+fmt(b.kcal)+' kcal y '+b.prot+' g de proteína al día, y 8.000–10.000 pasos diarios.');
  if(p.obj==='musculo')n.push('Para ganar músculo come en ligero superávit (unas '+fmt(b.kcal)+' kcal) y busca ganar 0,25–0,5 % de tu peso al mes.');
  if(p.les.length)n.push('He quitado ejercicios que suelen molestar en: '+p.les.map(x=>({hombro:'hombro',rodilla:'rodilla',lumbar:'zona lumbar',muneca:'muñeca o codo'})[x]).join(', ')+'. Si algo duele (no confundir con esfuerzo), para y cámbialo.');
  $('notes').innerHTML=n.map(x=>'<li>'+esc(x)+'</li>').join('');
  renderLog(plan);
}

function renderLog(plan){
  const names=[...new Set(plan.days.flatMap(d=>d.ex.map(e=>e.n)))];
  const sel=$('lEx'),cur=sel.value;
  sel.innerHTML=names.map(n=>'<option>'+esc(n)+'</option>').join('');
  if(names.includes(cur))sel.value=cur;
  showLog();
}
function showLog(){
  const n=$('lEx').value,h=(state.log[n]||[]);
  if(!h.length){$('lHist').innerHTML='<p class="hint">Aún no hay registros de este ejercicio. Apunta el peso y las repeticiones de tu mejor serie de hoy.</p>';$('lBest').textContent='';return;}
  const e1=x=>x.kg*(1+x.reps/30);
  const best=h.reduce((a,b)=>e1(b)>e1(a)?b:a);
  $('lBest').textContent='Mejor marca: '+fkg(best.kg)+' kg × '+best.reps+' (1RM estimado '+Math.round(e1(best))+' kg)';
  const max=Math.max(...h.map(e1));
  $('lHist').innerHTML=h.slice(-12).map((x,i,a)=>'<div class="lrow"><span>'+fdate(x.d)+'</span><div class="track"><div class="bar" style="width:'+(e1(x)/max*100)+'%"></div></div><span class="v">'+fkg(x.kg)+' × '+x.reps+'</span><button type="button" class="del" data-i="'+(h.length-a.length+i)+'" aria-label="Borrar registro">×</button></div>').join('');
}

$('f').addEventListener('input',preview);$('f').addEventListener('change',preview);
$('f').addEventListener('submit',e=>{e.preventDefault();const p=readForm();
  if(!(p.edad>=14&&p.edad<=90&&p.peso>=35&&p.peso<=250&&p.altura>=130&&p.altura<=225)){$('ferr').hidden=false;$('ferr').textContent='Revisa edad (14–90), peso (35–250 kg) y altura (130–225 cm).';return;}
  $('ferr').hidden=true;const changed=JSON.stringify(state.profile)!==JSON.stringify(p);state.profile=p;if(changed){state.done={};state.swap={};}render();save();scrollTo(0,0);});
$('edit').addEventListener('click',()=>{fillForm(state.profile);$('vForm').hidden=false;$('vPlan').hidden=true;$('title').textContent='Tu entrenador personal';$('lead').textContent='Cambia lo que necesites y vuelvo a montar tu rutina.';preview();});
$('resetWeek').addEventListener('click',()=>{state.done={};render();save();});
$('print').addEventListener('click',()=>window.print());
$('days').addEventListener('change',e=>{const d=e.target.dataset.d;if(d==null)return;state.done[d]=e.target.checked;render();save();});
$('days').addEventListener('click',e=>{const k=e.target.dataset&&e.target.dataset.k;if(!k)return;state.swap[k]=(state.swap[k]||0)+1;render();save();});
$('lEx').addEventListener('change',showLog);
$('lForm').addEventListener('submit',e=>{e.preventDefault();const kg=parseFloat($('lKg').value.replace(',','.')),reps=parseInt($('lReps').value,10),n=$('lEx').value;
  if(!(kg>=0&&kg<1000&&reps>0&&reps<100)){$('lErr').hidden=false;return;}
  $('lErr').hidden=true;(state.log[n]=state.log[n]||[]).push({d:today(),kg,reps});$('lKg').value='';$('lReps').value='';save();showLog();});
$('lHist').addEventListener('click',e=>{const i=e.target.dataset&&e.target.dataset.i;if(i==null)return;state.log[$('lEx').value].splice(+i,1);save();showLog();});

preview();
try{const s=JSON.parse(localStorage.getItem(KEY)||'null');if(s&&s.profile){state=Object.assign(state,s);fillForm(s.profile);}}catch(e){}
render();
})();
