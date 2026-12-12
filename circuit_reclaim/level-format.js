'use strict';
globalThis.LevelFormat=(()=>{
 const T=32, lists=['doors','rooms','lifts','consoles','repairs','enemies','codePads','props','cargo','puzzles'];
 const clone=o=>JSON.parse(JSON.stringify(o));
 const cells=d=>{const x=Math.floor(d.x/T),y=Math.floor(d.y/T);return d.vertical?[[x,y-1],[x,y]]:[[x-1,y],[x,y]]};
 const ref=(a,n)=>Number.isInteger(n)&&n>=0&&n<a.length;
 const safe=s=>typeof s==='string'&&s.length>0&&s.length<=100&&!/[<>&"']/.test(s);
 function validate(l,cat=globalThis.LEVEL_CATALOG){
  const errors=[],warnings=[],err=m=>errors.push(m),warn=m=>warnings.push(m);
  if(!l||l.version!==1||!Number.isInteger(l.deck)||l.deck<1||l.deck>12)return {errors:['Expected a version 1 deck numbered 1–12.'],warnings};
  if(!Number.isInteger(l.w)||!Number.isInteger(l.h)||l.w!==l.h||l.w<9||l.w>100)return {errors:['Deck must be square, 9–100 tiles.'],warnings};
  if(!Array.isArray(l.map)||l.map.length!==l.h||l.map.some(r=>!Array.isArray(r)||r.length!==l.w||r.some(v=>![0,1,2,3,4].includes(v))))return {errors:['Invalid terrain matrix.'],warnings};
  if(lists.some(k=>!Array.isArray(l[k])||l[k].some(o=>!o||typeof o!=='object'||Array.isArray(o))))return {errors:['Missing or invalid object collections.'],warnings};
  if(!safe(l.name)||l.group!==cat.DECKS[l.deck-1].group)err('Invalid deck name or clearance group (the campaign group is fixed).');
  const inside=(x,y)=>Number.isInteger(x)&&Number.isInteger(y)&&x>=0&&y>=0&&x<l.w&&y<l.h;
  const point=(p)=>p&&Number.isFinite(p.x)&&Number.isFinite(p.y)&&inside(Math.floor(p.x/T),Math.floor(p.y/T));
  const tile=p=>point(p)?l.map[Math.floor(p.y/T)][Math.floor(p.x/T)]:-1;
  const rcheck=(a,n,s,optional=false)=>{if(!(optional&&n==null)&&!ref(a,n))err(s+' has an invalid reference.')};
  const covered=new Set();
  l.doors.forEach((d,i)=>{if(!point(d)||typeof d.vertical!=='boolean'||typeof d.locked!=='boolean'||(d.vertical?(d.x%T!==16||d.y%T!==0):(d.x%T!==0||d.y%T!==16)))err('Door '+(i+1)+' is not aligned to two tiles.');for(const [x,y] of cells(d)){const key=x+','+y;if(!inside(x,y)||l.map[y][x]!==0||covered.has(key))err('Door '+(i+1)+' needs two unique floor tiles.');covered.add(key)}});
  l.rooms.forEach((r,i)=>{if(!safe(r.name)||!['room','lift','console','restricted','heal'].includes(r.kind)||!safe(r.fixture)||!inside(r.x1,r.y1)||!inside(r.x2,r.y2)||r.x1>r.x2||r.y1>r.y2)err('Room '+(i+1)+' has invalid bounds or properties.');rcheck(l.doors,r.door,'Room '+(i+1),true);rcheck(l.rooms,r.parent,'Room '+(i+1)+' parent',true);if(!Array.isArray(r.mazeLinks))err('Room '+(i+1)+' needs mazeLinks array.');else r.mazeLinks.forEach(d=>rcheck(l.doors,d,'Room maze link'));});
  if(!l.rooms.length)err('At least one room is required.');
  const routes=cat.ROUTES.filter(r=>r.floors.includes(l.deck-1)).map(r=>r.id).sort().join(',');
  if(l.lifts.map(l=>l.id).sort().join(',')!==routes)err('Required elevator stops: '+routes+'. Move them, but do not change the ship routes.');
  l.lifts.forEach((o,i)=>rcheck(l.rooms,o.room,'Lift '+o.id));l.repairs.forEach((o,i)=>{rcheck(l.rooms,o.room,'Repair '+(i+1));if(!Number.isFinite(o.remaining)||o.remaining<0)err('Invalid repair uses.')});
  for(const k of ['lifts','repairs','enemies','codePads','cargo','consoles'])l[k].forEach((o,i)=>{if(!point(o))err(k+' '+(i+1)+' lies outside deck.');else if(tile(o)!==0)(k==='lifts'?err:warn)(k+' '+(i+1)+' is not on ordinary floor.');});
  const models=new Set(cat.types.map(t=>t.id));l.enemies.forEach((e,i)=>{if(!models.has(e.model)||e.model==='001')err('Droid '+(i+1)+' has an invalid hostile model.');if(!Number.isFinite(e.angle))err('Droid '+(i+1)+' needs an angle.');rcheck(l.cargo,e.freightAssignment,'Droid freight assignment',true);if(e.guardPost&&!point(e.guardPost))err('Invalid guard post.');if(e.reactorPost){if(!point(e.reactorPost))err('Invalid reactor post.');if(e.reactorPost.room!==-1)rcheck(l.rooms,e.reactorPost.room,'Reactor post room');}});
  if(l.enemies.filter(e=>e.model==='999').length!==(l.deck===12?1:0))err('Exactly one 999 High Commander is required on deck 12 only.');
  l.consoles.forEach((c,i)=>{rcheck(l.doors,c.door,'Console '+(i+1),true);if(!Number.isFinite(c.wallY))err('Console '+(i+1)+' needs wallY.');if(c.code!=null&&(typeof c.code!=='string'||!/^\d{4}$/.test(c.code)||!Number.isInteger(c.unlockDeck)||c.unlockDeck<0||c.unlockDeck>11||!safe(c.area)))err('Invalid access console code or target.');});
  const target=cat.DECKS[l.deck-1].console?.deck;
  if(target!=null&&!l.consoles.some(c=>c.unlockDeck===target&&l.codePads.some(p=>p.target===target&&p.code===c.code)))err('Deck must have a matching access terminal and code pad to unlock the next clearance.');
  l.codePads.forEach(p=>{if(typeof p.code!=='string'||!/^\d{4}$/.test(p.code)||!Number.isInteger(p.target)||p.target<0||p.target>11)err('Invalid code pad.');});
  const propCells=new Set();l.props.forEach((p,i)=>{if(!point(p)||!safe(p.kind)||!Number.isFinite(p.w)||!Number.isFinite(p.h)||p.w<=0||p.h<=0||!Array.isArray(p.cells)||!p.cells.length)err('Invalid equipment '+(i+1));else for(const c of p.cells){if(!Array.isArray(c)||!inside(...c)||l.map[c[1]][c[0]]!==3||propCells.has(c.join(',')))err('Equipment '+(i+1)+' needs distinct solid equipment tiles.');else propCells.add(c.join(','));}});
  l.map.forEach((row,y)=>row.forEach((v,x)=>{if(v===3&&!propCells.has(x+','+y))warn('Unassigned equipment tile '+x+','+y);}));
  l.cargo.forEach((b,i)=>{rcheck(l.doors,b.barrier,'Cargo '+(i+1)+' barrier',true);rcheck(l.enemies,b.handler,'Cargo '+(i+1)+' handler',true);if(b.room!==-1)rcheck(l.rooms,b.room,'Cargo room');if(b.handler!=null&&l.enemies[b.handler]?.freightAssignment!==i)err('Cargo handler and droid freight assignment must match.');if(b.barrier!=null&&!l.enemies.some(e=>['115','337'].includes(e.model)))err('Freight barrier needs a porter or loader.');if(b.handler!=null&&!['115','337'].includes(l.enemies[b.handler]?.model))warn('Assigned freight handler is not a porter or loader.');});
  l.puzzles.forEach((q,i)=>{if(!['bridge','seal'].includes(q.kind)||!safe(q.name)||!Number.isInteger(q.need)||q.need<1||!Array.isArray(q.parts)||!Array.isArray(q.panels)||[...(q.parts||[]),...(q.panels||[])].some(p=>!point(p)))err('Invalid puzzle '+(i+1));rcheck(l.doors,q.door,'Puzzle door',q.kind==='bridge');if(q.kind==='seal'&&q.parts.length<q.need)err('Seal needs enough components.');if(q.kind==='bridge'){if(!Array.isArray(q.gap)||!Array.isArray(q.sections)||q.sections.length<q.need||q.gap.some(c=>!Array.isArray(c)||!inside(...c)||l.map[c[1]][c[0]]!==4)||q.sections.some(s=>!Array.isArray(s.cells)||s.cells.some(c=>!Array.isArray(c)||!inside(...c)||l.map[c[1]][c[0]]!==4)))err('Bridge needs valid gap and section tiles.');if(l.cargo.filter(c=>c.bridgeModule).length<q.need)err('Bridge requires enough construction modules.');}});
  // Connectivity with all doors unlocked and bridge completed; cargo can move.
  if(l.lifts.length&&point(l.lifts[0])){const p=l.lifts[0],x=Math.floor(p.x/T),y=Math.floor(p.y/T),seen=new Set([x+','+y]),q=[[x,y]];for(let i=0;i<q.length;i++){const [a,b]=q[i];for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const u=a+dx,v=b+dy,k=u+','+v;if(inside(u,v)&&[0,4].includes(l.map[v][u])&&!seen.has(k)){seen.add(k);q.push([u,v])}}}for(const k of ['lifts','repairs','codePads','enemies'])l[k].forEach((o,i)=>{if(point(o)&&!seen.has(Math.floor(o.x/T)+','+Math.floor(o.y/T)))warn(k+' '+(i+1)+' may be unreachable, even with doors and bridges open.');});}
  return {errors:[...new Set(errors)],warnings:[...new Set(warnings)]};
 }
 // Door deletion creates an open passage. Rooms can exist without doors.
 // All references are repaired in a single transaction so undo and redo
 // restore both the door and any attached gameplay objects.
 function deleteDoor(l,i){
  if(!ref(l.doors,i))throw Error('Select a valid door.');
  const d=l.doors[i],remap=n=>n==null||n===i?null:n>i?n-1:n;
  const seals=l.puzzles.filter(q=>q.kind==='seal'&&q.door===i).length;
  const barriers=l.cargo.filter(b=>b.barrier===i).length;
  for(const r of l.rooms){
   if(r.door===i&&r.kind==='restricted')r.kind='room';
   r.door=remap(r.door);
   r.mazeLinks=r.mazeLinks.filter(n=>n!==i).map(remap);
  }
  for(const c of l.consoles)c.door=remap(c.door);
  l.puzzles=l.puzzles.filter(q=>!(q.kind==='seal'&&q.door===i));
  for(const q of l.puzzles)q.door=remap(q.door);
  for(const [j,b] of l.cargo.entries()){
   if(b.barrier===i){
    // Retain the crate, but no longer block both doorway tiles. Center it
    // in one of the former door tiles so a clear lane remains beside it.
    const [x,y]=cells(d)[0];b.x=(x+.5)*T;b.y=(y+.5)*T;
    if(ref(l.rooms,b.room))l.rooms[b.room].freight=false;
    for(const e of l.enemies)if(e.freightAssignment===j)e.freightAssignment=null;
    b.handler=null;b.freight=false;
   }
   b.barrier=remap(b.barrier);
  }
  l.doors.splice(i,1);
  return {seals,barriers};
 }
 const encode=l=>'globalThis.SHIP_LEVELS ??= {};\nglobalThis.SHIP_LEVELS['+l.deck+'] = '+JSON.stringify(l,null,2)+';\n';
 function decode(s){s=s.trim();if(s.startsWith('{'))return JSON.parse(s);const m=s.match(/^globalThis\.SHIP_LEVELS\s*\?\?=\s*\{\};\s*globalThis\.SHIP_LEVELS\[(\d+)\]\s*=\s*([\s\S]+);$/);if(!m)throw Error('Not a Circuit Reclaim deck file.');const l=JSON.parse(m[2]);if(l.deck!==+m[1])throw Error('Deck number mismatch.');return l;}
 return {T,lists,clone,cells,validate,deleteDoor,encode,decode};
})();
