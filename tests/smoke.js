/* ชุดทดสอบอัตโนมัติ: เปิดทุกหน้าในโหมดเครื่อง (ไม่ต่อฐานข้อมูล) ทั้งตอนไม่มีข้อมูลและมีข้อมูลตัวอย่าง แล้วตรวจว่าไม่มี error
   วิธีรัน: node tests/smoke.js   (ต้องมี playwright และ Chrome/Chromium) */
const path=require('path');
let pw;try{pw=require('playwright')}catch(e){pw=require('/opt/npm-tools/node_modules/playwright')}
const FILE='file://'+path.resolve(__dirname,'..','index.html');
(async()=>{
 const opt={args:['--no-sandbox']};try{require('fs').accessSync('/usr/bin/google-chrome');opt.executablePath='/usr/bin/google-chrome'}catch(e){}
 const b=await pw.chromium.launch(opt);const pg=await b.newPage({viewport:{width:1300,height:900}});const errs=[];
 pg.on('pageerror',e=>errs.push(e.message));
 await pg.route('**/*',r=>/^(file|blob|data):/.test(r.request().url())?r.continue():r.abort());
 await pg.goto(FILE);await pg.waitForTimeout(800);const l=await pg.$('#sbloc');if(l){await l.click();await pg.waitForTimeout(200)}
 const res=await pg.evaluate(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)),out=[],fail=[];
  async function visitAll(tag){for(const p of VALID){try{page=p;if(p==='job'||p==='cost'){cur=0}draw();await sl(60);if(p==='docs'){for(const d of ['q','p','i','d']){doc=d;docsHub&&docsHub();await sl(40)}}}catch(e){fail.push(tag+':'+p+': '+e.message)}}out.push(tag+' '+VALID.length+' หน้า')}
  await visitAll('ว่าง');
  const ym=ZT.slice(0,7);
  CUD['ลูกค้า ก']={credit:30};CU.push('ลูกค้า ก');
  J.push({id:'QT-T1',cust:'ลูกค้า ก',st:'pricing',doc:'tax',recv:ym+'-01',items:[{n:'A-01',q:2,p:null,r:[]}]},
   {id:'JO-T2',cust:'ลูกค้า ก',st:'active',doc:'tax',po:'PO-1',recv:ym+'-02',due:ym+'-20',items:[{n:'B-01',q:3,p:100,r:['ตัด','QC']}]},
   {id:'JO-T3',cust:'ลูกค้า ก',st:'done',doc:'tax',po:'PO-2',recv:ym+'-03',due:ym+'-10',ivno:'69-1201',ivdate:ym+'-05',billNo:'BL69-001',items:[{n:'C-01',q:1,p:5000}]});
  BILLS.push({no:'BL69-001',date:ym+'-06',cust:'ลูกค้า ก',inv:['JO-T3'],tot:5350});
  EM.push({id:9,from:'x',subj:'PO-1',got:'g',at:'a',snip:'s',type:'po',conf:90,why:'w',cust:'ลูกค้า ก',att:'',items:[{n:'A-01',q:2}],done:false,po:'PO-9',files:[]});
  PAY.emps.push({id:'E1',code:'T1',name:'ทดสอบ',nick:'ท',pos:'ช่าง',wage:400,start:'2024-01-01',sso:true,bonus:true,on:true});PAY.emps.push({id:'E2',code:'T2',name:'รายเดือน',nick:'',pos:'',wage:1000,mon:30000,start:'2024-01-01',sso:true,bonus:false,on:true});PAY.att[ym+'-02']={E1:{s:'W',ot:1}};{const dn=pDates(ym).find(function(d){return pType(d)==='N'});(PAY.att[dn]=PAY.att[dn]||{}).E2={s:'A'}}
  {const r=pCalc(PAY.emps[1],ym);if(Math.round(r.L.reg)!==29000)fail.push('เงินเดือนรายเดือนผิด '+r.L.reg);if(r.sso!==875)fail.push('ปกส.รายเดือนผิด '+r.sso)}
  /* ค่าบ้านพัก + น้ำไฟหารกัน: หักเฉพาะคนที่คิดค่าบ้าน เดือนถัดไปใช้ค่าบ้านเดิม แก้เดือนหลังไม่กระทบเดือนก่อน */
  {const [a,b2]=PAY.emps,n0=pCalc(a,ym).net,m0=pCalc(b2,ym).net,nx=zadd(ym+'-28',5).slice(0,7),pv=zadd(ym+'-01',-1).slice(0,7);
   pHsSet(ym,'E1',500);Object.assign(pHsPut(ym),{w:100,e:800,g:101});if(Math.abs(n0-pCalc(a,ym).net-1501)>.001||pCalc(b2,ym).net!==m0)fail.push('หักค่าบ้านคนเดียวผิด');
   pHsSet(ym,'E2',600);const x=pCalc(a,ym),z=pCalc(b2,ym);if(x.hr!==500||z.hr!==600||x.hu!==500.5||z.hu!==500.5)fail.push('หารค่าน้ำไฟผิด');
   if(pCalc(a,nx).hr!==500||pCalc(a,nx).hu!==0||pCalc(a,pv).hr!==0)fail.push('ค่าบ้านข้ามเดือนผิด');
   pHsSet(nx,'E1',0);if(pCalc(a,nx).hr!==0||pCalc(b2,nx).hr!==600||pCalc(a,ym).hr!==500)fail.push('แก้ค่าบ้านเดือนหลังกระทบเดือนก่อน');PHO=true}
  /* ขึ้นค่าแรงปีหน้า: งวดปีเก่าต้องไม่เปลี่ยน ทั้งก่อนและหลังข้ามปี */
  {const y=+ZT.slice(0,4),e=PAY.emps[0],z=ZT;pYearSync();const a=pCalc(e,ym).inc;pSetRate(e,y+1,{w:450});if(pCalc(e,ym).inc!==a||e.wage!==400)fail.push('ขึ้นค่าแรงปีหน้าแล้วงวดปีนี้เปลี่ยน');
   ZT=(y+1)+'-01-02';pYearSync();if(e.wage!==450||pCalc(e,ym).inc!==a||pAt(e,(y+1)+'-01').wage!==450)fail.push('ข้ามปีแล้วค่าแรงผิด');ZT=z;delete e.wy;e.ry=y;e.wage=400}
  MC.bills=[{id:'b1',d:ym+'-04',x:'ค่าไฟ',c:'ค่าไฟ',a:1000}];
  await visitAll('มีข้อมูล');
  /* ทดสอบการรวมข้อมูลสองเครื่อง */
  const m=mg3({A:[{id:1}]},{A:[{id:1},{id:2}]},{A:[{id:1},{id:3}]});if(m.A.length!==3)fail.push('mg3 รวมไม่ครบ');
  return{out,fail}});
 console.log(res.out.join('\n'));
 const all=res.fail.concat(errs);
 if(all.length){console.log('ไม่ผ่าน:\n'+all.join('\n'));process.exitCode=1}else console.log('ผ่านทั้งหมด');
 await b.close()})();
