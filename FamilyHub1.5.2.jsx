import { useState, useEffect, useRef, useCallback } from "react";

// ─── INITIAL DATA ─────────────────────────────────────────────────────────────
const INIT_MEMBERS = [
  { id:1, userId:"dad2024",  passcode:"1234", name:"David", nickname:"Dad", emoji:"👨", photo:null, color:"#4A90D9", role:"Parent", age:42,
    phone:"(555) 201-1001", birthday:"1982-05-15", email:"david@family.com",
    bibleVerse:"Philippians 4:13 – I can do all things through Christ who strengthens me.",
    school:"", schoolAddress:"", workLocation:"Downtown Office Tower", job:"Engineer", jobTitle:"Senior Software Engineer",
    emergency:"Rose Kim – (555) 111-2222", status:"At Work", battery:82, lastSeen:"2 min ago", points:0,
    smsNotify:true },
  { id:2, userId:"mom2024",  passcode:"1234", name:"Sarah", nickname:"Mom", emoji:"👩", photo:null, color:"#E8768A", role:"Parent", age:40,
    phone:"(555) 201-1002", birthday:"1984-03-22", email:"sarah@family.com",
    bibleVerse:"Proverbs 31:25 – She is clothed with strength and dignity.",
    school:"", schoolAddress:"", workLocation:"Community Hospital", job:"Nurse", jobTitle:"RN – Pediatric Ward",
    emergency:"Rose Kim – (555) 111-2222", status:"At Home", battery:61, lastSeen:"Just now", points:0,
    smsNotify:true },
  { id:3, userId:"emma2024", passcode:"5678", name:"Emma", nickname:"Em", emoji:"👧", photo:null, color:"#F5A623", role:"Child", age:14,
    phone:"(555) 201-1003", birthday:"2010-09-08", email:"emma@family.com",
    bibleVerse:"Jeremiah 29:11 – For I know the plans I have for you.",
    school:"Lincoln Middle School", schoolAddress:"200 Lincoln Ave, Springfield", workLocation:"", job:"", jobTitle:"",
    emergency:"David Kim – (555) 555-0101", status:"At School", battery:44, lastSeen:"5 min ago", points:85,
    smsNotify:true },
  { id:4, userId:"jake2024", passcode:"5678", name:"Jake", nickname:"Bud", emoji:"👦", photo:null, color:"#7ED321", role:"Child", age:11,
    phone:"(555) 201-1004", birthday:"2013-12-01", email:"jake@family.com",
    bibleVerse:"Psalm 23:1 – The Lord is my shepherd, I shall not want.",
    school:"Riverside Elementary", schoolAddress:"45 River Rd, Springfield", workLocation:"", job:"", jobTitle:"",
    emergency:"David Kim – (555) 555-0101", status:"At School", battery:93, lastSeen:"1 min ago", points:120,
    smsNotify:true },
];

const INIT_MESSAGES = [
  { id:1, from:1, text:"Don't forget Emma has soccer practice at 4pm!", time:"9:12 AM", reactions:["⚽","👍"], urgent:false, readBy:[1,2] },
  { id:2, from:2, text:"I already packed her gear 😊 Can you pick up groceries?",  time:"9:15 AM", reactions:[], urgent:false, readBy:[1,2] },
  { id:3, from:3, text:"Mom, can I go to Lily's after practice?", time:"10:02 AM", reactions:["❤️"], urgent:false, readBy:[2,3] },
  { id:4, from:2, text:"Sure! Be home by 7pm though 🙂", time:"10:05 AM", reactions:["👍"], urgent:false, readBy:[2,3] },
  { id:5, from:4, text:"What's for dinner tonight?", time:"11:30 AM", reactions:["😂","👀"], urgent:false, readBy:[1,4] },
  { id:6, from:1, text:"Taco night! 🌮🌮🌮", time:"11:33 AM", reactions:["🎉","😍","🌮"], urgent:false, readBy:[1,2,3,4] },
];

const INIT_EVENTS = [
  { id:1, title:"Emma's Soccer Practice", date:"2026-03-08", time:"4:00 PM", who:[3],     color:"#F5A623", icon:"⚽" },
  { id:2, title:"Family Dinner",           date:"2026-03-08", time:"6:30 PM", who:[1,2,3,4], color:"#E8768A", icon:"🌮" },
  { id:3, title:"Jake's Science Fair",     date:"2026-03-10", time:"10:00 AM",who:[1,2,4], color:"#7ED321", icon:"🔬" },
  { id:4, title:"Dentist – Emma & Jake",   date:"2026-03-12", time:"2:30 PM", who:[3,4],   color:"#9B59B6", icon:"🦷" },
  { id:5, title:"Mom's Yoga Class",        date:"2026-03-13", time:"7:00 AM", who:[2],     color:"#4A90D9", icon:"🧘" },
  { id:6, title:"Family Movie Night",      date:"2026-03-14", time:"7:00 PM", who:[1,2,3,4], color:"#E8768A", icon:"🎬" },
];

const INIT_HOMEWORK = [
  { id:1, memberId:3, subject:"Math",    title:"Chapter 7 Fractions Worksheet", teacher:"Ms. Thompson", deadline:"2026-03-10", completed:false },
  { id:2, memberId:3, subject:"English", title:"Book Report – Charlotte's Web",  teacher:"Mr. Davis",    deadline:"2026-03-14", completed:true  },
  { id:3, memberId:4, subject:"Science", title:"Volcano Project Poster",         teacher:"Mrs. Lee",     deadline:"2026-03-11", completed:false },
  { id:4, memberId:4, subject:"Reading", title:"Read pages 50–80",               teacher:"Mr. Grant",    deadline:"2026-03-09", completed:true  },
];

const INIT_SCREEN_TIME = {
  3:{ today:3.2, limit:4, apps:[{name:"YouTube",hours:1.5},{name:"TikTok",hours:0.8},{name:"Games",hours:0.5},{name:"Schoolwork",hours:0.4}] },
  4:{ today:2.1, limit:3, apps:[{name:"Games",hours:1.2},{name:"YouTube",hours:0.6},{name:"Reading",hours:0.3}] },
};
const INIT_REWARDS = [
  {id:1,title:"Extra 30 min screen time",points:20,icon:"📱"},
  {id:2,title:"Choose dinner menu",points:30,icon:"🍕"},
  {id:3,title:"Movie night pick",points:50,icon:"🎬"},
  {id:4,title:"$5 allowance bonus",points:75,icon:"💵"},
  {id:5,title:"Stay up 1hr late",points:40,icon:"🌙"},
  {id:6,title:"Friend sleepover",points:100,icon:"🏕️"},
  {id:7,title:"Arcade trip",points:150,icon:"🕹️"},
  {id:8,title:"New book of choice",points:60,icon:"📚"},
];
const INIT_VACATIONS = [
  {id:1,title:"Beach Family Vacation",destination:"Myrtle Beach, SC",date:"2026-07-04",icon:"🏖️"},
  {id:2,title:"Christmas Trip",destination:"Grandma's House",date:"2026-12-24",icon:"🎄"},
];
const INIT_DINNER   = [{id:1,memberId:4,meal:"Tacos 🌮",votes:3},{id:2,memberId:3,meal:"Pizza 🍕",votes:2},{id:3,memberId:2,meal:"Bibimbap 🍲",votes:1}];
const INIT_NOTES    = [
  {id:1,title:"Grocery List",body:"Milk, eggs, avocados, chicken, pasta, taco shells",author:2,color:"#FFF3CD"},
  {id:2,title:"Wifi Password",body:"FamilyHome2024!",author:1,color:"#D4EDDA"},
  {id:3,title:"Emergency Contacts",body:"Grandma Rose: (555) 123-4567\nDr. Chen: (555) 987-6543",author:2,color:"#F8D7DA"},
];

const MONTHS  = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const DAYS    = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
const subjCol = { Math:"#4A90D9",English:"#E8768A",Science:"#7ED321",Reading:"#F5A623",History:"#9B59B6",Art:"#FF6B35",Music:"#00BCD4" };

function daysUntil(d){ return Math.max(0,Math.ceil((new Date(d)-new Date(2026,2,8))/86400000)); }

// ─── MODULE-LEVEL STYLE CONSTANTS (must live outside components to stay stable) ──
const grad   = "linear-gradient(135deg,#FF6B35 0%,#FF8E53 50%,#FFB347 100%)";
const cardSh = "0 2px 14px rgba(0,0,0,0.06)";
const inp    = {width:"100%",border:"2px solid #f0f0f0",borderRadius:12,padding:"10px 14px",fontSize:14,outline:"none",boxSizing:"border-box",fontFamily:"inherit",background:"#fafafa"};
const mkBtn  = (bg,col="#fff")=>({border:"none",borderRadius:14,padding:"12px 20px",background:bg,color:col,fontSize:14,fontWeight:800,cursor:"pointer",fontFamily:"inherit"});

// ── Avatar ────────────────────────────────────────────────────────────────────
function Avatar({ m, size=46, fs=24, border=true }){
  if(!m) return null;
  return m.photo
    ? <img src={m.photo} alt={m.name} style={{width:size,height:size,borderRadius:"50%",objectFit:"cover",border:border?`3px solid ${m.color}`:"none",flexShrink:0,display:"block"}}/>
    : <div style={{width:size,height:size,borderRadius:"50%",background:m.color+"22",border:border?`3px solid ${m.color}`:"none",display:"flex",alignItems:"center",justifyContent:"center",fontSize:fs,flexShrink:0}}>{m.emoji}</div>;
}

// ─── SHARED UI COMPONENTS (defined at module level so React never remounts them) ─

function Modal({title,children,onClose}){
  return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.45)",display:"flex",alignItems:"flex-end",zIndex:300}} onClick={onClose}>
      <div style={{background:"#fff",borderRadius:"26px 26px 0 0",padding:"24px 20px 32px",width:"100%",maxWidth:430,margin:"0 auto",maxHeight:"90vh",overflowY:"auto"}} onClick={e=>e.stopPropagation()}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:18}}>
          <div style={{fontSize:17,fontWeight:800,color:"#333"}}>{title}</div>
          <button onClick={onClose} style={{border:"none",background:"#f5f5f5",borderRadius:"50%",width:32,height:32,fontSize:16,cursor:"pointer"}}>✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}

function Field({label,value,onChange,placeholder,type="text",as}){
  return (
    <div style={{marginBottom:12}}>
      <div style={{fontSize:12,color:"#999",fontWeight:700,marginBottom:4}}>{label}</div>
      {as==="textarea"
        ?<textarea value={value} onChange={onChange} placeholder={placeholder} rows={3} style={{...inp,resize:"none"}}/>
        :<input type={type} value={value} onChange={onChange} placeholder={placeholder} style={inp}/>}
    </div>
  );
}

function RegField({label,value,onChange,placeholder,type="text",err}){
  return (
    <div style={{marginBottom:err?8:12}}>
      <div style={{fontSize:12,color:"#999",fontWeight:700,marginBottom:4}}>{label}</div>
      <input type={type} value={value} onChange={onChange} placeholder={placeholder}
        style={{...inp,background:"#fff",border:`2px solid ${err?"#E8768A":"#f0f0f0"}`}}/>
      {err&&<div style={{color:"#E8768A",fontSize:11,fontWeight:700,marginTop:3}}>⚠️ {err}</div>}
    </div>
  );
}

function StepDot({n,active,done}){
  return (
    <div style={{width:32,height:32,borderRadius:"50%",
      background:done?grad:active?"#fff":"rgba(255,255,255,0.25)",
      display:"flex",alignItems:"center",justifyContent:"center",
      fontSize:done?14:12,fontWeight:800,
      color:active?"#FF6B35":done?"#fff":"rgba(255,255,255,0.6)",
      border:active?"3px solid #fff":"none",
      boxShadow:active?"0 2px 10px rgba(0,0,0,0.2)":"none",
      transition:"all 0.3s"}}>
      {done?"✓":n}
    </div>
  );
}

function AuthShell({appIcon,appTitle,appSub,children}){
  return (
    <div style={{fontFamily:"'Nunito','Segoe UI',sans-serif",background:grad,minHeight:"100vh",maxWidth:430,margin:"0 auto",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:24,overflowY:"auto"}}>
      <div style={{fontSize:54,marginBottom:4}}>{appIcon}</div>
      <div style={{fontSize:26,fontWeight:900,color:"#fff",marginBottom:3}}>{appTitle}</div>
      <div style={{fontSize:13,color:"rgba(255,255,255,0.82)",marginBottom:28,fontWeight:600}}>{appSub}</div>
      {children}
    </div>
  );
}

// ── SMS Toast ─────────────────────────────────────────────────────────────────
function SmsToast({ notif, sender, onDismiss, onView }){
  useEffect(()=>{ const t=setTimeout(onDismiss,5000); return ()=>clearTimeout(t); },[]);
  return (
    <div style={{
      position:"fixed",top:16,left:"50%",transform:"translateX(-50%)",zIndex:999,
      background:"rgba(30,30,30,0.92)",backdropFilter:"blur(12px)",
      borderRadius:18,padding:"12px 16px",width:"calc(100% - 40px)",maxWidth:390,
      display:"flex",alignItems:"center",gap:12,
      boxShadow:"0 8px 32px rgba(0,0,0,0.35)",
      animation:"slideDown 0.35s cubic-bezier(.34,1.56,.64,1)"
    }}>
      <style>{`@keyframes slideDown{from{transform:translateX(-50%) translateY(-80px);opacity:0}to{transform:translateX(-50%) translateY(0);opacity:1}}`}</style>
      <div style={{position:"relative",flexShrink:0}}>
        <Avatar m={sender} size={38} fs={20}/>
        <div style={{position:"absolute",bottom:-2,right:-2,width:16,height:16,background:"#4CAF50",borderRadius:"50%",border:"2px solid #222",display:"flex",alignItems:"center",justifyContent:"center",fontSize:9}}>💬</div>
      </div>
      <div style={{flex:1,minWidth:0}}>
        <div style={{color:"#fff",fontSize:13,fontWeight:800,marginBottom:2}}>
          {notif.urgent && <span style={{background:"#FF3B30",color:"#fff",borderRadius:6,padding:"1px 6px",fontSize:10,marginRight:6,fontWeight:900}}>🚨 URGENT</span>}
          {sender?.name} · Family Hub
        </div>
        <div style={{color:"rgba(255,255,255,0.75)",fontSize:12,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{notif.text}</div>
        <div style={{color:"rgba(255,255,255,0.4)",fontSize:10,marginTop:2}}>To: {notif.toPhone}</div>
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:6,flexShrink:0}}>
        <button onClick={onView}    style={{border:"none",background:"rgba(255,255,255,0.15)",color:"#fff",borderRadius:8,padding:"4px 10px",fontSize:11,fontWeight:700,cursor:"pointer"}}>View</button>
        <button onClick={onDismiss} style={{border:"none",background:"transparent",color:"rgba(255,255,255,0.4)",borderRadius:8,padding:"4px 10px",fontSize:11,cursor:"pointer"}}>Dismiss</button>
      </div>
    </div>
  );
}

// ── Main App ──────────────────────────────────────────────────────────────────
export default function FamilyHub(){
  const [screen,setScreen]     = useState("login");
  const [loginInput,setLI]     = useState({userId:"",passcode:""});
  const [loginError,setLE]     = useState("");

  // ── Registration wizard ──
  const [regStep,setRegStep]   = useState(1); // 1=family setup  2=profile  3=done
  const [regFamily,setRegFam]  = useState({appTitle:"My Family Hub",appSubtitle:"Together always 💛",appIcon:"🏡"});
  const [regProfile,setRegP]   = useState({name:"",nickname:"",emoji:"😊",role:"Parent",age:"",phone:"",email:"",birthday:"",bibleVerse:"",userId:"",passcode:"",confirmPasscode:"",photo:null});
  const [regErrors,setRegErr]  = useState({});
  const regPhotoRef            = useRef(null);
  const [tab,setTab]           = useState("home");
  const [subTab,setSubTab]     = useState("calendar");

  const [appTitle,setAT]    = useState("Family Hub");
  const [appSub,setAS]      = useState("Your family, connected 💛");
  const [appIcon,setAI]     = useState("🏡");
  const [editTitle,setET]   = useState(false);
  const [tDraft,setTD]      = useState({title:"",subtitle:"",icon:""});

  const [members,setMembers]           = useState(INIT_MEMBERS);
  const [currentUser,setCU]            = useState(null);
  const [messages,setMessages]         = useState(INIT_MESSAGES);
  const [inputMsg,setInput]            = useState("");
  const [isUrgent,setUrgent]           = useState(false);
  const [events,setEvents]             = useState(INIT_EVENTS);
  const [homework,setHomework]         = useState(INIT_HOMEWORK);
  const [screenTime]                   = useState(INIT_SCREEN_TIME);
  const [rewards]                      = useState(INIT_REWARDS);
  const [memberPoints,setMPoints]      = useState({3:85,4:120});
  const [vacations,setVacations]       = useState(INIT_VACATIONS);
  const [dinnerReqs,setDinner]         = useState(INIT_DINNER);
  const [notes,setNotes]               = useState(INIT_NOTES);
  const [calDate,setCalDate]           = useState(new Date(2026,2,8));
  const [selMember,setSelMember]       = useState(null);

  // ── Notification state ──
  const [smsNotifs,setSmsNotifs]  = useState([]);   // all SMS log
  const [toasts,setToasts]        = useState([]);   // live toast queue
  const [showNotifs,setShowNotifs]= useState(false);
  const [unreadCount,setUnread]   = useState(0);

  const [modal,setModal]             = useState(null);
  const [newEvent,setNewEvent]       = useState({title:"",date:"",time:"",icon:"📅"});
  const [newHW,setNewHW]             = useState({subject:"Math",title:"",teacher:"",deadline:"",memberId:3});
  const [newNote,setNewNote]         = useState({title:"",body:""});
  const [newDinner,setNewDinner]     = useState("");
  const [survey,setSurvey]           = useState({q1:"",q2:"",q3:"",q4:""});
  const [surveyDone,setSurveyDone]   = useState(false);
  const [newVac,setNewVac]           = useState({title:"",destination:"",date:"",icon:"✈️"});
  const [newMember,setNewMember]     = useState({userId:"",passcode:"",name:"",nickname:"",emoji:"😊",photo:null,role:"Child",age:"",birthday:"",phone:"",email:"",bibleVerse:"",school:"",schoolAddress:"",workLocation:"",job:"",jobTitle:"",emergency:"",smsNotify:true});
  const [editProf,setEditProf]       = useState(null);

  const chatRef      = useRef(null);
  const photoRef     = useRef(null);
  const newPhotoRef  = useRef(null);

  const isParent = currentUser?.role === "Parent";
  const isKid    = currentUser?.role === "Child" && currentUser?.age < 17;
  const kids     = members.filter(m=>m.role==="Child");
  const todayStr = "2026-03-08";

  useEffect(()=>{ if(chatRef.current) chatRef.current.scrollTop=chatRef.current.scrollHeight; },[messages,tab]);

  // ── Unread count ──────────────────────────────────────────────────────────
  useEffect(()=>{
    if(!currentUser) return;
    const unread = smsNotifs.filter(n=>n.toId===currentUser.id && !n.read).length;
    setUnread(unread);
  },[smsNotifs,currentUser]);

  // ── Auth ──────────────────────────────────────────────────────────────────
  const handleLogin = ()=>{
    const found = members.find(m=>m.userId===loginInput.userId && m.passcode===loginInput.passcode);
    if(found){ setCU(found); setScreen("app"); setLE(""); }
    else setLE("Invalid ID or passcode. Please try again.");
  };
  const handleLogout = ()=>{ setCU(null); setScreen("login"); setLI({userId:"",passcode:""}); setTab("home"); };

  // ── Registration logic ────────────────────────────────────────────────────
  const validateRegStep1 = ()=>{
    const e={};
    if(!regFamily.appTitle.trim()) e.appTitle="Family name is required";
    setRegErr(e); return Object.keys(e).length===0;
  };
  const validateRegStep2 = ()=>{
    const e={};
    if(!regProfile.name.trim())   e.name="Full name is required";
    if(!regProfile.userId.trim()) e.userId="Login ID is required";
    else if(members.find(m=>m.userId===regProfile.userId)) e.userId="This ID is already taken";
    if(!regProfile.passcode || regProfile.passcode.length<4) e.passcode="Passcode must be at least 4 characters";
    if(regProfile.passcode !== regProfile.confirmPasscode)   e.confirmPasscode="Passcodes do not match";
    setRegErr(e); return Object.keys(e).length===0;
  };
  const handleRegisterSubmit = ()=>{
    if(!validateRegStep2()) return;
    const colors=["#4A90D9","#E8768A","#F5A623","#7ED321","#9B59B6","#FF6B35"];
    const newMem = {
      id: Date.now(), userId:regProfile.userId, passcode:regProfile.passcode,
      name:regProfile.name, nickname:regProfile.nickname||regProfile.name.split(" ")[0],
      emoji:regProfile.emoji||"😊", photo:regProfile.photo, color:colors[members.length%colors.length],
      role:regProfile.role||"Parent", age:parseInt(regProfile.age)||0,
      phone:regProfile.phone, email:regProfile.email, birthday:regProfile.birthday,
      bibleVerse:regProfile.bibleVerse, school:"", schoolAddress:"", workLocation:"",
      job:"", jobTitle:"", emergency:"", status:"At Home", battery:100,
      lastSeen:"Just now", points:0, smsNotify:true,
    };
    setMembers(prev=>[...prev, newMem]);
    setAT(regFamily.appTitle); setAS(regFamily.appSubtitle); setAI(regFamily.appIcon);
    setRegStep(3);
  };
  const finishRegistration = ()=>{
    const newMem = members.find(m=>m.userId===regProfile.userId) ||
      members[members.length-1];
    setCU(newMem); setScreen("app");
    setRegStep(1);
    setRegFam({appTitle:"My Family Hub",appSubtitle:"Together always 💛",appIcon:"🏡"});
    setRegP({name:"",nickname:"",emoji:"😊",role:"Parent",age:"",phone:"",email:"",birthday:"",bibleVerse:"",userId:"",passcode:"",confirmPasscode:"",photo:null});
  };

  // ── Photo ─────────────────────────────────────────────────────────────────
  const readPhoto = (file,cb)=>{
    if(!file) return;
    const r=new FileReader(); r.onload=e=>cb(e.target.result); r.readAsDataURL(file);
  };

  // ── SMS Notification Engine ───────────────────────────────────────────────
  const sendSmsNotification = useCallback((msgObj, senderId)=>{
    const sender = members.find(m=>m.id===senderId);
    if(!sender) return;
    // Build one notif per recipient who has smsNotify ON and is not the sender
    const recipients = members.filter(m=>m.id!==senderId && m.smsNotify && m.phone);
    const now = new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"});
    const newNotifs = recipients.map(r=>({
      id: Date.now()+r.id,
      msgId: msgObj.id,
      fromId: senderId,
      toId: r.id,
      toPhone: r.phone,
      fromName: sender.name,
      fromNickname: sender.nickname,
      text: msgObj.text,
      urgent: msgObj.urgent,
      time: now,
      read: false,
      delivered: true,
    }));
    setSmsNotifs(prev=>[...prev,...newNotifs]);
    // Show toast only for current user's notifications
    if(currentUser){
      const myNotif = newNotifs.find(n=>n.toId===currentUser.id);
      if(myNotif){
        const toast = {...myNotif, toastId: Date.now()};
        setToasts(prev=>[...prev, toast]);
      }
    }
  },[members, currentUser]);

  const dismissToast = (toastId)=> setToasts(prev=>prev.filter(t=>t.toastId!==toastId));

  const markAllRead = ()=>{
    if(!currentUser) return;
    setSmsNotifs(prev=>prev.map(n=>n.toId===currentUser.id?{...n,read:true}:n));
  };

  // ── Send message ──────────────────────────────────────────────────────────
  const sendMsg = ()=>{
    if(!inputMsg.trim()) return;
    const msg = {
      id: Date.now(),
      from: currentUser.id,
      text: inputMsg.trim(),
      time: new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}),
      reactions:[],
      urgent: isUrgent,
      readBy:[currentUser.id],
    };
    setMessages(prev=>[...prev,msg]);
    sendSmsNotification(msg, currentUser.id);
    setInput(""); setUrgent(false);
  };

  const markMsgRead = (msgId)=>{
    setMessages(prev=>prev.map(m=>m.id===msgId&&!m.readBy.includes(currentUser?.id)?{...m,readBy:[...m.readBy,currentUser.id]}:m));
  };

  // ── HW toggle ─────────────────────────────────────────────────────────────
  const toggleHW = (id)=>{
    const hw=homework.find(h=>h.id===id);
    setHomework(prev=>prev.map(h=>h.id===id?{...h,completed:!h.completed}:h));
    if(!hw?.completed&&hw?.memberId) setMPoints(p=>({...p,[hw.memberId]:(p[hw.memberId]||0)+10}));
  };

  const getDaysInMonth=(y,m)=>new Date(y,m+1,0).getDate();
  const getFirstDay   =(y,m)=>new Date(y,m,1).getDay();
  const calEvs=(d)=>{
    const ds=`${calDate.getFullYear()}-${String(calDate.getMonth()+1).padStart(2,"0")}-${String(d).padStart(2,"0")}`;
    return events.filter(e=>e.date===ds);
  };
  const todayEvts  = events.filter(e=>e.date===todayStr);
  const upcoming   = events.filter(e=>e.date>todayStr).sort((a,b)=>a.date.localeCompare(b.date)).slice(0,5);
  const myHW       = homework.filter(h=>h.memberId===currentUser?.id);
  const allKidsHW  = homework.filter(h=>members.find(m=>m.id===h.memberId)?.role==="Child");
  const myNotifs   = smsNotifs.filter(n=>n.toId===currentUser?.id).sort((a,b)=>b.id-a.id);

  const navItems=[
    {id:"home",    icon:"🏠",label:"Home"},
    {id:"chat",    icon:"💬",label:"Chat"},
    {id:"schedule",icon:"📅",label:"Schedule"},
    {id:"family",  icon:"👨‍👩‍👧‍👦",label:"Family"},
    {id:"settings",icon:"⚙️",label:"Settings"},
  ];

  // Modal, Field, RegField, StepDot, AuthShell are defined at module level above.

  // ══════════════════════════════════════════════════════════════════════════
  // LOGIN
  // ══════════════════════════════════════════════════════════════════════════
  if(screen==="login") return (
    <AuthShell appIcon={appIcon} appTitle={appTitle} appSub={appSub}>
      <div style={{background:"#fff",borderRadius:24,padding:28,width:"100%",maxWidth:360,boxShadow:"0 12px 40px rgba(0,0,0,0.18)"}}>
        <div style={{fontSize:18,fontWeight:800,color:"#333",marginBottom:20,textAlign:"center"}}>Sign In to Your Family</div>
        {[{label:"Member ID",key:"userId",placeholder:"e.g. dad2024",type:"text"},{label:"Passcode",key:"passcode",placeholder:"4-digit passcode",type:"password"}].map(f=>(
          <div key={f.key} style={{marginBottom:14}}>
            <div style={{fontSize:12,color:"#999",fontWeight:700,marginBottom:5}}>{f.label}</div>
            <input type={f.type} value={loginInput[f.key]} onChange={e=>setLI({...loginInput,[f.key]:e.target.value})}
              onKeyDown={e=>e.key==="Enter"&&handleLogin()} placeholder={f.placeholder} style={{...inp,background:"#fff"}}/>
          </div>
        ))}
        {loginError&&<div style={{color:"#E8768A",fontSize:12,fontWeight:700,marginBottom:10,textAlign:"center"}}>⚠️ {loginError}</div>}
        <button onClick={handleLogin} style={{...mkBtn(grad),width:"100%",marginTop:4,fontSize:16,padding:14}}>Sign In →</button>
        <div style={{margin:"16px 0",display:"flex",alignItems:"center",gap:10}}>
          <div style={{flex:1,height:1,background:"#f0f0f0"}}/>
          <div style={{fontSize:12,color:"#ccc",fontWeight:700}}>OR</div>
          <div style={{flex:1,height:1,background:"#f0f0f0"}}/>
        </div>
        <button onClick={()=>{setScreen("register");setRegStep(1);}}
          style={{...mkBtn("#FFF8F0","#FF6B35"),width:"100%",fontSize:15,padding:13,border:"2px solid #FF6B3533"}}>
          ✨ Create New Family Account
        </button>
        <div style={{marginTop:20,borderTop:"1px solid #f0f0f0",paddingTop:14}}>
          <div style={{fontSize:11,color:"#bbb",fontWeight:700,textAlign:"center",marginBottom:10}}>DEMO ACCOUNTS — tap to fill</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
            {members.map(m=>(
              <div key={m.id} onClick={()=>setLI({userId:m.userId,passcode:m.passcode})}
                style={{background:m.color+"15",borderRadius:12,padding:"8px 10px",cursor:"pointer",border:`1.5px solid ${m.color}30`,display:"flex",alignItems:"center",gap:8}}>
                <Avatar m={m} size={34} fs={18}/>
                <div><div style={{fontSize:12,fontWeight:800,color:"#444"}}>{m.name}</div><div style={{fontSize:10,color:"#aaa"}}>{m.phone||m.userId}</div></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AuthShell>
  );

  // ══════════════════════════════════════════════════════════════════════════
  // REGISTER – multi-step wizard
  // ══════════════════════════════════════════════════════════════════════════
  if(screen==="register") return (
    <AuthShell appIcon={appIcon} appTitle={appTitle} appSub={appSub}>
      {/* Step indicator */}
      <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:24}}>
        <StepDot n={1} active={regStep===1} done={regStep>1}/>
        <div style={{flex:1,height:2,background:regStep>1?"rgba(255,255,255,0.7)":"rgba(255,255,255,0.25)",borderRadius:1}}/>
        <StepDot n={2} active={regStep===2} done={regStep>2}/>
        <div style={{flex:1,height:2,background:regStep>2?"rgba(255,255,255,0.7)":"rgba(255,255,255,0.25)",borderRadius:1}}/>
        <StepDot n={3} active={regStep===3} done={false}/>
      </div>

      <div style={{background:"#fff",borderRadius:24,padding:26,width:"100%",maxWidth:360,boxShadow:"0 12px 40px rgba(0,0,0,0.18)"}}>

        {/* ── STEP 1: Family Setup ── */}
        {regStep===1&&(
          <>
            <div style={{textAlign:"center",marginBottom:20}}>
              <div style={{fontSize:32,marginBottom:4}}>🏡</div>
              <div style={{fontSize:18,fontWeight:900,color:"#333"}}>Name Your Family App</div>
              <div style={{fontSize:12,color:"#aaa",marginTop:4}}>This becomes your app's identity on every screen</div>
            </div>
            <RegField label="Family / App Name *" value={regFamily.appTitle} onChange={e=>setRegFam({...regFamily,appTitle:e.target.value})} placeholder="e.g. The Kim Family" err={regErrors.appTitle}/>
            <RegField label="Tagline / Subtitle" value={regFamily.appSubtitle} onChange={e=>setRegFam({...regFamily,appSubtitle:e.target.value})} placeholder="e.g. Together in faith 💛"/>
            <RegField label="App Icon (any emoji)" value={regFamily.appIcon} onChange={e=>setRegFam({...regFamily,appIcon:e.target.value})} placeholder="🏡 🏠 ✝️ ❤️ ⭐"/>
            {/* Preview */}
            <div style={{background:grad,borderRadius:14,padding:"14px 18px",marginBottom:18,display:"flex",alignItems:"center",gap:12}}>
              <div style={{fontSize:30}}>{regFamily.appIcon||"🏡"}</div>
              <div>
                <div style={{fontSize:16,fontWeight:900,color:"#fff"}}>{regFamily.appTitle||"My Family Hub"}</div>
                <div style={{fontSize:11,color:"rgba(255,255,255,0.75)"}}>{regFamily.appSubtitle||"Together always 💛"}</div>
              </div>
            </div>
            <button onClick={()=>{ if(validateRegStep1()) setRegStep(2); }} style={{...mkBtn(grad),width:"100%",fontSize:15,padding:13}}>Next → Set Up Your Profile</button>
            <button onClick={()=>setScreen("login")} style={{...mkBtn("transparent","#aaa"),width:"100%",marginTop:10,fontSize:13}}>← Back to Sign In</button>
          </>
        )}

        {/* ── STEP 2: Profile ── */}
        {regStep===2&&(
          <>
            <div style={{textAlign:"center",marginBottom:16}}>
              <div style={{fontSize:32,marginBottom:4}}>👤</div>
              <div style={{fontSize:18,fontWeight:900,color:"#333"}}>Your Profile</div>
              <div style={{fontSize:12,color:"#aaa",marginTop:4}}>You'll be the first member & admin of this family</div>
            </div>
            {/* Photo */}
            <div style={{display:"flex",flexDirection:"column",alignItems:"center",marginBottom:16}}>
              <div style={{width:76,height:76,borderRadius:"50%",background:"#f5f5f5",border:"3px dashed #ddd",display:"flex",alignItems:"center",justifyContent:"center",overflow:"hidden",cursor:"pointer",marginBottom:8}}
                onClick={()=>regPhotoRef.current?.click()}>
                {regProfile.photo
                  ?<img src={regProfile.photo} style={{width:"100%",height:"100%",objectFit:"cover"}} alt=""/>
                  :<div style={{textAlign:"center"}}><div style={{fontSize:28}}>{regProfile.emoji||"😊"}</div><div style={{fontSize:9,color:"#ccc",marginTop:2}}>Add photo</div></div>}
              </div>
              <input ref={regPhotoRef} type="file" accept="image/*" style={{display:"none"}}
                onChange={e=>readPhoto(e.target.files[0],d=>setRegP({...regProfile,photo:d}))}/>
              <button onClick={()=>regPhotoRef.current?.click()} style={{border:"none",background:"#f0f0f0",borderRadius:10,padding:"5px 14px",fontSize:12,cursor:"pointer",color:"#666"}}>📷 Upload Photo</button>
            </div>

            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:4}}>
              <div>
                <div style={{fontSize:12,color:"#999",fontWeight:700,marginBottom:4}}>Role *</div>
                <div style={{display:"flex",gap:6}}>
                  {["Parent","Child"].map(r=>(
                    <div key={r} onClick={()=>setRegP({...regProfile,role:r})}
                      style={{flex:1,textAlign:"center",padding:"8px 4px",borderRadius:10,cursor:"pointer",fontWeight:700,fontSize:12,
                        background:regProfile.role===r?grad:"#f5f5f5",color:regProfile.role===r?"#fff":"#888",
                        border:`2px solid ${regProfile.role===r?"transparent":"#f0f0f0"}`}}>
                      {r==="Parent"?"👨‍👩‍👧 Parent":"👦 Child"}
                    </div>
                  ))}
                </div>
              </div>
              <RegField label="Emoji Avatar" value={regProfile.emoji} onChange={e=>setRegP({...regProfile,emoji:e.target.value})} placeholder="😊 👨 👩"/>
            </div>

            <RegField label="Full Name *" value={regProfile.name} onChange={e=>setRegP({...regProfile,name:e.target.value})} placeholder="First Last" err={regErrors.name}/>
            <RegField label="Nickname" value={regProfile.nickname} onChange={e=>setRegP({...regProfile,nickname:e.target.value})} placeholder="e.g. Dad, Mom, Buddy"/>
            <RegField label="Age" value={regProfile.age} onChange={e=>setRegP({...regProfile,age:e.target.value})} placeholder="e.g. 40" type="number"/>
            <RegField label="Phone Number" value={regProfile.phone} onChange={e=>setRegP({...regProfile,phone:e.target.value})} placeholder="(555) 000-0000" type="tel"/>
            <RegField label="Email Address" value={regProfile.email} onChange={e=>setRegP({...regProfile,email:e.target.value})} placeholder="you@email.com" type="email"/>
            <RegField label="Birthday" value={regProfile.birthday} onChange={e=>setRegP({...regProfile,birthday:e.target.value})} placeholder="YYYY-MM-DD"/>
            <RegField label="Favorite Bible Verse" value={regProfile.bibleVerse} onChange={e=>setRegP({...regProfile,bibleVerse:e.target.value})} placeholder="e.g. John 3:16…"/>
            <div style={{height:1,background:"#f5f5f5",margin:"8px 0 12px"}}/>
            <div style={{fontSize:12,color:"#999",fontWeight:700,marginBottom:10}}>🔐 LOGIN CREDENTIALS</div>
            <RegField label="Login ID *" value={regProfile.userId} onChange={e=>setRegP({...regProfile,userId:e.target.value.toLowerCase().replace(/\s/g,"")})} placeholder="e.g. dad2024" err={regErrors.userId}/>
            <RegField label="Passcode *" value={regProfile.passcode} onChange={e=>setRegP({...regProfile,passcode:e.target.value})} placeholder="Min 4 characters" type="password" err={regErrors.passcode}/>
            <RegField label="Confirm Passcode *" value={regProfile.confirmPasscode} onChange={e=>setRegP({...regProfile,confirmPasscode:e.target.value})} placeholder="Repeat passcode" type="password" err={regErrors.confirmPasscode}/>

            <button onClick={handleRegisterSubmit} style={{...mkBtn(grad),width:"100%",fontSize:15,padding:13,marginTop:6}}>✨ Create My Account</button>
            <button onClick={()=>setRegStep(1)} style={{...mkBtn("transparent","#aaa"),width:"100%",marginTop:10,fontSize:13}}>← Back</button>
          </>
        )}

        {/* ── STEP 3: Success ── */}
        {regStep===3&&(
          <div style={{textAlign:"center",padding:"10px 0"}}>
            <div style={{fontSize:62,marginBottom:10}}>🎉</div>
            <div style={{fontSize:20,fontWeight:900,color:"#333",marginBottom:6}}>Welcome, {regProfile.nickname||regProfile.name}!</div>
            <div style={{fontSize:13,color:"#888",marginBottom:6,lineHeight:1.6}}>
              Your family app <b style={{color:"#FF6B35"}}>{regFamily.appTitle}</b> has been created.
            </div>
            <div style={{background:"#FFF8F0",borderRadius:14,padding:"14px 16px",marginBottom:20,textAlign:"left"}}>
              <div style={{fontSize:12,fontWeight:800,color:"#FF6B35",marginBottom:8}}>✅ WHAT'S NEXT</div>
              {["Sign in and explore your dashboard","Go to Settings → Add more family members","Customize your app title & icon","Start chatting with your family!"].map((s,i)=>(
                <div key={i} style={{display:"flex",gap:8,alignItems:"flex-start",marginBottom:6}}>
                  <div style={{width:20,height:20,borderRadius:"50%",background:grad,color:"#fff",fontSize:10,fontWeight:800,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,marginTop:1}}>{i+1}</div>
                  <div style={{fontSize:12,color:"#555",lineHeight:1.5}}>{s}</div>
                </div>
              ))}
            </div>
            <div style={{background:"#f5f5f5",borderRadius:12,padding:"10px 14px",marginBottom:20,textAlign:"left"}}>
              <div style={{fontSize:11,color:"#bbb",fontWeight:700,marginBottom:4}}>YOUR LOGIN DETAILS</div>
              <div style={{fontSize:13,color:"#555"}}>ID: <b style={{color:"#333",fontFamily:"monospace"}}>{regProfile.userId}</b></div>
              <div style={{fontSize:11,color:"#aaa",marginTop:2}}>Keep your passcode safe!</div>
            </div>
            <button onClick={finishRegistration} style={{...mkBtn(grad),width:"100%",fontSize:16,padding:14}}>Enter My Family App →</button>
          </div>
        )}
      </div>
    </AuthShell>
  );

  // ══════════════════════════════════════════════════════════════════════════
  // APP
  // ══════════════════════════════════════════════════════════════════════════
  return (
    <div style={{fontFamily:"'Nunito','Segoe UI',sans-serif",background:"#FFF8F0",minHeight:"100vh",maxWidth:430,margin:"0 auto",display:"flex",flexDirection:"column",position:"relative",boxShadow:"0 0 60px rgba(0,0,0,0.15)",overflow:"hidden"}}>

      {/* SMS Toast banners */}
      {toasts.slice(-1).map(t=>{
        const sender=members.find(m=>m.id===t.fromId);
        return <SmsToast key={t.toastId} notif={t} sender={sender}
          onDismiss={()=>dismissToast(t.toastId)}
          onView={()=>{ dismissToast(t.toastId); setTab("chat"); markAllRead(); }}/>;
      })}

      {/* Notification Panel Overlay */}
      {showNotifs && (
        <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.45)",zIndex:250}} onClick={()=>setShowNotifs(false)}>
          <div style={{position:"absolute",top:0,right:0,width:"88%",maxWidth:400,height:"100%",background:"#fff",boxShadow:"-8px 0 40px rgba(0,0,0,0.15)",display:"flex",flexDirection:"column"}}
            onClick={e=>e.stopPropagation()}>
            {/* Panel header */}
            <div style={{background:grad,padding:"20px 18px 16px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <div>
                <div style={{color:"rgba(255,255,255,0.8)",fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:1}}>📲 SMS Notifications</div>
                <div style={{color:"#fff",fontSize:18,fontWeight:800}}>Message Alerts</div>
              </div>
              <div style={{display:"flex",gap:8,alignItems:"center"}}>
                {myNotifs.some(n=>!n.read) && (
                  <button onClick={markAllRead} style={{border:"none",background:"rgba(255,255,255,0.25)",color:"#fff",borderRadius:10,padding:"5px 10px",fontSize:11,fontWeight:700,cursor:"pointer"}}>Mark all read</button>
                )}
                <button onClick={()=>setShowNotifs(false)} style={{border:"none",background:"rgba(255,255,255,0.2)",color:"#fff",borderRadius:"50%",width:32,height:32,fontSize:18,cursor:"pointer"}}>✕</button>
              </div>
            </div>

            {/* Info banner */}
            <div style={{background:"#E8F4FD",padding:"10px 16px",borderBottom:"1px solid #d4e9f7",display:"flex",gap:8,alignItems:"flex-start"}}>
              <span style={{fontSize:18}}>ℹ️</span>
              <div style={{fontSize:12,color:"#1a6f9e",lineHeight:1.5}}>
                <b>SMS Simulation Mode.</b> In a live deployment these alerts would be delivered to each member's phone number via SMS. Here they appear as in-app notifications.
              </div>
            </div>

            {/* Notification list */}
            <div style={{flex:1,overflowY:"auto",padding:16}}>
              {myNotifs.length===0 && (
                <div style={{textAlign:"center",padding:"40px 20px",color:"#ccc"}}>
                  <div style={{fontSize:40,marginBottom:10}}>📭</div>
                  <div style={{fontSize:14,fontWeight:700}}>No notifications yet</div>
                  <div style={{fontSize:12,marginTop:4}}>Messages sent to the family will appear here</div>
                </div>
              )}
              {myNotifs.map(n=>{
                const sender=members.find(m=>m.id===n.fromId);
                return (
                  <div key={n.id} style={{background:n.read?"#fafafa":"#FFF3E0",borderRadius:16,padding:"12px 14px",marginBottom:10,
                    border:`1.5px solid ${n.read?"#f0f0f0":n.urgent?"#FF3B30":"#FFB347"}`,
                    boxShadow:n.read?"none":"0 2px 10px rgba(255,107,53,0.12)"}}>
                    <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:6}}>
                      <Avatar m={sender} size={34} fs={18}/>
                      <div style={{flex:1}}>
                        <div style={{display:"flex",alignItems:"center",gap:6}}>
                          {n.urgent && <span style={{background:"#FF3B30",color:"#fff",borderRadius:6,padding:"1px 6px",fontSize:10,fontWeight:900}}>🚨 URGENT</span>}
                          <span style={{fontSize:13,fontWeight:800,color:"#333"}}>{n.fromName}</span>
                          {!n.read && <div style={{width:8,height:8,borderRadius:"50%",background:"#FF6B35",marginLeft:"auto"}}/>}
                        </div>
                        <div style={{fontSize:10,color:"#aaa"}}>{n.time} · To: {n.toPhone}</div>
                      </div>
                    </div>
                    {/* SMS bubble */}
                    <div style={{background:n.urgent?"#FFF0EE":"#f0f0f0",borderRadius:"4px 14px 14px 14px",padding:"8px 12px",fontSize:13,color:"#333",marginBottom:6}}>{n.text}</div>
                    <div style={{display:"flex",alignItems:"center",gap:6}}>
                      <span style={{fontSize:10,color:"#4CAF50",fontWeight:700}}>✓✓ {n.delivered?"Delivered":"Sent"}</span>
                      {n.read && <span style={{fontSize:10,color:"#4A90D9",fontWeight:700}}>· Read</span>}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Stats footer */}
            <div style={{borderTop:"1px solid #f0f0f0",padding:"12px 16px",background:"#fafafa",display:"flex",gap:16}}>
              {[
                {label:"Total",val:myNotifs.length,color:"#555"},
                {label:"Unread",val:myNotifs.filter(n=>!n.read).length,color:"#FF6B35"},
                {label:"Urgent",val:myNotifs.filter(n=>n.urgent).length,color:"#FF3B30"},
                {label:"Delivered",val:myNotifs.filter(n=>n.delivered).length,color:"#4CAF50"},
              ].map((s,i)=>(
                <div key={i} style={{flex:1,textAlign:"center"}}>
                  <div style={{fontSize:18,fontWeight:900,color:s.color}}>{s.val}</div>
                  <div style={{fontSize:10,color:"#aaa",fontWeight:700}}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── HEADER ── */}
      <div style={{background:grad,padding:"15px 18px 12px",display:"flex",alignItems:"center",justifyContent:"space-between",boxShadow:"0 4px 20px rgba(255,107,53,0.3)",flexShrink:0}}>
        <div>
          <div style={{color:"rgba(255,255,255,0.78)",fontSize:11,fontWeight:700,letterSpacing:2,textTransform:"uppercase"}}>{appIcon} {appTitle}</div>
          <div style={{color:"#fff",fontSize:17,fontWeight:800}}>
            {tab==="home"&&"Dashboard 🏠"}{tab==="chat"&&"Family Chat 💬"}{tab==="schedule"&&"Schedule 📅"}{tab==="family"&&"Family 👨‍👩‍👧‍👦"}{tab==="settings"&&"Settings ⚙️"}
          </div>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          {/* Notification bell */}
          <div style={{position:"relative",cursor:"pointer"}} onClick={()=>{ setShowNotifs(true); markAllRead(); }}>
            <div style={{width:36,height:36,background:"rgba(255,255,255,0.2)",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18}}>🔔</div>
            {unreadCount>0 && (
              <div style={{position:"absolute",top:-3,right:-3,background:"#FF3B30",color:"#fff",borderRadius:"50%",width:18,height:18,fontSize:10,fontWeight:900,display:"flex",alignItems:"center",justifyContent:"center",border:"2px solid #fff"}}>
                {unreadCount>9?"9+":unreadCount}
              </div>
            )}
          </div>
          <div style={{textAlign:"right"}}>
            <div style={{color:"rgba(255,255,255,0.78)",fontSize:10}}>Signed in as</div>
            <div style={{color:"#fff",fontSize:12,fontWeight:700}}>{currentUser?.nickname||currentUser?.name}</div>
          </div>
          <div onClick={()=>setTab("settings")} style={{cursor:"pointer",border:"2.5px solid rgba(255,255,255,0.6)",borderRadius:"50%",padding:1}}>
            <Avatar m={currentUser} size={38} fs={20} border={false}/>
          </div>
        </div>
      </div>

      {/* ── BODY ── */}
      <div style={{flex:1,overflowY:"auto",paddingBottom:72}}>

        {/* ════ HOME ════ */}
        {tab==="home" && (
          <div style={{padding:16}}>
            {/* Vacation */}
            {vacations.length>0 && (
              <div style={{background:"linear-gradient(135deg,#1a1a2e,#16213e)",borderRadius:20,padding:"15px 18px",marginBottom:16,display:"flex",alignItems:"center",gap:14,position:"relative",overflow:"hidden"}}>
                <div style={{position:"absolute",right:-12,top:-12,fontSize:70,opacity:0.08}}>✈️</div>
                <div style={{fontSize:32}}>{vacations[0].icon}</div>
                <div style={{flex:1}}>
                  <div style={{color:"rgba(255,255,255,0.5)",fontSize:10,fontWeight:700,textTransform:"uppercase",letterSpacing:1}}>Next Vacation</div>
                  <div style={{color:"#fff",fontSize:14,fontWeight:800}}>{vacations[0].title}</div>
                  <div style={{color:"rgba(255,255,255,0.55)",fontSize:11}}>📍 {vacations[0].destination}</div>
                </div>
                <div style={{textAlign:"center"}}>
                  <div style={{color:"#FFB347",fontSize:30,fontWeight:900,lineHeight:1}}>{daysUntil(vacations[0].date)}</div>
                  <div style={{color:"rgba(255,255,255,0.45)",fontSize:10}}>days to go</div>
                </div>
              </div>
            )}

            {/* SMS quick stats */}
            <div style={{background:"#fff",borderRadius:18,padding:"12px 16px",marginBottom:16,boxShadow:cardSh,display:"flex",alignItems:"center",gap:12,cursor:"pointer"}}
              onClick={()=>{ setShowNotifs(true); markAllRead(); }}>
              <div style={{width:42,height:42,background:"#FFF3E0",borderRadius:12,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20}}>📲</div>
              <div style={{flex:1}}>
                <div style={{fontSize:13,fontWeight:800,color:"#333"}}>SMS Notifications</div>
                <div style={{fontSize:11,color:"#aaa"}}>
                  {unreadCount>0 ? <span style={{color:"#FF6B35",fontWeight:700}}>{unreadCount} unread alert{unreadCount>1?"s":""}</span> : "All caught up ✓"}
                </div>
              </div>
              <div style={{background:unreadCount>0?"#FF6B35":"#f0f0f0",color:unreadCount>0?"#fff":"#aaa",borderRadius:10,padding:"4px 10px",fontSize:12,fontWeight:800}}>{unreadCount>0?unreadCount:"0"}</div>
            </div>

            {/* Quick actions */}
            <div style={{display:"flex",gap:10,marginBottom:16}}>
              {[
                {icon:"🍽️",label:"Dinner Request",color:"#FFB347",action:()=>setModal("dinner")},
                {icon:"📊",label:"Weekly Survey",color:"#7ED321",action:()=>setModal("survey")},
                isKid
                  ?{icon:"🏆",label:"My Rewards",color:"#9B59B6",action:()=>setTab("family")}
                  :{icon:"📚",label:"Homework",color:"#4A90D9",action:()=>{setTab("schedule");setSubTab("homework");}},
              ].map((a,i)=>(
                <button key={i} onClick={a.action} style={{flex:1,background:"#fff",border:`2px solid ${a.color}55`,borderRadius:16,padding:"11px 6px",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:3}}>
                  <span style={{fontSize:22}}>{a.icon}</span>
                  <span style={{fontSize:10,fontWeight:800,color:a.color,textAlign:"center",lineHeight:1.2}}>{a.label}</span>
                </button>
              ))}
            </div>

            {/* Screen time */}
            {(isParent||isKid) && (
              <div style={{background:"#fff",borderRadius:20,padding:16,marginBottom:16,boxShadow:cardSh}}>
                <div style={{fontSize:14,fontWeight:800,color:"#333",marginBottom:12}}>📱 Screen Time {isKid?"Today":"– Kids Today"}</div>
                {(isKid?[currentUser]:kids).map(kid=>{
                  const st=screenTime[kid.id]; if(!st) return null;
                  const pct=Math.min(1,st.today/st.limit); const over=st.today>=st.limit;
                  return (
                    <div key={kid.id} style={{marginBottom:12}}>
                      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:5}}>
                        <div style={{display:"flex",alignItems:"center",gap:7}}><Avatar m={kid} size={28} fs={15}/><span style={{fontSize:13,fontWeight:700,color:"#444"}}>{kid.name}</span></div>
                        <span style={{fontSize:12,fontWeight:800,color:over?"#E53935":"#555"}}>{st.today}h/{st.limit}h</span>
                      </div>
                      <div style={{height:9,background:"#f0f0f0",borderRadius:5,overflow:"hidden",marginBottom:5}}>
                        <div style={{height:"100%",width:`${pct*100}%`,background:over?"#E53935":pct>0.75?"#FFA726":"#7ED321",borderRadius:5}}/>
                      </div>
                      <div style={{display:"flex",gap:5,flexWrap:"wrap"}}>
                        {st.apps.map((a,i)=><div key={i} style={{background:"#f8f8f8",borderRadius:7,padding:"2px 7px",fontSize:10,color:"#666"}}>{a.name}: <b>{a.hours}h</b></div>)}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Family strip */}
            <div style={{display:"flex",gap:10,marginBottom:16,overflowX:"auto",paddingBottom:4}}>
              {members.map(m=>(
                <div key={m.id} style={{flexShrink:0,display:"flex",flexDirection:"column",alignItems:"center",gap:4}}>
                  <div style={{position:"relative"}}><Avatar m={m} size={50} fs={24}/>
                    <div style={{position:"absolute",bottom:1,right:1,width:11,height:11,borderRadius:"50%",background:m.status==="At Home"?"#4CAF50":"#FFA726",border:"2px solid #fff"}}/>
                  </div>
                  <div style={{fontSize:11,fontWeight:700,color:"#555"}}>{m.nickname||m.name}</div>
                  <div style={{fontSize:9,color:"#999",background:"#f0f0f0",borderRadius:6,padding:"1px 5px"}}>{m.status}</div>
                </div>
              ))}
            </div>

            {/* Today events */}
            <div style={{background:"#fff",borderRadius:20,padding:16,boxShadow:cardSh,marginBottom:16}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
                <div style={{fontSize:14,fontWeight:800,color:"#333"}}>📅 Today</div>
                <div style={{fontSize:12,color:"#FF6B35",fontWeight:700,cursor:"pointer"}} onClick={()=>setTab("schedule")}>See all →</div>
              </div>
              {todayEvts.length===0&&<div style={{color:"#ccc",fontSize:13,textAlign:"center",padding:10}}>No events today ☀️</div>}
              {todayEvts.map(ev=>(
                <div key={ev.id} style={{display:"flex",alignItems:"center",gap:10,padding:"8px 0",borderBottom:"1px solid #f5f5f5"}}>
                  <div style={{width:34,height:34,borderRadius:10,background:ev.color+"22",display:"flex",alignItems:"center",justifyContent:"center",fontSize:17}}>{ev.icon}</div>
                  <div style={{flex:1}}><div style={{fontSize:13,fontWeight:700,color:"#333"}}>{ev.title}</div><div style={{fontSize:11,color:"#aaa"}}>{ev.time} · {ev.who.map(id=>members.find(m=>m.id===id)?.emoji).join("")}</div></div>
                </div>
              ))}
            </div>

            {isKid&&myHW.length>0&&(
              <div style={{background:"#fff",borderRadius:20,padding:16,boxShadow:cardSh}}>
                <div style={{fontSize:14,fontWeight:800,color:"#333",marginBottom:10}}>📚 My Homework</div>
                {myHW.slice(0,3).map(hw=>(
                  <div key={hw.id} style={{display:"flex",alignItems:"center",gap:10,padding:"7px 0",borderBottom:"1px solid #f5f5f5"}}>
                    <div style={{width:10,height:10,borderRadius:"50%",background:subjCol[hw.subject]||"#ccc",flexShrink:0}}/>
                    <div style={{flex:1}}><div style={{fontSize:12,fontWeight:700,color:hw.completed?"#bbb":"#333",textDecoration:hw.completed?"line-through":"none"}}>{hw.title}</div><div style={{fontSize:10,color:"#aaa"}}>{hw.subject} · Due {hw.deadline.slice(5)}</div></div>
                    {hw.completed&&<span style={{fontSize:14}}>✅</span>}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ════ CHAT ════ */}
        {tab==="chat" && (
          <div style={{display:"flex",flexDirection:"column",height:"calc(100vh - 130px)"}}>
            {/* Member avatars */}
            <div style={{padding:"10px 16px",background:"#fff",borderBottom:"1px solid #f0f0f0",display:"flex",gap:10,overflowX:"auto"}}>
              {members.map(m=>(
                <div key={m.id} style={{flexShrink:0,display:"flex",flexDirection:"column",alignItems:"center",gap:2,opacity:currentUser?.id===m.id?1:0.45}}>
                  <Avatar m={m} size={36} fs={19}/>
                  <div style={{fontSize:10,color:m.color,fontWeight:700}}>{m.nickname||m.name}</div>
                  {m.phone&&<div style={{fontSize:9,color:"#bbb"}}>{m.phone}</div>}
                </div>
              ))}
            </div>

            {/* Messages */}
            <div ref={chatRef} style={{flex:1,overflowY:"auto",padding:"12px 16px",display:"flex",flexDirection:"column",gap:10}}
              onClick={()=>messages.forEach(m=>markMsgRead(m.id))}>
              {messages.map(msg=>{
                const sender=members.find(m=>m.id===msg.from);
                const isMe=msg.from===currentUser?.id;
                const isRead=msg.readBy.length>=members.length;
                return (
                  <div key={msg.id} style={{display:"flex",flexDirection:isMe?"row-reverse":"row",alignItems:"flex-end",gap:8}}>
                    {!isMe&&sender&&<Avatar m={sender} size={30} fs={16}/>}
                    <div style={{maxWidth:"72%"}}>
                      {!isMe&&<div style={{fontSize:11,color:sender?.color,fontWeight:800,marginBottom:2,marginLeft:4}}>{sender?.nickname||sender?.name}</div>}
                      {msg.urgent&&(
                        <div style={{background:"#FF3B30",color:"#fff",borderRadius:"10px 10px 0 0",padding:"4px 12px",fontSize:11,fontWeight:800,marginBottom:-1}}>🚨 URGENT MESSAGE</div>
                      )}
                      <div style={{background:isMe?(msg.urgent?"linear-gradient(135deg,#FF3B30,#FF6B35)":grad):(msg.urgent?"#FFF0EE":"#fff"),
                        color:isMe?"#fff":"#333",
                        borderRadius:msg.urgent?(isMe?"0 18px 18px 4px":"18px 0 18px 4px"):(isMe?"18px 18px 4px 18px":"18px 18px 18px 4px"),
                        padding:"10px 14px",fontSize:14,fontWeight:500,boxShadow:"0 2px 8px rgba(0,0,0,0.08)"}}>
                        {msg.text}
                      </div>
                      <div style={{fontSize:10,color:"#bbb",marginTop:3,textAlign:isMe?"right":"left",marginLeft:isMe?0:4,display:"flex",alignItems:"center",justifyContent:isMe?"flex-end":"flex-start",gap:4}}>
                        {msg.time}
                        {isMe&&<span style={{color:isRead?"#4A90D9":"#ccc",fontSize:11}}>{isRead?"✓✓ Read":"✓ Sent"}</span>}
                        {msg.reactions.length>0&&<span style={{marginLeft:4}}>{msg.reactions.join("")}</span>}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Input area */}
            <div style={{padding:"10px 16px",background:"#fff",borderTop:"1px solid #f0f0f0"}}>
              {/* Urgent toggle */}
              <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:8}}>
                <button onClick={()=>setUrgent(!isUrgent)}
                  style={{border:`2px solid ${isUrgent?"#FF3B30":"#f0f0f0"}`,background:isUrgent?"#FF3B30":"#fff",
                    color:isUrgent?"#fff":"#aaa",borderRadius:20,padding:"4px 12px",fontSize:11,fontWeight:800,cursor:"pointer",
                    display:"flex",alignItems:"center",gap:4}}>
                  🚨 {isUrgent?"URGENT ON":"Urgent Off"}
                </button>
                {isUrgent&&<div style={{fontSize:11,color:"#FF3B30",fontWeight:700}}>SMS alert will be sent to all members</div>}
                {!isUrgent&&<div style={{fontSize:11,color:"#aaa"}}>SMS alert sends automatically with every message</div>}
              </div>
              <div style={{display:"flex",gap:10}}>
                <input value={inputMsg} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&sendMsg()}
                  placeholder={`Message as ${currentUser?.nickname}…`}
                  style={{flex:1,border:`2px solid ${isUrgent?"#FF3B3055":"#f0f0f0"}`,borderRadius:24,padding:"10px 16px",fontSize:14,outline:"none",background:isUrgent?"#FFF5F5":"#fafafa",fontFamily:"inherit"}}/>
                <button onClick={sendMsg}
                  style={{width:44,height:44,borderRadius:"50%",border:"none",background:isUrgent?"#FF3B30":grad,color:"#fff",fontSize:18,cursor:"pointer"}}>
                  {isUrgent?"🚨":"➤"}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ════ SCHEDULE ════ */}
        {tab==="schedule" && (
          <div>
            <div style={{display:"flex",padding:"12px 16px 0",gap:10}}>
              {[{id:"calendar",label:"📅 Calendar"},{id:"homework",label:"📚 Homework"}].map(st=>(
                <button key={st.id} onClick={()=>setSubTab(st.id)}
                  style={{flex:1,border:"none",borderRadius:14,padding:10,background:subTab===st.id?grad:"#fff",color:subTab===st.id?"#fff":"#888",fontWeight:800,fontSize:13,cursor:"pointer",boxShadow:subTab===st.id?"0 4px 12px rgba(255,107,53,0.3)":cardSh}}>
                  {st.label}
                </button>
              ))}
            </div>
            {subTab==="calendar"&&(
              <div style={{padding:"14px 16px"}}>
                <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",background:"#fff",borderRadius:16,padding:"12px 16px",marginBottom:14,boxShadow:cardSh}}>
                  <button onClick={()=>setCalDate(new Date(calDate.getFullYear(),calDate.getMonth()-1,1))} style={{border:"none",background:"none",fontSize:22,cursor:"pointer"}}>‹</button>
                  <div style={{fontSize:15,fontWeight:800,color:"#333"}}>{MONTHS[calDate.getMonth()]} {calDate.getFullYear()}</div>
                  <button onClick={()=>setCalDate(new Date(calDate.getFullYear(),calDate.getMonth()+1,1))} style={{border:"none",background:"none",fontSize:22,cursor:"pointer"}}>›</button>
                </div>
                <div style={{background:"#fff",borderRadius:20,padding:14,boxShadow:cardSh,marginBottom:14}}>
                  <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:2,marginBottom:6}}>
                    {DAYS.map(d=><div key={d} style={{textAlign:"center",fontSize:10,fontWeight:800,color:"#aaa"}}>{d}</div>)}
                  </div>
                  <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:2}}>
                    {Array.from({length:getFirstDay(calDate.getFullYear(),calDate.getMonth())}).map((_,i)=><div key={`e${i}`}/>)}
                    {Array.from({length:getDaysInMonth(calDate.getFullYear(),calDate.getMonth())}).map((_,i)=>{
                      const d=i+1,evs=calEvs(d),isToday=d===8&&calDate.getMonth()===2&&calDate.getFullYear()===2026;
                      return (
                        <div key={d} style={{borderRadius:10,padding:"5px 3px",textAlign:"center",background:isToday?grad:"#fafafa",border:isToday?"none":"1px solid #f0f0f0",minHeight:40}}>
                          <div style={{fontSize:12,fontWeight:800,color:isToday?"#fff":"#444"}}>{d}</div>
                          <div style={{display:"flex",flexWrap:"wrap",justifyContent:"center",gap:1,marginTop:2}}>
                            {evs.slice(0,3).map(ev=><div key={ev.id} style={{width:5,height:5,borderRadius:"50%",background:ev.color}}/>)}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
                  <div style={{fontSize:14,fontWeight:800,color:"#333"}}>Upcoming</div>
                  <button onClick={()=>setModal("addEvent")} style={{...mkBtn(grad),padding:"7px 14px",fontSize:12}}>+ Add</button>
                </div>
                {[...todayEvts,...upcoming].map(ev=>(
                  <div key={ev.id} style={{background:"#fff",borderRadius:16,padding:"11px 14px",marginBottom:10,display:"flex",alignItems:"center",gap:12,boxShadow:cardSh}}>
                    <div style={{width:42,height:42,borderRadius:12,background:ev.color+"20",display:"flex",alignItems:"center",justifyContent:"center",fontSize:21}}>{ev.icon}</div>
                    <div style={{flex:1}}><div style={{fontSize:13,fontWeight:700,color:"#333"}}>{ev.title}</div><div style={{fontSize:11,color:"#aaa"}}>{ev.date.slice(5)} · {ev.time}</div><div style={{fontSize:13,marginTop:2}}>{ev.who.map(id=>members.find(m=>m.id===id)?.emoji).join(" ")}</div></div>
                    <div style={{width:4,height:42,borderRadius:2,background:ev.color}}/>
                  </div>
                ))}
              </div>
            )}
            {subTab==="homework"&&(
              <div style={{padding:"14px 16px"}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
                  <div style={{fontSize:14,fontWeight:800,color:"#333"}}>{isParent?"All Kids' Homework":"My Homework"}</div>
                  <button onClick={()=>setModal("addHW")} style={{...mkBtn(grad),padding:"7px 14px",fontSize:12}}>+ Add</button>
                </div>
                {(isParent?allKidsHW:myHW).map(hw=>{
                  const kid=members.find(m=>m.id===hw.memberId); const sc=subjCol[hw.subject]||"#999";
                  const overdue=!hw.completed&&hw.deadline<todayStr;
                  return (
                    <div key={hw.id} style={{background:"#fff",borderRadius:18,padding:14,marginBottom:12,boxShadow:cardSh,borderLeft:`5px solid ${hw.completed?"#ddd":sc}`,opacity:hw.completed?0.7:1}}>
                      <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:10}}>
                        <div style={{flex:1}}>
                          {isParent&&kid&&<div style={{display:"flex",alignItems:"center",gap:6,marginBottom:5}}><Avatar m={kid} size={22} fs={13} border={false}/><span style={{fontSize:12,color:kid.color,fontWeight:800}}>{kid.name}</span></div>}
                          <div style={{fontSize:14,fontWeight:800,color:hw.completed?"#aaa":"#333",textDecoration:hw.completed?"line-through":"none"}}>{hw.title}</div>
                          <div style={{display:"flex",gap:6,marginTop:5,flexWrap:"wrap"}}>
                            <span style={{background:sc+"20",color:sc,borderRadius:8,padding:"2px 8px",fontSize:11,fontWeight:700}}>{hw.subject}</span>
                            <span style={{background:"#f5f5f5",color:"#888",borderRadius:8,padding:"2px 8px",fontSize:11}}>👩‍🏫 {hw.teacher}</span>
                            <span style={{background:overdue?"#FFE5E5":"#f5f5f5",color:overdue?"#E53935":"#888",borderRadius:8,padding:"2px 8px",fontSize:11,fontWeight:overdue?700:400}}>{overdue?"⚠️ Overdue":"📅"} {hw.deadline.slice(5)}</span>
                          </div>
                        </div>
                        <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:4}}>
                          {hw.completed?<div style={{fontSize:22}}>✅</div>:(hw.memberId===currentUser?.id||isParent)&&(
                            <button onClick={()=>toggleHW(hw.id)} style={{border:"none",background:"#E8F5E9",borderRadius:10,padding:"6px 10px",color:"#4CAF50",fontWeight:800,fontSize:12,cursor:"pointer"}}>Done ✓</button>
                          )}
                          {hw.completed&&!isParent&&<div style={{fontSize:10,color:"#4CAF50",fontWeight:700}}>+10 pts!</div>}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ════ FAMILY ════ */}
        {tab==="family" && (
          <div style={{padding:16}}>
            {/* Map */}
            <div style={{background:"#fff",borderRadius:20,overflow:"hidden",boxShadow:cardSh,marginBottom:16}}>
              <div style={{height:185,background:"linear-gradient(135deg,#e8f4ea,#d4ecd8)",position:"relative",overflow:"hidden"}}>
                {[...Array(8)].map((_,i)=><div key={i} style={{position:"absolute",left:`${i*14}%`,top:0,bottom:0,borderLeft:"1px solid rgba(0,0,0,0.04)"}}/>)}
                {[...Array(6)].map((_,i)=><div key={i} style={{position:"absolute",top:`${i*20}%`,left:0,right:0,borderTop:"1px solid rgba(0,0,0,0.04)"}}/>)}
                <div style={{position:"absolute",left:"20%",right:"10%",top:"45%",height:5,background:"#c8d8c0",borderRadius:3}}/>
                <div style={{position:"absolute",top:"15%",bottom:"15%",left:"60%",width:5,background:"#c8d8c0",borderRadius:3}}/>
                {[[15,10,20,18],[45,20,18,16],[70,15,14,20],[20,58,22,14]].map(([l,t,w,h],i)=>(
                  <div key={i} style={{position:"absolute",left:`${l}%`,top:`${t}%`,width:`${w}%`,height:`${h}%`,background:"rgba(150,180,150,0.3)",borderRadius:4}}/>
                ))}
                {members.map((m,i)=>{
                  const pos=[["55%","42%"],["30%","26%"],["68%","63%"],["22%","56%"]]; const [left,top]=pos[i]||["50%","50%"];
                  return (
                    <div key={m.id} style={{position:"absolute",left,top,transform:"translate(-50%,-100%)",display:"flex",flexDirection:"column",alignItems:"center",cursor:"pointer",zIndex:selMember===m.id?10:1}}
                      onClick={()=>setSelMember(selMember===m.id?null:m.id)}>
                      <div style={{background:m.color,borderRadius:"50% 50% 50% 0",transform:"rotate(-45deg)",width:30,height:30,border:"3px solid #fff",boxShadow:"0 2px 8px rgba(0,0,0,0.2)",overflow:"hidden",display:"flex",alignItems:"center",justifyContent:"center"}}>
                        {m.photo?<img src={m.photo} style={{width:"100%",height:"100%",objectFit:"cover",transform:"rotate(45deg)"}} alt=""/>
                          :<span style={{transform:"rotate(45deg)",fontSize:13}}>{m.emoji}</span>}
                      </div>
                      <div style={{fontSize:9,fontWeight:800,color:m.color,background:"#fff",borderRadius:6,padding:"1px 5px",marginTop:2,boxShadow:"0 1px 4px rgba(0,0,0,0.1)"}}>{m.nickname}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Location cards */}
            {members.map(m=>(
              <div key={m.id} onClick={()=>setSelMember(selMember===m.id?null:m.id)}
                style={{background:"#fff",borderRadius:16,padding:"11px 14px",marginBottom:10,display:"flex",alignItems:"center",gap:12,
                  boxShadow:selMember===m.id?`0 4px 20px ${m.color}40`:cardSh,
                  border:`2px solid ${selMember===m.id?m.color:"transparent"}`,cursor:"pointer",transition:"all 0.2s"}}>
                <div style={{position:"relative"}}><Avatar m={m} size={46} fs={24}/>
                  <div style={{position:"absolute",bottom:1,right:1,width:11,height:11,borderRadius:"50%",background:m.status==="At Home"?"#4CAF50":"#FFA726",border:"2px solid #fff"}}/>
                </div>
                <div style={{flex:1}}>
                  <div style={{fontSize:14,fontWeight:800,color:"#333"}}>{m.name} <span style={{fontSize:11,color:"#ccc"}}>({m.nickname})</span></div>
                  <div style={{fontSize:12,color:"#888"}}>📍 {m.status} · {m.lastSeen}</div>
                  {m.phone&&<div style={{fontSize:11,color:"#4A90D9",fontWeight:600}}>📱 {m.phone}</div>}
                  {m.email&&<div style={{fontSize:11,color:"#aaa"}}>✉️ {m.email}</div>}
                  {m.role==="Child"&&<div style={{fontSize:11,color:"#aaa"}}>🏫 {m.school}</div>}
                  {m.role==="Parent"&&<div style={{fontSize:11,color:"#aaa"}}>💼 {m.jobTitle}</div>}
                </div>
                <div style={{textAlign:"right"}}>
                  <div style={{fontSize:10,color:"#bbb",marginBottom:3}}>🔋</div>
                  <div style={{width:44,height:7,background:"#f0f0f0",borderRadius:4,overflow:"hidden"}}>
                    <div style={{height:"100%",width:`${m.battery}%`,background:m.battery>50?"#4CAF50":m.battery>20?"#FFA726":"#F44336",borderRadius:4}}/>
                  </div>
                  <div style={{fontSize:10,color:"#888",marginTop:2,fontWeight:700}}>{m.battery}%</div>
                </div>
              </div>
            ))}

            {/* Notes */}
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12,marginTop:8}}>
              <div style={{fontSize:14,fontWeight:800,color:"#333"}}>📝 Family Notes</div>
              <button onClick={()=>setModal("addNote")} style={{...mkBtn(grad),padding:"7px 14px",fontSize:12}}>+ Note</button>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:20}}>
              {notes.map(note=>{
                const author=members.find(m=>m.id===note.author);
                return (
                  <div key={note.id} style={{background:note.color,borderRadius:18,padding:14,boxShadow:cardSh}}>
                    <div style={{fontSize:13,fontWeight:800,color:"#333",marginBottom:6}}>{note.title}</div>
                    <div style={{fontSize:11,color:"#555",lineHeight:1.5,whiteSpace:"pre-line"}}>{note.body}</div>
                    {author&&<div style={{display:"flex",alignItems:"center",gap:5,marginTop:10}}><Avatar m={author} size={18} fs={11} border={false}/><span style={{fontSize:10,color:"#888"}}>{author.name}</span></div>}
                  </div>
                );
              })}
            </div>

            {/* Reward scoreboard */}
            <div style={{background:"linear-gradient(135deg,#2D1B69,#4A2C99)",borderRadius:20,padding:16,marginBottom:16}}>
              <div style={{fontSize:15,fontWeight:800,color:"#FFD700",marginBottom:14}}>🏆 Reward Scoreboard</div>
              {kids.map((kid,i)=>(
                <div key={kid.id} style={{display:"flex",alignItems:"center",gap:12,marginBottom:10}}>
                  <div style={{fontSize:20}}>{["🥇","🥈","🥉"][i]||"⭐"}</div>
                  <Avatar m={kid} size={36} fs={19}/>
                  <div style={{flex:1}}><div style={{fontSize:13,fontWeight:800,color:"#fff"}}>{kid.name}</div>
                    <div style={{height:5,background:"rgba(255,255,255,0.12)",borderRadius:3,marginTop:4,overflow:"hidden"}}>
                      <div style={{height:"100%",width:`${Math.min(100,((memberPoints[kid.id]||0)/150)*100)}%`,background:"#FFD700",borderRadius:3}}/>
                    </div>
                  </div>
                  <div style={{textAlign:"right"}}><div style={{color:"#FFD700",fontSize:18,fontWeight:900}}>{memberPoints[kid.id]||0}</div><div style={{color:"rgba(255,255,255,0.4)",fontSize:10}}>pts</div></div>
                </div>
              ))}
              <div style={{borderTop:"1px solid rgba(255,255,255,0.12)",paddingTop:14,marginTop:6}}>
                <div style={{fontSize:11,color:"rgba(255,255,255,0.45)",fontWeight:700,marginBottom:10}}>REWARDS TO EARN</div>
                {rewards.map(r=>(
                  <div key={r.id} style={{display:"flex",alignItems:"center",gap:10,background:"rgba(255,255,255,0.07)",borderRadius:12,padding:"8px 12px",marginBottom:6}}>
                    <span style={{fontSize:18}}>{r.icon}</span><div style={{flex:1,fontSize:12,color:"#fff",fontWeight:600}}>{r.title}</div>
                    <div style={{background:"#FFD700",color:"#2D1B69",borderRadius:10,padding:"3px 10px",fontSize:11,fontWeight:800}}>{r.points} pts</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Vacations */}
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
              <div style={{fontSize:14,fontWeight:800,color:"#333"}}>✈️ Vacations</div>
              <button onClick={()=>setModal("addVac")} style={{...mkBtn(grad),padding:"7px 14px",fontSize:12}}>+ Add</button>
            </div>
            {vacations.map(v=>(
              <div key={v.id} style={{background:"linear-gradient(135deg,#1a1a2e,#16213e)",borderRadius:16,padding:"14px 16px",marginBottom:10,display:"flex",alignItems:"center",gap:14}}>
                <span style={{fontSize:28}}>{v.icon}</span>
                <div style={{flex:1}}><div style={{color:"#fff",fontSize:14,fontWeight:800}}>{v.title}</div><div style={{color:"rgba(255,255,255,0.5)",fontSize:11}}>📍 {v.destination} · {v.date}</div></div>
                <div style={{textAlign:"center"}}><div style={{color:"#FFB347",fontSize:26,fontWeight:900,lineHeight:1}}>{daysUntil(v.date)}</div><div style={{color:"rgba(255,255,255,0.4)",fontSize:10}}>days</div></div>
              </div>
            ))}
          </div>
        )}

        {/* ════ SETTINGS ════ */}
        {tab==="settings" && (
          <div style={{padding:16}}>
            {/* Customize App */}
            <div style={{background:"#fff",borderRadius:20,padding:16,marginBottom:18,boxShadow:cardSh}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
                <div style={{fontSize:14,fontWeight:800,color:"#333"}}>🎨 Customize App</div>
                {!editTitle
                  ?<button onClick={()=>{setTD({title:appTitle,subtitle:appSub,icon:appIcon});setET(true);}} style={{...mkBtn("#f5f5f5","#555"),padding:"7px 14px",fontSize:12}}>Edit ✏️</button>
                  :<button onClick={()=>{setAT(tDraft.title||appTitle);setAS(tDraft.subtitle||appSub);setAI(tDraft.icon||appIcon);setET(false);}} style={{...mkBtn(grad),padding:"7px 14px",fontSize:12}}>Save ✓</button>
                }
              </div>
              {editTitle?(
                <>
                  <Field label="App Name" value={tDraft.title} onChange={e=>setTD({...tDraft,title:e.target.value})} placeholder="e.g. The Kim Family"/>
                  <Field label="Tagline" value={tDraft.subtitle} onChange={e=>setTD({...tDraft,subtitle:e.target.value})} placeholder="e.g. Together always 💛"/>
                  <Field label="Icon (emoji)" value={tDraft.icon} onChange={e=>setTD({...tDraft,icon:e.target.value})} placeholder="🏡 🏠 ✝️ ❤️"/>
                  <div style={{background:grad,borderRadius:14,padding:"14px 18px",marginTop:6,display:"flex",alignItems:"center",gap:12}}>
                    <div style={{fontSize:32}}>{tDraft.icon||appIcon}</div>
                    <div><div style={{fontSize:17,fontWeight:900,color:"#fff"}}>{tDraft.title||appTitle}</div><div style={{fontSize:12,color:"rgba(255,255,255,0.75)"}}>{tDraft.subtitle||appSub}</div></div>
                  </div>
                </>
              ):(
                <div style={{background:grad,borderRadius:14,padding:"14px 18px",display:"flex",alignItems:"center",gap:12}}>
                  <div style={{fontSize:34}}>{appIcon}</div>
                  <div><div style={{fontSize:18,fontWeight:900,color:"#fff"}}>{appTitle}</div><div style={{fontSize:12,color:"rgba(255,255,255,0.75)"}}>{appSub}</div></div>
                </div>
              )}
            </div>

            {/* SMS Settings info */}
            <div style={{background:"#fff",borderRadius:20,padding:16,marginBottom:18,boxShadow:cardSh}}>
              <div style={{fontSize:14,fontWeight:800,color:"#333",marginBottom:10}}>📲 SMS Notification Settings</div>
              <div style={{background:"#E8F4FD",borderRadius:12,padding:"10px 14px",marginBottom:12,fontSize:12,color:"#1a6f9e",lineHeight:1.6}}>
                Every chat message automatically triggers an SMS-style notification to all other family members. Toggle per-member below. In a deployed app, these would be real SMS messages sent to each phone number.
              </div>
              {members.map(m=>(
                <div key={m.id} style={{display:"flex",alignItems:"center",gap:10,padding:"10px 0",borderBottom:"1px solid #f5f5f5"}}>
                  <Avatar m={m} size={36} fs={19}/>
                  <div style={{flex:1}}>
                    <div style={{fontSize:13,fontWeight:700,color:"#333"}}>{m.name}</div>
                    <div style={{fontSize:11,color:"#4A90D9"}}>{m.phone||"No phone number"}</div>
                  </div>
                  <div onClick={()=>setMembers(prev=>prev.map(x=>x.id===m.id?{...x,smsNotify:!x.smsNotify}:x))}
                    style={{width:44,height:24,borderRadius:12,background:m.smsNotify?"#4CAF50":"#ddd",cursor:"pointer",position:"relative",transition:"background 0.2s"}}>
                    <div style={{position:"absolute",top:2,left:m.smsNotify?22:2,width:20,height:20,borderRadius:"50%",background:"#fff",boxShadow:"0 1px 4px rgba(0,0,0,0.2)",transition:"left 0.2s"}}/>
                  </div>
                </div>
              ))}
            </div>

            {/* Members */}
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
              <div style={{fontSize:14,fontWeight:800,color:"#333"}}>Family Members</div>
              {isParent&&<button onClick={()=>setModal("addMember")} style={{...mkBtn(grad),padding:"7px 14px",fontSize:12}}>+ Add Member</button>}
            </div>
            {members.map(m=>(
              <div key={m.id} style={{background:"#fff",borderRadius:20,padding:16,marginBottom:14,boxShadow:cardSh}}>
                <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:12}}>
                  <div style={{position:"relative",cursor:(isParent||m.id===currentUser?.id)?"pointer":"default"}}
                    onClick={()=>{if(isParent||m.id===currentUser?.id){setEditProf({...m});setModal("editProf");}}}>
                    <Avatar m={m} size={56} fs={28}/>
                    {(isParent||m.id===currentUser?.id)&&(
                      <div style={{position:"absolute",bottom:1,right:1,width:18,height:18,background:grad,borderRadius:"50%",border:"2px solid #fff",display:"flex",alignItems:"center",justifyContent:"center",fontSize:10}}>📷</div>
                    )}
                  </div>
                  <div style={{flex:1}}>
                    <div style={{fontSize:15,fontWeight:800,color:"#333"}}>{m.name} <span style={{color:"#ccc",fontSize:13}}>"{m.nickname}"</span></div>
                    <div style={{fontSize:12,color:m.color,fontWeight:700}}>{m.role} · <span style={{fontFamily:"monospace"}}>{m.userId}</span></div>
                    {m.phone&&<div style={{fontSize:11,color:"#4A90D9",fontWeight:600}}>📱 {m.phone}</div>}
                    {m.email&&<div style={{fontSize:11,color:"#aaa"}}>✉️ {m.email}</div>}
                  </div>
                  {(isParent||m.id===currentUser?.id)&&(
                    <button onClick={()=>{setEditProf({...m});setModal("editProf");}} style={{border:"none",background:"#f5f5f5",borderRadius:10,padding:"6px 12px",fontSize:12,fontWeight:700,cursor:"pointer",color:"#666"}}>Edit</button>
                  )}
                </div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6}}>
                  {[
                    {icon:"🎂",label:"Birthday",val:m.birthday},
                    {icon:"💼",label:m.role==="Child"?"School":"Workplace",val:m.role==="Child"?m.school:m.workLocation},
                    {icon:"👔",label:"Role/Title",val:m.jobTitle||(m.role==="Child"?`Age ${m.age}`:"—")},
                    {icon:"🆘",label:"Emergency",val:m.emergency},
                  ].map((f,i)=>(
                    <div key={i} style={{background:"#fafafa",borderRadius:10,padding:"8px 10px"}}>
                      <div style={{fontSize:10,color:"#bbb",fontWeight:700}}>{f.icon} {f.label}</div>
                      <div style={{fontSize:12,color:"#555",fontWeight:600,marginTop:2}}>{f.val||"—"}</div>
                    </div>
                  ))}
                </div>
                {m.bibleVerse&&(
                  <div style={{background:"#FFF9E6",borderRadius:10,padding:"8px 12px",marginTop:8,borderLeft:"3px solid #FFD700"}}>
                    <div style={{fontSize:10,color:"#bbb",fontWeight:700,marginBottom:2}}>✝️ Favorite Bible Verse</div>
                    <div style={{fontSize:12,color:"#664d00",fontStyle:"italic"}}>{m.bibleVerse}</div>
                  </div>
                )}
              </div>
            ))}
            <button onClick={handleLogout} style={{...mkBtn("#fff","#E53935"),width:"100%",border:"2px solid #ffcdd2",marginTop:4}}>🚪 Sign Out</button>
          </div>
        )}
      </div>

      {/* ── BOTTOM NAV ── */}
      <div style={{position:"fixed",bottom:0,left:"50%",transform:"translateX(-50%)",width:"100%",maxWidth:430,background:"#fff",borderTop:"1px solid #f0f0f0",display:"flex",padding:"7px 0 10px",boxShadow:"0 -4px 20px rgba(0,0,0,0.08)",zIndex:100}}>
        {navItems.map(item=>(
          <button key={item.id} onClick={()=>{setTab(item.id);if(item.id==="schedule") setSubTab("calendar");}}
            style={{flex:1,border:"none",background:"none",display:"flex",flexDirection:"column",alignItems:"center",gap:2,cursor:"pointer",padding:"3px 0",position:"relative"}}>
            <div style={{fontSize:21,filter:tab===item.id?"none":"grayscale(100%) opacity(35%)",transform:tab===item.id?"scale(1.15)":"scale(1)",transition:"all 0.2s"}}>{item.icon}</div>
            <div style={{fontSize:9,fontWeight:700,color:tab===item.id?"#FF6B35":"#bbb"}}>{item.label}</div>
            {tab===item.id&&<div style={{width:16,height:2.5,borderRadius:2,background:grad}}/>}
            {item.id==="chat"&&unreadCount>0&&(
              <div style={{position:"absolute",top:0,right:"18%",background:"#FF3B30",color:"#fff",borderRadius:"50%",width:16,height:16,fontSize:9,fontWeight:900,display:"flex",alignItems:"center",justifyContent:"center"}}>
                {unreadCount>9?"9+":unreadCount}
              </div>
            )}
          </button>
        ))}
      </div>

      {/* ══════ MODALS ══════ */}
      {modal==="addEvent"&&(
        <Modal title="📅 New Event" onClose={()=>setModal(null)}>
          {[{l:"Title",k:"title",p:"Event name"},{l:"Date",k:"date",p:"YYYY-MM-DD"},{l:"Time",k:"time",p:"3:00 PM"},{l:"Icon",k:"icon",p:"emoji"}].map(f=>(
            <Field key={f.k} label={f.l} value={newEvent[f.k]} onChange={e=>setNewEvent({...newEvent,[f.k]:e.target.value})} placeholder={f.p}/>
          ))}
          <div style={{display:"flex",gap:10}}>
            <button onClick={()=>setModal(null)} style={{...mkBtn("#fff","#666"),flex:1,border:"2px solid #f0f0f0"}}>Cancel</button>
            <button onClick={()=>{if(newEvent.title&&newEvent.date){setEvents([...events,{...newEvent,id:Date.now(),who:[currentUser.id],color:"#FF6B35"}]);setNewEvent({title:"",date:"",time:"",icon:"📅"});setModal(null);}}} style={{...mkBtn(grad),flex:2}}>Add Event</button>
          </div>
        </Modal>
      )}

      {modal==="addHW"&&(
        <Modal title="📚 Add Homework" onClose={()=>setModal(null)}>
          <div style={{marginBottom:12}}>
            <div style={{fontSize:12,color:"#999",fontWeight:700,marginBottom:5}}>For</div>
            <div style={{display:"flex",gap:8}}>
              {kids.map(k=>(
                <div key={k.id} onClick={()=>setNewHW({...newHW,memberId:k.id})} style={{flex:1,textAlign:"center",padding:8,borderRadius:12,background:newHW.memberId===k.id?k.color+"25":"#f5f5f5",border:`2px solid ${newHW.memberId===k.id?k.color:"transparent"}`,cursor:"pointer"}}>
                  <Avatar m={k} size={32} fs={17} border={false}/><div style={{fontSize:11,fontWeight:700,color:"#555",marginTop:3}}>{k.name}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{marginBottom:12}}>
            <div style={{fontSize:12,color:"#999",fontWeight:700,marginBottom:5}}>Subject</div>
            <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
              {Object.keys(subjCol).map(s=>(
                <div key={s} onClick={()=>setNewHW({...newHW,subject:s})} style={{padding:"5px 12px",borderRadius:20,background:newHW.subject===s?subjCol[s]:"#f5f5f5",color:newHW.subject===s?"#fff":"#666",fontSize:12,fontWeight:700,cursor:"pointer"}}>{s}</div>
              ))}
            </div>
          </div>
          {[{l:"Title",k:"title",p:"Assignment title"},{l:"Teacher",k:"teacher",p:"Teacher's name"},{l:"Deadline",k:"deadline",p:"YYYY-MM-DD"}].map(f=>(
            <Field key={f.k} label={f.l} value={newHW[f.k]} onChange={e=>setNewHW({...newHW,[f.k]:e.target.value})} placeholder={f.p}/>
          ))}
          <div style={{display:"flex",gap:10}}>
            <button onClick={()=>setModal(null)} style={{...mkBtn("#fff","#666"),flex:1,border:"2px solid #f0f0f0"}}>Cancel</button>
            <button onClick={()=>{if(newHW.title){setHomework([...homework,{...newHW,id:Date.now(),completed:false}]);setNewHW({subject:"Math",title:"",teacher:"",deadline:"",memberId:kids[0]?.id||3});setModal(null);}}} style={{...mkBtn(grad),flex:2}}>Add</button>
          </div>
        </Modal>
      )}

      {modal==="addNote"&&(
        <Modal title="📝 New Note" onClose={()=>setModal(null)}>
          <Field label="Title" value={newNote.title} onChange={e=>setNewNote({...newNote,title:e.target.value})} placeholder="Note title..."/>
          <Field label="Content" value={newNote.body} onChange={e=>setNewNote({...newNote,body:e.target.value})} placeholder="Write your note..." as="textarea"/>
          <div style={{display:"flex",gap:10}}>
            <button onClick={()=>setModal(null)} style={{...mkBtn("#fff","#666"),flex:1,border:"2px solid #f0f0f0"}}>Cancel</button>
            <button onClick={()=>{if(newNote.title){const c=["#FFF3CD","#D4EDDA","#F8D7DA","#D1ECF1","#E2D9F3"];setNotes([...notes,{...newNote,id:Date.now(),author:currentUser.id,color:c[Math.floor(Math.random()*c.length)]}]);setNewNote({title:"",body:""});setModal(null);}}} style={{...mkBtn(grad),flex:2}}>Save</button>
          </div>
        </Modal>
      )}

      {modal==="dinner"&&(
        <Modal title="🍽️ Dinner Requests" onClose={()=>setModal(null)}>
          <div style={{marginBottom:16}}>
            {[...dinnerReqs].sort((a,b)=>b.votes-a.votes).map(dr=>{
              const req=members.find(m=>m.id===dr.memberId);
              return (
                <div key={dr.id} style={{display:"flex",alignItems:"center",gap:10,padding:10,marginBottom:8,background:"#fafafa",borderRadius:14}}>
                  {req&&<Avatar m={req} size={30} fs={16}/>}
                  <div style={{flex:1}}><div style={{fontSize:14,fontWeight:700,color:"#333"}}>{dr.meal}</div><div style={{fontSize:11,color:"#aaa"}}>by {req?.name}</div></div>
                  <button onClick={()=>setDinner(d=>d.map(r=>r.id===dr.id?{...r,votes:r.votes+1}:r))} style={{border:"none",background:"#FFF3CD",borderRadius:8,padding:"4px 8px",cursor:"pointer",fontSize:14}}>👍</button>
                  <span style={{fontSize:13,fontWeight:800,color:"#FF6B35",minWidth:20,textAlign:"center"}}>{dr.votes}</span>
                </div>
              );
            })}
          </div>
          <div style={{display:"flex",gap:8}}>
            <input value={newDinner} onChange={e=>setNewDinner(e.target.value)} placeholder="Suggest a meal 🍴" style={{...inp,flex:1}}/>
            <button onClick={()=>{if(newDinner.trim()){setDinner([...dinnerReqs,{id:Date.now(),memberId:currentUser.id,meal:newDinner.trim(),votes:1}]);setNewDinner("");}}} style={{...mkBtn(grad),padding:"10px 14px"}}>Add</button>
          </div>
        </Modal>
      )}

      {modal==="survey"&&(
        <Modal title="📊 Weekly Survey" onClose={()=>setModal(null)}>
          {surveyDone?(
            <div style={{textAlign:"center",padding:"20px 0"}}>
              <div style={{fontSize:48,marginBottom:10}}>🎉</div>
              <div style={{fontSize:16,fontWeight:800,color:"#333",marginBottom:6}}>Survey Submitted!</div>
              <div style={{fontSize:13,color:"#aaa"}}>Thanks {currentUser?.nickname}!</div>
              <button onClick={()=>{setSurveyDone(false);setModal(null);}} style={{...mkBtn(grad),marginTop:20}}>Close</button>
            </div>
          ):(
            <>
              {[{k:"q1",q:"How was your week? (1–5 ⭐)",p:"Rate and share why..."},{k:"q2",q:"Best moment this week?",p:"Something positive!"},{k:"q3",q:"Any challenges?",p:"Safe to share 💛"},{k:"q4",q:"Looking forward to?",p:"Goals, events..."}].map(s=>(
                <div key={s.k} style={{marginBottom:12}}>
                  <div style={{fontSize:13,fontWeight:700,color:"#444",marginBottom:4}}>{s.q}</div>
                  <textarea value={survey[s.k]} onChange={e=>setSurvey({...survey,[s.k]:e.target.value})} placeholder={s.p} rows={2} style={{...inp,resize:"none"}}/>
                </div>
              ))}
              <div style={{display:"flex",gap:10}}>
                <button onClick={()=>setModal(null)} style={{...mkBtn("#fff","#666"),flex:1,border:"2px solid #f0f0f0"}}>Later</button>
                <button onClick={()=>setSurveyDone(true)} style={{...mkBtn(grad),flex:2}}>Submit 📬</button>
              </div>
            </>
          )}
        </Modal>
      )}

      {modal==="addVac"&&(
        <Modal title="✈️ Add Vacation" onClose={()=>setModal(null)}>
          {[{l:"Trip Name",k:"title",p:"e.g. Summer Trip"},{l:"Destination",k:"destination",p:"e.g. Myrtle Beach"},{l:"Travel Date",k:"date",p:"YYYY-MM-DD"},{l:"Icon",k:"icon",p:"✈️ 🏖️ 🎿"}].map(f=>(
            <Field key={f.k} label={f.l} value={newVac[f.k]} onChange={e=>setNewVac({...newVac,[f.k]:e.target.value})} placeholder={f.p}/>
          ))}
          <div style={{display:"flex",gap:10}}>
            <button onClick={()=>setModal(null)} style={{...mkBtn("#fff","#666"),flex:1,border:"2px solid #f0f0f0"}}>Cancel</button>
            <button onClick={()=>{if(newVac.title&&newVac.date){setVacations([...vacations,{...newVac,id:Date.now()}]);setNewVac({title:"",destination:"",date:"",icon:"✈️"});setModal(null);}}} style={{...mkBtn(grad),flex:2}}>Add</button>
          </div>
        </Modal>
      )}

      {/* ADD MEMBER */}
      {modal==="addMember"&&(
        <Modal title="👤 Add Member" onClose={()=>setModal(null)}>
          <div style={{display:"flex",flexDirection:"column",alignItems:"center",marginBottom:16}}>
            <div style={{width:76,height:76,borderRadius:"50%",background:"#f0f0f0",border:"3px dashed #ddd",display:"flex",alignItems:"center",justifyContent:"center",overflow:"hidden",cursor:"pointer",marginBottom:8}}
              onClick={()=>newPhotoRef.current?.click()}>
              {newMember.photo?<img src={newMember.photo} style={{width:"100%",height:"100%",objectFit:"cover"}} alt=""/>
                :<div style={{textAlign:"center"}}><div style={{fontSize:26}}>{newMember.emoji||"😊"}</div><div style={{fontSize:9,color:"#bbb",marginTop:2}}>Tap to upload</div></div>}
            </div>
            <input ref={newPhotoRef} type="file" accept="image/*" style={{display:"none"}}
              onChange={e=>readPhoto(e.target.files[0],d=>setNewMember({...newMember,photo:d}))}/>
            <button onClick={()=>newPhotoRef.current?.click()} style={{border:"none",background:"#f0f0f0",borderRadius:10,padding:"5px 14px",fontSize:12,cursor:"pointer",color:"#666"}}>📷 Upload Photo</button>
          </div>
          {[
            {l:"Full Name",k:"name",p:"First Last"},{l:"Nickname",k:"nickname",p:"e.g. Buddy"},
            {l:"Emoji",k:"emoji",p:"👦 👧 👴 👵"},{l:"Age",k:"age",p:"e.g. 10"},
            {l:"Role",k:"role",p:"Parent or Child"},
            {l:"Phone Number",k:"phone",p:"(555) 000-0000",type:"tel"},
            {l:"Email",k:"email",p:"name@email.com",type:"email"},
            {l:"Login ID",k:"userId",p:"e.g. lily2024"},
            {l:"Passcode",k:"passcode",p:"4-digit code"},
            {l:"Birthday",k:"birthday",p:"YYYY-MM-DD"},
            {l:"Bible Verse",k:"bibleVerse",p:"e.g. John 3:16…"},
            {l:"School",k:"school",p:"School name (kids)"},
            {l:"School Address",k:"schoolAddress",p:"Full address"},
            {l:"Work Location",k:"workLocation",p:"Office location"},
            {l:"Job Title",k:"jobTitle",p:"e.g. Manager"},
            {l:"Emergency Contact",k:"emergency",p:"Name & phone"},
          ].map(f=><Field key={f.k} label={f.l} value={newMember[f.k]||""} onChange={e=>setNewMember({...newMember,[f.k]:e.target.value})} placeholder={f.p} type={f.type||"text"}/>)}
          <div style={{display:"flex",gap:10}}>
            <button onClick={()=>setModal(null)} style={{...mkBtn("#fff","#666"),flex:1,border:"2px solid #f0f0f0"}}>Cancel</button>
            <button onClick={()=>{if(newMember.name&&newMember.userId&&newMember.passcode){
              const cols=["#4A90D9","#E8768A","#F5A623","#7ED321","#9B59B6","#FF6B35"];
              setMembers([...members,{...newMember,id:Date.now(),age:parseInt(newMember.age)||0,battery:100,status:"At Home",lastSeen:"Just now",points:0,color:cols[members.length%cols.length],smsNotify:true}]);
              setNewMember({userId:"",passcode:"",name:"",nickname:"",emoji:"😊",photo:null,role:"Child",age:"",birthday:"",phone:"",email:"",bibleVerse:"",school:"",schoolAddress:"",workLocation:"",job:"",jobTitle:"",emergency:"",smsNotify:true});
              setModal(null);
            }}} style={{...mkBtn(grad),flex:2}}>Add Member</button>
          </div>
        </Modal>
      )}

      {/* EDIT PROFILE */}
      {modal==="editProf"&&editProf&&(
        <Modal title={`✏️ Edit – ${editProf.name}`} onClose={()=>setModal(null)}>
          {/* Photo */}
          <div style={{display:"flex",flexDirection:"column",alignItems:"center",marginBottom:20}}>
            <div style={{position:"relative",marginBottom:10}}>
              <div style={{width:90,height:90,borderRadius:"50%",overflow:"hidden",border:`3px solid ${editProf.color}`,cursor:"pointer"}} onClick={()=>photoRef.current?.click()}>
                {editProf.photo?<img src={editProf.photo} style={{width:"100%",height:"100%",objectFit:"cover"}} alt=""/>
                  :<div style={{width:"100%",height:"100%",background:editProf.color+"22",display:"flex",alignItems:"center",justifyContent:"center",fontSize:40}}>{editProf.emoji}</div>}
              </div>
              <div style={{position:"absolute",bottom:2,right:2,width:26,height:26,background:grad,borderRadius:"50%",border:"2px solid #fff",display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,cursor:"pointer"}}
                onClick={()=>photoRef.current?.click()}>📷</div>
            </div>
            <input ref={photoRef} type="file" accept="image/*" style={{display:"none"}}
              onChange={e=>readPhoto(e.target.files[0],d=>setEditProf({...editProf,photo:d}))}/>
            <div style={{display:"flex",gap:8}}>
              <button onClick={()=>photoRef.current?.click()} style={{border:"none",background:"#f0f0f0",borderRadius:10,padding:"6px 14px",fontSize:12,cursor:"pointer",color:"#555"}}>📷 Change Photo</button>
              {editProf.photo&&<button onClick={()=>setEditProf({...editProf,photo:null})} style={{border:"none",background:"#FFE5E5",borderRadius:10,padding:"6px 12px",fontSize:12,cursor:"pointer",color:"#E53935"}}>✕ Remove</button>}
            </div>
          </div>
          {[
            {l:"Full Name",k:"name",p:"First Last"},{l:"Nickname",k:"nickname",p:"Nickname"},
            {l:"Emoji (fallback)",k:"emoji",p:"👤"},
            {l:"Phone Number",k:"phone",p:"(555) 000-0000",type:"tel"},
            {l:"Email Address",k:"email",p:"name@email.com",type:"email"},
            {l:"Birthday",k:"birthday",p:"YYYY-MM-DD"},
            {l:"Bible Verse",k:"bibleVerse",p:"Your favorite verse…"},
            {l:"School",k:"school",p:"School name (kids)"},{l:"School Address",k:"schoolAddress",p:"Full address"},
            {l:"Work Location",k:"workLocation",p:"Office location"},
            {l:"Job",k:"job",p:"e.g. Engineer"},{l:"Job Title",k:"jobTitle",p:"e.g. Senior Manager"},
            {l:"Emergency Contact",k:"emergency",p:"Name & phone"},
            {l:"Change Passcode",k:"passcode",p:"New 4-digit code",type:"password"},
          ].map(f=><Field key={f.k} label={f.l} value={editProf[f.k]||""} onChange={e=>setEditProf({...editProf,[f.k]:e.target.value})} placeholder={f.p} type={f.type||"text"}/>)}
          <div style={{display:"flex",gap:10,marginTop:4}}>
            <button onClick={()=>setModal(null)} style={{...mkBtn("#fff","#666"),flex:1,border:"2px solid #f0f0f0"}}>Cancel</button>
            <button onClick={()=>{setMembers(ms=>ms.map(m=>m.id===editProf.id?editProf:m));if(currentUser?.id===editProf.id) setCU(editProf);setModal(null);}} style={{...mkBtn(grad),flex:2}}>Save Changes</button>
          </div>
        </Modal>
      )}

    </div>
  );
}
