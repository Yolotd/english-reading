export const STORAGE_KEY = 'readstep-progress-v1';
const DAY = 86400000;
export const localDay = (now=Date.now()) => {const d=new Date(now); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;};
export const freshState = () => ({version:1,completed:[],words:{},activity:{},cursor:null,saved:[],minutes:12});
export function completeLesson(state,id,answers){
  if(!Number.isInteger(id)||id<1||id>60||answers.length<2||!Array.from(answers).every(a=>a===true))return false;
  if(!state.completed.includes(id)){state.completed.push(id);const day=localDay();state.activity[day]=(state.activity[day]||0)+1;}
  state.cursor=null;return true;
}
export const tokenize = text => text.match(/[A-Za-z]+(?:['’][A-Za-z]+)*(?:-[A-Za-z]+)*|[^A-Za-z]+/g)||[];
export function addWord(state,en,zh,lesson=0,now=Date.now()){
  en=String(en).toLowerCase().trim();zh=String(zh).trim();
  if(!/^[a-z][a-z '\-’]{0,79}$/.test(en)||!zh||zh.length>200||['constructor','prototype'].includes(en))throw Error('请填写有效的英文词或短语及中文意思');
  if(!Object.hasOwn(state.words,en))state.words[en]={en,zh,lesson,due:now,interval:0,reviews:0,lapses:0};else state.words[en].zh=zh;
}
export function reviewWord(state,en,grade,now=Date.now()){
  const w=state.words[en];if(!w||!['forgot','hard','remember'].includes(grade))return;
  w.reviews++;if(grade==='forgot'){w.lapses++;w.interval=0;w.due=now+10*60000;}
  else{w.interval=grade==='hard'?1:Math.min(90,Math.max(1,w.interval===0?1:Math.round(w.interval*2.5)));w.due=now+w.interval*DAY;}
}
export const dueWords = (state,now=Date.now(),limit=12) => Object.values(state.words).filter(w=>w.due<=now).sort((a,b)=>a.due-b.due).slice(0,limit);
export function validateState(raw){
  const fail=()=>{throw Error('备份格式不正确，原有进度已保留');};
  if(!raw||raw.version!==1||!Array.isArray(raw.completed)||raw.completed.length>60||new Set(raw.completed).size!==raw.completed.length||raw.completed.some(n=>!Number.isInteger(n)||n<1||n>60))fail();
  if(!raw.words||typeof raw.words!=='object'||Array.isArray(raw.words)||Object.keys(raw.words).length>20000)fail();
  const out=freshState();out.completed=[...raw.completed];
  for(const [en,w] of Object.entries(raw.words)){
    if(!w||typeof w.en!=='string'||w.en!==en||typeof w.zh!=='string'||!Number.isInteger(w.lesson)||w.lesson<0||w.lesson>60||!Number.isFinite(w.due)||w.due<0||w.due>8640000000000000||!Number.isFinite(w.interval)||w.interval<0||w.interval>90||!Number.isInteger(w.reviews)||w.reviews<0||!Number.isInteger(w.lapses)||w.lapses<0||w.lapses>w.reviews)fail();
    addWord(out,en,w.zh,w.lesson,w.due);out.words[en]={en,zh:w.zh,lesson:w.lesson,due:w.due,interval:w.interval,reviews:w.reviews,lapses:w.lapses};
  }
  if(!raw.activity||typeof raw.activity!=='object'||Array.isArray(raw.activity)||Object.entries(raw.activity).some(([d,n])=>!/^\d{4}-\d{2}-\d{2}$/.test(d)||!Number.isInteger(n)||n<0||n>60))fail();
  out.activity={...raw.activity};
  if(raw.cursor!==null){const c=raw.cursor;if(!c||!Number.isInteger(c.lesson)||c.lesson<1||c.lesson>60||!Number.isInteger(c.step)||c.step<0||c.step>3||!Number.isInteger(c.index)||c.index<0||(c.step===0&&c.index>7)||(c.step===1&&c.index>4)||(c.step===2&&c.index!==0)||(c.step===3&&c.index>4))fail();out.cursor={lesson:c.lesson,step:c.step,index:c.index};}
  if(!Array.isArray(raw.saved)||raw.saved.length>100||new Set(raw.saved.map(a=>a?.id)).size!==raw.saved.length||raw.saved.some(a=>!a||typeof a.id!=='string'||!a.id||a.id.length>80||typeof a.title!=='string'||a.title.length>100||typeof a.text!=='string'||a.text.length>30000))fail();
  out.saved=raw.saved.map(({id,title,text})=>({id,title,text}));if(![5,12,20].includes(raw.minutes))fail();out.minutes=raw.minutes;return out;
}
