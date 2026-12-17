/* MCTE3210 exam circuits: drawings, checker specs, solutions, expected values, question bank */
(function(){
const L=(a,b,c,d)=>`<line class="s" x1="${a}" y1="${b}" x2="${c}" y2="${d}"/>`;
const PL=p=>`<polyline class="s" points="${p}"/>`;
const dot=(x,y)=>`<circle class="f" cx="${x}" cy="${y}" r="3.6"/>`;
const odot=(x,y)=>`<circle class="s o" cx="${x}" cy="${y}" r="4.5"/>`;
const T=(x,y,s,z=15)=>`<text class="tx" x="${x}" y="${y}" font-size="${z}" text-anchor="middle">${s}</text>`;
const meter=(x,y,l)=>`<rect class="s o" x="${x-18}" y="${y-13}" width="36" height="26" rx="3"/>`+T(x,y+5,l,14);
function dcsrc(x,y1,y2,v){const m=(y1+y2)/2;let s=L(x,y1,x,m-5)+L(x-16,m-5,x+16,m-5)+`<line class="s" x1="${x-8}" y1="${m+5}" x2="${x+8}" y2="${m+5}" style="stroke-width:3.5"/>`+L(x,m+5,x,y2)+T(x-26,m-2,'+',16);if(v)s+=L(x-20,m+18,x+18,m-18)+`<path class="f" d="M${x+20} ${m-20} l-9 3 l6 6z"/>`;return s}
function acsrc(x,y,v,r=18,lab){let s=`<circle class="s o" cx="${x}" cy="${y}" r="${r}"/>`+`<path class="s" d="M${x-10} ${y} q5 -10 10 0 q5 10 10 0"/>`;if(v)s+=L(x-r-4,y+r+4,x+r+2,y-r-2)+`<path class="f" d="M${x+r+4} ${y-r-4} l-9 3 l6 6z"/>`;if(lab)s+=T(x,y+r+18,lab,12);return s}
function coilH(x1,x2,y,n=4){const r=(x2-x1)/(2*n);let d=`M${x1} ${y}`;for(let i=0;i<n;i++)d+=` a${r} ${r} 0 0 1 ${2*r} 0`;return `<path class="s" d="${d}"/>`}
function coilV(x,y1,y2,n=4){const r=(y2-y1)/(2*n);let d=`M${x} ${y1}`;for(let i=0;i<n;i++)d+=` a${r} ${r} 0 0 1 0 ${2*r}`;return `<path class="s" d="${d}"/>`}
function resH(x1,x2,y){const n=6,s=(x2-x1)/n;let d=`M${x1} ${y}`;for(let i=0;i<n;i++)d+=` l${s/2} ${i%2?7:-7} l${s/2} ${i%2?-7:7}`;return `<path class="s" d="${d}"/>`}
function resV(x,y1,y2){const n=6,s=(y2-y1)/n;let d=`M${x} ${y1}`;for(let i=0;i<n;i++)d+=` l${i%2?7:-7} ${s/2} l${i%2?-7:7} ${s/2}`;return `<path class="s" d="${d}"/>`}
const arrow=(x1,y1,x2,y2)=>L(x1,y1,x2,y2)+`<circle class="f" cx="${x2}" cy="${y2}" r="2.6"/>`;
const rheoH=(x1,x2,y)=>resH(x1,x2,y)+arrow(x1+8,y+16,x2-6,y-16);
const rheoV=(x,y1,y2)=>resV(x,y1,y2)+arrow(x-16,y2-4,x+16,y1+4);
const capH=(x,y)=>L(x-4,y-12,x-4,y+12)+L(x+4,y-12,x+4,y+12);
const capV=(x,y)=>L(x-12,y-4,x+12,y-4)+L(x-12,y+4,x+12,y+4);
const arm=(x,y,r=24)=>`<circle class="s o" cx="${x}" cy="${y}" r="${r}"/><rect class="f" x="${x-6}" y="${y-r-3}" width="12" height="7"/><rect class="f" x="${x-6}" y="${y+r-4}" width="12" height="7"/>`;
const dyn=(x,y,fx)=>`<line class="s" x1="${fx}" y1="${y}" x2="${x-27}" y2="${y}" stroke-dasharray="7 5"/><circle class="s o" cx="${x}" cy="${y}" r="27"/>`+T(x,y+5,'Dyn.',13)+PL(`${x+18},${y-20} ${x+48},${y-20}`)+PL(`${x+18},${y+20} ${x+48},${y+20}`)+meter(x+62,y-20,'T').replace('width="36"','width="26"').replace(`x="${x+44}"`,`x="${x+49}"`)+meter(x+62,y+20,'N').replace('width="36"','width="26"').replace(`x="${x+44}"`,`x="${x+49}"`);
const mot3=(x,y)=>`<circle class="s o" cx="${x}" cy="${y}" r="30"/>`+T(x,y-2,'M',16)+T(x,y+16,'3~',12);
const swV=(x,y1,y2)=>`<circle class="s o" cx="${x}" cy="${y1}" r="3"/><circle class="s o" cx="${x}" cy="${y2}" r="3"/>`+L(x,y2-3,x-13,y1+5);
const dbox=(x,y,w,h)=>`<rect class="s" x="${x}" y="${y}" width="${w}" height="${h}" rx="4" stroke-dasharray="6 5"/>`;
const wrap=(h,b)=>`<svg class="cir" viewBox="0 0 600 ${h}" width="100%" role="img" aria-label="Circuit to connect">${b}</svg>`;

const LP_DYN=[{g:['ps:24a','pm:LP1','dai:LP1'],why:'24 V AC to the LOW POWER INPUTs'},{g:['ps:24b','pm:LP2','dai:LP2'],why:'24 V AC to the LOW POWER INPUTs'}];
const LP_DAI=[{g:['ps:24a','dai:LP1'],why:'24 V AC to the DAI LOW POWER INPUT'},{g:['ps:24b','dai:LP2'],why:'24 V AC to the DAI LOW POWER INPUT'}];
const SW_LP_DYN=[['pm:LP1','pm:LP2',null],['dai:LP1','dai:LP2',null]],SW_LP_DAI=[['dai:LP1','dai:LP2',null]];
const SOL_LP_DYN=[['ps:24a','pm:LP1'],['ps:24b','pm:LP2'],['pm:LP1','dai:LP1'],['pm:LP2','dai:LP2']];
const SOL_LP_DAI=[['ps:24a','dai:LP1'],['ps:24b','dai:LP2']];
const DYN_SET=[{c:'pm_mode',v:false,msg:'Dynamometer MODE switch on DYN.'},{c:'pm_lcm',v:true,msg:'LOAD CONTROL MODE on MAN.'},{c:'pm_load',max:5,msg:'LOAD CONTROL knob at MIN before starting'}];
const rev=m=>m+' polarity is reversed: its + side must face the supply +. The reading would be negative.';
const sec=(k,i)=>[[k+':1',k+':4'],[k+':2',k+':5'],[k+':3',k+':6']][i];
const R960={name:'960 Ω resistor',cands:[0,1,2].map(i=>({t:sec('rl',i),sw:[`rl_s${i}_0`,`rl_s${i}_1`,`rl_s${i}_2`],need:[true,false,true]})),msg:'On the Resistive Load section you used, switch on 4800 Ω and 1200 Ω only (4800 ∥ 1200 = 960 Ω).'};
const C46={name:'capacitor C1',cands:[0,1,2].map(i=>({t:sec('cl',i),sw:[`cl_s${i}_0`,`cl_s${i}_1`,`cl_s${i}_2`],need:[true,true,true]})),msg:'On the Capacitive Load section you used, switch on all three capacitors (0.66 + 1.33 + 2.65 ≈ 4.6 µF, the value for 240 V 50 Hz).'};
const SRC1={name:'single-phase variable AC source',cands:[['ps:4'],['ps:5'],['ps:6']].map(t=>({t}))};

function tbl(cols,rows){return {cols,rows}}
const range=(a,b,s)=>{const r=[];for(let v=a;v<=b+1e-9;v+=s)r.push(+v.toFixed(2));return r};

/* expected values */
const EA1=range(0,240,24),N1=[0,171,351,531,711,891,1071,1251,1431,1611,1791],IA1=[0,105,110,114,118,121,124,127,130,133,136];
const T2=[0.2,0.4,0.6,0.8,1.0,1.2],IA2=[280,435,590,750,910,1060],N2=[1487,1475,1463,1451,1439,1428];
const T3=range(0.2,1.6,0.2),I3=[450,620,750,860,960,1050,1140,1220],N3=[2850,2050,1700,1480,1330,1220,1130,1060];
const I4=[260,400,530,670,810,950,1090,1220],N4=[1402,1393,1384,1375,1366,1356,1347,1339];
const T5=range(0.2,2.0,0.2),I5=[250,380,500,620,730,840,950,1050,1150,1250],N5=[1310,1270,1235,1200,1170,1140,1115,1090,1065,1045];
const TI=[0,0.3,0.6,0.9,1.2,1.5,1.8,1.9,2.0,2.1,2.2,2.3,2.4,2.5,2.6,2.7,2.8,2.9,2.8],NI=[1495,1470,1445,1415,1385,1350,1300,1280,1255,1230,1200,1165,1120,1065,995,905,785,650,420],II=[0.38,0.40,0.43,0.47,0.52,0.58,0.66,0.69,0.72,0.76,0.80,0.85,0.91,0.98,1.06,1.15,1.25,1.36,1.55];
const SI=II.map(i=>Math.round(Math.sqrt(3)*415*i)),PI_=TI.map((t,k)=>Math.round(t*NI[k]*2*Math.PI/60+65+120*II[k]*II[k])),QI=SI.map((s,k)=>Math.round(Math.sqrt(Math.max(0,s*s-PI_[k]*PI_[k]))));

const EQ_DC=['n = K1 × E_CEMF','T = K2 × I_A','E_CEMF = E_A − I_A × R_A','K1 = (n2 − n1) / (E2 − E1)   [r/min/V]','K2 = (T2 − T1) / (I2 − I1)   [N·m/A]','P_out = T × ω,   ω = 2π n / 60'];
const EQ_IM=['n_s = 120 f / p = 120 × 50 / 4 = 1500 r/min','slip s = (n_s − n) / n_s','P_mech = T × 2π n / 60','S = √3 × E_line × I_line','Q = √(S² − P²),   PF = P / S'];
const EQ_1P=['n_s = 120 f / p = 1500 r/min (50 Hz, 4 poles)','X_C = 1 / (2π f C)','Rotating field needs two currents phase-shifted (ideally 90°) in windings placed 90° apart','Phase shift θ = angle(I_aux) − angle(I_main)'];

const C=[];
/* ---------- 1 Separately-excited ---------- */
C.push({id:'sep',exp:'Experiments 1 & 2',title:'Separately-excited DC motor',
 svg:wrap(300,dcsrc(50,30,130,1)+PL('50,30 102,30')+meter(120,30,'I1')+PL('138,30 360,30 360,56')+arm(360,80)+PL('360,104 360,130 50,130')+L(260,30,260,67)+meter(260,80,'E1')+L(260,93,260,130)+dot(260,30)+dot(260,130)+dyn(470,80,384)
  +dcsrc(50,170,280,0)+PL('50,170 102,170')+meter(120,170,'I2')+L(138,170,195,170)+coilH(195,255,170,4)+L(255,170,300,170)+rheoH(300,360,170)+L(360,170,410,170)+resH(410,470,170)+PL('470,170 540,170 540,280 50,280')),
 spec:[{groups:[{g:['ps:7','dai:I1+'],why:'Variable DC + feeds I1 +'},{g:['dai:I1-','dc:1','dai:E1+'],why:'I1 − to armature 1, with E1 + across the armature'},{g:['dc:2','dai:E1-','ps:N1','R:b'],why:'Armature 2, E1 − and the field return all go to N'},{g:['ps:8','dai:I2+'],why:'Fixed DC 8 feeds I2 +'},{g:['dai:I2-','dc:5'],why:'I2 − to shunt winding 5'},{g:['dc:6','dc:7'],why:'Shunt winding 6 to rheostat 7'},{g:['dc:8','R:a'],why:'Rheostat 8 to the 960 Ω resistor'}],
  roles:{R:R960},swaps:[['dai:I1+','dai:I1-',rev('I1')],['dai:E1+','dai:E1-',rev('E1')],['dai:I2+','dai:I2-',rev('I2')],['dc:7','dc:8',null],['dc:5','dc:6','Shunt winding reversed (5 and 6 swapped): the motor turns the other way.']]}],
 sol:[['ps:7','dai:I1+'],['dai:I1-','dc:1'],['dc:1','dai:E1+'],['dc:2','dai:E1-'],['dc:2','ps:N3'],['ps:8','dai:I2+'],['dai:I2-','dc:5'],['dc:6','dc:7'],['dc:8','rl:1'],['rl:4','ps:N4']],
 solCtl:{rl_s0_0:true,rl_s0_1:false,rl_s0_2:true},set:DYN_SET,
 setup:'Resistive Load: 4800 Ω and 1200 Ω on (960 Ω). Dynamometer: MODE DYN., LOAD CONTROL MAN. and MIN, DISPLAY SPEED. Set the field rheostat for I2 = 140 mA, then raise the voltage knob 10 % at a time.',
 explain:'Two separate circuits. The armature is fed from the variable DC supply (7–N), with I1 in series to read I_A and E1 across the armature to read E_A. The field (shunt winding) has its own fixed 240 V DC supply (8–N) in series with I2, the field rheostat and a 960 Ω resistor, so the field current I_F (≈140 mA) stays constant whatever the armature does. With a constant field, speed follows armature voltage (n = K1·E) and torque follows armature current (T = K2·I_A): the motor is a linear voltage-to-speed and current-to-torque converter. Lowering I_F weakens the flux: K1 rises (more speed per volt) and K2 falls (less torque per amp).',
 tables:[{title:'Speed vs armature voltage (I_F = 140 mA, no load)',...tbl(['E_A (V)','n (r/min)','I_A (mA)','I_F (mA)'],EA1.map((e,i)=>[e,N1[i],IA1[i],140]))},{title:'Torque vs armature current (E_A ≈ 201 V, set for 1500 r/min)',...tbl(['T (N·m)','E_A (V)','I_A (mA)','I_F (mA)','n (r/min)'],T2.map((t,i)=>[t,201,IA2[i],140,N2[i]]))}],
 graphs:[{title:'n vs E_A: straight line, slope K1',x:EA1,y:N1,xl:'Armature voltage E_A (V)',yl:'Speed n (r/min)'},{title:'T vs I_A: straight line, slope K2',x:IA2.map(v=>v/1000),y:T2,xl:'Armature current I_A (A)',yl:'Torque T (N·m)'}],
 calc:['K1 = (1791 − 171) / (240 − 24) = 1620 / 216 ≈ 7.5 r/min/V','K2 = (1.2 − 0.2) / (1.06 − 0.28) = 1.0 / 0.78 ≈ 1.28 N·m/A','Check: K1 × K2 ≈ 9.55 (= 60 / 2π) for an ideal machine'],eq:EQ_DC,
 bank:[
 ['Name this motor connection and explain why the field has its own supply.','Separately-excited DC motor. The field winding is fed from its own fixed DC source (8–N), independent of the armature supply, so the field current and flux stay constant while the armature voltage is varied.',['separately excited','own separate supply for the field','field current constant']],
 ['What is the purpose of the rheostat and the 960 Ω resistor in the field circuit?','They set and limit the field current I_F. The rheostat adjusts I_F (to 140 mA); the 960 Ω resistor limits the maximum current so the field winding is protected.',['adjust field current','limit the current','protect the winding']],
 ['What relationship do you expect between E_A and speed, and why?','Linear (a straight line through about the origin). With no load I_A is small, so E_CEMF ≈ E_A, and n = K1 × E_CEMF.',['linear straight line','E_CEMF approximately equals E_A','n = K1 E']],
 ['From the data, 24 V gives 171 r/min and 240 V gives 1791 r/min. Calculate K1.','K1 = (1791 − 171) / (240 − 24) = 1620 / 216 ≈ 7.5 r/min/V.',['difference in speed over difference in voltage','about 7.5 r/min/V']],
 ['How does decreasing the field current affect K1 and K2?','Less field current means less flux. K1 increases (higher speed for the same voltage) and K2 decreases (less torque for the same current).',['flux decreases','K1 increases','K2 decreases']],
 ['Why is the torque–current relationship no longer linear above the nominal current?','Because of armature reaction: the armature current’s own magnetic field distorts and weakens the main field, so torque grows less than proportionally.',['armature reaction','weakens or distorts the main field']],
 ['Why must E1 be connected across the armature but I1 in series?','E1 is a voltmeter with very high resistance, so it is placed in parallel to read E_A without drawing current. I1 is an ammeter with almost zero resistance, so it is placed in series to carry I_A. Swapping them would block the current or short the armature.',['voltmeter in parallel high resistance','ammeter in series low resistance','swapping blocks current or short circuit']],
 ['Why does the speed drop slightly when the load torque increases at fixed E_A?','More torque needs more I_A, so the I_A × R_A drop increases and E_CEMF = E_A − I_A·R_A falls slightly; speed is proportional to E_CEMF, so it drops a little.',['more armature current','I_A R_A voltage drop','E_CEMF falls so speed drops slightly']]
 ]});
/* ---------- 2 Series ---------- */
C.push({id:'ser',exp:'Experiments 1 & 2',title:'Series DC motor',
 svg:wrap(230,dcsrc(50,40,190,1)+PL('50,40 102,40')+meter(120,40,'I1')+L(138,40,190,40)+coilH(190,260,40,4)+PL('260,40 420,40 420,92')+arm(420,116)+PL('420,140 420,190 50,190')+L(320,40,320,103)+meter(320,116,'E1')+L(320,129,320,190)+dot(320,40)+dot(320,190)+dyn(515,116,444)),
 spec:[{groups:[{g:['ps:7','dai:I1+'],why:'Variable DC + feeds I1 +'},{g:['dai:I1-','dc:3'],why:'I1 − to series winding 3'},{g:['dc:4','dc:1','dai:E1+'],why:'Series winding 4 to armature 1, with E1 +'},{g:['dc:2','dai:E1-','ps:N1'],why:'Armature 2 and E1 − to N'}],
  swaps:[['dai:I1+','dai:I1-',rev('I1')],['dai:E1+','dai:E1-',rev('E1')],['dc:3','dc:4','Series winding reversed (3 and 4 swapped): the motor turns the other way.']]}],
 sol:[['ps:7','dai:I1+'],['dai:I1-','dc:3'],['dc:4','dc:1'],['dc:1','dai:E1+'],['dc:2','dai:E1-'],['dc:2','ps:N3']],set:DYN_SET,
 setup:'Dynamometer: MODE DYN., LOAD CONTROL MAN. Put a little load on before raising the voltage, never run it unloaded. Set E_A to the value from step 11 (≈201 V), then raise torque 0.2 N·m at a time, keeping E_A constant. Finish within 5 minutes; remove the load only after shutting down.',
 explain:'The series winding (3–4, a few turns of thick wire) is in series with the armature, so one current I_A flows through both. The field flux therefore follows the load: light load means small current, weak flux and very high speed; heavy load means large current, strong flux, high torque and low speed. The speed–torque curve falls steeply and non-linearly. With no load the flux is almost zero and the speed runs away, so a series motor must never run unloaded. It gives a strong starting torque and wide speed range (car starter motors, traction).',
 tables:[{title:'Speed vs torque at fixed E_A ≈ 201 V',...tbl(['T (N·m)','E_A (V)','I_A (mA)','n (r/min)'],T3.map((t,i)=>[t,201,I3[i],N3[i]]))}],
 graphs:[{title:'n vs T: steep non-linear fall (hyperbola-like)',x:T3,y:N3,xl:'Torque T (N·m)',yl:'Speed n (r/min)'}],
 calc:['Speed drop from 0.2 to 1.6 N·m: 2850 → 1060 r/min, about 63 %','Compare separately-excited: 1487 → 1428 r/min over 0.2 to 1.2 N·m, about 4 %'],eq:EQ_DC.concat(['Series: flux ∝ I_A, so T ∝ I_A² (unsaturated) and n ∝ 1 / I_A']),
 bank:[
 ['What type of DC motor connection is this? Which winding is in series with the armature?','A series motor. The series winding (terminals 3–4) is connected in series with the armature (1–2), so the same current flows through both.',['series motor','series winding 3–4','same current through field and armature']],
 ['Describe how the speed changes as the load torque increases at fixed E_A.','Speed falls quickly and non-linearly: at light load it is very high, and it drops steeply as the torque rises, then flattens out.',['speed decreases','non-linear steep','high at light load']],
 ['Explain, using the flux, why the speed falls so much with load.','More load needs more current; the same current flows in the series field, so the flux increases. A stronger flux means a lower speed for the same counter-EMF (K1 decreases), so speed drops sharply.',['more current','flux increases','K1 decreases speed drops']],
 ['Why must this motor never run without a mechanical load?','With no load the current is very small, so the series field flux is very weak. The motor must spin extremely fast to make enough counter-EMF: speed runs away and can damage the motor.',['no load small current','weak flux','motor runaway very high speed']],
 ['Compare this motor’s speed–torque curve with the separately-excited motor’s.','The separately-excited motor’s speed falls only slightly and linearly with torque. The series motor’s speed falls a lot and non-linearly, giving a much wider speed range and higher starting torque.',['separately excited almost constant linear','series large non-linear drop','wide speed range']],
 ['Give a typical application of this motor and justify it.','Automobile starter motors or traction (trains, trams): they need a very high starting torque, which the series motor gives because its field is strongest at high current.',['starter motor or traction','high starting torque']],
 ['Why should this test be finished within about 5 minutes?','At high torque the armature current exceeds its rated value, so the windings overheat if it lasts too long.',['current exceeds rated value','overheating']]
 ]});
/* ---------- 3 Shunt ---------- */
C.push({id:'shu',exp:'Experiments 1 & 2',title:'Shunt DC motor',
 svg:wrap(240,dcsrc(50,40,200,1)+PL('50,40 192,40')+dot(130,40)+meter(210,40,'I1')+PL('228,40 400,40 400,96')+arm(400,120)+PL('400,144 400,200 50,200')+L(300,40,300,107)+meter(300,120,'E1')+L(300,133,300,200)+dot(300,40)+dot(300,200)
  +L(130,40,130,55)+coilV(130,55,95,4)+L(130,95,130,103)+rheoV(130,103,138)+L(130,138,130,150)+`<rect class="s o" x="117" y="150" width="26" height="30" rx="3"/>`+T(130,170,'I2',13)+L(130,180,130,200)+dot(130,200)+dyn(510,120,424)),
 spec:[{groups:[{g:['ps:7','dc:5','dai:I1+'],why:'Supply + feeds both the shunt branch (5) and I1 +'},{g:['dai:I1-','dc:1','dai:E1+'],why:'I1 − to armature 1, with E1 +'},{g:['dc:6','dc:7'],why:'Shunt winding 6 to rheostat 7'},{g:['dc:8','dai:I2+'],why:'Rheostat 8 to I2 +'},{g:['dai:I2-','dc:2','dai:E1-','ps:N1'],why:'I2 −, armature 2 and E1 − to N'}],
  swaps:[['dai:I1+','dai:I1-',rev('I1')],['dai:E1+','dai:E1-',rev('E1')],['dai:I2+','dai:I2-',rev('I2')],['dc:7','dc:8',null],['dc:5','dc:6','Shunt winding reversed (5 and 6 swapped): the motor turns the other way.']]}],
 sol:[['ps:7','dai:I1+'],['ps:7','dc:5'],['dai:I1-','dc:1'],['dc:1','dai:E1+'],['dc:6','dc:7'],['dc:8','dai:I2+'],['dai:I2-','ps:N3'],['dc:2','ps:N3'],['dc:2','dai:E1-']],set:DYN_SET,
 setup:'Dynamometer: MODE DYN., LOAD CONTROL MAN. and MIN. Set E_A = 215 V, then the field rheostat for I_F = 210 mA. Raise the torque 0.2 N·m at a time keeping E_A at 215 V. Remove the load first, then shut down.',
 explain:'The shunt winding (5–6, many turns of fine wire) with the rheostat and I2 is in parallel with the armature, and both are fed from the same supply. With a fixed supply voltage the field current, and so the flux, stays constant, which makes K1 and K2 constant: the speed drops only a little as load increases, just like the separately-excited motor. Only one supply is needed. Changing the armature voltage also changes the field current, which opposes the speed change, so the speed range is limited. If the shunt field opens, I_F = 0 and the motor runs away.',
 tables:[{title:'Speed vs torque at E_A = 215 V, I_F = 210 mA',...tbl(['T (N·m)','E_A (V)','I_A (mA)','I_F (mA)','n (r/min)'],T3.map((t,i)=>[t,215,I4[i],210,N4[i]]))}],
 graphs:[{title:'n vs T: almost flat, slight linear drop',x:T3,y:N4,xl:'Torque T (N·m)',yl:'Speed n (r/min)',y0:0}],
 calc:['Speed drop: 1402 → 1339 r/min, about 4.5 % from 0.2 to 1.6 N·m','Speed regulation ≈ (n_light − n_full) / n_full × 100'],eq:EQ_DC,
 bank:[
 ['What type of connection is this? How is the field winding connected?','A shunt motor. The shunt field winding (5–6) with the rheostat is connected in parallel with the armature, across the same DC supply.',['shunt motor','field in parallel with armature','same supply']],
 ['How does the speed vary as the load torque increases?','It decreases only slightly and almost linearly; the speed stays nearly constant.',['decreases slightly','almost constant linear']],
 ['Compare this motor’s speed–torque behaviour with the separately-excited and series motors.','The shunt motor behaves almost like the separately-excited motor (nearly constant speed, linear). The series motor’s speed falls much more and non-linearly.',['similar to separately excited','series drops much more non-linear']],
 ['What is the main advantage of this motor over a separately-excited motor?','It needs only one fixed DC supply for both the armature and the field.',['only one supply']],
 ['Why is it hard to control this motor’s speed by changing the armature voltage?','Changing the supply voltage also changes the field current; a higher voltage raises the flux, which lowers K1 and opposes the speed increase.',['field current changes too','flux opposes the speed change']],
 ['What happens if the shunt field circuit opens accidentally while running?','I_F drops to zero, the flux nearly disappears and the speed rises rapidly: motor runaway.',['field current zero','speed increases rapidly runaway']],
 ['What does I2 measure here and what value is it set to?','I2 measures the field (shunt winding) current I_F, set to 210 mA with the field rheostat.',['field current','210 mA']]
 ]});
/* ---------- 4 Compound ---------- */
C.push({id:'cmp',exp:'Experiments 1 & 2',title:'Cumulative-compound DC motor',
 svg:wrap(240,dcsrc(50,40,200,1)+PL('50,40 182,40')+dot(130,40)+meter(200,40,'I1')+L(218,40,240,40)+coilH(240,290,40,4)+PL('290,40 420,40 420,96')+arm(420,120)+PL('420,144 420,200 50,200')+L(330,40,330,107)+meter(330,120,'E1')+L(330,133,330,200)+dot(330,40)+dot(330,200)
  +L(130,40,130,55)+coilV(130,55,95,4)+L(130,95,130,103)+rheoV(130,103,138)+L(130,138,130,150)+`<rect class="s o" x="117" y="150" width="26" height="30" rx="3"/>`+T(130,170,'I2',13)+L(130,180,130,200)+dot(130,200)+dyn(510,120,444)),
 spec:[{groups:[{g:['ps:7','dc:5','dai:I1+'],why:'Supply + feeds the shunt branch (5) and I1 +'},{g:['dai:I1-','dc:3'],why:'I1 − to series winding 3'},{g:['dc:4','dc:1','dai:E1+'],why:'Series winding 4 to armature 1, with E1 +'},{g:['dc:6','dc:7'],why:'Shunt winding 6 to rheostat 7'},{g:['dc:8','dai:I2+'],why:'Rheostat 8 to I2 +'},{g:['dai:I2-','dc:2','dai:E1-','ps:N1'],why:'I2 −, armature 2 and E1 − to N'}],
  swaps:[['dai:I1+','dai:I1-',rev('I1')],['dai:E1+','dai:E1-',rev('E1')],['dai:I2+','dai:I2-',rev('I2')],['dc:7','dc:8',null]]}],
 sol:[['ps:7','dai:I1+'],['ps:7','dc:5'],['dai:I1-','dc:3'],['dc:4','dc:1'],['dc:1','dai:E1+'],['dc:6','dc:7'],['dc:8','dai:I2+'],['dai:I2-','ps:N3'],['dc:2','ps:N3'],['dc:2','dai:E1-']],set:DYN_SET,
 setup:'Dynamometer: MODE DYN., LOAD CONTROL MAN. and MIN. Set E_A to the step-11 value (≈201 V) and the shunt current to 210 mA. Raise torque 0.2 N·m at a time up to 2.0 N·m keeping E_A constant. Remove the load first, then shut down.',
 explain:'Both windings are used: the shunt winding (5–6) with rheostat and I2 is across the supply, and the series winding (3–4) carries the armature current. Connected so their fluxes add (cumulative compound), the flux grows automatically as the load current grows. The result is a compromise: a fairly wide speed range and good starting torque like the series motor, but no runaway at no load because the shunt field keeps a minimum flux. If the series winding were reversed the fluxes would subtract (differential compound), which is unstable.',
 tables:[{title:'Speed vs torque at E_A ≈ 201 V, shunt I_F = 210 mA',...tbl(['T (N·m)','E_A (V)','I_A (mA)','I_F (mA)','n (r/min)'],T5.map((t,i)=>[t,201,I5[i],210,N5[i]]))}],
 graphs:[{title:'n vs T: falls more than shunt, less than series, slightly curved',x:T5,y:N5,xl:'Torque T (N·m)',yl:'Speed n (r/min)',y0:0}],
 calc:['Speed drop: 1310 → 1045 r/min, about 20 % from 0.2 to 2.0 N·m','Between shunt (≈4 %) and series (≈60 %)'],eq:EQ_DC,
 bank:[
 ['What type of motor is this? Name the two windings and how each is connected.','A cumulative-compound motor. The shunt winding (5–6) is connected across the supply (parallel), and the series winding (3–4) is in series with the armature.',['compound motor','shunt winding parallel','series winding in series with armature']],
 ['How do the fluxes of the two field windings combine in this circuit, and what happens to the total flux as the load increases?','The magnetic fluxes of the series and shunt windings add together, so the total flux increases with the load current.',['fluxes add','flux increases with load']],
 ['How does the speed vary as the load torque increases?','It decreases moderately and slightly non-linearly: more than a shunt motor, much less than a series motor.',['decreases','more than shunt less than series','non-linear']],
 ['Compare this motor’s speed–torque curve with the other DC motors.','It is a compromise: wider speed range than shunt or separately-excited motors, but not the huge, unstable range of the series motor; speed does not vary linearly.',['compromise between series and shunt','wider range than shunt','not linear']],
 ['Can this motor run safely without load, unlike a series motor? Why?','Yes. The shunt winding provides a constant minimum flux, so the no-load speed is limited and there is no runaway.',['yes','shunt gives minimum flux','no runaway']],
 ['What would happen if the series winding were connected the other way round?','The fluxes would subtract (differential compound); the flux falls as load rises, which makes the motor unstable at high current. It is rarely used.',['fluxes subtract differential','unstable']],
 ['Why is I1 placed before the series winding and not in the shunt branch?','I1 must measure the armature current, which flows through the series winding and the armature; the shunt branch current is measured separately by I2.',['I1 measures armature current','I2 measures field current']]
 ]});
/* ---------- 5 Three-phase induction motor ---------- */
C.push({id:'im3',exp:'Experiment 3',title:'Three-phase squirrel-cage induction motor',
 svg:wrap(240,acsrc(60,120,1,22,'')+PL('60,98 60,50 202,50')+meter(220,50,'I1')+PL('238,50 350,50 381,96')+PL('82,120 370,120')+PL('60,142 60,190 202,190')+meter(220,190,'I2')+PL('238,190 350,190 381,144')
  +L(140,50,140,72)+meter(140,85,'E1')+L(140,98,140,120)+dot(140,50)+dot(140,120)+L(160,120,160,142)+meter(160,155,'E2')+L(160,168,160,190)+dot(160,120)+dot(160,190)+mot3(400,120)+dyn(510,120,430)),
 spec:[{groups:[{g:['ps:4','dai:I1+','dai:E1+'],why:'Line 4 feeds I1, with E1 on the supply side'},{g:['dai:I1-','sq:1'],why:'I1 to stator winding 1'},{g:['ps:5','sq:2','dai:E1-','dai:E2+'],why:'Line 5 straight to winding 2; E1 and E2 share this line'},{g:['ps:6','dai:I2+','dai:E2-'],why:'Line 6 feeds I2, with E2 on the supply side'},{g:['dai:I2-','sq:3'],why:'I2 to stator winding 3'},{g:['sq:4','sq:5','sq:6'],why:'Join 4, 5 and 6: wye (star) connection'}],
  swaps:[['dai:I1+','dai:I1-',null],['dai:E1+','dai:E1-',null],['dai:I2+','dai:I2-',null],['dai:E2+','dai:E2-',null]]}],
 sol:[['ps:4','dai:I1+'],['ps:4','dai:E1+'],['dai:I1-','sq:1'],['ps:5','sq:2'],['ps:5','dai:E1-'],['ps:5','dai:E2+'],['ps:6','dai:I2+'],['ps:6','dai:E2-'],['dai:I2-','sq:3'],['sq:4','sq:5'],['sq:5','sq:6']],set:DYN_SET,
 setup:'Use the variable three-phase output 4-5-6 and join 4, 5, 6 on the motor (wye). Dynamometer: MODE DYN., LOAD CONTROL MAN. and MIN, DISPLAY TORQUE. Raise E1 to the nominal line voltage (≈415 V), load to 175 W for the nominal point, then torque 0.3 N·m steps to 1.8, then 0.1 N·m steps into breakdown. Finish within 5 minutes.',
 explain:'Three currents 120° apart in three stator windings 120° apart create a magnetic field rotating at the synchronous speed n_s = 120f/p = 1500 r/min. The field induces currents in the squirrel-cage rotor, which is dragged along but always a little slower: this slip is what induces the rotor current and torque. As load rises, speed falls and slip and current rise; past the breakdown torque the speed collapses. Swapping any two supply lines reverses the phase sequence and the direction of rotation. The motor always draws reactive power to magnetise its iron; at no load Q is larger than P.',
 tables:[{title:'Speed, current and power vs torque (E_line ≈ 415 V)',...tbl(['T (N·m)','E1 (V)','I1 (A)','n (r/min)','S (VA)','P (W)','Q (VAr)'],TI.map((t,i)=>[t,415,II[i].toFixed(2),NI[i],SI[i],PI_[i],QI[i]]))}],
 graphs:[{title:'n vs T: slight drop, then breakdown and collapse',x:TI,y:NI,xl:'Torque T (N·m)',yl:'Speed n (r/min)',y0:0,line:'path'},{title:'P and Q vs speed: Q always present, Q > P at no load',x:NI,y:PI_,y2:QI,l1:'P (W)',l2:'Q (VAr)',xl:'Speed n (r/min)',yl:'Power',y0:0},{title:'Line current vs speed: rises as speed falls',x:NI,y:II,xl:'Speed n (r/min)',yl:'Line current I (A)',y0:0}],
 calc:['No-load speed ≈ 1495 r/min, just under n_s = 1500 r/min','Nominal point (175 W): n ≈ 1385 r/min, T ≈ 1.2 N·m, I ≈ 0.52 A; slip = (1500 − 1385)/1500 ≈ 7.7 %','Breakdown torque ≈ 2.9 N·m (≈ 2.4 × nominal); locked-rotor (min-speed) torque ≈ 2.8 N·m','Starting current ≈ 1.55 / 0.52 ≈ 3 × nominal'],eq:EQ_IM,
 bank:[
 ['How are the motor windings connected here, and which supply output is used?','The three stator windings are connected in wye (star): 4, 5 and 6 joined together, with 1, 2 and 3 fed from the variable three-phase output 4, 5, 6.',['wye star','4 5 6 joined','variable three-phase supply']],
 ['Is the no-load speed equal to the synchronous speed? Explain.','No, slightly lower (≈1495 vs 1500 r/min). The rotor must turn slower than the field so that flux cuts the rotor bars, inducing current and torque. Slip is necessary.',['slightly less','slip needed','induced rotor current']],
 ['Calculate the synchronous speed for this 4-pole motor on 50 Hz.','n_s = 120 f / p = 120 × 50 / 4 = 1500 r/min.',['120 f / p','1500 r/min']],
 ['Describe how the speed varies as the load torque increases up to breakdown.','Speed decreases slowly and almost linearly at first, then faster; after the breakdown torque the speed and torque both drop sharply (unstable region).',['decreases slowly','breakdown','speed collapses']],
 ['Why does the motor draw more reactive power than active power at no load? What does it reveal?','At no load little mechanical power is delivered, so P is small, but the magnetising current needed to create the rotating field is still there. It shows the induction motor always needs reactive power to magnetise, like an inductor.',['magnetising current','reactive power to create field','acts like an inductor']],
 ['How does the line current change as the speed decreases, and what is the starting current compared with nominal?','The current increases as the speed falls (more slip). The starting current is about 3 times the nominal current here (1.55 A vs 0.52 A).',['current increases as speed falls','about 3 times nominal']],
 ['How do you reverse the direction of rotation and why does it work?','Interchange any two of the three supply leads. This reverses the phase sequence, so the rotating field and the rotor turn the other way.',['swap two leads','phase sequence reversed','field direction reversed']],
 ['Compare breakdown and locked-rotor torque with the nominal torque.','Both are larger: breakdown ≈ 2.9 N·m and locked-rotor ≈ 2.8 N·m, about 2.3–2.4 times the nominal 1.2 N·m. Locked-rotor torque is usually a little less than breakdown.',['both larger than nominal','about 2.4 times','locked rotor less than breakdown']]
 ]});
/* ---------- Exp 4 helpers ---------- */
function threePhase(capB){
 let s=`<circle class="s o" cx="50" cy="150" r="20"/>`+`<path class="s" d="M40 150 q5 -10 10 0 q5 10 10 0"/>`+L(28,174,72,128)+`<path class="f" d="M74 126 l-9 3 l6 6z"/>`;
 s+=PL('50,130 90,40 146,40')+odot(150,40)+PL('154,40 212,40')+meter(230,40,'I1')+PL('248,40 330,40');
 if(capB){s+=PL('66,138 90,110 146,110')+odot(150,110)+PL('185,110 212,110')+L(185,110,185,138)+capV(185,145)+L(185,149,185,180)+dot(185,180)}
 else s+=PL('66,138 90,110 146,110')+odot(150,110)+PL('154,110 212,110');
 s+=meter(230,110,'I2')+PL('248,110 330,110')+PL('66,162 90,180 146,180')+odot(150,180)+PL('154,180 212,180')+meter(230,180,'I3')+PL('248,180 330,180');
 s+=coilH(330,410,40,4)+coilH(330,410,110,4)+coilH(330,410,180,4)+PL('410,40 440,40 440,260')+L(410,110,440,110)+L(410,180,440,180)+dot(440,110)+dot(440,180)+dot(440,260)+PL('50,170 50,260 440,260')+dbox(318,18,140,186);
 s+=dot(115,40)+L(115,40,115,215)+meter(115,228,'E1')+L(115,241,115,260)+dot(115,260)+T(150,28,'A',12)+T(150,98,'B',12)+T(150,168,'C',12);
 return wrap(280,s)}
const PH=(n,list)=>({title:n,phasors:list});
const one=(top)=>`<circle class="s o" cx="50" cy="130" r="18"/><path class="s" d="M40 130 q5 -10 10 0 q5 10 10 0"/>`+L(28,152,70,110)+`<path class="f" d="M72 108 l-9 3 l6 6z"/>`+PL(`50,112 50,30 ${top},30`)+PL(`50,148 50,230 ${top},230`)+L(130,30,130,117)+meter(130,130,'E1')+L(130,143,130,230)+dot(130,30)+dot(130,230);
const MAIN=L(280,30,280,57)+`<rect class="s o" x="267" y="57" width="26" height="28" rx="3"/>`+T(280,76,'I1',13)+L(280,85,280,100)+coilV(280,100,170,5)+L(280,170,280,230)+dot(280,30)+dot(280,230);
const AUXM=`<rect class="s o" x="387" y="57" width="26" height="28" rx="3"/>`+T(400,76,'I2',13)+L(400,30,400,57);

/* ---------- 6 Fig 4-26 ---------- */
const AC4=[['dai:I1+','dai:I1-',null],['dai:I2+','dai:I2-',null],['dai:I3+','dai:I3-',null],['dai:E1+','dai:E1-',null]];
C.push({id:'y3',exp:'Experiment 4',title:'Three-phase motor, wye with neutral (Fig 4-26)',
 svg:threePhase(false),
 spec:[{groups:[{g:['ps:4','dai:I1+','dai:E1+'],why:'Line 4 (A) feeds I1, with E1 on line A'},{g:['dai:I1-','sq:1'],why:'I1 to winding 1'},{g:['ps:5','dai:I2+'],why:'Line 5 (B) feeds I2'},{g:['dai:I2-','sq:2'],why:'I2 to winding 2'},{g:['ps:6','dai:I3+'],why:'Line 6 (C) feeds I3'},{g:['dai:I3-','sq:3'],why:'I3 to winding 3'},{g:['sq:4','sq:5','sq:6','ps:N1','dai:E1-'],why:'Star point 4-5-6 to N, with E1 −'}],swaps:AC4}],
 sol:[['ps:4','dai:I1+'],['ps:4','dai:E1+'],['dai:I1-','sq:1'],['ps:5','dai:I2+'],['dai:I2-','sq:2'],['ps:6','dai:I3+'],['dai:I3-','sq:3'],['sq:4','sq:5'],['sq:5','sq:6'],['sq:6','ps:N2'],['ps:N2','dai:E1-']],set:[],
 setup:'Phasor Analyzer: E1 as reference, show I1, I2, I3. Set E1 to the winding nominal voltage (≈240 V line-to-neutral). Then turn off, open point A and power again; then open point B too (only 5 seconds at 50 %).',
 explain:'Each winding sits between a line and the neutral (wye with neutral). Three equal currents 120° apart create a normal rotating field, so the motor starts and runs normally. With point A opened, two windings still get currents from lines B and C that are 120° apart, so a (weaker, elliptical) rotating field remains and the motor starts and runs almost normally. With A and B both open only one winding is fed: its single alternating field pulses but does not rotate, so there is no starting torque and the motor does not start.',
 tables:[{title:'Phasors with all three lines (typical, E1 = reference)',...tbl(['Phasor','Magnitude','Angle'],[['E1 (A–N)','240 V','0°'],['I1','0.40 A','−65°'],['I2','0.40 A','−185°'],['I3','0.40 A','+55°']])},{title:'Observations',...tbl(['Condition','Starts and runs?','Rotating field?'],[['All three lines','Yes','Yes (120° apart)'],['Point A open (two lines)','Yes, almost normally','Yes (I2, I3 shifted)'],['A and B open (one line)','No','No (single pulsating field)']])}],
 graphs:[PH('Line currents: equal, 120° apart',[['E1',1,0,'v'],['I1',.7,-65],['I2',.7,-185],['I3',.7,55]])],
 calc:['Phase shift between line currents = 360° / 3 = 120°','Each current lags its voltage by about 65° (inductive windings)'],eq:EQ_1P,
 bank:[
 ['How are the windings connected in this circuit?','In wye (star) with neutral: 4, 5 and 6 are joined and connected to N, and lines A, B, C feed 1, 2, 3 through I1, I2, I3.',['wye star','star point to neutral']],
 ['What do the three current phasors look like with all lines connected, and what does it show?','They are equal in magnitude and 120° apart, which creates a normal rotating magnetic field.',['equal magnitude','120 degrees apart','rotating field']],
 ['With point A open, does the motor still start? Explain using the phasors.','Yes, it starts and runs almost normally: I2 and I3 are still phase-shifted (from two different phases), so a rotating field is maintained.',['yes runs almost normally','I2 I3 phase shifted','rotating field remains']],
 ['With A and B open, why doesn’t the motor start?','Only one winding carries current, giving a single alternating (pulsating) field with no rotation, so there is no starting torque.',['one winding single phase','pulsating not rotating','no starting torque']],
 ['Why must the single-phase test (A and B open) last only about 5 seconds?','The rotor is locked, so the winding draws a large current with no cooling from rotation; it would overheat.',['locked rotor high current','overheating']],
 ['Why do the currents lag the source voltage?','The windings are inductive (coils on iron), so their current lags the applied voltage.',['inductive windings','current lags voltage']]
 ]});
/* ---------- 7 Fig 4-27 ---------- */
const capSpec=(withA)=>({groups:[...(withA?[{g:['ps:4','dai:I1+','dai:E1+'],why:'Line 4 (A) feeds I1, with E1'},{g:['dai:I1-','sq:1'],why:'I1 to winding 1'}]:[{g:['ps:4','dai:E1+'],why:'E1 + on line A'},{g:['dai:I1-','sq:1'],why:'I1 to winding 1'}]),{g:['C:a','dai:I2+'],why:'Capacitor C1 feeds I2 (line B left open)'},{g:['dai:I2-','sq:2'],why:'I2 to winding 2'},{g:['ps:6','C:b','dai:I3+'],why:'Line 6 (C) feeds I3 and the other side of C1'},{g:['dai:I3-','sq:3'],why:'I3 to winding 3'},{g:['sq:4','sq:5','sq:6','ps:N1','dai:E1-'],why:'Star point to N, with E1 −'},{g:['ps:5'],why:'Point B stays open'},...(withA?[]:[{g:['dai:I1+'],why:'Point A open'}])],roles:{C:C46},swaps:AC4,penalty:withA?0:1});
C.push({id:'yc',exp:'Experiment 4',title:'Three-phase motor with capacitor C1 (Fig 4-27)',
 svg:threePhase(true),
 spec:[capSpec(true),capSpec(false)],
 sol:[['ps:4','dai:I1+'],['ps:4','dai:E1+'],['dai:I1-','sq:1'],['cl:2','dai:I2+'],['dai:I2-','sq:2'],['ps:6','dai:I3+'],['ps:6','cl:5'],['dai:I3-','sq:3'],['sq:4','sq:5'],['sq:5','sq:6'],['sq:6','ps:N2'],['ps:N2','dai:E1-']],
 solCtl:{cl_s1_0:true,cl_s1_1:true,cl_s1_2:true},set:[],
 setup:'Capacitive Load: all three capacitors of one section on (≈4.6 µF for 240 V 50 Hz). Raise the voltage slowly to 100 % while watching I2 and I3. Then open the capacitor switches: the motor keeps running on single-phase power.',
 explain:'Point B is left open and capacitor C1 feeds winding 2 from line C. The capacitor makes I2 lead while I3 lags, so they are shifted by roughly 90°, which is the equivalent of a two-phase supply: a rotating field exists at standstill and the motor starts. Once it runs, opening the capacitor switches leaves only single-phase power, yet the motor keeps turning, because the interaction of stator and rotor fields maintains rotation once moving. (In the lab procedure point A may already be open from the previous step; that also works.)',
 tables:[{title:'Phasors while starting (typical, E1 = reference)',...tbl(['Phasor','Magnitude','Angle'],[['E1','240 V','0°'],['I3 (direct from line C)','0.50 A','−45°'],['I2 (through C1)','0.42 A','+45°'],['I2 − I3 shift','—','≈ 90°']])},{title:'Observations',...tbl(['Step','Result'],[['Voltage raised with C1 in circuit','Motor starts and runs'],['C1 switched out after starting','Motor keeps running on single phase']])}],
 graphs:[PH('I2 leads, I3 lags: about 90° apart',[['E1',1,0,'v'],['I3',.75,-45],['I2',.65,45]])],
 calc:['X_C at 50 Hz for 4.6 µF = 1 / (2π × 50 × 4.6 µF) ≈ 690 Ω','All three capacitors in parallel: 0.66 + 1.33 + 2.65 ≈ 4.6 µF'],eq:EQ_1P,
 bank:[
 ['Why is the capacitor connected in series with winding 2?','To shift the phase of I2 so it leads I3 by about 90°, creating a rotating field from a single phase so the motor can start.',['phase shift','I2 leads about 90 degrees','rotating field starting torque']],
 ['Does the motor start when the voltage is raised? Explain using the phasors.','Yes. I2 (through the capacitor) leads and I3 lags, roughly 90° apart, which acts like a two-phase supply and produces a rotating field and starting torque.',['yes starts','about 90 degrees apart','like two-phase supply']],
 ['What happens when the capacitor is disconnected while the motor runs? What does it show?','The motor keeps running. A single-phase induction motor can keep turning once started because the rotor field interacts with the stator field to maintain rotation; it only needs help to start.',['keeps running','single phase can run once started','only needs help starting']],
 ['How did you get about 4.6 µF from the Capacitive Load module?','By switching on all three capacitors of one section in parallel: 0.66 + 1.33 + 2.65 ≈ 4.6 µF.',['three capacitors in parallel','values add']],
 ['Why does current through a capacitor lead the voltage?','A capacitor’s current is proportional to the rate of change of voltage, so it peaks a quarter cycle earlier: current leads voltage by 90° in an ideal capacitor.',['current proportional to rate of change of voltage','leads by 90 degrees']],
 ['Why is point B left open in this circuit?','So that winding 2 is fed only through the capacitor from line C, creating the phase-shifted current; line B must not feed it directly.',['winding 2 fed through capacitor','not directly from B']]
 ]});
/* ---------- 8–11 capacitor-start steps ---------- */
const SRCG=w=>[{g:['S:a','dai:E1+','dai:I1+',...(w?['dai:I2+']:[])],why:'Source line feeds E1 + and I1'+(w?' and I2':'')}];
const csSpec=(extra,w)=>({groups:[...SRCG(w),{g:['dai:I1-','cs:1'],why:'I1 to main winding 1'},...extra],roles:{S:SRC1},swaps:[['dai:I1+','dai:I1-',null],['dai:E1+','dai:E1-',null],['dai:I2+','dai:I2-',null]]});
C.push({id:'cs1',exp:'Experiment 4',title:'Capacitor-start motor: main winding only (Fig 4-28)',
 svg:wrap(240,`<circle class="s o" cx="60" cy="120" r="18"/><path class="s" d="M50 120 q5 -10 10 0 q5 10 10 0"/>`+L(38,142,80,100)+`<path class="f" d="M82 98 l-9 3 l6 6z"/>`+PL('60,102 60,40 232,40')+meter(250,40,'I1')+PL('268,40 380,40 380,80')+coilV(380,80,160,5)+PL('380,160 380,200 60,200 60,138')+L(150,40,150,107)+meter(150,120,'E1')+L(150,133,150,200)+dot(150,40)+dot(150,200)),
 spec:[csSpec([{g:['cs:2','ps:N1','dai:E1-'],why:'Main winding 2 and E1 − to N'}],0)],
 sol:[['ps:4','dai:E1+'],['ps:4','dai:I1+'],['dai:I1-','cs:1'],['cs:2','ps:N2'],['ps:N2','dai:E1-']],set:[],
 setup:'Single-phase from the variable output (4–N). At 10 % observe E1 and I1 on the Phasor Analyzer, then raise to 50 % briefly.',
 explain:'Only the main winding is connected to the single-phase supply. Its current lags the voltage (inductive winding). A single winding produces a pulsating, not rotating, field: the forces on the rotor bars cancel, so at standstill the torque is almost zero and the motor does not start (it would run only if turned by hand).',
 tables:[{title:'Phasors (typical, E1 = reference, rotor locked)',...tbl(['Phasor','Magnitude','Angle'],[['E1','120 V (50 %)','0°'],['I1 (main)','1.6 A','−75°']])},{title:'Observation',...tbl(['Step','Result'],[['50 % voltage, main winding only','Motor does not start']])}],
 graphs:[PH('Main current lags the voltage',[['E1',1,0,'v'],['I1',.8,-75]]),{title:'Single-phase speed–torque: no torque at zero speed',x:[0,0.08,0.2,0.35,0.5,0.6,0.55,0.35,0],y:[0,300,600,850,1050,1250,1380,1450,1500],xl:'Torque T (N·m)',yl:'Speed n (r/min)',y0:0,line:'path'}],
 calc:['Angle between I1 and E1 ≈ 75°: the main winding is strongly inductive'],eq:EQ_1P,
 bank:[
 ['What is connected in this circuit and what do E1 and I1 measure?','Only the main winding (1–2) across a single-phase source. E1 measures the source voltage; I1 measures the main-winding current.',['main winding only','E1 source voltage','I1 main current']],
 ['Does the motor start at 50 % voltage? Why?','No. A single winding gives a pulsating field, not a rotating one; the forces on the rotor cancel, so the starting torque is almost zero.',['no','pulsating field','no starting torque']],
 ['Describe the phase of I1 relative to E1 and explain it.','I1 lags E1 (about 75°) because the main winding has many turns on iron: it is highly inductive.',['lags','inductive winding']],
 ['What would happen if you turned the rotor by hand with power on?','It would keep turning in that direction, because once moving the rotor currents interact with the stator field to give torque.',['keeps turning','torque once rotating']],
 ['Sketch/describe the speed–torque curve of a simple single-phase induction motor.','Torque is nearly zero at standstill, rises to a maximum at medium-high speed, then falls back to zero near synchronous speed.',['zero torque at zero speed','maximum then falls to zero near synchronous speed']],
 ['What must be added to make this motor start by itself?','A second winding with a phase-shifted current (an auxiliary winding, ideally with a capacitor) to create a rotating field at standstill.',['auxiliary winding','phase shifted current','capacitor']]
 ]});
C.push({id:'cs2',exp:'Experiment 4',title:'Capacitor-start motor: main + auxiliary winding (Fig 4-29)',
 svg:wrap(260,one(400)+MAIN+AUXM+L(400,85,400,100)+coilV(400,100,160,4)+L(400,160,400,230)+dbox(250,92,190,90)),
 spec:[csSpec([{g:['dai:I2-','cs:3'],why:'I2 to auxiliary winding 3'},{g:['cs:2','cs:4','ps:N1','dai:E1-'],why:'Main 2, auxiliary 4 and E1 − to N'}],1)],
 sol:[['ps:4','dai:E1+'],['ps:4','dai:I1+'],['ps:4','dai:I2+'],['dai:I1-','cs:1'],['dai:I2-','cs:3'],['cs:2','ps:N2'],['cs:4','cs:2'],['ps:N2','dai:E1-']],set:[],
 setup:'At 10 % compare the angles of I1 and I2 with E1, then 50 % briefly. Keep it short: the auxiliary winding can overheat and the breaker may trip.',
 explain:'The auxiliary winding (3–4) is in parallel with the main winding. It has fewer turns of finer wire, so it is more resistive and less inductive: its current I2 lags E1 less than the main current I1. The two currents are shifted by less than 90° (about 40°), which is enough for a weak rotating field: the motor starts in applications needing little starting torque. The fine wire cannot carry this current for long.',
 tables:[{title:'Phasors at start (typical, E1 = reference)',...tbl(['Phasor','Magnitude','Angle'],[['E1','120 V','0°'],['I1 (main)','1.6 A','−75°'],['I2 (auxiliary)','1.9 A','−35°'],['Shift I2 − I1','—','≈ 40° (< 90°)']])},{title:'Observations',...tbl(['Question','Answer'],[['I2 shifted less than I1 from E1?','Yes (more resistive)'],['Shift between I1 and I2 < 90°?','Yes'],['Motor starts at 50 %?','Yes, weakly']])}],
 graphs:[PH('Auxiliary current lags less: shift < 90°',[['E1',1,0,'v'],['I1',.75,-75],['I2',.85,-35]])],
 calc:['Phase shift = (−35°) − (−75°) = 40°'],eq:EQ_1P,
 bank:[
 ['How is the auxiliary winding connected relative to the main winding?','In parallel with it, across the same single-phase source, with its own ammeter I2.',['parallel','same source']],
 ['Why does I2 lag E1 less than I1 does?','The auxiliary winding has fewer turns of finer wire: higher resistance and lower inductance, so its current is more in phase with the voltage.',['higher resistance','lower inductance','more in phase']],
 ['Is the phase shift between I1 and I2 equal to 90°? Does the motor start?','No, it is less than 90° (about 40°), but it still creates a rotating field, so the motor starts, with low starting torque.',['less than 90','still a rotating field','starts with low torque']],
 ['Why can’t the auxiliary winding stay connected for long?','It is made of fine wire and cannot carry high current for more than a few seconds without overheating.',['fine wire','overheats']],
 ['Calculate the phase shift if I1 is at −75° and I2 at −35°.','Shift = −35° − (−75°) = 40°.',['40 degrees']],
 ['What is the purpose of the auxiliary winding?','To produce a second, phase-shifted current so that a rotating magnetic field and starting torque exist at standstill.',['phase shifted current','rotating field','starting torque']]
 ]});
C.push({id:'cs3',exp:'Experiment 4',title:'Capacitor-start motor: capacitor in series with auxiliary (Fig 4-30)',
 svg:wrap(260,one(400)+MAIN+AUXM+L(400,85,400,100)+coilV(400,100,150,4)+L(400,150,400,180)+capV(400,187)+L(400,191,400,230)+dbox(250,92,190,112)),
 spec:[csSpec([{g:['dai:I2-','cs:3'],why:'I2 to auxiliary winding 3'},{g:['cs:4'],why:'4 joins only the capacitor (inside the module)'},{g:['cs:2','cs:5','ps:N1','dai:E1-'],why:'Main 2, capacitor 5 and E1 − to N'}],1)],
 sol:[['ps:4','dai:E1+'],['ps:4','dai:I1+'],['ps:4','dai:I2+'],['dai:I1-','cs:1'],['dai:I2-','cs:3'],['cs:2','ps:N2'],['cs:5','cs:2'],['ps:N2','dai:E1-']],set:[],
 setup:'At 10 % check the I1–I2 shift, then 50 %. Let it run a few minutes and watch I2: the breaker on the module trips (reset it before the next step).',
 explain:'The start capacitor (4–5) is now in series with the auxiliary winding. It makes I2 lead E1 while I1 still lags, so the two currents are about 90° apart: a true rotating field and a strong starting torque. Because nothing disconnects the auxiliary circuit, it keeps carrying current while running; after a few minutes the fine-wire winding heats up and the circuit breaker trips, and I2 disappears.',
 tables:[{title:'Phasors at start (typical, E1 = reference)',...tbl(['Phasor','Magnitude','Angle'],[['E1','120 V','0°'],['I1 (main)','1.6 A','−75°'],['I2 (aux + capacitor)','1.2 A','+15°'],['Shift I2 − I1','—','≈ 90°']])},{title:'Observations',...tbl(['Question','Answer'],[['Shift ≈ 90°?','Yes'],['Motor starts at 50 %?','Yes, strongly'],['After a few minutes','Auxiliary overheats; breaker trips, I2 disappears']])}],
 graphs:[PH('Capacitor makes I2 lead: about 90° apart',[['E1',1,0,'v'],['I1',.75,-75],['I2',.6,15]])],
 calc:['Phase shift = 15° − (−75°) = 90°'],eq:EQ_1P,
 bank:[
 ['What changes when the capacitor is put in series with the auxiliary winding?','I2 now leads E1, while I1 lags, so the currents are about 90° apart instead of less than 90°.',['I2 leads','about 90 degrees']],
 ['Why is a 90° shift better than the shift without the capacitor?','A 90° shift (with windings 90° apart) gives a uniform rotating field, so the starting torque is much higher.',['uniform rotating field','higher starting torque']],
 ['Describe what happens after the motor has run for a few minutes and explain why.','The auxiliary winding stays in circuit, overheats, and the circuit breaker trips, so I2 disappears. The fine-wire auxiliary winding is only rated for short (intermittent) duty.',['breaker trips','auxiliary overheats','intermittent duty']],
 ['Calculate the phase shift if I1 = −75° and I2 = +15°.','Shift = 15° − (−75°) = 90°.',['90 degrees']],
 ['How is terminal 4 used in this circuit?','Terminal 4 is the junction of the auxiliary winding and capacitor inside the module; no lead goes to it. The circuit runs 3 → winding → 4 → capacitor → 5 → N.',['junction inside module','no lead needed']],
 ['What device should be added to avoid the overheating problem?','A centrifugal switch in series with the auxiliary circuit to disconnect it at about 75 % of normal speed.',['centrifugal switch','disconnect at about 75 percent speed']]
 ]});
C.push({id:'cs4',exp:'Experiment 4',title:'Capacitor-start motor with centrifugal switch (Fig 4-31)',
 svg:wrap(260,one(400)+MAIN+AUXM+L(400,85,400,94)+swV(400,94,124)+L(400,127,400,134)+coilV(400,134,174,4)+L(400,174,400,186)+capV(400,192)+L(400,196,400,230)+dbox(250,90,190,124)),
 spec:[csSpec([{g:['dai:I2-','cs:6'],why:'I2 to centrifugal switch 6'},{g:['cs:7','cs:3'],why:'Switch 7 to auxiliary winding 3'},{g:['cs:4'],why:'4 joins only the capacitor (inside the module)'},{g:['cs:2','cs:5','ps:N1','dai:E1-'],why:'Main 2, capacitor 5 and E1 − to N'}],1)],
 sol:[['ps:4','dai:E1+'],['ps:4','dai:I1+'],['ps:4','dai:I2+'],['dai:I1-','cs:1'],['dai:I2-','cs:6'],['cs:7','cs:3'],['cs:2','ps:N2'],['cs:5','cs:2'],['ps:N2','dai:E1-']],set:[],
 setup:'Reset the module breaker first. Raise the voltage slowly to 100 % while watching I1 and I2.',
 explain:'The complete capacitor-start motor: centrifugal switch (6–7), auxiliary winding (3–4) and capacitor (4–5) in series, all in parallel with the main winding. At standstill the switch is closed, I2 leads by about 90° and the motor starts strongly. At about 75 % of normal speed the centrifugal switch opens, cutting the auxiliary circuit: I2 drops to zero and the motor continues on the main winding alone, since the rotating field is maintained by the interaction of the stator and rotor fields.',
 tables:[{title:'Phasors (typical, E1 = reference)',...tbl(['Phasor','Starting','Running'],[['I1 (main)','1.6 A at −75°','0.9 A at −60°'],['I2 (auxiliary)','1.2 A at +15°','0 A (switch open)']])},{title:'Observations',...tbl(['Question','Answer'],[['Motor starts?','Yes'],['Why I2 disappears','Centrifugal switch opens at ≈75 % speed']])}],
 graphs:[PH('Starting: I2 leads I1 by about 90°',[['E1',1,0,'v'],['I1',.75,-75],['I2',.6,15]]),PH('Running: auxiliary disconnected, only I1',[['E1',1,0,'v'],['I1',.45,-60]])],
 calc:['Switch opens at about 0.75 × 1500 ≈ 1100 r/min'],eq:EQ_1P,
 bank:[
 ['List the elements of the auxiliary branch in order.','Centrifugal switch (6–7), auxiliary winding (3–4) and start capacitor (4–5), all in series, the branch being in parallel with the main winding.',['centrifugal switch','auxiliary winding','capacitor in series']],
 ['Explain why the I2 phasor disappears a little after the motor starts.','The centrifugal switch opens at about 75 % of normal speed and disconnects the auxiliary winding and capacitor, so I2 becomes zero.',['centrifugal switch opens','about 75 percent speed','auxiliary disconnected']],
 ['How can the motor keep running after the auxiliary circuit is disconnected?','Once rotating, the interaction between the stator field and the rotor currents keeps a rotating field going, so the main winding alone is enough.',['rotor and stator fields interact','main winding alone keeps running']],
 ['Why does I1 decrease after the motor reaches speed?','As speed rises the rotor’s counter-effect increases the winding impedance seen by the source (less slip), so the main current falls from the high starting value to the running value.',['less slip','current falls to running value']],
 ['Why is the capacitor needed only while the motor is starting?','Because the capacitor is in the circuit only during starting; the centrifugal switch removes it once the motor is running.',['capacitor only during starting','removed by switch']],
 ['What would happen if the centrifugal switch failed to open?','The auxiliary winding would stay energised, overheat and trip the breaker (or be damaged), as seen in the previous step.',['auxiliary overheats','breaker trips']]
 ]});
window.CIRCUITS=C;
})();
/* extra question bank (no question names the circuit type) */
(function(){
const X={
sep:[
['What is the role of the dynamometer in this setup, and which mode is it set to?','It loads the motor like a brake and measures its torque and speed. It is set to DYN. with manual load control.',['applies a load like a brake','measures torque and speed','DYN mode']],
['Why is the field fed from the fixed DC output while the armature uses the variable DC output?','The field must stay constant so the flux stays constant, while the armature voltage must be varied to change the speed.',['field constant so flux constant','armature voltage varied to control speed']],
['With K1 = 7.5 r/min/V, estimate the no-load speed at E_A = 120 V.','n ≈ K1 × E = 7.5 × 120 = 900 r/min.',['n = K1 × E','about 900 r/min']],
['With K2 = 1.28 N·m/A, how much extra armature current is needed to raise the torque from 0.4 to 0.8 N·m?','ΔI = ΔT / K2 = 0.4 / 1.28 ≈ 0.31 A.',['ΔI = ΔT / K2','about 0.31 A']],
['What happens if the field circuit opens while the armature is energised?','The flux falls to almost zero, so the speed rises dangerously (runaway) and the armature current can become very high.',['flux nearly zero','speed runaway','dangerous high current']],
['Why is the armature current small at no load?','Only the friction and windage torque must be supplied, so little current is needed; the counter-EMF almost balances the applied voltage.',['only friction torque','counter EMF balances applied voltage']],
['What is the counter-EMF and how is it related to speed?','It is the voltage induced in the rotating armature, opposing E_A. It is proportional to speed: n = K1 × E_CEMF.',['induced voltage opposing applied voltage','proportional to speed']],
['Why should the field be energised before applying armature voltage?','Without flux there is no counter-EMF and little torque, so the armature current would be very high and the motor could run away.',['no flux no counter EMF','high current or runaway']]],
ser:[
['What does the dynamometer do here, and why must some load be present before raising the voltage?','It brakes the motor and measures torque and speed. This motor must never run unloaded, or its speed runs away.',['load brake measures torque speed','prevents runaway']],
['Why does this motor give a very high starting torque?','At start the current is high, and the same current creates the field, so torque rises roughly with the square of the current.',['high current at start','field made by the same current','torque proportional to current squared']],
['Speed is 2050 r/min at 0.4 N·m and 1060 r/min at 1.6 N·m. Calculate the percentage speed drop.','(2050 − 1060) / 2050 × 100 ≈ 48 %.',['difference over initial speed','about 48 percent']],
['E_A tends to drop as torque increases. Why, and what must you do?','The larger current causes more voltage drop in the supply and leads; readjust the voltage knob to keep E_A constant.',['larger current more voltage drop','readjust knob to keep E_A constant']],
['Why must the load not be removed before the machine is shut down?','With voltage applied and no load the motor would be unloaded, and its speed would run away.',['unloaded','runaway']],
['Is the speed–torque relation linear? Explain.','No. The flux changes with the current (and saturates), so K1 and K2 change with the load.',['not linear','flux changes with current','K1 and K2 vary']],
['How would you reverse the direction of rotation of this motor?','Reverse either the armature or the field winding connections, not both. Reversing the supply polarity does not reverse it.',['reverse armature or field only','not the supply polarity']],
['Which terminals put the field winding in series with the armature?','Series winding 3–4: I1 − to 3, and 4 to armature terminal 1.',['3 and 4','4 to armature 1']]],
shu:[
['Why is the rheostat placed in series with the field winding rather than the armature?','It controls the field current (and flux) with very little power loss, because the field current is small.',['controls field current and flux','small current low loss']],
['Speed falls from 1402 to 1339 r/min between 0.2 and 1.6 N·m. Calculate the speed regulation.','(1402 − 1339) / 1339 × 100 ≈ 4.7 %.',['difference over full-load speed','about 4.7 percent']],
['Why does the speed drop slightly with load even though the flux is constant?','More torque needs more armature current; the I_A × R_A drop reduces the counter-EMF, so the speed falls a little.',['more armature current','I_A R_A drop','counter EMF falls']],
['What happens to the speed if you increase the field rheostat resistance?','Field current and flux decrease, so K1 rises and the speed increases.',['less field current','less flux','speed increases']],
['Why does I2 stay nearly constant as the load increases?','The field branch is across a constant supply voltage, so its current depends only on the voltage and branch resistance, not on the load.',['constant supply voltage','independent of load']],
['Give a suitable application for this motor and justify it.','Machine tools, fans or conveyors, because they need a nearly constant speed under a varying load.',['nearly constant speed','machine tools fans conveyors']],
['What protection is needed when starting this motor, and why?','The starting armature current must be limited (starting resistor or reduced voltage) because there is no counter-EMF at standstill.',['limit starting current','no counter EMF at standstill']],
['Which meter reads the armature current and which reads the field current?','I1 reads the armature current (in series with the armature); I2 reads the field current (in the field branch).',['I1 armature current','I2 field current']]],
cmp:[
['Speed falls from 1310 to 1045 r/min between 0.2 and 2.0 N·m. Calculate the percentage drop.','(1310 − 1045) / 1310 × 100 ≈ 20 %.',['difference over initial speed','about 20 percent']],
['Why does the speed fall more than when only the parallel field is used?','The series winding adds flux as the load current rises; more flux lowers K1, so the speed drops more.',['series winding adds flux','K1 decreases','speed drops more']],
['Why does this motor start with more torque than one with only a parallel field?','At start the large current in the series winding adds flux, so torque per amp (K2) is higher.',['high starting current','extra flux from series winding','higher K2']],
['What does each meter measure: I1, I2 and E1?','I1 the armature (series) current, I2 the shunt field current, E1 the armature voltage E_A.',['I1 armature current','I2 field current','E1 armature voltage']],
['Give an application suited to this motor.','Presses, shears, lifts or compressors: they need good starting torque and stable speed without runaway.',['high starting torque','no runaway','presses lifts compressors']],
['How can you tell from the measurements that the fluxes add rather than oppose?','The speed falls smoothly as load increases. If the speed rose or became unstable with load, the series field would be opposing.',['speed falls with load','rising or unstable speed means opposing']],
['If the parallel field opened while running, what would happen?','Only the series field would remain; at light load the flux would be weak and the speed would rise sharply, possibly running away.',['only series field left','speed rises','runaway at light load']],
['Why is E_A readjusted at each torque step?','To keep the armature voltage constant, so the curve shows only the effect of the load.',['keep voltage constant','only the effect of load']]],
im3:[
['Calculate the slip at the nominal point, n = 1385 r/min.','s = (1500 − 1385) / 1500 ≈ 0.077 = 7.7 %.',['(ns − n) / ns','about 7.7 percent']],
['Calculate the mechanical output power at T = 1.2 N·m and n = 1385 r/min.','P = T × 2πn/60 = 1.2 × 145 ≈ 174 W.',['P = T × ω','about 174 W']],
['Why does the rotor current frequency rise with slip, and how does this shape the curve?','Rotor frequency = s × f. Higher frequency raises the rotor reactance, so rotor current stops growing in proportion to slip and the curve bends over at the breakdown torque.',['rotor frequency s × f','rotor reactance increases','curve bends to breakdown']],
['At no load P ≈ 82 W and S ≈ 273 VA. Calculate the power factor and comment.','PF = 82 / 273 ≈ 0.30. It is very low because the current is mainly magnetising current.',['P / S','about 0.3','mainly magnetising current']],
['Why are the windings connected in wye on this supply?','Each winding is rated about 240 V; in wye each sees 415 / √3 ≈ 240 V from the 415 V line supply.',['winding rated 240 V','415 / √3']],
['What do E1 and E2 measure, and what do I1 and I2 measure?','E1 and E2 measure line-to-line voltages; I1 and I2 measure the currents in two of the lines.',['line voltages','line currents']],
['Why does the motor draw a high current at low speed or at start?','The slip is large, so large currents are induced in the rotor and the stator current rises to several times nominal.',['large slip','large rotor currents','several times nominal']],
['What happens beyond the breakdown torque, and why is it unstable?','More load reduces the torque further, so the speed collapses quickly; the motor cannot find a stable operating point.',['torque decreases with more slip','speed collapses']]],
y3:[
['Calculate the line-to-line voltage if each winding has 240 V line-to-neutral.','240 × √3 ≈ 415 V.',['multiply by √3','about 415 V']],
['What are points A, B and C on the diagram used for?','They are places where a line can be disconnected to test operation on two phases or on one phase.',['open a line','test two-phase or single-phase']],
['With A open, how do I2 and I3 change?','They increase because the two remaining windings carry the load, but they remain phase-shifted.',['currents increase','still phase shifted']],
['Why is the star point connected to N important when one line is opened?','Each remaining winding still gets its own phase voltage, so two phase-shifted currents remain and the field still rotates.',['star point to neutral','each winding own phase voltage','currents stay shifted']],
['How would you reverse the direction of rotation in this circuit?','Swap any two of the lines A, B, C to reverse the phase sequence.',['swap two lines','phase sequence reversed']],
['What does E1 measure and why is it useful?','The line A to neutral voltage, the voltage of one winding; it is the reference phasor for the currents.',['line to neutral','reference phasor']],
['Why does each current lag by about 65° rather than 90°?','The windings have resistance and the motor absorbs active power (losses and output), so the current is not purely inductive.',['resistance and active power','not purely inductive']],
['What is a pulsating field and why can it not start the rotor?','A field that changes strength along one axis without rotating. It acts like two equal fields rotating in opposite directions whose torques cancel at standstill.',['changes along one axis','two opposite rotating fields','torques cancel at standstill']]],
yc:[
['Calculate the reactance of a 4.6 µF capacitor at 50 Hz.','X_C = 1 / (2π × 50 × 4.6 µF) ≈ 690 Ω.',['1 / (2πfC)','about 690 Ω']],
['Why does the required capacitor value depend on supply voltage and frequency?','The reactance (1/2πfC) and the needed winding current depend on V and f, so C is chosen to give about 90° shift and suitable current on each supply.',['reactance depends on frequency','chosen for 90° shift and current']],
['What would happen with a much smaller capacitor?','Winding 2 would get little current and a poor phase shift, giving a weak rotating field and low starting torque; the motor might not start.',['small current','weak field','may not start']],
['Why is this said to make a two-phase supply from a single phase?','Two currents about 90° apart in two windings behave like a two-phase system and produce a rotating field.',['two currents 90° apart','rotating field']],
['What happens to I2 when the capacitor switches are opened?','I2 drops to zero; the motor keeps running on the remaining winding(s).',['I2 becomes zero','motor keeps running']],
['Could the capacitor stay connected while running? Comment.','Only if it and the winding are rated for continuous duty; otherwise the winding or capacitor may overheat.',['only if rated for continuous duty','risk of overheating']],
['How do the I2 and I3 phasors differ with C1 in circuit?','I3 lags E1 (inductive), I2 leads (capacitive); they are roughly 90° apart.',['I3 lags','I2 leads','about 90°']],
['Which capacitor value would you use on a 220 V 60 Hz network?','4.2 µF, from the table.',['4.2 µF']]],
cs1:[
['What is the synchronous speed of this 4-pole motor on 50 Hz?','n_s = 120 × 50 / 4 = 1500 r/min.',['120 f / p','1500 r/min']],
['Why is the current high while the rotor is stationary?','With the rotor locked there is no rotation effect, so the impedance is low and the current is high.',['locked rotor','low impedance high current']],
['Why might the motor overheat if left energised without turning?','The high locked-rotor current flows continuously with no cooling from rotation.',['high current continuous','no cooling']],
['Explain the single-winding field as two rotating fields.','The pulsating field equals two equal fields rotating in opposite directions; at standstill their torques cancel, but once turning, one dominates.',['two opposite fields','cancel at standstill','one dominates when turning']],
['What does the angle between E1 and I1 tell you about the winding?','A large lag (about 75°) shows a highly inductive winding with small resistance.',['large lag','inductive']],
['Name two ways used in the lab to give a single-phase motor starting torque.','An auxiliary winding with a different R/X ratio, or an auxiliary winding with a capacitor in series.',['auxiliary winding','capacitor in series']],
['Why is E1 connected across the source?','The winding is directly across the source, so E1 reads the source (and winding) voltage, used as the phasor reference.',['same voltage as winding','reference phasor']],
['If you push the rotor by hand with power on, which way will it turn?','In whichever direction it is pushed; a single winding has no preferred direction.',['either direction','the direction it is pushed']]],
cs2:[
['Why is the main winding made with more turns of thicker wire?','To carry the running current continuously and to have high inductance for efficient running.',['continuous running current','high inductance']],
['What sets the angle of each winding current relative to E1?','The winding’s reactance-to-resistance ratio: angle = arctan(X / R).',['X / R ratio','arctan']],
['I1 lags by 75° and I2 by 35°. Which winding is more resistive?','The auxiliary winding, because its current lags less.',['auxiliary winding','smaller lag']],
['Why is the starting torque lower than with a capacitor?','A shift below 90° gives a weaker, elliptical rotating field, so starting torque is lower.',['less than 90°','weaker elliptical field']],
['What happens to the auxiliary current as the rotor speeds up?','It decreases somewhat, but keeps flowing as long as the winding is connected.',['decreases','still flows while connected']],
['Why can the module breaker trip in this step?','The auxiliary winding exceeds its nominal current; the breaker protects the fine wire.',['auxiliary current above rating','protects the winding']],
['How are I1 and I2 connected to measure the winding currents?','Each ammeter is in series with its own winding: I1 with the main, I2 with the auxiliary.',['in series with each winding']],
['How does the total source current compare with the main winding alone?','It increases, because two windings in parallel now draw current.',['increases','windings in parallel']]],
cs3:[
['Why does the capacitor make I2 lead the voltage?','Its capacitive reactance is larger than the winding’s inductive reactance, so the branch is net capacitive and the current leads.',['capacitive reactance larger','net capacitive','current leads']],
['What is an intermittent-duty (start) capacitor?','A capacitor rated only for short use during starting, not for continuous operation.',['short time only','starting']],
['What would happen to starting torque if the capacitor were shorted out?','The branch becomes a plain auxiliary winding: shift below 90° and lower starting torque.',['shift less than 90°','lower torque']],
['What do you observe on the phasor display after a few minutes?','I2 disappears when the breaker trips because the auxiliary winding overheats.',['I2 disappears','breaker trips']],
['What phase shift between I1 and I2 do you expect, and why is it ideal?','About 90°, which gives the strongest, most uniform rotating field, like a two-phase motor.',['about 90°','uniform field maximum torque']],
['Why does the motor start more strongly than with the auxiliary winding alone?','The shift is about 90° instead of about 40°, so the rotating field is much stronger.',['90° instead of less','stronger field']],
['Trace the path of the current I2.','Source → I2 → 3 → auxiliary winding → 4 → capacitor → 5 → N.',['through auxiliary winding','through capacitor','back to N']],
['Why must the breaker be reset before the next step?','It opened the auxiliary circuit; without resetting it, no auxiliary current flows and the motor cannot start.',['circuit opened','needed for starting']]],
cs4:[
['At about what speed does the centrifugal switch open?','At about 75 % of normal speed, roughly 1100 r/min.',['75 percent','about 1100 r/min']],
['Trace the path of the auxiliary current.','Source → I2 → 6 → switch → 7 → 3 → auxiliary winding → 4 → capacitor → 5 → N.',['switch','auxiliary winding','capacitor']],
['Why must the switch be in series with both the winding and the capacitor?','So that opening it removes both from the circuit, protecting the fine-wire winding and the start capacitor.',['removes both','protects them']],
['What happens if the motor is overloaded and slows below the switch speed?','The switch recloses and re-energises the auxiliary circuit; if it lasts, it overheats.',['switch recloses','auxiliary energised again','overheats']],
['Compare the starting and running values of I1.','Starting current is high (about 1.6 A) and running current lower (about 0.9 A) because the slip decreases.',['starting higher','running lower','slip decreases']],
['Why is the running angle of I1 smaller than at start?','When running, the motor delivers mechanical power, so the active part of the current rises and the angle falls.',['active power','angle decreases']],
['Give a typical application of this motor.','Compressors, pumps, refrigerators or washing machines: high starting torque from a single-phase supply.',['high starting torque','single-phase applications']],
['Which two observations confirm the switch opened?','The I2 phasor drops to zero and I1 falls to its running value.',['I2 zero','I1 falls']]]
};
window.CIRCUITS.forEach(c=>{if(X[c.id])c.bank=c.bank.concat(X[c.id])});
})();
