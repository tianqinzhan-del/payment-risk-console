'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],fmt=n=>n.toLocaleString('zh-CN'),pct=x=>(100*x).toFixed(2)+'%',sg=(x,n=0)=>(x>0?'+':'')+x.toFixed(n),esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),sum=(rows,f)=>rows.reduce((a,x)=>a+f(x),0);
const glyph={
 review:'M3 3h7v9H3zM14 3h7v5h-7zM3 16h7v5H3zM14 12h7v9h-7z',
 compare:'M4 5h10m4 0h2M4 12h2m4 0h10M4 19h8m4 0h4M15 3v4m-7 3v4m6 3v4',
 watch:'M3 13h4l3-9 4 16 3-10 2 3h3',rules:'m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5',
 case:'M12 3 4 6v6q0 6 8 10 8-4 8-10V6zM8.5 12l2.5 2.5 4.5-5',
 book:'M12 6Q7 3 3 5v14q4-2 9 1 5-3 9-1V5q-4-2-9 1v14',save:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
 info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v5m0-9v.4',ok:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M7.5 12l3 3 6-6',alert:'M10.4 4.5 2.8 18A1.4 1.4 0 0 0 4 20h16a1.4 1.4 0 0 0 1.2-2L13.6 4.5a1.8 1.8 0 0 0-3.2 0zM12 9v4m0 3v.2',
 close:'M5 5l14 14M19 5 5 19',menu:'M3 5h18M3 12h18M3 19h18',clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 3'
};
const ico=k=>'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+glyph[k]+'"/></svg>',
logo='<svg width="32" height="33" viewBox="0 0 32 33" aria-hidden="true"><path fill="#2857de" d="M1 4h20l-5 8H1z"/><path fill="#123579" d="M24 4h8L14 29H3z"/><path fill="#5c89fc" d="M22 21h9v8H16z"/></svg>',
btn=(t,a,style='btn',dis=false)=>'<button class="'+style+'" data-a="'+a+'" '+(dis?'disabled':'')+'>'+t+'</button>',
badge=(s,w=false)=>'<span class="badge '+(w===2?'neutral':w?'warn':'')+'">'+s+'</span>',
pair=(a,b)=>'<div class="between">'+a+b+'</div>',row=(...v)=>'<div class="buttonRow">'+v.join('')+'</div>',
panel=(t,c,side='',css='')=>'<section class="panel '+css+'">'+pair('<h2>'+t+'</h2>',side)+c+'</section>',
split=(l,r,eq=false)=>'<div class="split '+(eq?'duo':'')+'">'+l+r+'</div>',
msg=(s,w=false)=>'<div class="notice '+(w?'warnBox':'')+'">'+ico(w?'alert':'ok')+'<div>'+s+'</div></div>',
select=(id,opts,val,title)=>'<select aria-label="'+title+'" id="'+id+'">'+opts.map(([k,v])=>'<option value="'+k+'" '+(k==val?'selected':'')+'>'+v+'</option>').join('')+'</select>',
seg=(obj,val,prefix)=>'<div class="choose">'+Object.entries(obj).map(([k,v])=>btn(v,prefix+':'+k,k===val?'active':'')).join('')+'</div>',
table=(head,rows,at=-1)=>'<div class="scroll"><table><thead><tr>'+head.map(t=>'<th>'+t+'</th>').join('')+'</tr></thead><tbody>'+rows.map((r,i)=>'<tr class="'+(i===at?'highlight':'')+'">'+r.map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>',
metric=(t,v,s)=>'<div class="metric"><div class="key">'+t+'</div><div class="big">'+String(v).replace('%','<span class="unit">%</span>')+'</div><small>'+s+'</small></div>',
band=(...v)=>'<div class="metrics">'+v.join('')+'</div>',des=s=>'<p class="desc">'+s+'</p>',mini=s=>'<small>'+s+'</small>';
const pages={review:'策略评审',compare:'配额试算',watch:'发布监测',rules:'分级处置',case:'验证与申诉',book:'数据与方法'};
let period='test',key='c50',mode='sum',page='review',showAll=false,plot=null,tm;
const keys=Object.keys(data.test),title=k=>data.test[k].title,plan=()=>data[period][key],base=()=>data[period].blend,choose=()=>select('plan',keys.map(k=>[k,title(k)]),key,'审核策略'),windows=()=>seg({valid:'验证期',test:'复核期'},period,'period');
const defaults={active:'blend',stage:0,pending:null,log:[],history:[],rule:{p:30,pri:10,b:20,c:30},previous:[],tickets:[],seq:0,version:1};
let db;try{db=JSON.parse(localStorage.getItem('review-demo.8'))}catch{}db??=structuredClone(defaults);
let draft={...db.rule},focus=0;
function say(s){clearTimeout(tm);$('#toast').textContent=s;$('#toast').style.display='block';tm=setTimeout(()=>$('#toast').style.display='none',3000)}
function save(s){if(s)db.log.unshift(s);try{localStorage.setItem('review-demo.8',JSON.stringify(db))}catch{say('记录仅在当前页面保留')}} 
const nav=(...keys)=>keys.map(k=>btn(ico(k)+pages[k],'page:'+k,'nav '+(page===k?'current':''))).join('');
function frame(){
 $('#rail').innerHTML=btn(logo+'支付风控','page:review','brand')+'<nav><div class="group">策略管理</div>'+nav('review','compare','watch')+'<div class="group">审核作业</div>'+nav('rules','case')+'<div class="group">研究资料</div>'+nav('book')+'</nav><div class="railEnd"><a class="byline" href="https://github.com/tianqinzhan-del" target="_blank" rel="noopener noreferrer" aria-label="展天勤的 GitHub 主页"><b>展天勤</b><span>GitHub 个人主页</span></a></div>';
 $('#bar').innerHTML='<div class="row crumb"><button id="menu" data-a="menu" aria-label="展开导航">'+ico('menu')+'</button><span class="groupname">审核策略工作台</span><i>/</i><b style="color:var(--ink)">'+pages[page]+'</b></div><div class="row end">'+btn(ico('info')+'项目说明','about','')+'<span class="vline"></span>'+btn(ico('save')+'<span>导出<span class="wide">报告</span></span>','download','export')+'</div>';
}
const intro=(t,sub='',tools='',tag='')=>'<div class="between intro"><div><div class="hgroup"><h1>'+t+'</h1>'+tag+'</div><p class="sub">'+sub+'</p></div><div class="controls">'+tools+'</div></div>';
function diff(a,b,n=1){let d=a-b;return '基准 '+(n?pct(b):b+' 笔')+'<strong class="'+(d>0?'accent':'muted')+'">'+(n?sg(100*d,2)+' pp':sg(d)+' 笔')+'</strong>'}
function decision(k,p){
 const u=data[p][k],s=u.k;
 if(k==='blend')return '基准方案';
 if(!s.passed)return p==='test'?'暂缓切换':'未通过';
 return p==='valid'?(k==='c50'?'锁定方案':'通过'):'通过试算'
}
function trends(p){
 return p.days.slice(6).map((d,i)=>{
  let week=p.days.slice(i,i+7),deltas=p.ps.map(s=>{let q=week.map(t=>t.prod[s.product]||[0,0,0]);return [s.product,sum(q,r=>r[1]-r[2])*100/sum(q,r=>r[0])]});
  let [prod,delta]=deltas.sort((a,b)=>b[1]-a[1])[0];
  return {day:d.day,first:week[0].day,delta,prod,h:sum(week,x=>x.h)}
 })
}
function chart(p,b,kind){
 const agg=kind==='sum',win=kind==='window',days=win?trends(p):p.days;
 const points=t=>t.days.map((r,i)=>agg?sum(t.days.slice(0,i+1),x=>x.h):r.h);
 plot={days,kind,A:win?days.map(x=>x.delta):points(p),B:win?days.map(()=>5):points(b),a:win?'最大增幅':p.title,b:win?'观察线':'全局排序'};
 return '<div class="legend"><span><i></i>'+plot.a+'</span><span><i class="'+(win?'lim':'ref')+'"></i>'+plot.b+'</span></div><div class="plot" tabindex="0" aria-label="折线图，可用左右方向键逐日查看"></div>'
}
function paint(){
 const box=$('.plot');if(!box||!plot)return;
 const {A,B,days,a,b,kind}=plot,w=box.clientWidth,H=box.closest('.split')?237:245,win=kind==='window',max=Math.max(...A,...B),step=kind==='sum'?Math.ceil(max/400)*100:win?Math.max(2,Math.ceil(max/4)):10,top=Math.max(3,Math.ceil(max/step))*step;
 const agg=kind==='sum',l=36,r=w-(agg?49:17),t=22,low=H-30,x=i=>l+(r-l)*i/(A.length-1),y=n=>low-(low-t)*n/top,ps=arr=>arr.map((v,i)=>x(i)+','+y(v)).join(' ');
 let h='<svg viewBox="0 0 '+w+' '+H+'" role="img" aria-label="'+a+'与'+b+'逐日对比"><defs><linearGradient id="shade" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#366cf5" stop-opacity=".16"/><stop offset="1" stop-color="#366cf5" stop-opacity=".018"/></linearGradient></defs>';
 for(let v=0;v<=top;v+=step)h+='<path d="M'+l+' '+y(v)+'H'+r+'" stroke="#e2e8f2" stroke-dasharray="3 3"/><text x="'+(l-10)+'" y="'+(y(v)+4)+'" text-anchor="end">'+v+'</text>';
 for(let i=0,n=w<380?3:w<550?4:6;i<=n;i++){let j=Math.round(i*(A.length-1)/n);h+='<text x="'+x(j)+'" y="'+(H-6)+'" text-anchor="middle">D'+days[j].day+'</text>'}
 h+='<polygon points="'+l+','+low+' '+ps(A)+' '+r+','+low+'" fill="url(#shade)"/><polyline points="'+ps(B)+'" fill="none" stroke="'+(win?'#d47926':'#8e9fbb')+'" stroke-dasharray="5 5" stroke-width="2"/><polyline points="'+ps(A)+'" fill="none" stroke="#2d60ea" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.6"/>';
 let peak=A.indexOf(Math.max(...A)),px=x(peak),py=y(A[peak]),lx=Math.min(r-22,Math.max(l+18,px));
 if(agg){
 const last=A.length-1,end=A[last],ref=B[last];
 const mark=(v,col,offset)=>'<circle cx="'+r+'" cy="'+y(v)+'" r="4.3" fill="'+col+'" stroke="#fff" stroke-width="1.7"/><text style="fill:'+col+';font-size:14px;font-weight:650" x="'+(r+9)+'" y="'+(y(v)+5+offset)+'">'+v+'</text>';
 let adj=Math.abs(y(ref)-y(end))<19?10:0,dir=ref>end?1:-1;
 h+=mark(end,'#204bc4',dir*adj)+(ref===end?'':mark(ref,'#596d91',-dir*adj))
 }else h+='<circle cx="'+px+'" cy="'+py+'" r="4.5" fill="#275bdf" stroke="white" stroke-width="2"/><text style="fill:#2455d5" class="label" text-anchor="middle" x="'+lx+'" y="'+(py-11)+'">'+(win?A[peak].toFixed(2)+' pp':A[peak]+' 笔')+'</text>';
 h+='<g id="cross"></g></svg><div class="tip"></div>';
 box.innerHTML=h;let j=0;
 const show=i=>{
 j=Math.max(0,Math.min(A.length-1,i));let v=$('.tip');v.style.display='block';v.innerHTML='<b>'+(win?'D'+days[j].first+' – ':'')+'D'+days[j].day+'</b><br>'+a+'　'+(win?A[j].toFixed(2)+' pp':A[j]+' 笔')+'<br>'+b+'　'+B[j]+(win?' pp':' 笔');
 v.style.left=Math.max(0,Math.min(w-v.offsetWidth,x(j)+(x(j)>w/2?-v.offsetWidth-10:10)))+'px';$('#cross').innerHTML='<path d="M'+x(j)+' '+t+'V'+low+'" stroke="#627495" stroke-dasharray="3 4"/><circle cx="'+x(j)+'" cy="'+y(A[j])+'" r="5" stroke="white" fill="#2357db" stroke-width="2"/>'
 };
 box.onpointermove=box.onpointerdown=e=>show(Math.round((e.clientX-box.getBoundingClientRect().left-l)/(r-l)*(A.length-1)));box.onpointerleave=box.onblur=()=>{$('.tip').style.display='none';$('#cross').innerHTML=''};box.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();show(j+(e.key==='ArrowRight'?1:-1))}}
}
function checkPanel(p){
 let {q,k}=p;
 const gate=(n,v,lim,ok,pp=false)=>{
  const den=Math.max(v,lim)*1.27||1,f=n=>pp?n.toFixed(2)+' pp':pct(n);
  return '<div class="gate">'+pair('<span>'+n+'</span>','<strong class="'+(ok?'accent':'orange')+'">'+f(v)+'</strong>')+'<div class="track '+(ok?'':'hot')+'" style="--mark:'+lim/den*100+'%"><i style="width:'+Math.max(0,v/den*100)+'%"></i></div>'+mini((pp?'上限 ':'下限 ')+f(lim))+'</div>'
 };
 const n=k.c_ok+k.experience_ok+k.amount_ok;
 let note=!k.experience_ok?q.peak_product+' 类正常入审率超限 <b>'+(q.max_delta_pp-5).toFixed(2)+'</b> 个百分点。':!k.c_ok?'C 类欺诈召回率低于要求。':!k.amount_ok?'欺诈金额覆盖率低于要求。':'整期通过，仍需检查短期波动。';
 return panel('策略切换条件',gate('欺诈金额覆盖率',q.amount_recall,k.amount_target,k.amount_ok)+gate('C 类欺诈召回率',q.c_recall,k.c_target,k.c_ok)+gate('正常交易入审率最大增幅',k.max_delta_pp,5,k.experience_ok,true)+msg(note,!k.passed),badge(n+' / 3 通过',!k.passed))
}
function review(){
 let p=plan(),b=base(),{q,k}=p,hd=period==='test',diffHit=q.hits-b.q.hits;
 const stats=band(metric('筛中欺诈',fmt(q.hits)+'<em>笔</em>',diff(q.hits,b.q.hits,0)),metric('审核命中率',pct(q.precision),diff(q.precision,b.q.precision)),metric('欺诈金额覆盖率',pct(q.amount_recall),diff(q.amount_recall,b.q.amount_recall)),metric('C 类欺诈召回率',pct(q.c_recall),diff(q.c_recall,b.q.c_recall)));
 const c=chart(p,b,mode);
 let line=panel('欺诈命中趋势',c+'<div class="breakdown">'+(key==='blend'?'基准队列按欺诈概率与交易金额平方根的乘积降序排列。':'<span>新识别欺诈 <b>'+q.gained+'</b> 笔</span><span>新增漏审 <b>'+q.lost+'</b> 笔</span><span>净变化 <b class="accent">'+sg(diffHit)+'</b> 笔</span>')+'</div>',seg({sum:'累计',day:'每日'},mode,'trend'));
 let impact=table(['产品类别','正常交易总数','基准入审率','方案入审率','入审率变化（pp）','正常入审变化','欺诈筛中变化'],p.ps.map(x=>['<b>'+x.product+' 类</b>',fmt(x.normal_total),pct(x.base_rate),pct(x.normal_rate),'<span class="'+(x.delta_pp>5?'orange':'')+'">'+sg(x.delta_pp,2)+'</span><span class="spark '+(x.delta_pp>5?'risk':'')+'"><i style="position:absolute;left:'+Math.max(0,50+Math.min(x.delta_pp*5,0))+'%;width:'+Math.min(50,Math.abs(x.delta_pp)*5)+'%"></i></span>',sg(x.normal_delta),sg(x.extra_hits)]));
 return intro('策略评审',(hd?'D152 – D181':'D119 – D137')+'　·　'+fmt(q.n)+' 笔交易　·　每日限审 100 笔',choose()+windows(),badge(ico(k.passed?'ok':key==='blend'?'info':'clock')+decision(key,period),key==='blend'?2:!k.passed))+stats+split(line,checkPanel(p))+
 panel('分产品审核影响',impact+'<div class="between actionRow">'+mini('pp 为百分点。正常交易进入审核不代表被拒付。')+row(btn('查看发布监测','page:watch'),btn('比较其他配额','page:compare','btn primary'))+'</div>',mini('相对全局排序 · 同期对照'),'block')
}


function compare(){
 const p=plan(),b=base(),q=p.q;
 return intro('配额试算','固定每日审核 100 笔，对比 11 种名额分配方式。',windows())+
 panel('C 类每日保底席位','<div class="steps">'+[30,35,40,45,50,55,60].map(n=>btn(n+' 席','plan:c'+n,'btn '+(key==='c'+n?'primary':''))).join('')+'</div>'+des('当前选择 <b>'+title(key)+'</b>，较全局排序'+(q.hits-b.q.hits>=0?'多':'少')+'筛中 '+Math.abs(q.hits-b.q.hits)+' 笔欺诈。C 类正常交易入审率为 '+pct(p.ps.find(x=>x.product==='C').normal_rate)+'。'),btn('查看评审','page:review','text'))+
 panel('同容量方案对照',table(['分配方式','筛中欺诈','命中率','金额覆盖率','C 类召回率','最大增幅（pp）','门槛检查'],keys.map(k=>{let {q,k:v}=data[period][k];return [btn(title(k),'plan:'+k,'text'),q.hits,pct(q.precision),pct(q.amount_recall),pct(q.c_recall),sg(q.max_delta_pp,2),badge(decision(k,period),k==='blend'?2:!v.passed)]}),keys.indexOf(key))+'<div class="actionRow">'+mini('点击方案名称切换。验证期已锁定 C 类保底 50 席，查看其他方案仅用于对照，不改变原研究结论。')+'</div>',btn(ico('save')+'导出对照表','csv','text'))
}
function watch(){
 let p=data.test[key],days=trends(p),n=days.filter(d=>d.delta>5).length,u=db.pending,pass=p.k.passed&&data.valid[key].k.passed;
 let stage=db.stage,segments=['申请','10%','50%','100%','确认'];
 let m=stage?[3,15,30][stage-1]:0,approved=p.days.map((d,i)=>(i*7+3)%30<m?d:data.test[db.active].days[i]);
 let note=!pass?'该方案未通过两期门槛，无法提交发布。可选择 C 类保底 45 席，观察整期合格时的短期波动。':key===db.active?'方案与当前队列相同。':stage?'候选方案覆盖 '+m+' 个完整交易日，混合队列共筛中 '+sum(approved,x=>x.h)+' 笔欺诈。':'两期整体验收通过。请核对滚动预警，再决定是否分阶段回放。';
 return intro('发布监测','复核期 30 天　·　按完整交易日分流　·　模拟发布',u?badge('冻结中 · '+title(u),2):choose())+
 split(panel('滚动 7 天 · 正常入审率最大增幅',chart(p,null,'window')+mini('横轴为窗口结束日，单位为百分点。共 '+days.length+' 个窗口，'+n+' 个超过 5 pp。'),badge(n+' 个预警',n>0)),panel('分阶段回放','<div class="steps">'+segments.map((t,i)=>'<span class="'+(stage>=i&&u?'done':'')+'">'+t+'</span>').join('')+'</div>'+mini('当前队列 · '+title(db.active))+msg(note,!pass||!!n)+(pass&&key!==db.active?'<textarea maxlength="140" id="why" aria-label="评审依据" placeholder="填写复核依据或停止条件"></textarea>':'')+row(!pass?btn('试算 45 席','plan:c45','btn primary'):key!==db.active?btn(!u?'冻结并提交':stage===0?'批准 10%':stage===1?'扩大到 50%':stage===2?'回放 100%':'确认切换','step','btn primary'):'',u?btn('中止回放','stop'):db.history.length?btn('回退上一版','rollback'):'')))+
 panel('预警明细',table(['交易日','筛中欺诈','增幅最大产品','增幅（pp）','判定'],days.filter(d=>showAll||d.delta>5).map(d=>['D'+d.first+' – D'+d.day,d.h,d.prod+' 类',sg(d.delta,2),badge(d.delta>5?'超限':'正常',d.delta>5)]))+(n||showAll?'':des('当前方案没有超限窗口。')),btn(showAll?'只看预警':'显示所有窗口','show','text'),'block')+
 panel('操作记录',db.log.length?db.log.map(x=>'<div class="list">'+esc(x)+'</div>').join(''):des('尚无操作。冻结方案后可分步审批、切换或回退。'))
}
function counts(r){
 let bins=[0,0,0,0],multi=0,tie=false,changed=0;
 function get(c,p,m,d){return [[p>=d.p,d.pri,3],[p>=12&&m,d.b,2],[c&&p>=10,d.c,2]].filter(e=>e[0]).sort((a,b)=>a[1]-b[1])}
 let clash=r.pri===r.b||r.pri===r.c;
 for(let [f,n] of Object.entries(data.test[db.active].routes)){
  let vals=f.split(',').map(Number),a=get(...vals,r),old=get(...vals,db.rule),v=a.length?a[0][2]:1;
  if(a.length>1)multi+=n;
  if(a.some(x=>x[1]===a[0][1]&&x[2]!==v))v=0;
  bins[v]+=n;if(v&&v!==(old[0]?.[2]||1))changed+=n
 }
 return {bins,multi,clash,changed}
}
const levels=['','标准验证','加强验证','重点复核'];
function rules(){
 let d=counts(draft),last=counts(db.rule),total=last.bins.reduce((a,b)=>a+b),same=JSON.stringify(draft)===JSON.stringify(db.rule);
 let pri=(k,id)=>select(k,[5,10,15,20,25,30,35,40].map(n=>[n,'P'+n]),draft[k],id+'优先级');
 return intro('分级处置','使用「'+title(db.active)+'」入审名单。按规则分配验证路径，审核名额保持不变。',row(btn('构造冲突','conflict'),btn('恢复当前版','restore')),badge('当前 S'+db.version,2))+
 band(metric('已入审',fmt(total),'复核期 30 天'),metric('多条规则命中',d.multi,'取优先级最高的规则'),metric('同级冲突',d.bins[0],'未裁决的交易'),metric('等级变化',d.changed,'较当前已启用版本'))+
 panel('处置规则',table(['规则','产品','欺诈概率','交易金额','优先级','处置路径'],[
 ['R01　高概率交易','全部',select('p',[20,25,30,35,40,45,50].map(n=>[n,'≥ '+n+'%']),draft.p,'概率下限'),'不限',pri('pri',1),'L3 重点复核'],['R02　大额交易','全部','≥ 12%','≥ 300',pri('b',2),'L2 加强验证'],['R03　C 类复核','C 类','≥ 10%','不限',pri('c',3),'L2 加强验证']])+
 msg(d.clash?'R01 与 '+[draft.pri===draft.b?'R02':'',draft.pri===draft.c?'R03':''].filter(Boolean).join('、')+' 同为 P'+draft.pri+'，但处置等级不同。'+(d.bins[0]?'有 '+d.bins[0]+' 笔交易无法确定处置路径。':'规则范围重叠。')+'请调整优先级后再启用。':'当前 '+d.multi+' 笔多规则交易均有明确路径。未命中时执行标准验证。',d.clash),mini('数字越小，优先级越高。'),'block')+
 split(panel('处置分布',table(['验证路径','当前','草案','净变化'],[1,2,3].map(j=>['L'+j+' '+levels[j],fmt(last.bins[j]),fmt(d.bins[j]),sg(d.bins[j]-last.bins[j])]))+'<div class="actionRow">'+mini('同级冲突暂不计入草案分布。')+'</div>'),panel('版本管理',des('仅影响后续模拟工单，历史工单保留原等级。')+'<textarea id="why" maxlength="140" aria-label="变更依据" placeholder="填写调整或回退理由"></textarea>'+row(btn('启用模拟版本','apply','btn primary',d.clash||same),btn('回退','undo','btn',!db.previous.length),btn('查看工单','page:case','text'))),true)
}
const states={'待人工复核':{'复核放行':'已放行','临时限制':'已限制'},'待加强验证':{'加强验证通过':'已放行','加强验证失败':'待人工复核'},'待重点复核':{'复核放行':'已放行','提请限制':'待二次确认'},'待二次确认':{'复核放行':'已放行','确认限制':'已限制'},'已限制':{'发起申诉':'申诉中','到期解除':'已解除'},'申诉中':{'撤销限制':'已解除','驳回申诉':'维持限制'},'维持限制':{'到期解除':'已解除'}};
function acts(c){return c.status==='待验证'?{'验证成功':['','已放行','待加强验证','待重点复核'][c.level],'验证失败':c.level===3?'待重点复核':'待人工复核'}:states[c.status]||{}}
function cases(){
 let c=db.tickets[focus],countsNow=counts(db.rule);
 let flow=c?badge(c.status,2)+des(c.id+'　·　S'+c.version+'　·　L'+c.level+' '+levels[c.level])+(Object.keys(acts(c)).length?'<textarea id="why" maxlength="140" aria-label="操作依据" placeholder="填写演练依据，请勿输入个人信息"></textarea>'+row(...Object.keys(acts(c)).map(k=>btn(k,'act:'+k,'btn primary'))):msg('本单已结案。'))+c.log.map(x=>'<div class="list">'+esc(x)+'</div>').join(''):des('选择左侧任一可用等级，新建模拟工单。')+msg('仅凭风险评分或验证失败不能直接限制支付。');
 return intro('验证与申诉','按当前规则的处置分布选择模拟路径，不展示交易明细。',btn('查看处置规则','page:rules'))+
 split(panel('新建模拟工单',[1,2,3].map(j=>'<div class="list">'+pair('<div><b>L'+j+'　'+levels[j]+'</b><span class="meta">'+['','验证失败转人工','首次通过后追加验证','验证后仍需人工复核，限制前二次确认'][j]+'</span></div>',btn('新建工单','ticket:'+j,'btn',!countsNow.bins[j]))+'</div>').join('')),panel('工单进度',flow),true)+panel('工单记录',db.tickets.length?table(['编号','版本','处置路径','状态','操作'],db.tickets.map((c,i)=>[c.id,'S'+c.version,levels[c.level],c.status,btn('查看','focus:'+i,'text')]),focus):des('还没有工单。'),'','block')
}
function method(){return intro('数据与方法','支付反欺诈建模与审核策略设计')+band(metric('原始交易','59.05<em>万笔</em>','IEEE-CIS 匿名交易'),metric('建模特征',26,'含历史交易行为'),metric('跨期 AUC','0.805','基础模型 0.781'),metric('配额方案',11,'每日 100 个名额'))+
 panel('为什么单独关注 C 类？',des('全局排序综合欺诈概率和交易金额。复核期内，C 类占欺诈笔数的 42%，金额占比约 14%。预留审核名额能覆盖更多小额欺诈，也会增加该类正常交易的审核次数。')+des('验证期为 D119–137，复核期为 D152–181。先在验证期选定每天保留 50 席，再用复核期检查这个选择。两个时间段均沿用原提升树评分，其他方案只供比较。'),btn('查看配额','page:compare','text'),'block')+
 panel('门槛与指标',[['审核命中率','欺诈命中趋势除以全部送审笔数。每个交易日取满 100 笔。'],['欺诈金额覆盖率','筛中欺诈金额除以全部欺诈金额。下限为同期金额优先策略覆盖率的 80%。'],['C 类欺诈召回率','筛中的 C 类欺诈笔数除以全部 C 类欺诈笔数。下限取原分组策略的 80%。'],['正常交易入审率','同产品正常入审数除以全部正常交易数。对比全局排序，每类增幅均不超过 5 个百分点。此处为模拟约束。'],['滚动窗口','按连续 7 天汇总分子和分母，再计算各产品增幅。滚动结果只用于预警，切换条件按整期指标判定。']].map(([t,d])=>'<div class="list"><b>'+t+'</b><p class="desc">'+d+'</p></div>').join(''))+
 panel('演示范围',des('页面仅包含历史汇总和分组计数。发布、分级验证及申诉为本机单人模拟，所有记录仅保存在当前浏览器。清空记录不影响历史汇总。'),btn('清空模拟记录','clear','text'))
}
function render(scroll=false){
 if(page==='watch'&&db.pending)key=db.pending;
 plot=null;frame();$('#main').innerHTML=({review,compare,watch,rules,case:cases,book:method})[page]();paint();
 if(page==='rules'&&counts(draft).clash){for(let k of ['pri','b','c'])if(draft[k]===draft.pri)$('#'+k).classList.add('invalid')}
 if(scroll){window.scrollTo(0,0);clearTimeout(tm);$('#toast').style.display='none'}
}
function move(k){page=k;document.body.classList.remove('show');render(true)}
function about(){
 $('#modal').innerHTML=pair('<h2>审核配额与决策依据</h2>','<button data-a="exit" aria-label="关闭">'+ico('close')+'</button>')+des('项目使用 IEEE-CIS 匿名支付数据。我将每日审核量固定在 100 笔，对比了 11 种名额分配方案。页面展示历史回测，发布与处置均为模拟。')+msg('C 类每日保底 50 席时，多识别 99 笔欺诈。该类正常交易入审率上升 6.28 个百分点，超过 5 个百分点的上限，因此建议保留原方案。',true)+des('改为保底 45 席后，正常入审率增幅回落至 4.86 个百分点。但按连续 7 天复盘，仍有 4 个窗口超限。下一步需在新样本上验证。')+row(btn('试算 45 席','try','btn primary'),btn('查看分级处置','page:rules'),btn('数据与方法','page:book','text'))+'<div class="author">展天勤　·　<a href="https://github.com/tianqinzhan-del" target="_blank" rel="noopener noreferrer">GitHub 个人主页</a>　·　<a href="case.pdf" download="展天勤_支付反欺诈审核策略工作台.pdf">下载项目 PDF</a></div>';$('#modal').showModal()
}
function exportFile(kind){
 let v=page==='watch'?'test':period,u=data[v][key],q=u.q,s=v==='test'?'复核期':'验证期',t=kind==='csv';
 let txt=t?['方案,时期,筛中欺诈,命中率,金额覆盖率,C类召回率,最大增幅（百分点）,结果',...keys.map(k=>{let r=data[v][k].q;return [title(k),s,r.hits,pct(r.precision),pct(r.amount_recall),pct(r.c_recall),r.max_delta_pp.toFixed(2),decision(k,v)].join(',')})]:['支付反欺诈 · 审核策略评审',title(key)+'　'+s+'　'+decision(key,v),'审核 '+q.reviewed+' 笔，筛中欺诈 '+q.hits+' 笔。命中率 '+pct(q.precision)+'，金额覆盖率 '+pct(q.amount_recall)+'，C 类召回率 '+pct(q.c_recall)+'。',...u.ps.map(r=>r.product+' 类正常交易入审率 '+pct(r.normal_rate)+'，较基准 '+sg(r.delta_pp,2)+' 个百分点。'),'滚动七天超限 '+trends(u).filter(r=>r.delta>5).length+' 个窗口。','当前模拟版本 S'+db.version+'，三级分布 '+counts(db.rule).bins.slice(1).join(' / '),'工单数 '+db.tickets.length,'数据来自历史回放，未上线。'];
 let a=document.createElement('a');a.download='策略评审_'+s+(t?'.csv':'.txt');a.href=URL.createObjectURL(new Blob(['\ufeff'+txt.join('\r\n')],{type:'text/plain;charset=utf-8'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
document.addEventListener('click',e=>{
 let g=e.target.closest('[data-a]');if(e.target.id==='veil')document.body.classList.remove('show');if(!g)return;
 let [a,k]=g.dataset.a.split(':'),why=$('#why')?.value.trim();
 if($('#modal').open)$('#modal').close();
 if(a==='exit')return;
 if(a==='menu')return document.body.classList.toggle('show');
 if(a==='about')return about();
 if(a==='try'){key='c45';period='test';return move('review')}
 if(a==='page')return move(k);
 if(a==='csv'||a==='download')return exportFile(a);
 if(a==='period')period=k;
 if(a==='trend')mode=k;
 if(a==='plan')key=k;
 if(a==='show')showAll=!showAll;
 if(['act','apply','undo'].includes(a)||a==='step'&&db.stage===0){if(!why||why.length<4)return say('请填写至少四个字的操作依据')}
 if(a==='step'&&data.valid[key].k.passed&&data.test[key].k.passed){
 if(!db.pending){db.pending=key;save('提交 '+title(key)+' · '+why)}
 else if(db.stage<3){db.stage++;save(title(key)+' · 回放 '+[0,10,50,100][db.stage]+'% '+(why||''))}
 else{db.history.push(db.active);db.active=key;db.pending=null;db.stage=0;save('模拟切换至 '+title(key))}
 }
 if(a==='rollback'&&db.history.length){db.active=db.history.pop();save('已恢复 '+title(db.active))}
 if(a==='stop'){db.pending=null;db.stage=0;save('中止 '+title(key))}
 if(a==='conflict')draft={p:30,pri:10,b:10,c:30};
 if(a==='restore')draft={...db.rule};
 if(a==='apply'&&!counts(draft).clash){db.previous.push({...db.rule});db.rule={...draft};db.version++;save('更新处置规则 S'+db.version+' · '+why);say('已启用新版本')}
 if(a==='undo'&&db.previous.length){draft=db.rule=db.previous.pop();draft={...db.rule};db.version++;save('恢复上版规则，新版本 S'+db.version+' · '+why);say('已恢复上一版规则')}
 if(a==='ticket'){db.tickets.unshift({id:'P'+(1001+db.seq++),version:db.version,level:+k,status:'待验证',log:['模拟工单已建立']});focus=0;save()}
 if(a==='focus')focus=+k;
 if(a==='act'){let c=db.tickets[focus],next=acts(c)[k];if(!next)return;c.status=next;c.log.unshift(k+' · '+why);save()}
 if(a==='clear'&&confirm('确认清空此浏览器中的模拟版本和模拟工单？')){db=structuredClone(defaults);focus=0;draft={...db.rule};save();say('已清空模拟记录')}
 render()
});
document.addEventListener('change',e=>{if(e.target.id==='plan')key=e.target.value;else if(['pri','p','b','c'].includes(e.target.id))draft[e.target.id]=+e.target.value;else return;render()});
window.addEventListener('resize',paint);render();
