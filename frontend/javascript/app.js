/* ===== 6. APP LOGIC ===== */
const $=id=>document.getElementById(id);
let role='Student',page='Dashboard',me;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
// Preview another background photo (lasts until the page is reloaded)
function setBackground(file){
  if(file)document.documentElement.style.setProperty('--photo',`url("${URL.createObjectURL(file)}")`);
}

function setRole(r,b){role=r;document.querySelectorAll('.tabs button').forEach(x=>x.classList.toggle('on',x===b));$('go').textContent='Log in as '+r.toLowerCase()}
function login(e){
  e.preventDefault();
  const u=USERS[role];
  if($('user').value.trim()!==u.id||$('pass').value!==u.pass){$('err').textContent='Wrong ID or password. Use the demo details above.';return}
  me=u;$('login').classList.add('hide');$('app').classList.remove('hide');
  $('who').textContent=me.name;$('pname').textContent=me.name+' ('+role+')';
  $('notes').innerHTML=DATA.Notices.slice(1).map(n=>'<div>'+esc(n[1])+'</div>').join('');
  show('Dashboard');
}
function menu(id){['notes','prof'].forEach(x=>$(x).classList.toggle('hide',x!==id||!$(x).classList.contains('hide')))}
function show(p){
  page=p;$('search').value='';
  ['notes','prof'].forEach(x=>$(x).classList.add('hide'));
  document.body.classList.remove('open');
  $('side').innerHTML=PAGES.filter(x=>!HIDDEN[role].includes(x)).map(x=>`<a tabindex="0" class="${x===p?'on':''}" onclick="show('${x}')" onkeydown="if(event.key==='Enter')show('${x}')">${x}</a>`).join('');
  render();
}
// Students see only their own records
const own=r=>role!=='Student'||!['Students','Attendance','Fees'].includes(page)||r[0]===me.name;

function render(){
  const q=$('search').value.toLowerCase();
  let h='<h1>'+page+'</h1>';
  if(page==='Dashboard'){
    const stats=role==='Teacher'?[['Students',DATA.Students.length-1],['Teachers',DATA.Teachers.length-1],['Classes',DATA.Classes.length-1],['Notices',DATA.Notices.length-1]]:[['My class','10-A'],['Attendance','92%'],['Homework',1],['Notices',DATA.Notices.length-1]];
    h+='<p>Welcome, '+esc(me.name)+'</p><div class="grid">'+stats.map(s=>`<div class="card stat tilt">${s[0]}<b>${s[1]}</b></div>`).join('')+'</div><div class="grid">'+chart('Weekly attendance (%), sample',['Mon','Tue','Wed','Thu','Fri'],[91,94,88,96,90])+chart('Average marks, sample',['Maths','Sci','Eng','Hindi'],[78,82,74,86])+'</div>';
  }else if(page==='Reports'){
    h+='<div class="grid">'+['Students','Attendance','Fees','Examinations'].filter(n=>!HIDDEN[role].includes(n)).map(n=>`<div class="card tilt"><h3>${n} report</h3><div class="row"><button class="btn" onclick="csv('${n}')">Download CSV</button></div></div>`).join('')+'</div>';
  }else if(page==='Settings'){
    h+=`<div class="card" style="max-width:420px;margin-top:18px"><h3>Profile settings</h3><div class="row"><input id="nm" value="${esc(me.name)}" ${role==='Student'?'readonly':''} aria-label="Display name"></div><div class="row">${role==='Teacher'?'<button class="btn" onclick="saveName()">Save name</button>':''}<button class="btn alt" onclick="document.body.classList.toggle('dark')">Switch light or dark</button></div></div>`;
  }else{
    const [head,...rows]=DATA[page],edit=role==='Teacher';
    const list=rows.map((r,i)=>[r,i+1]).filter(([r])=>own(r)&&r.join(' ').toLowerCase().includes(q));
    if(edit)h+=`<div class="row">${head.map((c,i)=>`<input id="f${i}" placeholder="${c}" aria-label="${c}">`).join('')}<button class="btn" onclick="add()">Add record</button></div>`;
    h+='<div class="card scroll" style="margin-top:14px"><table><thead><tr>'+head.map(c=>'<th>'+c+'</th>').join('')+(edit?'<th>Actions</th>':'')+'</tr></thead><tbody>'+list.map(([r,i])=>'<tr>'+r.map(c=>'<td>'+esc(c)+'</td>').join('')+(edit?`<td>${page==='Attendance'?`<button class="btn alt sm" onclick="mark(${i})">Change status</button> `:''}<button class="btn sm" onclick="del(${i})">Delete</button></td>`:'')+'</tr>').join('')+'</tbody></table>'+(list.length?'':'<p>No records found. Clear the search to see all.</p>')+'</div>';
  }
  $('main').innerHTML=h;
}
function chart(title,labels,values){return `<div class="card"><h3>${title}</h3><div class="chart">${values.map((v,i)=>`<div class="bar" style="height:${v*.85}%;color:#fff">${v}<span style="color:var(--ink)">${labels[i]}</span></div>`).join('')}</div><br></div>`}
function add(){const r=DATA[page][0].map((c,i)=>$('f'+i).value.trim());if(r.every(x=>x)){DATA[page].push(r);render()}else alert('Fill in every field, then add the record.')}
function del(i){DATA[page].splice(i,1);render()}
function mark(i){const r=DATA.Attendance[i];r[3]=r[3]==='Present'?'Absent':'Present';render()}
function saveName(){const v=$('nm').value.trim();if(v){me.name=v;$('who').textContent=v;$('pname').textContent=v+' ('+role+')'}}
function csv(n){
  const [head,...rows]=DATA[n];
  const out=[head,...rows.filter(r=>role!=='Student'||n==='Examinations'||r[0]===me.name)].map(r=>r.map(c=>'"'+String(c).replace(/"/g,'""')+'"').join(',')).join('\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([out],{type:'text/csv'}));a.download=n+'.csv';a.click();
}
/* 3D tilt on hover */
document.addEventListener('mousemove',e=>{
  const c=e.target.closest('.tilt');
  document.querySelectorAll('.tilt').forEach(x=>{if(x!==c)x.style.transform=''});
  if(!c)return;
  const b=c.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;
  c.style.transform=`perspective(600px) rotateX(${-y*14}deg) rotateY(${x*14}deg)`;
});
