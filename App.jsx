import { useState } from "react";

// ─── DESIGN TOKENS ────────────────────────────────────────────────────────────
const C = {
  bg:"#07090F", surface:"rgba(255,255,255,0.03)", surfaceHi:"rgba(255,255,255,0.055)",
  border:"rgba(255,255,255,0.07)", borderHi:"rgba(255,255,255,0.14)",
  text:"#FFFFFF", mid:"#8A94B4", sub:"#4A5578",
  purple:"#7B2FFF", orange:"#FF4D00", green:"#00D97E", cyan:"#00C2FF", gold:"#FFB800",
};

// ─── APP STATE REFS (for profile avatar access in page headers) ───────────────
let _setProfileOpen = () => {};
let _role = "fan";


// ─── MOCK ATHLETE SEARCH ──────────────────────────────────────────────────────
const ATHLETES = [
  { name:"Travis Pastrana",   handle:"@travispastrana",  sport:"Motorsports",       avatar:"TP", color:"#00D100", followers:"2.1M", collabs:28 },
  { name:"Livvy Dunne",       handle:"@livvydunne",      sport:"Gymnastics · LSU",  avatar:"LD", color:"#7B2FFF", followers:"4.2M", collabs:24 },
  { name:"Bryce Young",       handle:"@bryceyoung9",     sport:"Football · Alabama",avatar:"BY", color:"#9E1B32", followers:"1.8M", collabs:12 },
  { name:"Paige Bueckers",    handle:"@paigebueckers1",  sport:"Basketball · UConn",avatar:"PB", color:"#002868", followers:"1.4M", collabs:19 },
  { name:"Oliver Solberg",    handle:"@oliversolberg01", sport:"Rally · Pro",       avatar:"OS", color:"#00AA00", followers:"890K", collabs:18 },
  { name:"Ken Roczen",        handle:"@kenroczen94",     sport:"Motorsports",       avatar:"KR", color:"#FF4D00", followers:"1.7M", collabs:87 },
  { name:"Alyssa Nix",        handle:"@alyssanix7",      sport:"Softball · Oregon", avatar:"AN", color:"#007030", followers:"44K",  collabs:6  },
  { name:"Will Anderson Jr.", handle:"@will_anderson31", sport:"Football · Alabama",avatar:"WA", color:"#9E1B32", followers:"620K", collabs:8  },
  { name:"Angel Reese",       handle:"@angelreese10",    sport:"Basketball",        avatar:"AR", color:"#461D7C", followers:"2.8M", collabs:31 },
  { name:"Haleigh Bryant",    handle:"@haleighbryant_",  sport:"Gymnastics · LSU",  avatar:"HB", color:"#461D7C", followers:"890K", collabs:14 },
];

const searchAthletes = (q) => {
  if(!q||q.length<2) return [];
  const l=q.toLowerCase();
  return ATHLETES.filter(a=>
    a.name.toLowerCase().includes(l)||
    a.handle.toLowerCase().includes(l)||
    a.sport.toLowerCase().includes(l)
  ).slice(0,5);
};

// ─── ROLES ───────────────────────────────────────────────────────────────────
const ROLES = [
  { id:"fan",     icon:"zap",      label:"Sports Fan",           sub:"Browse athlete brand collabs",          color:"#7B2FFF", listLabel:null       },
  { id:"brand",   icon:"tag",      label:"Brand",                sub:"Track campaigns and competitors",       color:"#FF4D00", listLabel:null       },
  { id:"agent",   icon:"shield",   label:"Agent / Advisor",      sub:"Pull reports for your client roster",   color:"#00D97E", listLabel:"Client List" },
  { id:"school",  icon:"building", label:"Athletic Department",  sub:"Monitor your full roster NIL activity", color:"#00C2FF", listLabel:"Roster Group" },
  { id:"athlete", icon:"fire",     label:"Athlete",              sub:"See your own collab analytics",         color:"#FFB800", listLabel:null       },
];

// ─── PROGRESS BAR ─────────────────────────────────────────────────────────────
const ProgressBar = ({ step }) => (
  <div style={{ display:"flex", gap:5, padding:"0 24px", marginBottom:4 }}>
    {[1,2,3].map(i=>(
      <div key={i} style={{ flex:1, height:3, borderRadius:2, background:i<=step?"linear-gradient(90deg,#7B2FFF,#FF4D00)":"rgba(255,255,255,0.08)", transition:"background .4s" }}/>
    ))}
  </div>
);

const INP = { background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:14, padding:"14px 16px", fontSize:14, color:"#FFF", fontFamily:"'Barlow',sans-serif", width:"100%", outline:"none", boxSizing:"border-box" };

// ─── SCREEN 1 — SPLASH ────────────────────────────────────────────────────────
const Splash = ({ onNext }) => (
  <div style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", minHeight:"100vh", padding:"40px 28px", background:C.bg, backgroundImage:"radial-gradient(ellipse at 50% 25%,rgba(123,47,255,0.2) 0%,transparent 60%)", textAlign:"center" }}>
    <style>{`@keyframes fadeUp{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:translateY(0)}} @keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}`}</style>
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:14, marginBottom:32, animation:"fadeUp .6s ease both" }}>
      <Bolt size={76}/><Wordmark h={40}/>
    </div>
    <div style={{ animation:"fadeUp .6s .1s ease both" }}>
      <h1 style={{ fontSize:28, fontWeight:900, color:C.text, fontFamily:"'Barlow Condensed',sans-serif", letterSpacing:.5, lineHeight:1.15, marginBottom:12 }}>
        Every collab.<br/>Every platform.<br/>
        <span style={{ background:"linear-gradient(135deg,#7B2FFF,#FF4D00)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>One place.</span>
      </h1>
      <p style={{ fontSize:14, color:C.mid, fontFamily:"'Barlow',sans-serif", lineHeight:1.7, marginBottom:40, maxWidth:300, margin:"0 auto 40px" }}>
        The operating system for athlete brand partnerships. Free to start.
      </p>
    </div>
    <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:10, marginBottom:40, width:"100%", maxWidth:340, animation:"fadeUp .6s .15s ease both" }}>
      {[{v:"1,468",l:"Collabs"},{v:"1.2B",l:"Impressions"},{v:"7.9%",l:"Avg Eng"}].map(s=>(
        <div key={s.l} style={{ background:"rgba(255,255,255,0.04)", border:`1px solid ${C.border}`, borderRadius:12, padding:"12px 8px" }}>
          <div style={{ fontSize:18, fontWeight:900, color:C.text, fontFamily:"'Barlow Condensed',sans-serif" }}>{s.v}</div>
          <div style={{ fontSize:9, color:C.sub, fontFamily:"'Barlow',sans-serif", textTransform:"uppercase", letterSpacing:.7, marginTop:2 }}>{s.l}</div>
        </div>
      ))}
    </div>
    <div style={{ width:"100%", maxWidth:340, animation:"fadeUp .6s .2s ease both" }}>
      <button onClick={onNext} style={{ background:"linear-gradient(135deg,#7B2FFF,#FF4D00)", border:"none", borderRadius:16, padding:"17px 0", fontSize:15, fontWeight:800, color:"#fff", fontFamily:"'Barlow Condensed',sans-serif", letterSpacing:1.4, textTransform:"uppercase", cursor:"pointer", width:"100%" }}>
        Get Started Free →
      </button>
      <p style={{ fontSize:11, color:"#2A3050", fontFamily:"'Barlow',sans-serif", marginTop:14 }}>No credit card required</p>
    </div>
  </div>
);

// ─── SCREEN 2 — ACCOUNT + ROLE ────────────────────────────────────────────────
const AccountScreen = ({ onNext, data, setData }) => {
  const [form, setForm] = useState({ email:data.email||"", password:data.password||"", role:data.role||null });
  const [showPw, setShowPw] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  const upd = (k,v) => setForm(f=>({...f,[k]:v}));
  const valid = form.email.includes("@") && form.password.length>=6 && form.role;

  return (
    <div style={{ padding:"28px 22px 120px", background:C.bg, minHeight:"100vh" }}>
      <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:26 }}>
        <Bolt size={28}/><Wordmark h={17}/>
      </div>
      <div style={{ marginBottom:24 }}>
        <div style={{ fontSize:11, color:C.sub, fontFamily:"'Barlow Condensed',sans-serif", letterSpacing:2, textTransform:"uppercase", marginBottom:8 }}>Step 1 of 3</div>
        <div style={{ fontSize:27, fontWeight:900, color:C.text, fontFamily:"'Barlow Condensed',sans-serif", lineHeight:1.15 }}>Create your account</div>
        <div style={{ fontSize:12, color:C.sub, fontFamily:"'Barlow',sans-serif", marginTop:6 }}>Free to start · No credit card needed</div>
      </div>

      {/* Email */}
      <div style={{ marginBottom:13 }}>
        <label style={{ fontSize:10, fontWeight:700, color:C.sub, fontFamily:"'Barlow Condensed',sans-serif", letterSpacing:1.2, textTransform:"uppercase", marginBottom:7, display:"block" }}>Email</label>
        <div style={{ position:"relative" }}>
          <input type="email" value={form.email} onChange={e=>upd("email",e.target.value)}
            onFocus={()=>setFocusedField("email")} onBlur={()=>setFocusedField(null)}
            placeholder="you@example.com"
            style={{ ...INP, border:`1px solid ${focusedField==="email"?"rgba(123,47,255,0.5)":C.border}`, paddingLeft:44 }}/>
          <div style={{ position:"absolute", left:14, top:"50%", transform:"translateY(-50%)" }}>
            <Ic n="mail" size={16} color={C.sub} sw={1.5}/>
          </div>
        </div>
      </div>

      {/* Password */}
      <div style={{ marginBottom:22 }}>
        <label style={{ fontSize:10, fontWeight:700, color:C.sub, fontFamily:"'Barlow Condensed',sans-serif", letterSpacing:1.2, textTransform:"uppercase", marginBottom:7, display:"block" }}>Password</label>
        <div style={{ position:"relative" }}>
          <input type={showPw?"text":"password"} value={form.password} onChange={e=>upd("password",e.target.value)}
            onFocus={()=>setFocusedField("pw")} onBlur={()=>setFocusedField(null)}
            placeholder="At least 6 characters"
            style={{ ...INP, border:`1px solid ${focusedField==="pw"?"rgba(123,47,255,0.5)":C.border}`, paddingLeft:44, paddingRight:48 }}/>
          <div style={{ position:"absolute", left:14, top:"50%", transform:"translateY(-50%)" }}>
            <Ic n="lock" size={16} color={C.sub} sw={1.5}/>
          </div>
          <button onClick={()=>setShowPw(!showPw)} style={{ position:"absolute", right:14, top:"50%", transform:"translateY(-50%)", background:"none", border:"none", cursor:"pointer", padding:0 }}>
            <Ic n={showPw?"eye-off":"eye"} size={16} color={C.sub} sw={1.5}/>
          </button>
        </div>
      </div>

      {/* Role */}
      <div style={{ marginBottom:8 }}>
        <label style={{ fontSize:10, fontWeight:700, color:C.sub, fontFamily:"'Barlow Condensed',sans-serif", letterSpacing:1.2, textTransform:"uppercase", marginBottom:10, display:"block" }}>I am a</label>
        <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
          {ROLES.map(role=>{
            const sel=form.role===role.id;
            return (
              <button key={role.id} onClick={()=>upd("role",role.id)}
                style={{ background:sel?`linear-gradient(135deg,${role.color}1A,${role.color}08)`:"rgba(255,255,255,0.025)", border:`2px solid ${sel?role.color:"rgba(255,255,255,0.07)"}`, borderRadius:14, padding:"13px 16px", cursor:"pointer", display:"flex", alignItems:"center", gap:12, textAlign:"left", transition:"all .18s" }}>
                <div style={{ width:40, height:40, borderRadius:10, background:sel?`${role.color}28`:"rgba(255,255,255,0.06)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, transition:"all .18s" }}>
                  <Ic n={role.icon} size={18} color={sel?role.color:"#5A6480"} sw={1.5}/>
                </div>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:14, fontWeight:800, color:sel?C.text:"#B0B8D0", fontFamily:"'Barlow Condensed',sans-serif" }}>{role.label}</div>
                  <div style={{ fontSize:11, color:sel?role.color:C.sub, fontFamily:"'Barlow',sans-serif", marginTop:2 }}>{role.sub}</div>
                </div>
                {sel && <Ic n="check" size={16} color={role.color} sw={2.5}/>}
              </button>
            );
          })}
        </div>
      </div>

      <div style={{ position:"fixed", bottom:0, left:0, right:0, padding:"16px 22px 32px", background:`linear-gradient(0deg,${C.bg} 60%,transparent)`, zIndex:10 }}>
        <button onClick={()=>{ if(valid){ setData(d=>({...d,...form})); onNext(); }}} disabled={!valid}
          style={{ background:valid?"linear-gradient(135deg,#7B2FFF,#FF4D00)":"rgba(255,255,255,0.06)", border:"none", borderRadius:14, padding:"16px 0", fontSize:14, fontWeight:800, color:valid?"#fff":"#3A4060", fontFamily:"'Barlow Condensed',sans-serif", letterSpacing:1.2, textTransform:"uppercase", cursor:valid?"pointer":"default", width:"100%", transition:"all .2s" }}>
          Continue →
        </button>
        <p style={{ fontSize:11, color:"#2A3050", textAlign:"center", fontFamily:"'Barlow',sans-serif", marginTop:10 }}>
          Already have an account? <span style={{ color:"#A78BFF", cursor:"pointer" }}>Sign in</span>
        </p>
      </div>
    </div>
  );
};

// ─── ATHLETE SEARCH DROPDOWN ──────────────────────────────────────────────────
const AthleteSearch = ({ roleColor, placeholder, onAdd, added }) => {
  const [q, setQ] = useState("");
  const [results, setResults] = useState([]);
  const [focused, setFocused] = useState(false);
  useEffect(()=>{ setResults(q.length>=2?searchAthletes(q):[]); },[q]);
  return (
    <div style={{ position:"relative" }}>
      <div style={{ display:"flex", alignItems:"center", gap:8, background:focused?"rgba(255,255,255,0.06)":C.surface, border:`1px solid ${focused?`${roleColor}55`:C.border}`, borderRadius:14, padding:"13px 16px", transition:"all .15s" }}>
        <Ic n="search" size={15} color={C.sub} sw={1.5}/>
        <input value={q} onChange={e=>setQ(e.target.value)}
          onFocus={()=>setFocused(true)} onBlur={()=>setTimeout(()=>setFocused(false),150)}
          placeholder={placeholder}
          style={{ background:"none", border:"none", flex:1, fontSize:14, color:C.text, fontFamily:"'Barlow',sans-serif", outline:"none" }}/>
        {q&&<button onClick={()=>{setQ("");setResults([]);}} style={{ background:"none",border:"none",cursor:"pointer",padding:0,display:"flex" }}><Ic n="x" size={13} color={C.sub} sw={2}/></button>}
      </div>
      {results.length>0&&focused&&(
        <div style={{ position:"absolute", top:"100%", left:0, right:0, background:"#111620", border:`1px solid ${C.border}`, borderTop:"none", borderRadius:"0 0 14px 14px", zIndex:20, overflow:"hidden" }}>
          {results.filter(a=>!added.find(x=>x.handle===a.handle)).map(a=>(
            <div key={a.handle} onMouseDown={()=>{ onAdd(a); setQ(""); setResults([]); }}
              style={{ padding:"12px 16px", cursor:"pointer", display:"flex", alignItems:"center", gap:12, borderBottom:`1px solid rgba(255,255,255,0.04)` }}>
              <div style={{ width:36,height:36,borderRadius:"50%",background:`linear-gradient(135deg,${a.color}55,${a.color}22)`,border:`1.5px solid ${a.color}55`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",flexShrink:0 }}>{a.avatar}</div>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:13, fontWeight:700, color:C.text, fontFamily:"'Barlow Condensed',sans-serif" }}>{a.name}</div>
                <div style={{ fontSize:10, color:C.sub, fontFamily:"'Barlow',sans-serif", marginTop:1 }}>{a.sport} · {a.followers}</div>
              </div>
              <div style={{ width:28,height:28,borderRadius:7,background:`${roleColor}22`,border:`1px solid ${roleColor}44`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}>
                <Ic n="plus" size={14} color={roleColor} sw={2}/>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// ─── SCREEN 3 — FIRST VALUE ──────────────────────────────────────────────────
const FirstValueScreen = ({ onNext, data, setData }) => {
  const role = ROLES.find(r=>r.id===data.role)||ROLES[0];
  const [added, setAdded] = useState([]);
  const [listName, setListName] = useState("");
  const [done, setDone] = useState(false);

  const addAthlete = (a) => { if(!added.find(x=>x.handle===a.handle)) setAdded(p=>[...p,a]); };
  const removeAthlete = (h) => setAdded(p=>p.filter(a=>a.handle!==h));

  const handleFinish = () => {
    setData(d=>({...d, athletes:added, listName}));
    setDone(true);
    setTimeout(()=>onNext(), 1100);
  };

  // ── Fan or Brand — no list needed, go straight through ──────────────────────
  if(data.role==="fan"||data.role==="brand") {
    const items = data.role==="fan"
      ? [{i:"zap",  c:C.purple, t:"Full collab feed",          s:"Every brand partnership across every platform"},
         {i:"chart",c:C.cyan,   t:"Highlights & leaderboards", s:"Top athletes and brands this month"},
         {i:"search",c:C.orange,t:"Search any roster",          s:"Browse teams and athlete profiles"}]
      : [{i:"chart",c:C.orange, t:"Campaign analytics",         s:"Track performance across all platforms"},
         {i:"tag",  c:C.purple, t:"Brand compare",              s:"Head-to-head campaign benchmarking"},
         {i:"search",c:C.cyan,  t:"Athlete discovery",          s:"Find athletes by sport, school, and metrics"}];
    return (
      <div style={{ padding:"28px 22px 120px", background:C.bg, minHeight:"100vh" }}>
        <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:26 }}><Bolt size={28}/><Wordmark h={17}/></div>
        <div style={{ marginBottom:24 }}>
          <div style={{ fontSize:11, color:role.color, fontFamily:"'Barlow Condensed',sans-serif", letterSpacing:2, textTransform:"uppercase", marginBottom:8 }}>Step 3 of 3</div>
          <div style={{ fontSize:27, fontWeight:900, color:C.text, fontFamily:"'Barlow Condensed',sans-serif" }}>You're all set.</div>
          <div style={{ fontSize:13, color:C.sub, fontFamily:"'Barlow',sans-serif", marginTop:8, lineHeight:1.6 }}>
            {data.role==="fan"?"Scroll the feed, explore leaderboards, and discover athlete partnerships. Upgrade anytime for full analytics.":"Track your campaigns, compare brands, and discover new athlete partners."}
          </div>
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:10, marginBottom:32 }}>
          {items.map(item=>(
            <div key={item.t} style={{ display:"flex", gap:12, padding:"13px 16px", background:C.surface, border:`1px solid ${C.border}`, borderRadius:13, alignItems:"flex-start" }}>
              <div style={{ width:36,height:36,borderRadius:9,background:`${item.c}18`,border:`1px solid ${item.c}28`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}>
                <Ic n={item.i} size={16} color={item.c} sw={1.5}/>
              </div>
              <div>
                <div style={{ fontSize:13, fontWeight:700, color:C.text, fontFamily:"'Barlow Condensed',sans-serif" }}>{item.t}</div>
                <div style={{ fontSize:11, color:C.sub, fontFamily:"'Barlow',sans-serif", marginTop:2 }}>{item.s}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ position:"fixed", bottom:0, left:0, right:0, padding:"16px 22px 32px", background:`linear-gradient(0deg,${C.bg} 60%,transparent)`, zIndex:10 }}>
          <button onClick={onNext} style={{ background:"linear-gradient(135deg,#7B2FFF,#FF4D00)", border:"none", borderRadius:14, padding:"16px 0", fontSize:14, fontWeight:800, color:"#fff", fontFamily:"'Barlow Condensed',sans-serif", letterSpacing:1.2, textTransform:"uppercase", cursor:"pointer", width:"100%" }}>
            {data.role==="fan"?"Open the Feed →":"Explore the Platform →"}
          </button>
        </div>
      </div>
    );
  }

  // ── Athlete — search for your own profile ────────────────────────────────────
  if(data.role==="athlete") {
    return (
      <div style={{ padding:"28px 22px 120px", background:C.bg, minHeight:"100vh" }}>
        <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:26 }}><Bolt size={28}/><Wordmark h={17}/></div>
        <div style={{ marginBottom:22 }}>
          <div style={{ fontSize:11, color:role.color, fontFamily:"'Barlow Condensed',sans-serif", letterSpacing:2, textTransform:"uppercase", marginBottom:8 }}>Step 3 of 3</div>
          <div style={{ fontSize:27, fontWeight:900, color:C.text, fontFamily:"'Barlow Condensed',sans-serif" }}>Find your profile</div>
          <div style={{ fontSize:12, color:C.sub, fontFamily:"'Barlow',sans-serif", marginTop:6 }}>Your collab data may already be on Sync. Search your name to find it.</div>
        </div>
        <AthleteSearch roleColor={role.color} placeholder="Search your name or @handle..." onAdd={a=>setAdded([a])} added={added}/>
        {added.length>0&&(
          <div style={{ background:`linear-gradient(135deg,rgba(255,184,0,0.08),rgba(255,184,0,0.04))`, border:"1px solid rgba(255,184,0,0.25)", borderRadius:14, padding:"16px", marginTop:14 }}>
            <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:12 }}>
              <div style={{ width:48,height:48,borderRadius:"50%",background:`linear-gradient(135deg,${added[0].color}55,${added[0].color}22)`,border:`2px solid ${added[0].color}66`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif" }}>{added[0].avatar}</div>
              <div>
                <div style={{ fontSize:17, fontWeight:900, color:C.text, fontFamily:"'Barlow Condensed',sans-serif" }}>{added[0].name}</div>
                <div style={{ fontSize:11, color:C.sub, fontFamily:"'Barlow',sans-serif", marginTop:2 }}>{added[0].sport} · {added[0].followers} followers</div>
              </div>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>
              {[{l:"Total Collabs",v:added[0].collabs},{l:"Followers",v:added[0].followers}].map(s=>(
                <div key={s.l} style={{ background:"rgba(0,0,0,0.3)", borderRadius:8, padding:"9px", textAlign:"center" }}>
                  <div style={{ fontSize:15, fontWeight:900, color:C.text, fontFamily:"'Barlow Condensed',sans-serif" }}>{s.v}</div>
                  <div style={{ fontSize:8, color:C.sub, fontFamily:"'Barlow',sans-serif", textTransform:"uppercase", letterSpacing:.5, marginTop:2 }}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        )}
        <div style={{ fontSize:11, color:C.sub, fontFamily:"'Barlow',sans-serif", textAlign:"center", padding:"14px 0" }}>
          Don't see your profile? <span style={{ color:"#A78BFF", cursor:"pointer" }}>Add your handles manually →</span>
        </div>
        <div style={{ position:"fixed", bottom:0, left:0, right:0, padding:"16px 22px 32px", background:`linear-gradient(0deg,${C.bg} 60%,transparent)`, zIndex:10 }}>
          <button onClick={()=>{ setData(d=>({...d,athletes:added})); onNext(); }}
            style={{ background:added.length>0?"linear-gradient(135deg,#FFB800,#FF4D00)":"linear-gradient(135deg,#7B2FFF,#FF4D00)", border:"none", borderRadius:14, padding:"16px 0", fontSize:14, fontWeight:800, color:"#fff", fontFamily:"'Barlow Condensed',sans-serif", letterSpacing:1.2, textTransform:"uppercase", cursor:"pointer", width:"100%" }}>
            {added.length>0?"Claim My Profile →":"Skip for Now →"}
          </button>
        </div>
      </div>
    );
  }

  // ── Agent or School — name a list, search athletes ────────────────────────────
  const isAgent = data.role==="agent";
  const listLabel = role.listLabel||"List";

  return (
    <div style={{ padding:"28px 22px 120px", background:C.bg, minHeight:"100vh" }}>
      <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:26 }}><Bolt size={28}/><Wordmark h={17}/></div>
      {done ? (
        <div style={{ textAlign:"center", paddingTop:48 }}>
          <style>{`@keyframes pop{0%{transform:scale(0);opacity:0}60%{transform:scale(1.15)}100%{transform:scale(1);opacity:1}}`}</style>
          <div style={{ display:"flex", justifyContent:"center", marginBottom:16, animation:"pop 0.5s cubic-bezier(0.34,1.56,0.64,1)" }}>
            <Ic n="check" size={60} color={C.green} sw={1.2}/>
          </div>
          <div style={{ fontSize:22, fontWeight:900, color:C.text, fontFamily:"'Barlow Condensed',sans-serif", marginBottom:8 }}>{listLabel} created</div>
          <div style={{ fontSize:13, color:C.sub, fontFamily:"'Barlow',sans-serif" }}>Taking you to your dashboard...</div>
        </div>
      ) : (
        <>
          <div style={{ marginBottom:22 }}>
            <div style={{ fontSize:11, color:role.color, fontFamily:"'Barlow Condensed',sans-serif", letterSpacing:2, textTransform:"uppercase", marginBottom:8 }}>Step 3 of 3</div>
            <div style={{ fontSize:27, fontWeight:900, color:C.text, fontFamily:"'Barlow Condensed',sans-serif", lineHeight:1.15 }}>
              {isAgent?"Build your first client list":"Add athletes to your roster"}
            </div>
            <div style={{ fontSize:12, color:C.sub, fontFamily:"'Barlow',sans-serif", marginTop:6, lineHeight:1.5 }}>
              {isAgent
                ?"Search athletes you represent. Pull collaboration reports for your whole list at once."
                :"Search your athletes by name. Build groups by sport or pull your full roster together."}
            </div>
          </div>

          {/* List name */}
          <div style={{ marginBottom:14 }}>
            <label style={{ fontSize:10, fontWeight:700, color:C.sub, fontFamily:"'Barlow Condensed',sans-serif", letterSpacing:1.2, textTransform:"uppercase", marginBottom:7, display:"block" }}>{listLabel} Name</label>
            <input value={listName} onChange={e=>setListName(e.target.value)}
              placeholder={isAgent?"e.g. Motorsports Clients, NIL Roster Q3...":"e.g. Alabama Football, All Sports 2026..."}
              style={{ ...INP, border:`1px solid ${C.border}` }}/>
          </div>

          {/* Athlete search */}
          <div style={{ marginBottom:14 }}>
            <label style={{ fontSize:10, fontWeight:700, color:C.sub, fontFamily:"'Barlow Condensed',sans-serif", letterSpacing:1.2, textTransform:"uppercase", marginBottom:7, display:"block" }}>Search Athletes</label>
            <AthleteSearch roleColor={role.color} placeholder="Search by name, handle, or sport..." onAdd={addAthlete} added={added}/>
          </div>

          {/* Added athletes */}
          {added.length>0&&(
            <div style={{ marginBottom:8 }}>
              <div style={{ fontSize:10, fontWeight:700, color:C.sub, fontFamily:"'Barlow Condensed',sans-serif", letterSpacing:1, textTransform:"uppercase", marginBottom:10 }}>
                {added.length} athlete{added.length!==1?"s":""} added
              </div>
              <div style={{ display:"flex", flexDirection:"column", gap:7 }}>
                {added.map(a=>(
                  <div key={a.handle} style={{ background:C.surface, border:`1px solid ${a.color}25`, borderRadius:12, padding:"11px 14px", display:"flex", alignItems:"center", gap:11 }}>
                    <div style={{ width:36,height:36,borderRadius:"50%",background:`linear-gradient(135deg,${a.color}55,${a.color}22)`,border:`1.5px solid ${a.color}55`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",flexShrink:0 }}>{a.avatar}</div>
                    <div style={{ flex:1 }}>
                      <div style={{ fontSize:13, fontWeight:700, color:C.text, fontFamily:"'Barlow Condensed',sans-serif" }}>{a.name}</div>
                      <div style={{ fontSize:10, color:C.sub, fontFamily:"'Barlow',sans-serif", marginTop:1 }}>{a.sport} · {a.collabs} collabs tracked</div>
                    </div>
                    <button onClick={()=>removeAthlete(a.handle)} style={{ background:"none",border:"none",cursor:"pointer",padding:0 }}>
                      <Ic n="x" size={13} color="#3A4060" sw={2}/>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {added.length===0&&(
            <div style={{ background:`${role.color}08`, border:`1px solid ${role.color}18`, borderRadius:12, padding:"14px 16px", textAlign:"center" }}>
              <div style={{ fontSize:12, color:C.sub, fontFamily:"'Barlow',sans-serif", lineHeight:1.5 }}>
                Try searching "Travis", "Livvy", "Bryce" or any athlete name.
              </div>
            </div>
          )}

          <div style={{ position:"fixed", bottom:0, left:0, right:0, padding:"16px 22px 32px", background:`linear-gradient(0deg,${C.bg} 60%,transparent)`, zIndex:10 }}>
            <button onClick={added.length>0?handleFinish:onNext}
              style={{ background:`linear-gradient(135deg,${role.color},${role.color}99)`, border:"none", borderRadius:14, padding:"16px 0", fontSize:14, fontWeight:800, color:"#fff", fontFamily:"'Barlow Condensed',sans-serif", letterSpacing:1.2, textTransform:"uppercase", cursor:"pointer", width:"100%", marginBottom:added.length===0?8:0 }}>
              {added.length>0?`Create ${listLabel} with ${added.length} athlete${added.length!==1?"s":""} →`:`Skip — Add Athletes Later →`}
            </button>
            {added.length===0&&<p style={{ fontSize:11, color:"#2A3050", textAlign:"center", fontFamily:"'Barlow',sans-serif" }}>You can build your list anytime from your dashboard</p>}
          </div>
        </>
      )}
    </div>
  );
};

// ─── SCREEN 4 — WELCOME ───────────────────────────────────────────────────────
const Welcome = ({ data, onEnter }) => {
  const role = ROLES.find(r=>r.id===data.role)||ROLES[0];
  const hasList = data.athletes?.length>0;
  const dest = {
    fan:     { h:"Your feed is ready.",        s:"Scroll through the latest athlete brand collabs across every platform.",                              cta:"Open the Feed →" },
    brand:   { h:"Intelligence unlocked.",     s:"Compare brands, track campaigns, and benchmark the competition.",                                     cta:"Go to Brands →" },
    agent:   { h:`${hasList?"Client list live.":"Dashboard ready."}`, s:hasList?`${data.athletes.length} athletes added. Pull your first report now.`:"Add athletes to your roster anytime from your dashboard.", cta:"View My Dashboard →" },
    school:  { h:`${hasList?"Roster ready.":"Dashboard ready."}`,    s:hasList?`${data.athletes.length} athletes added. Monitor NIL activity in real time.`:"Add athletes from your dashboard anytime.",           cta:"View My Dashboard →" },
    athlete: { h:"Profile claimed.",           s:"See your full collab history, impressions, and how you rank in your sport.",                          cta:"View My Profile →" },
  }[data.role]||{ h:"Welcome to Sync.", s:"", cta:"Get Started →" };

  return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", minHeight:"100vh", padding:"40px 28px", background:C.bg, backgroundImage:`radial-gradient(ellipse at 50% 40%,${role.color}18 0%,transparent 55%)`, textAlign:"center" }}>
      <style>{`@keyframes pop{0%{transform:scale(0);opacity:0}60%{transform:scale(1.15)}100%{transform:scale(1);opacity:1}} @keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}`}</style>

      <div style={{ width:72, height:72, borderRadius:18, background:`${role.color}22`, border:`2px solid ${role.color}44`, display:"flex", alignItems:"center", justifyContent:"center", marginBottom:20, animation:"pop .6s cubic-bezier(0.34,1.56,0.64,1) .1s both" }}>
        <Ic n={role.icon} size={32} color={role.color} sw={1.2}/>
      </div>

      <div style={{ marginBottom:14, animation:"fadeUp .5s ease .25s both" }}><Bolt size={34}/></div>
      <div style={{ fontSize:28, fontWeight:900, color:C.text, fontFamily:"'Barlow Condensed',sans-serif", letterSpacing:.5, marginBottom:10, lineHeight:1.2, animation:"fadeUp .5s ease .3s both" }}>{dest.h}</div>
      <div style={{ fontSize:13, color:C.sub, fontFamily:"'Barlow',sans-serif", lineHeight:1.7, marginBottom:28, maxWidth:300, animation:"fadeUp .5s ease .35s both" }}>{dest.s}</div>

      {/* Summary card */}
      <div style={{ background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.07)", borderRadius:14, padding:"14px 20px", marginBottom:28, textAlign:"left", width:"100%", maxWidth:340, animation:"fadeUp .5s ease .4s both" }}>
        {[
          { l:"Account", v:data.email },
          { l:"Role",    v:role.label, c:role.color },
          ...(hasList&&(data.role==="agent"||data.role==="school")?[{ l:role.listLabel||"List", v:`${data.athletes.length} athlete${data.athletes.length!==1?"s":""}`, c:role.color }]:[]),
          ...(data.listName?[{ l:"List Name", v:data.listName, c:role.color }]:[]),
        ].map(item=>(
          <div key={item.l} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"7px 0", borderBottom:"1px solid rgba(255,255,255,0.05)" }}>
            <span style={{ fontSize:12, color:C.sub, fontFamily:"'Barlow',sans-serif" }}>{item.l}</span>
            <span style={{ fontSize:12, fontWeight:700, color:item.c||C.text, fontFamily:"'Barlow Condensed',sans-serif", maxWidth:200, textAlign:"right", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{item.v}</span>
          </div>
        ))}
      </div>

      <button onClick={onEnter} style={{ background:"linear-gradient(135deg,#7B2FFF,#FF4D00)", border:"none", borderRadius:14, padding:"16px 0", fontSize:14, fontWeight:800, color:"#fff", fontFamily:"'Barlow Condensed',sans-serif", letterSpacing:1.4, textTransform:"uppercase", cursor:"pointer", width:"100%", maxWidth:340, animation:"fadeUp .5s ease .5s both" }}>
        {dest.cta}
      </button>
    </div>
  );
};



// ─── BOLT EMBLEM ──────────────────────────────────────────────────────────────
const Bolt = ({ size=32 }) => {
  const r=size*.20,p=size*.16,bh=size*.125,br=bh/2,g=(size-p*2-bh*3)/2,w=size-p*2;
  const y1=p,y2=y1+g+bh,y3=y2+g+bh,sc=v=>(v/80)*size;
  const bolt=`${sc(47)},${sc(10)} ${sc(29)},${sc(43)} ${sc(42)},${sc(43)} ${sc(33)},${sc(70)} ${sc(57)},${sc(33)} ${sc(44)},${sc(33)}`;
  const id=`b${size}`;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} fill="none">
      <defs><linearGradient id={id} x1="0" y1="0" x2={size} y2={size} gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#7B2FFF"/><stop offset="100%" stopColor="#FF4D00"/>
      </linearGradient></defs>
      <rect width={size} height={size} rx={r} fill={`url(#${id})`}/>
      {[y1,y2,y3].map((y,i)=><rect key={i} x={p} y={y} width={w} height={bh} rx={br} fill="white"/>)}
      <polygon points={bolt} fill={`url(#${id})`}/>
    </svg>
  );
};

// ─── WORDMARK ─────────────────────────────────────────────────────────────────
const Wordmark = ({ h=22 }) => {
  const fs=h*.82,tw=fs*2.95,barH=Math.max(3,h*.16),barY=h-barH,dotR=barH,dotX=tw+dotR+2;
  const id=`wm${h}`;
  return (
    <svg width={dotX+dotR+2} height={h+dotR+4} viewBox={`0 0 ${dotX+dotR+2} ${h+dotR+4}`} fill="none">
      <defs><linearGradient id={id} x1="0" y1="0" x2={tw} y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#7B2FFF"/><stop offset="100%" stopColor="#FF4D00"/>
      </linearGradient></defs>
      <text x="0" y={h-barH-3} fontFamily="'Arial Black',Arial,sans-serif" fontWeight="900" fontSize={fs} fill="white" letterSpacing="-0.5">SYNC</text>
      <rect x="0" y={barY} width={tw} height={barH} rx={barH/2} fill={`url(#${id})`}/>
      <circle cx={dotX} cy={barY+barH/2} r={dotR} fill="#FF4D00"/>
    </svg>
  );
};

// ─── ICON ─────────────────────────────────────────────────────────────────────
const Ic = ({ n, size=18, color="white", sw=1.5 }) => {
  const s={width:size,height:size,display:"inline-block",verticalAlign:"middle",flexShrink:0};
  const p={stroke:color,strokeWidth:sw,fill:"none",strokeLinecap:"round",strokeLinejoin:"round"};
  switch(n){
    case "feed":     return <svg viewBox="0 0 24 24" style={s}><rect x="3" y="3" width="7" height="7" rx="1" {...p}/><rect x="14" y="3" width="7" height="7" rx="1" {...p}/><rect x="3" y="14" width="7" height="7" rx="1" {...p}/><rect x="14" y="14" width="7" height="7" rx="1" {...p}/></svg>;
    case "chart":    return <svg viewBox="0 0 24 24" style={s}><polyline points="22,12 18,12 15,21 9,3 6,12 2,12" {...p}/></svg>;
    case "search":   return <svg viewBox="0 0 24 24" style={s}><circle cx="11" cy="11" r="7" {...p}/><line x1="16.5" y1="16.5" x2="22" y2="22" {...p}/></svg>;
    case "tag":      return <svg viewBox="0 0 24 24" style={s}><path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z" {...p}/><circle cx="7" cy="7" r="1.5" fill={color} stroke="none"/></svg>;
    case "heart":    return <svg viewBox="0 0 24 24" style={s}><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" {...p}/></svg>;
    case "chat":     return <svg viewBox="0 0 24 24" style={s}><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" {...p}/></svg>;
    case "share":    return <svg viewBox="0 0 24 24" style={s}><path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8" {...p}/><polyline points="16,6 12,2 8,6" {...p}/><line x1="12" y1="2" x2="12" y2="15" {...p}/></svg>;
    case "bookmark": return <svg viewBox="0 0 24 24" style={s}><path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z" {...p}/></svg>;
    case "lock":     return <svg viewBox="0 0 24 24" style={s}><rect x="3" y="11" width="18" height="11" rx="2" {...p}/><path d="M7 11V7a5 5 0 0110 0v4" {...p}/></svg>;
    case "fire":     return <svg viewBox="0 0 24 24" style={s}><path d="M12 22c4.97 0 9-4.03 9-9-2 1-4 1-6-1 0 3-2 5-3 5 0-3-2-5-2-8C7 11 3 15 3 19c0 1.66.67 3.16 1.76 4.24" {...p}/></svg>;
    case "shield":   return <svg viewBox="0 0 24 24" style={s}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" {...p}/></svg>;
    case "eye":      return <svg viewBox="0 0 24 24" style={s}><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" {...p}/><circle cx="12" cy="12" r="3" {...p}/></svg>;
    case "zap":      return <svg viewBox="0 0 24 24" style={s}><polygon points="13,2 3,14 12,14 11,22 21,10 12,10 13,2" {...p}/></svg>;
    case "up":       return <svg viewBox="0 0 24 24" style={s}><polyline points="23,6 13.5,15.5 8.5,10.5 1,18" {...p}/><polyline points="17,6 23,6 23,12" {...p}/></svg>;
    case "check":    return <svg viewBox="0 0 24 24" style={s}><polyline points="20,6 9,17 4,12" {...p}/></svg>;
    case "arrow":    return <svg viewBox="0 0 24 24" style={s}><line x1="5" y1="12" x2="19" y2="12" {...p}/><polyline points="12,5 19,12 12,19" {...p}/></svg>;
    case "x":        return <svg viewBox="0 0 24 24" style={s}><line x1="18" y1="6" x2="6" y2="18" {...p}/><line x1="6" y1="6" x2="18" y2="18" {...p}/></svg>;
    case "more":     return <svg viewBox="0 0 24 24" style={s}><circle cx="5" cy="12" r="1" fill={color} stroke="none"/><circle cx="12" cy="12" r="1" fill={color} stroke="none"/><circle cx="19" cy="12" r="1" fill={color} stroke="none"/></svg>;
    case "mail":     return <svg viewBox="0 0 24 24" style={s}><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" {...p}/><polyline points="22,6 12,13 2,6" {...p}/></svg>;
    case "user":     return <svg viewBox="0 0 24 24" style={s}><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" {...p}/><circle cx="12" cy="7" r="4" {...p}/></svg>;
    case "link":     return <svg viewBox="0 0 24 24" style={s}><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" {...p}/><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" {...p}/></svg>;
    case "pin":        return <svg viewBox="0 0 24 24" style={s}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" {...p}/><circle cx="12" cy="10" r="3" {...p}/></svg>;
    case "map":        return <svg viewBox="0 0 24 24" style={s}><polygon points="1,6 1,22 8,18 16,22 23,18 23,2 16,6 8,2 1,6" {...p}/><line x1="8" y1="2" x2="8" y2="18" {...p}/><line x1="16" y1="6" x2="16" y2="22" {...p}/></svg>;
    case "dollar":     return <svg viewBox="0 0 24 24" style={s}><line x1="12" y1="1" x2="12" y2="23" {...p}/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" {...p}/></svg>;
    case "phone":      return <svg viewBox="0 0 24 24" style={s}><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.72A2 2 0 012 .99h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7a2 2 0 011.72 2.02z" {...p}/></svg>;
    case "star":       return <svg viewBox="0 0 24 24" style={s}><polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26 12,2" {...p}/></svg>;
    case "chevron-r":  return <svg viewBox="0 0 24 24" style={s}><polyline points="9,18 15,12 9,6" {...p}/></svg>;
    case "settings":   return <svg viewBox="0 0 24 24" style={s}><circle cx="12" cy="12" r="3" {...p}/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" {...p}/></svg>;
    case "logout":     return <svg viewBox="0 0 24 24" style={s}><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" {...p}/><polyline points="16,17 21,12 16,7" {...p}/><line x1="21" y1="12" x2="9" y2="12" {...p}/></svg>;
    case "crown":      return <svg viewBox="0 0 24 24" style={s}><path d="M2 20h20M4 20l2-8 6 4 4-10 4 10 6-4 2 8" {...p}/></svg>;
    case "award":      return <svg viewBox="0 0 24 24" style={s}><circle cx="12" cy="8" r="6" {...p}/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" {...p}/></svg>;
    case "clipboard":  return <svg viewBox="0 0 24 24" style={s}><path d="M16 4h2a2 2 0 012 2v14a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h2" {...p}/><rect x="8" y="2" width="8" height="4" rx="1" ry="1" {...p}/></svg>;
    case "bar-up":     return <svg viewBox="0 0 24 24" style={s}><line x1="18" y1="20" x2="18" y2="10" {...p}/><line x1="12" y1="20" x2="12" y2="4" {...p}/><line x1="6" y1="20" x2="6" y2="14" {...p}/><polyline points="2,8 6,4 10,8" {...p}/></svg>;
    default:           return <svg viewBox="0 0 24 24" style={s}><circle cx="12" cy="12" r="10" {...p}/></svg>;
  }
};

// ─── REAL DATA ────────────────────────────────────────────────────────────────
const POSTS = [
  { id:1,athlete:"Travis Pastrana",handle:"@travispastrana",sport:"Motorsports",avatar:"TP",avatarColor:"#00D100",brand:"Monster Energy",brandLogo:"M",brandColor:"#00D100",platform:"youtube",caption:"The RM Zilla on water. I don't even know how to explain what just happened. You have to see this. #ad #MonsterEnergy",timeAgo:"3d",likes:"1.85M",impressions:"66.1M",engRate:"9.2%",grad:["#001800","#004400"],tag:"#1 THIS WEEK",tagColor:"#FFB800" },
  { id:2,athlete:"Livvy Dunne",handle:"@livvydunne",sport:"Gymnastics · LSU",avatar:"LD",avatarColor:"#461D7C",brand:"Vuori",brandLogo:"V",brandColor:"#2D6A4F",platform:"tiktok",caption:"Morning routine just hits different when the fit is right. Obsessed with this new @vuoriclothing set. #ad",timeAgo:"1d",likes:"891K",impressions:"11.2M",engRate:"12.4%",grad:["#0a1a0f","#1a4a2a"],tag:"VIRAL",tagColor:"#7B2FFF" },
  { id:3,athlete:"Oliver Solberg",handle:"@oliversolberg01",sport:"Rally · Pro",avatar:"OS",avatarColor:"#00AA00",brand:"Monster Energy",brandLogo:"M",brandColor:"#00D100",platform:"instagram",caption:"Mega day in Sweden with the Solbergs and the @monsterenergy crew. Nothing beats this. #ad",timeAgo:"2mo",likes:"799K",impressions:"20.0M",engRate:"7.1%",grad:["#001200","#003300"],tag:null },
  { id:4,athlete:"Bryce Young",handle:"@bryceyoung9",sport:"Football · Alabama",avatar:"BY",avatarColor:"#9E1B32",brand:"Gatorade",brandLogo:"G",brandColor:"#FF6600",platform:"instagram",caption:"Fueling every rep. Every play. Every moment. Built different starts with what you put in. #ad",timeAgo:"5d",likes:"312K",impressions:"6.1M",engRate:"7.8%",grad:["#1a0800","#4a1a00"],tag:"TOP PERFORMER",tagColor:"#FF4D00" },
  { id:5,athlete:"Paige Bueckers",handle:"@paigebueckers1",sport:"Basketball · UConn",avatar:"PB",avatarColor:"#002868",brand:"Gatorade",brandLogo:"G",brandColor:"#FF6600",platform:"instagram",caption:"Season isn't over until it's over. Locked in every single day. #ad #Gatorade",timeAgo:"4d",likes:"198K",impressions:"3.8M",engRate:"6.1%",grad:["#0a0a20","#1a1a50"],tag:null },
];

const ATHLETES_LB = [
  { rank:1,name:"Travis Pastrana",sport:"Motorsports",avatar:"TP",color:"#00D100",impressions:"72.4M",engRate:"9.2%",collabs:4,change:"+18%",trending:true },
  { rank:2,name:"Livvy Dunne",sport:"Gymnastics · LSU",avatar:"LD",color:"#7B2FFF",impressions:"48.1M",engRate:"12.4%",collabs:6,change:"+31%",trending:true },
  { rank:3,name:"Bryce Young",sport:"Football · Alabama",avatar:"BY",color:"#FF6600",impressions:"31.2M",engRate:"7.8%",collabs:3,change:"+9%",trending:false },
  { rank:4,name:"Paige Bueckers",sport:"Basketball · UConn",avatar:"PB",color:"#00C2FF",impressions:"22.7M",engRate:"6.1%",collabs:5,change:"-4%",trending:false,locked:true },
  { rank:5,name:"Oliver Solberg",sport:"Rally · Pro",avatar:"OS",color:"#00D100",impressions:"18.9M",engRate:"7.1%",collabs:4,change:"+22%",trending:true,locked:true },
];

const BRANDS_LB = [
  { rank:1,name:"Monster Energy",logo:"M",color:"#00D100",collabs:34,impressions:"142.8M",avgEng:"8.4%",change:"+12%" },
  { rank:2,name:"Gatorade",logo:"G",color:"#FF6600",collabs:28,impressions:"98.3M",avgEng:"6.9%",change:"+5%" },
  { rank:3,name:"Nike",logo:"N",color:"#111",colorAlt:"#FFF",collabs:22,impressions:"87.1M",avgEng:"7.2%",change:"+3%" },
  { rank:4,name:"Vuori",logo:"V",color:"#2D6A4F",collabs:19,impressions:"54.6M",avgEng:"11.8%",change:"+41%",trending:true,locked:true },
  { rank:5,name:"PRIME",logo:"P",color:"#00C2FF",collabs:16,impressions:"48.2M",avgEng:"9.1%",change:"+28%",locked:true },
];

const RISING_ATHLETES = [
  { name:"Livvy Dunne",    sport:"Gymnastics",  school:"LSU",      avatar:"LD", color:"#7B2FFF", followers:"4.2M", engRate:"12.4%", engVsAvg:"+6.1pts", collabs:6,  trend:[4,6,7,9,11,12.4], badge:"Breakout" },
  { name:"KJ Johnson",     sport:"Gymnastics",  school:"LSU",      avatar:"KJ", color:"#461D7C", followers:"280K", engRate:"10.2%", engVsAvg:"+4.9pts", collabs:2,  trend:[5,6,7,8,9.5,10.2], badge:"Rising" },
  { name:"Ice Brady",      sport:"Basketball",  school:"UConn",    avatar:"IB", color:"#002868", followers:"190K", engRate:"14.1%", engVsAvg:"+8.8pts", collabs:4,  trend:[3,5,7,10,12,14.1], badge:"Breakout" },
  { name:"Jalen Milroe",   sport:"Football",    school:"Alabama",  avatar:"JM", color:"#9E1B32", followers:"412K", engRate:"8.4%",  engVsAvg:"+3.1pts", collabs:3,  trend:[4,5,6,7,7.8,8.4], badge:"Rising",  locked:true },
  { name:"Makenna Myers",  sport:"Softball",    school:"Oregon",   avatar:"MM", color:"#007030", followers:"88K",  engRate:"11.2%", engVsAvg:"+5.9pts", collabs:4,  trend:[4,5,7,9,10.5,11.2],badge:"Rising",  locked:true },
];

const SPORT_BENCHMARKS = [
  { sport:"Gymnastics",  avgEng:"9.8%",  avgImpr:"14.2M", topBrand:"Vuori",        color:"#7B2FFF", athletes:847,  change:"+2.1pts" },
  { sport:"Football",    avgEng:"5.3%",  avgImpr:"8.9M",  topBrand:"Gatorade",     color:"#FF4D00", athletes:4210, change:"+0.4pts" },
  { sport:"Basketball",  avgEng:"6.8%",  avgImpr:"11.4M", topBrand:"Nike",         color:"#00C2FF", athletes:1832, change:"+1.2pts" },
  { sport:"Motorsports", avgEng:"8.9%",  avgImpr:"24.1M", topBrand:"Monster",      color:"#00D100", athletes:124,  change:"+0.8pts" },
  { sport:"Softball",    avgEng:"7.4%",  avgImpr:"4.8M",  topBrand:"Rawlings",     color:"#FFB800", athletes:1240, change:"+1.6pts", locked:true },
  { sport:"Soccer",      avgEng:"6.1%",  avgImpr:"3.2M",  topBrand:"Adidas",       color:"#FF6600", athletes:2100, change:"+0.3pts", locked:true },
];

const CONFERENCE_RANKINGS = [
  { rank:1, conf:"SEC",      collabs:1842, impressions:"892.4M", avgEng:"7.8%", topSchool:"LSU",     topSport:"Gymnastics", change:"+14%", color:"#FF4D00" },
  { rank:2, conf:"Big Ten",  collabs:1204, impressions:"541.2M", avgEng:"6.9%", topSchool:"Oregon",  topSport:"Track",      change:"+8%",  color:"#00C2FF" },
  { rank:3, conf:"Big East", collabs:891,  impressions:"389.7M", avgEng:"8.2%", topSchool:"UConn",   topSport:"Basketball", change:"+11%", color:"#002868" },
  { rank:4, conf:"ACC",      collabs:744,  impressions:"312.1M", avgEng:"6.4%", topSchool:"Clemson", topSport:"Football",   change:"+5%",  color:"#7B2FFF", locked:true },
  { rank:5, conf:"Big 12",   collabs:698,  impressions:"287.3M", avgEng:"7.1%", topSchool:"Texas",   topSport:"Football",   change:"+9%",  color:"#FFB800", locked:true },
];


const TEAMS = [
  { id:"oregon",  name:"Oregon Softball",   school:"University of Oregon",  sport:"Softball",    conference:"Big Ten", color:"#007030",accent:"#FEE123",logo:"O",collabs:28,impressions:"34.2M",eng:"8.1%",active:12,total:24 },
  { id:"alabama", name:"Alabama Football",  school:"University of Alabama", sport:"Football",    conference:"SEC",     color:"#9E1B32",accent:"#FFFFFF",logo:"A",collabs:94,impressions:"412.8M",eng:"7.3%",active:31,total:85 },
  { id:"lsu",     name:"LSU Gymnastics",    school:"LSU",                   sport:"Gymnastics",  conference:"SEC",     color:"#461D7C",accent:"#FDD023",logo:"L",collabs:41,impressions:"198.4M",eng:"11.2%",active:9,total:16 },
  { id:"uconn",   name:"UConn Women's BBall",school:"UConn",                sport:"Basketball",  conference:"Big East",color:"#002868",accent:"#FFFFFF",logo:"UC",collabs:56,impressions:"156.1M",eng:"9.4%",active:14,total:17 },
];

const BRANDS_ALL = [
  { id:"monster",name:"Monster Energy",logo:"M",color:"#00D100",collabs:34,impressions:"142.8M",avgEng:"8.4%",sports:["Motorsports","MMA","Snow"],change:"+12%",platforms:{instagram:44,tiktok:28,youtube:18,twitter:10} },
  { id:"gatorade",name:"Gatorade",logo:"G",color:"#FF6600",collabs:28,impressions:"98.3M",avgEng:"6.9%",sports:["Football","Basketball"],change:"+5%",platforms:{instagram:52,tiktok:22,youtube:14,twitter:12} },
  { id:"nike",name:"Nike",logo:"N",color:"#111",colorAlt:"#FFF",collabs:22,impressions:"87.1M",avgEng:"7.2%",sports:["Football","Basketball","Track"],change:"+3%",platforms:{instagram:60,tiktok:18,youtube:12,twitter:10} },
  { id:"vuori",name:"Vuori",logo:"V",color:"#2D6A4F",collabs:19,impressions:"54.6M",avgEng:"11.8%",sports:["Gymnastics","Lifestyle"],change:"+41%",platforms:{instagram:48,tiktok:38,youtube:8,twitter:6} },
];

const MARKETS = [
  { id:"tuscaloosa", city:"Tuscaloosa", state:"AL", school:"University of Alabama", color:"#9E1B32", lat:33.21, lng:-87.57 },
  { id:"batonrouge",  city:"Baton Rouge",  state:"LA", school:"LSU",                   color:"#461D7C", lat:30.44, lng:-91.19 },
  { id:"eugene",      city:"Eugene",        state:"OR", school:"University of Oregon",  color:"#007030", lat:44.05, lng:-123.09 },
  { id:"storrs",      city:"Storrs",        state:"CT", school:"UConn",                 color:"#002868", lat:41.81, lng:-72.25 },
];

const LOCAL_BRANDS = [
  // Tuscaloosa / Alabama
  { id:"lb1",  market:"tuscaloosa", name:"Denny Chimes Auto Group",   logo:"DC", color:"#9E1B32", category:"Automotive",      budget:"$2,000-5,000",   sports:["Football","Basketball"],    athletes:2, status:"active",   verified:true,  contact:"partnerships@dennychimes.com",   desc:"Tuscaloosa's largest Ford & Toyota dealer, serving UA families since 1987." },
  { id:"lb2",  market:"tuscaloosa", name:"The Houndstooth Sports Bar", logo:"HT", color:"#FF6600", category:"Food & Bev",       budget:"$500-1,500",     sports:["Football","All Sports"],    athletes:4, status:"active",   verified:true,  contact:"marketing@houndstoothbar.com",   desc:"The most popular game-day sports bar in Tuscaloosa, steps from Bryant-Denny." },
  { id:"lb3",  market:"tuscaloosa", name:"Alabama Credit Union",       logo:"AC", color:"#002868", category:"Finance",          budget:"$5,000-15,000",  sports:["All Sports"],               athletes:0, status:"open",    verified:true,  contact:"nil@alabamacu.org",               desc:"Local credit union offering NIL education and financial literacy partnerships." },
  { id:"lb4",  market:"tuscaloosa", name:"Bama Fitness & Performance", logo:"BF", color:"#00D97E", category:"Health & Fitness",  budget:"$1,000-3,000",   sports:["Football","Track","Gym"],   athletes:3, status:"active",   verified:false, contact:"info@bamafitness.com",            desc:"Elite training facility partnering with UA athletes on recovery content." },
  { id:"lb5",  market:"tuscaloosa", name:"Crimson Tide Apparel Co.",   logo:"CT", color:"#9E1B32", category:"Apparel",          budget:"$1,000-2,500",   sports:["Football","Basketball"],    athletes:1, status:"open",    verified:true,  contact:"collabs@crimsontide.co",         desc:"Local custom apparel brand, specializing in limited-edition athlete collections." },
  { id:"lb6",  market:"tuscaloosa", name:"Druid City Brewing Co.",     logo:"DB", color:"#4A3728", category:"Food & Bev",       budget:"$1,500-4,000",   sports:["Football","All Sports"],    athletes:0, status:"open",    verified:false, contact:"events@druidcitybrewing.com",    desc:"Tuscaloosa craft brewery and events space looking for brand ambassadors 21+." },
  { id:"lb7",  market:"tuscaloosa", name:"Valor Real Estate Group",    logo:"VR", color:"#00C2FF", category:"Real Estate",      budget:"$2,000-6,000",   sports:["Football","Basketball"],    athletes:0, status:"open",    verified:true,  contact:"nil@valorrealestate.com",        desc:"UA-area property firm targeting student-athlete housing and alumni network." },
  { id:"lb8",  market:"tuscaloosa", name:"Mellow Mushroom Tuscaloosa", logo:"MM", color:"#7B2FFF", category:"Food & Bev",       budget:"$500-2,000",     sports:["All Sports"],               athletes:2, status:"active",  verified:true,  contact:"bama@mellowmushroom.com",        desc:"Fan-favorite pizza spot on the Strip, active NIL partner since 2022." },
  // Baton Rouge / LSU
  { id:"lb9",  market:"batonrouge", name:"Tiger Town Auto Mall",       logo:"TT", color:"#461D7C", category:"Automotive",       budget:"$3,000-8,000",   sports:["Football","Gymnastics"],    athletes:1, status:"active",  verified:true,  contact:"nil@tigertownauto.com",          desc:"BR's largest dealership group, official partner of LSU Athletics." },
  { id:"lb10", market:"batonrouge", name:"Walk-On's Sports Bistreaux", logo:"WO", color:"#FF6600", category:"Food & Bev",       budget:"$1,000-3,000",   sports:["Football","All Sports"],    athletes:5, status:"active",  verified:true,  contact:"partnerships@walk-ons.com",      desc:"Louisiana's most iconic sports restaurant, founded by LSU athletes." },
  { id:"lb11", market:"batonrouge", name:"BREC Aquatic Center",        logo:"BR", color:"#00C2FF", category:"Health & Fitness",  budget:"$500-2,000",     sports:["Swimming","Track"],         athletes:0, status:"open",   verified:false, contact:"events@brec.org",                desc:"Baton Rouge recreation looking for swimming and track athlete ambassadors." },
  // Eugene / Oregon
  { id:"lb12", market:"eugene",     name:"Track Town Pizza",            logo:"TP", color:"#007030", category:"Food & Bev",       budget:"$500-1,500",     sports:["Track","All Sports"],       athletes:3, status:"active",  verified:true,  contact:"nil@tracktownpizza.com",         desc:"Eugene's most beloved pizza spot, deep roots in track & field culture." },
  { id:"lb13", market:"eugene",     name:"Pacific Athletic Club",       logo:"PA", color:"#00D97E", category:"Health & Fitness",  budget:"$1,000-4,000",   sports:["Track","Softball","Swim"],  athletes:2, status:"active",  verified:true,  contact:"partners@pacificac.com",         desc:"Premium training and wellness club partnering with Oregon athletes." },
  // Storrs / UConn
  { id:"lb14", market:"storrs",     name:"UConn Co-op Bookstore",       logo:"UC", color:"#002868", category:"Retail",           budget:"$1,000-3,000",   sports:["Basketball","All Sports"],  athletes:2, status:"active",  verified:true,  contact:"nil@uconncoopbookstore.com",     desc:"Official campus store running athlete ambassador programs since 2021." },
  { id:"lb15", market:"storrs",     name:"Storrs Center Eats",          logo:"SC", color:"#E85D04", category:"Food & Bev",       budget:"$500-1,500",     sports:["Basketball","All Sports"],  athletes:1, status:"active",  verified:false, contact:"hello@storrscenter.com",         desc:"Restaurant row adjacent to campus, looking for basketball player partners." },
];

const CATEGORIES = ["All","Food & Bev","Automotive","Health & Fitness","Finance","Apparel","Retail","Real Estate"];
const BUDGET_RANGES = ["Any Budget","Under $1,000","$1,000–$5,000","$5,000+"];




// ─── COLLAB DETAIL & WATCHLIST DATA ──────────────────────────────────────────
// Extended collab history keyed by athlete handle
const ATHLETE_COLLAB_HISTORY = {
  "@travispastrana": {
    bio:"Professional motorsports athlete · 30+ year career · Monster Energy athlete since 2003",
    followers:"2.1M", following:"412", totalCollabs:28, totalImpressions:"342M",
    avgEng:"9.2%", avgImpr:"12.2M", sportBenchmarkEng:"8.9%",
    history:[
      { id:"tp1", brand:"Monster Energy",brandLogo:"M",brandColor:"#00D100",platform:"youtube",   date:"May 2026",  impressions:"66.1M",engRate:"9.2%", likes:"1.85M",comments:"6.6K",  caption:"The RM Zilla on water. I don't even know how to explain what just happened. #ad #MonsterEnergy" },
      { id:"tp2", brand:"Monster Energy",brandLogo:"M",brandColor:"#00D100",platform:"instagram", date:"Apr 2026",  impressions:"18.4M",engRate:"8.1%", likes:"614K", comments:"4.2K",  caption:"Back in the saddle. Nothing like the smell of race fuel in the morning. #MonsterEnergy #ad" },
      { id:"tp3", brand:"Nitro Circus",  brandLogo:"NC",brandColor:"#FF4D00",platform:"instagram",date:"Mar 2026",  impressions:"9.2M", engRate:"7.4%", likes:"289K", comments:"1.8K",  caption:"Season opener. Let's get it. @nitrocircus #ad" },
      { id:"tp4", brand:"Monster Energy",brandLogo:"M",brandColor:"#00D100",platform:"youtube",   date:"Feb 2026",  impressions:"41.2M",engRate:"10.1%",likes:"1.2M", comments:"8.9K",  caption:"First look at the new build. This thing is WILD. #MonsterEnergy #ad" },
      { id:"tp5", brand:"Subaru",        brandLogo:"SU",brandColor:"#003399",platform:"instagram",date:"Jan 2026",  impressions:"7.8M", engRate:"6.8%", likes:"198K", comments:"2.1K",  caption:"The daily driver for someone who doesn't really do daily driving. @subaru_usa #ad" },
    ]
  },
  "@livvydunne": {
    bio:"LSU Gymnastics · All-American · One of college sports' most followed athletes",
    followers:"4.2M", following:"891", totalCollabs:24, totalImpressions:"188M",
    avgEng:"12.4%", avgImpr:"7.8M", sportBenchmarkEng:"9.8%",
    history:[
      { id:"ld1", brand:"Vuori",      brandLogo:"V", brandColor:"#2D6A4F",platform:"tiktok",    date:"May 2026", impressions:"11.2M",engRate:"12.4%",likes:"891K", comments:"14.2K", caption:"Morning routine just hits different when the fit is right. @vuoriclothing #ad" },
      { id:"ld2", brand:"Vuori",      brandLogo:"V", brandColor:"#2D6A4F",platform:"instagram", date:"Apr 2026", impressions:"8.4M", engRate:"11.8%",likes:"712K", comments:"9.8K",  caption:"Recovery day essentials. Cannot recommend this set enough. @vuoriclothing #ad" },
      { id:"ld3", brand:"Accelerator Active", brandLogo:"AA",brandColor:"#FF6600",platform:"instagram",date:"Mar 2026", impressions:"6.1M", engRate:"10.2%",likes:"498K", comments:"7.1K", caption:"Fueling every routine. @acceleratoractive #ad #sponsored" },
      { id:"ld4", brand:"American Eagle",brandLogo:"AE",brandColor:"#00C2FF",platform:"tiktok",  date:"Feb 2026", impressions:"14.8M",engRate:"14.1%",likes:"1.1M", comments:"18.4K", caption:"New AE collab just dropped and I am OBSESSED. @americaneagle #ad" },
      { id:"ld5", brand:"Vuori",      brandLogo:"V", brandColor:"#2D6A4F",platform:"youtube",   date:"Jan 2026", impressions:"3.2M", engRate:"8.9%", likes:"198K", comments:"4.4K",  caption:"Full morning routine with my @vuoriclothing haul — 20 min vlog" },
    ]
  },
  "@bryceyoung9": {
    bio:"Alabama Football QB · 2021 Heisman Trophy · First overall pick NFL Draft 2023",
    followers:"1.8M", following:"312", totalCollabs:12, totalImpressions:"74M",
    avgEng:"7.8%", avgImpr:"6.2M", sportBenchmarkEng:"5.3%",
    history:[
      { id:"by1", brand:"Gatorade",   brandLogo:"G", brandColor:"#FF6600",platform:"instagram", date:"May 2026", impressions:"6.1M", engRate:"7.8%", likes:"312K", comments:"4.1K",  caption:"Fueling every rep. Every play. Every moment. #ad #Gatorade" },
      { id:"by2", brand:"Nike",       brandLogo:"N", brandColor:"#111",   platform:"instagram", date:"Apr 2026", impressions:"9.8M", engRate:"8.9%", likes:"487K", comments:"6.2K",  caption:"New season. New cleats. Same mentality. @nike #ad" },
      { id:"by3", brand:"Gatorade",   brandLogo:"G", brandColor:"#FF6600",platform:"tiktok",    date:"Mar 2026", impressions:"4.2M", engRate:"7.1%", likes:"214K", comments:"3.8K",  caption:"Hydration check. Who else lives on this stuff? @gatorade #ad" },
      { id:"by4", brand:"Beats",      brandLogo:"B", brandColor:"#FF0000",platform:"instagram", date:"Jan 2026", impressions:"5.4M", engRate:"6.8%", likes:"278K", comments:"3.2K",  caption:"Pre-game locked in. @beatsbydre #ad" },
    ]
  },
  "@oliversolberg01": {
    bio:"Professional Rally driver · Hyundai WRC Team · Monster Energy athlete",
    followers:"890K", following:"412", totalCollabs:18, totalImpressions:"112M",
    avgEng:"7.1%", avgImpr:"6.2M", sportBenchmarkEng:"8.9%",
    history:[
      { id:"os1", brand:"Monster Energy",brandLogo:"M",brandColor:"#00D100",platform:"instagram",date:"Mar 2026", impressions:"20.0M",engRate:"7.1%", likes:"799K", comments:"13.4K", caption:"Mega day in Sweden with the Solbergs and the @monsterenergy crew #ad" },
      { id:"os2", brand:"Monster Energy",brandLogo:"M",brandColor:"#00D100",platform:"tiktok",   date:"Feb 2026", impressions:"14.2M",engRate:"8.4%", likes:"611K", comments:"9.8K",  caption:"POV: Your dad is Petter Solberg and this is a Tuesday. @monsterenergy #ad" },
      { id:"os3", brand:"Hyundai",     brandLogo:"HY",brandColor:"#003D9D",platform:"instagram", date:"Jan 2026", impressions:"8.8M", engRate:"6.2%", likes:"312K", comments:"4.1K",  caption:"New car. New chapter. Let's go @hyundai_motorsport #ad" },
    ]
  },
  "@paigebueckers1": {
    bio:"UConn Women's Basketball · 2x Big East Player of Year · Nike athlete",
    followers:"1.4M", following:"289", totalCollabs:19, totalImpressions:"86M",
    avgEng:"6.1%", avgImpr:"4.5M", sportBenchmarkEng:"6.8%",
    history:[
      { id:"pb1", brand:"Gatorade",   brandLogo:"G", brandColor:"#FF6600",platform:"instagram", date:"May 2026", impressions:"3.8M", engRate:"6.1%", likes:"198K", comments:"2.8K",  caption:"Season isn't over until it's over. Locked in. #ad #Gatorade" },
      { id:"pb2", brand:"StockX",     brandLogo:"SX",brandColor:"#00D97E",platform:"instagram", date:"Apr 2026", impressions:"5.2M", engRate:"7.4%", likes:"271K", comments:"4.1K",  caption:"Dropped my first @stockx collab and it sold out in 4 minutes. #ad" },
      { id:"pb3", brand:"Nike",       brandLogo:"N", brandColor:"#111",   platform:"tiktok",    date:"Mar 2026", impressions:"6.8M", engRate:"8.2%", likes:"398K", comments:"6.1K",  caption:"The new PB1s are finally here. Worth the wait. @nike #ad" },
    ]
  },
};

// Watchlist module ref — athletes followed by current user
let _watchlist = new Set();
let _setWatchlistVersion = ()=>{};

const PLC = {instagram:"#E1306C",tiktok:"#FFF",youtube:"#FF0000",twitter:"#1DA1F2"};
const PLI = {
  instagram:<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>,
  tiktok:<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M9 12a4 4 0 104 4V4a5 5 0 005 5"/></svg>,
  youtube:<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><rect x="2" y="5" width="20" height="14" rx="3"/><polygon points="10,9 16,12 10,15" fill="currentColor" stroke="none"/></svg>,
  twitter:<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/></svg>,
};

// ─── SHARED PRIMITIVES ────────────────────────────────────────────────────────
const ProBlur = () => (
  <div style={{position:"absolute",inset:0,borderRadius:"inherit",backdropFilter:"blur(5px)",background:"rgba(7,9,15,0.75)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:2}}>
    <span style={{display:"flex",alignItems:"center",gap:5,background:"rgba(123,47,255,0.2)",border:"1px solid rgba(123,47,255,0.3)",borderRadius:6,padding:"4px 12px"}}>
      <Ic n="lock" size={11} color="#A78BFF" sw={2}/>
      <span style={{fontSize:10,fontWeight:800,color:"#A78BFF",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1}}>PRO</span>
    </span>
  </div>
);

const StatBox = ({label,value,color}) => (
  <div style={{background:"rgba(0,0,0,0.3)",borderRadius:8,padding:"9px 8px",textAlign:"center"}}>
    <div style={{fontSize:15,fontWeight:900,color:color||"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{value}</div>
    <div style={{fontSize:8,color:C.sub,fontFamily:"'Barlow',sans-serif",textTransform:"uppercase",letterSpacing:.6,marginTop:2}}>{label}</div>
  </div>
);

const DemoHeader = ({nav,setNav}) => (
  <div style={{position:"fixed",bottom:0,left:0,right:0,maxWidth:480,margin:"0 auto",background:"rgba(7,9,15,0.98)",borderTop:"1px solid rgba(255,255,255,0.07)",padding:"10px 0 18px",display:"flex",justifyContent:"space-around",backdropFilter:"blur(20px)",zIndex:100}}>
    {[{n:"feed",icon:"feed",label:"Feed"},{n:"highlights",icon:"chart",label:"Highlights"},{n:"search",icon:"search",label:"Search"},{n:"brands",icon:"tag",label:"Brands"},{n:"local",icon:"pin",label:"Local"}].map(i=>(
      <button key={i.n} onClick={()=>setNav(i.n)} style={{background:"none",border:"none",display:"flex",flexDirection:"column",alignItems:"center",gap:4,cursor:"pointer",padding:"0 14px"}}>
        <Ic n={i.icon} size={20} color={nav===i.n?"#A78BFF":C.sub} sw={nav===i.n?2:1.5}/>
        <span style={{fontSize:9,fontWeight:800,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.8,textTransform:"uppercase",color:nav===i.n?"#A78BFF":C.sub}}>{i.label}</span>
      </button>
    ))}
  </div>
);


// ─── PROFILE AVATAR — top-right avatar that opens the profile sheet ───────────
const ProfileAvatar = () => {
  const ROLE_COLORS = {fan:"#7B2FFF",brand:"#FF4D00",agent:"#00D97E",school:"#00C2FF"};
  const rc = ROLE_COLORS[_role]||"#7B2FFF";
  return (
    <button onClick={()=>_setProfileOpen(true)} style={{background:"none",border:"none",cursor:"pointer",padding:0,display:"flex",alignItems:"center",justifyContent:"center"}}>
      <div style={{width:30,height:30,borderRadius:"50%",background:`linear-gradient(135deg,${rc}88,${rc}44)`,border:`2px solid ${rc}`,display:"flex",alignItems:"center",justifyContent:"center"}}>
        <Ic n="user" size={14} color="white" sw={1.8}/>
      </div>
    </button>
  );
};

// ─── PROFILE SHEET — slides up from bottom as an overlay ──────────────────────
const ProfileSheet = ({ onClose }) => {
  const ROLE_COLORS = {fan:"#7B2FFF",brand:"#FF4D00",agent:"#00D97E",school:"#00C2FF"};
  const rc = ROLE_COLORS[_role]||"#7B2FFF";
  return (
    <>
      {/* Backdrop */}
      <div onClick={onClose} style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.6)",zIndex:200,backdropFilter:"blur(4px)"}}/>
      {/* Sheet */}
      <div style={{position:"fixed",bottom:0,left:0,right:0,maxWidth:480,margin:"0 auto",background:"#0D0F18",borderTop:`2px solid ${rc}44`,borderRadius:"20px 20px 0 0",zIndex:201,maxHeight:"88vh",overflowY:"auto",animation:"slideUp .28s cubic-bezier(0.34,1.1,0.64,1)"}}>
        <style>{`@keyframes slideUp{from{transform:translateY(100%)}to{transform:translateY(0)}}`}</style>
        {/* Handle */}
        <div style={{display:"flex",justifyContent:"center",padding:"12px 0 4px"}}>
          <div style={{width:36,height:4,borderRadius:2,background:"rgba(255,255,255,0.15)"}}/>
        </div>
        <ProfilePage role={_role} onClose={onClose}/>
      </div>
    </>
  );
};

const DemoBanner = () => (
  <div style={{background:"linear-gradient(90deg,rgba(123,47,255,0.15),rgba(255,77,0,0.1))",borderBottom:"1px solid rgba(123,47,255,0.2)",padding:"7px 16px",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10}}>
    <div style={{display:"flex",alignItems:"center",gap:7}}>
      <Ic n="zap" size={11} color="#A78BFF" sw={2}/>
      <span style={{fontSize:10,fontWeight:700,color:"#A78BFF",fontFamily:"'Barlow',sans-serif"}}>Demo Mode — Sample data for illustration</span>
    </div>
    <span style={{fontSize:9,color:C.sub,fontFamily:"'Barlow',sans-serif",flexShrink:0}}>Sync v0.1</span>
  </div>
);

// ─── LANDING PAGE ─────────────────────────────────────────────────────────────
const Landing = ({ onEnter }) => {
  const roles=[
    {id:"fan",    icon:"feed",  label:"Browse the Feed",       sub:"See every brand collab happening now",color:"#7B2FFF"},
    {id:"brand",  icon:"tag",   label:"Explore as a Brand",    sub:"Campaign analytics & athlete discovery",color:"#FF4D00"},
    {id:"agent",  icon:"shield",label:"Explore as an Agent",   sub:"Client portfolio & performance data",  color:"#00D97E"},
    {id:"school", icon:"search",label:"Explore as a School",   sub:"Full roster NIL visibility",           color:"#00C2FF"},
  ];
  return (
    <div style={{minHeight:"100vh",background:C.bg,backgroundImage:"radial-gradient(ellipse at 30% 0%,rgba(123,47,255,0.18) 0%,transparent 55%),radial-gradient(ellipse at 80% 20%,rgba(255,77,0,0.1) 0%,transparent 50%)"}}>
      <style>{`@keyframes fadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}} @keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}`}</style>

      {/* Nav */}
      <div style={{padding:"16px 20px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <Bolt size={30}/>
          <Wordmark h={18}/>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:6}}>
          <div style={{width:7,height:7,borderRadius:"50%",background:"#00D97E",boxShadow:"0 0 8px #00D97E",animation:"pulse 2s infinite"}}/>
          <span style={{fontSize:10,color:"#00D97E",fontWeight:700,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1}}>LIVE DEMO</span>
        </div>
      </div>

      {/* Hero */}
      <div style={{padding:"32px 24px 28px",animation:"fadeUp .6s ease both"}}>
        <div style={{display:"inline-flex",alignItems:"center",gap:7,background:"rgba(123,47,255,0.12)",border:"1px solid rgba(123,47,255,0.25)",borderRadius:20,padding:"5px 13px",marginBottom:20}}>
          <Ic n="zap" size={11} color="#A78BFF" sw={2}/>
          <span style={{fontSize:10,fontWeight:800,color:"#A78BFF",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1}}>ATHLETE BRAND PARTNERSHIPS</span>
        </div>
        <h1 style={{fontSize:34,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.5,lineHeight:1.1,marginBottom:14}}>
          Every collab.<br/>Every platform.<br/><span style={{background:"linear-gradient(135deg,#7B2FFF,#FF4D00)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>One place.</span>
        </h1>
        <p style={{fontSize:13,color:C.mid,fontFamily:"'Barlow',sans-serif",lineHeight:1.7,marginBottom:0,maxWidth:340}}>
          Sync centralizes every athlete brand collaboration across YouTube, Instagram, TikTok, and Twitter — with live performance data, roster analytics, and brand campaign intelligence.
        </p>
      </div>

      {/* Live stats strip */}
      <div style={{margin:"0 20px 28px",background:"rgba(255,255,255,0.025)",border:"1px solid rgba(255,255,255,0.07)",borderRadius:14,padding:"14px 0",display:"grid",gridTemplateColumns:"1fr 1fr 1fr",position:"relative",overflow:"hidden",animation:"fadeUp .6s .1s ease both"}}>
        <div style={{position:"absolute",top:0,left:0,right:0,height:2,background:"linear-gradient(90deg,#7B2FFF,#FF4D00)"}}/>
        {[{v:"1,468",l:"Collabs Tracked"},{v:"1.2B",l:"Total Impressions"},{v:"7.9%",l:"Avg Eng Rate"}].map((s,i)=>(
          <div key={s.l} style={{textAlign:"center",padding:"0 8px",borderRight:i<2?"1px solid rgba(255,255,255,0.07)":"none"}}>
            <div style={{fontSize:20,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{s.v}</div>
            <div style={{fontSize:9,color:C.sub,fontFamily:"'Barlow',sans-serif",textTransform:"uppercase",letterSpacing:.7,marginTop:2}}>{s.l}</div>
          </div>
        ))}
      </div>

      {/* What Sync does */}
      <div style={{padding:"0 20px 28px",animation:"fadeUp .6s .15s ease both"}}>
        <div style={{fontSize:11,fontWeight:700,color:C.sub,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1.5,textTransform:"uppercase",marginBottom:14}}>Built for everyone in the ecosystem</div>
        <div style={{display:"flex",flexDirection:"column",gap:8}}>
          {[
            {icon:"zap",   color:"#7B2FFF",title:"Athletes",       body:"See your full collab history, impression data, and how you compare to peers."},
            {icon:"tag",   color:"#FF4D00",title:"Brands",         body:"Verified performance data before, during, and after every partnership."},
            {icon:"shield",color:"#00D97E",title:"Agencies",       body:"Client portfolio dashboards. Claim athletes without social logins."},
            {icon:"search",color:"#00C2FF",title:"Athletic Depts.",body:"Real-time NIL activity across your entire roster in one place."},
          ].map(item=>(
            <div key={item.title} style={{display:"flex",gap:12,padding:"12px 14px",background:C.surface,border:`1px solid ${C.border}`,borderRadius:12,alignItems:"flex-start"}}>
              <div style={{width:34,height:34,borderRadius:9,background:`${item.color}18`,border:`1px solid ${item.color}30`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                <Ic n={item.icon} size={16} color={item.color} sw={1.5}/>
              </div>
              <div>
                <div style={{fontSize:13,fontWeight:700,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{item.title}</div>
                <div style={{fontSize:11,color:C.mid,fontFamily:"'Barlow',sans-serif",marginTop:2,lineHeight:1.5}}>{item.body}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Enter CTA */}
      <div style={{padding:"0 20px 48px",animation:"fadeUp .6s .2s ease both"}}>
        <div style={{fontSize:11,fontWeight:700,color:C.sub,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1.5,textTransform:"uppercase",marginBottom:14}}>Explore the platform</div>
        <div style={{display:"flex",flexDirection:"column",gap:9}}>
          {roles.map(role=>(
            <button key={role.id} onClick={()=>onEnter(role.id)}
              style={{background:`linear-gradient(135deg,${role.color}14,${role.color}07)`,border:`1px solid ${role.color}35`,borderRadius:14,padding:"14px 18px",cursor:"pointer",display:"flex",alignItems:"center",gap:12,textAlign:"left",transition:"all .15s"}}>
              <div style={{width:40,height:40,borderRadius:10,background:`${role.color}22`,border:`1px solid ${role.color}44`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                <Ic n={role.icon} size={18} color={role.color} sw={1.5}/>
              </div>
              <div style={{flex:1}}>
                <div style={{fontSize:14,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.3}}>{role.label}</div>
                <div style={{fontSize:11,color:role.color,fontFamily:"'Barlow',sans-serif",marginTop:2}}>{role.sub}</div>
              </div>
              <Ic n="arrow" size={16} color={role.color} sw={1.5}/>
            </button>
          ))}
        </div>
        <p style={{fontSize:11,color:"#2A3050",textAlign:"center",fontFamily:"'Barlow',sans-serif",marginTop:20}}>
          Powered by SocialPruf data infrastructure
        </p>
      </div>
    </div>
  );
};


// ─── COLLAB DETAIL SHEET ─────────────────────────────────────────────────────
const CollabDetailSheet = ({ post, onClose }) => {
  const data = ATHLETE_COLLAB_HISTORY[post.handle];
  const [tab, setTab] = useState("detail");
  const aboveAvg = data ? (parseFloat(post.engRate) - parseFloat(data.sportBenchmarkEng)).toFixed(1) : null;

  return (
    <>
      <div onClick={onClose} style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.65)",zIndex:200,backdropFilter:"blur(4px)"}}/>
      <div style={{position:"fixed",bottom:0,left:0,right:0,maxWidth:480,margin:"0 auto",background:"#0D0F18",borderTop:`2px solid ${post.brandColor}55`,borderRadius:"20px 20px 0 0",zIndex:201,maxHeight:"90vh",overflowY:"auto",animation:"slideUp .28s cubic-bezier(0.34,1.1,0.64,1)"}}>
        {/* Handle */}
        <div style={{display:"flex",justifyContent:"center",padding:"12px 0 0"}}>
          <div style={{width:36,height:4,borderRadius:2,background:"rgba(255,255,255,0.15)"}}/>
        </div>
        {/* Post header */}
        <div style={{padding:"14px 20px 0"}}>
          <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:14}}>
            <div style={{width:44,height:44,borderRadius:"50%",background:`linear-gradient(135deg,${post.avatarColor}88,${post.avatarColor}44)`,border:`2px solid ${post.avatarColor}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",flexShrink:0}}>{post.avatar}</div>
            <div style={{flex:1}}>
              <div style={{fontSize:16,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{post.athlete}</div>
              <div style={{fontSize:11,color:C.sub,fontFamily:"'Barlow',sans-serif",marginTop:1}}>{post.sport}</div>
            </div>
            <div style={{width:40,height:40,borderRadius:10,background:post.brandColor,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",flexShrink:0}}>{post.brandLogo}</div>
          </div>
          {/* Tabs */}
          <div style={{display:"flex",gap:0,borderBottom:"1px solid rgba(255,255,255,0.07)",marginBottom:16}}>
            {["detail","history","compare"].map(t=>(
              <button key={t} onClick={()=>setTab(t)} style={{background:"none",border:"none",padding:"8px 16px 11px",fontSize:10,fontWeight:800,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.8,textTransform:"capitalize",color:tab===t?"#FFF":C.sub,borderBottom:tab===t?`2px solid ${post.brandColor}`:"2px solid transparent",cursor:"pointer",marginBottom:"-1px"}}>{t}</button>
            ))}
          </div>
        </div>

        <div style={{padding:"0 20px 40px"}}>
          {/* DETAIL TAB */}
          {tab==="detail" && (
            <div>
              {/* Media placeholder */}
              <div style={{width:"100%",aspectRatio:"16/9",background:`linear-gradient(160deg,${post.grad[0]},${post.grad[1]})`,borderRadius:14,marginBottom:16,display:"flex",alignItems:"center",justifyContent:"center",position:"relative",overflow:"hidden"}}>
                <div style={{position:"absolute",bottom:0,left:0,right:0,padding:"12px 16px",background:"linear-gradient(0deg,rgba(0,0,0,0.8),transparent)"}}>
                  <div style={{fontSize:12,fontWeight:700,color:"rgba(255,255,255,0.8)",fontFamily:"'Barlow',sans-serif"}}>{post.caption}</div>
                </div>
                <div style={{opacity:.12}}><Ic n="link" size={60} color="white" sw={.5}/></div>
                <div style={{position:"absolute",top:10,right:10,background:"rgba(0,0,0,0.5)",borderRadius:6,padding:"3px 8px",display:"flex",alignItems:"center",gap:4}}>
                  <div style={{color:PLC[post.platform],width:11,height:11}}>{PLI[post.platform]}</div>
                  <span style={{fontSize:9,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",fontWeight:700,textTransform:"capitalize"}}>{post.platform}</span>
                </div>
              </div>

              {/* Brand + date */}
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:16}}>
                <div style={{display:"flex",alignItems:"center",gap:8}}>
                  <div style={{width:32,height:32,borderRadius:8,background:post.brandColor,display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{post.brandLogo}</div>
                  <div>
                    <div style={{fontSize:13,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{post.brand}</div>
                    <div style={{fontSize:10,color:C.sub,fontFamily:"'Barlow',sans-serif"}}>Brand Partnership · #ad</div>
                  </div>
                </div>
                <div style={{fontSize:10,color:C.sub,fontFamily:"'Barlow',sans-serif"}}>{post.timeAgo} ago</div>
              </div>

              {/* Performance metrics — Pro gated */}
              <div style={{marginBottom:16}}>
                <div style={{fontSize:10,fontWeight:700,color:C.sub,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1,textTransform:"uppercase",marginBottom:10}}>Post Performance</div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
                  {[
                    {l:"Impressions",v:post.impressions,c:C.cyan,    locked:false},
                    {l:"Eng Rate",   v:post.engRate,    c:C.green,   locked:false},
                    {l:"Likes",      v:post.likes,      c:"#FF4D6A", locked:false},
                    {l:"vs Sport Avg",v:aboveAvg?`${aboveAvg>0?"+":""}${aboveAvg}pts`:"+2.5pts",c:aboveAvg>=0?C.green:"#FF4D6A",locked:false},
                  ].map(s=>(
                    <div key={s.l} style={{background:"rgba(0,0,0,0.3)",borderRadius:10,padding:"11px 12px",position:"relative",overflow:"hidden"}}>
                      <div style={{fontSize:18,fontWeight:900,color:s.c,fontFamily:"'Barlow Condensed',sans-serif"}}>{s.v}</div>
                      <div style={{fontSize:9,color:C.sub,fontFamily:"'Barlow',sans-serif",textTransform:"uppercase",letterSpacing:.6,marginTop:3}}>{s.l}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Athlete quick stats */}
              {data && (
                <div style={{background:`linear-gradient(135deg,${post.avatarColor}12,rgba(255,255,255,0.02))`,border:`1px solid ${post.avatarColor}25`,borderRadius:12,padding:"14px 16px"}}>
                  <div style={{fontSize:10,fontWeight:700,color:C.sub,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1,textTransform:"uppercase",marginBottom:10}}>{post.athlete} · Overview</div>
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8,marginBottom:10}}>
                    {[{l:"Followers",v:data.followers},{l:"Collabs",v:data.totalCollabs},{l:"Avg Eng",v:data.avgEng}].map(s=>(
                      <div key={s.l} style={{textAlign:"center"}}>
                        <div style={{fontSize:14,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{s.v}</div>
                        <div style={{fontSize:8,color:C.sub,fontFamily:"'Barlow',sans-serif",textTransform:"uppercase",letterSpacing:.5,marginTop:2}}>{s.l}</div>
                      </div>
                    ))}
                  </div>
                  <div style={{fontSize:11,color:C.mid,fontFamily:"'Barlow',sans-serif",lineHeight:1.5}}>{data.bio}</div>
                </div>
              )}

              {/* Open on platform CTA */}
              <button style={{width:"100%",background:`linear-gradient(135deg,${post.brandColor},${post.brandColor}88)`,border:"none",borderRadius:12,padding:"13px 0",fontSize:13,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1.2,textTransform:"uppercase",cursor:"pointer",marginTop:16,display:"flex",alignItems:"center",justifyContent:"center",gap:8}}>
                <div style={{color:"white",width:15,height:15}}>{PLI[post.platform]}</div>
                View on {post.platform.charAt(0).toUpperCase()+post.platform.slice(1)}
              </button>
            </div>
          )}

          {/* HISTORY TAB */}
          {tab==="history" && data && (
            <div>
              <div style={{fontSize:11,color:C.sub,fontFamily:"'Barlow',sans-serif",marginBottom:14}}>All brand collabs by {post.athlete} — most recent first</div>
              <div style={{display:"flex",flexDirection:"column",gap:8}}>
                {data.history.map((h,i)=>(
                  <div key={h.id} style={{background:i===0?`${post.avatarColor}12`:C.surface,border:`1px solid ${i===0?post.avatarColor+"30":C.border}`,borderRadius:12,padding:"13px 14px"}}>
                    {i===0&&<div style={{fontSize:9,fontWeight:800,color:post.avatarColor,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1,marginBottom:8}}>THIS POST</div>}
                    <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:8}}>
                      <div style={{width:30,height:30,borderRadius:7,background:h.brandColor,display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",flexShrink:0}}>{h.brandLogo}</div>
                      <div style={{flex:1}}>
                        <div style={{fontSize:12,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{h.brand}</div>
                        <div style={{fontSize:10,color:C.sub,fontFamily:"'Barlow',sans-serif"}}>{h.date} · {h.platform}</div>
                      </div>
                      <div style={{textAlign:"right"}}>
                        <div style={{fontSize:13,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{h.impressions}</div>
                        <div style={{fontSize:10,fontWeight:700,color:C.green,fontFamily:"'Barlow',sans-serif"}}>{h.engRate}</div>
                      </div>
                    </div>
                    <div style={{fontSize:11,color:C.mid,fontFamily:"'Barlow',sans-serif",lineHeight:1.4,fontStyle:"italic"}}>"{h.caption}"</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* COMPARE TAB */}
          {tab==="compare" && data && (
            <div>
              <div style={{fontSize:11,color:C.sub,fontFamily:"'Barlow',sans-serif",marginBottom:14}}>How {post.athlete}'s engagement stacks up against sport average</div>
              {/* Engagement bar comparison */}
              {[
                {label:"This post",    val:parseFloat(post.engRate),   color:post.avatarColor,   max:16},
                {label:"Athlete avg",  val:parseFloat(data.avgEng),    color:C.cyan,             max:16},
                {label:`${post.sport.split("·")[0].trim()} avg`, val:parseFloat(data.sportBenchmarkEng), color:C.sub, max:16},
              ].map((row,i)=>(
                <div key={row.label} style={{marginBottom:14}}>
                  <div style={{display:"flex",justifyContent:"space-between",marginBottom:5}}>
                    <span style={{fontSize:11,color:C.mid,fontFamily:"'Barlow',sans-serif"}}>{row.label}</span>
                    <span style={{fontSize:13,fontWeight:900,color:row.color,fontFamily:"'Barlow Condensed',sans-serif"}}>{row.val}%</span>
                  </div>
                  <div style={{height:8,borderRadius:4,background:"rgba(255,255,255,0.06)",overflow:"hidden"}}>
                    <div style={{height:"100%",width:`${(row.val/row.max)*100}%`,background:row.color,borderRadius:4,transition:"width .6s ease"}}/>
                  </div>
                </div>
              ))}
              {/* Collab frequency chart */}
              <div style={{marginTop:20,background:C.surface,border:`1px solid ${C.border}`,borderRadius:12,padding:"14px 16px"}}>
                <div style={{fontSize:10,fontWeight:700,color:C.sub,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1,textTransform:"uppercase",marginBottom:12}}>Collab Frequency — Last 6 Months</div>
                <div style={{display:"flex",alignItems:"flex-end",gap:6,height:60}}>
                  {[2,3,4,3,5,data.history.length>0?data.history.length:4].map((v,i)=>(
                    <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:4}}>
                      <div style={{width:"100%",background:i===5?post.avatarColor:`${post.avatarColor}44`,borderRadius:"3px 3px 0 0",height:`${(v/6)*52}px`,transition:"height .4s ease"}}/>
                      <span style={{fontSize:8,color:C.sub,fontFamily:"'Barlow',sans-serif"}}>
                        {["Dec","Jan","Feb","Mar","Apr","May"][i]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{marginTop:14,background:`linear-gradient(135deg,rgba(0,217,126,0.08),rgba(0,194,255,0.06))`,border:"1px solid rgba(0,217,126,0.2)",borderRadius:12,padding:"12px 16px"}}>
                <div style={{fontSize:11,fontWeight:700,color:C.green,fontFamily:"'Barlow Condensed',sans-serif",marginBottom:4}}>
                  {parseFloat(post.engRate) > parseFloat(data.sportBenchmarkEng) ? "Above Sport Average" : "Below Sport Average"}
                </div>
                <div style={{fontSize:11,color:C.mid,fontFamily:"'Barlow',sans-serif",lineHeight:1.5}}>
                  {post.athlete}'s engagement rate of {post.engRate} is {Math.abs(parseFloat(post.engRate)-parseFloat(data.sportBenchmarkEng)).toFixed(1)} points {parseFloat(post.engRate)>parseFloat(data.sportBenchmarkEng)?"above":"below"} the {post.sport.split("·")[0].trim()} benchmark of {data.sportBenchmarkEng}.
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

// ─── WATCHLIST SHEET ─────────────────────────────────────────────────────────
const WatchlistSheet = ({ onClose }) => {
  const [,forceUpdate] = useState(0);
  _setWatchlistVersion = ()=>forceUpdate(v=>v+1);
  const watched = POSTS.filter(p=>_watchlist.has(p.handle));

  return (
    <>
      <div onClick={onClose} style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.65)",zIndex:200,backdropFilter:"blur(4px)"}}/>
      <div style={{position:"fixed",bottom:0,left:0,right:0,maxWidth:480,margin:"0 auto",background:"#0D0F18",borderTop:"2px solid rgba(123,47,255,0.4)",borderRadius:"20px 20px 0 0",zIndex:201,maxHeight:"80vh",overflowY:"auto",animation:"slideUp .28s cubic-bezier(0.34,1.1,0.64,1)"}}>
        <div style={{display:"flex",justifyContent:"center",padding:"12px 0 4px"}}><div style={{width:36,height:4,borderRadius:2,background:"rgba(255,255,255,0.15)"}}/></div>
        <div style={{padding:"0 20px 40px"}}>
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:16}}>
            <div>
              <div style={{fontSize:20,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>Watchlist</div>
              <div style={{fontSize:11,color:C.sub,fontFamily:"'Barlow',sans-serif",marginTop:2}}>{_watchlist.size} athlete{_watchlist.size!==1?"s":""} followed</div>
            </div>
            <button onClick={onClose} style={{background:"rgba(255,255,255,0.06)",border:"1px solid rgba(255,255,255,0.1)",borderRadius:8,padding:"6px 12px",fontSize:11,fontWeight:700,color:C.mid,fontFamily:"'Barlow Condensed',sans-serif",cursor:"pointer"}}>Done</button>
          </div>

          {_watchlist.size===0 ? (
            <div style={{textAlign:"center",padding:"40px 20px"}}>
              <div style={{display:"flex",justifyContent:"center",marginBottom:14}}><Ic n="bookmark" size={40} color="#2A3050" sw={1}/></div>
              <div style={{fontSize:15,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",marginBottom:6}}>No athletes followed yet</div>
              <div style={{fontSize:12,color:C.sub,fontFamily:"'Barlow',sans-serif",lineHeight:1.5}}>Tap the bookmark icon on any post to follow that athlete and get updates when they post new collabs.</div>
            </div>
          ) : (
            <div style={{display:"flex",flexDirection:"column",gap:8}}>
              {watched.map(post=>{
                const data = ATHLETE_COLLAB_HISTORY[post.handle];
                return (
                  <div key={post.handle} style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,padding:"14px 16px"}}>
                    <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:12}}>
                      <div style={{width:42,height:42,borderRadius:"50%",background:`linear-gradient(135deg,${post.avatarColor}88,${post.avatarColor}44)`,border:`2px solid ${post.avatarColor}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",flexShrink:0}}>{post.avatar}</div>
                      <div style={{flex:1}}>
                        <div style={{fontSize:15,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{post.athlete}</div>
                        <div style={{fontSize:10,color:C.sub,fontFamily:"'Barlow',sans-serif",marginTop:1}}>{post.sport}</div>
                      </div>
                      <button onClick={()=>{_watchlist.delete(post.handle);_setWatchlistVersion();}} style={{background:"none",border:"none",cursor:"pointer",padding:0}}>
                        <Ic n="x" size={14} color="#3A4060" sw={2}/>
                      </button>
                    </div>
                    {data && (
                      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:7}}>
                        {[{l:"Collabs",v:data.totalCollabs},{l:"Total Impr",v:data.totalImpressions},{l:"Avg Eng",v:data.avgEng}].map(s=>(
                          <div key={s.l} style={{background:"rgba(0,0,0,0.3)",borderRadius:7,padding:"7px 6px",textAlign:"center"}}>
                            <div style={{fontSize:13,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{s.v}</div>
                            <div style={{fontSize:8,color:C.sub,fontFamily:"'Barlow',sans-serif",textTransform:"uppercase",letterSpacing:.5,marginTop:1}}>{s.l}</div>
                          </div>
                        ))}
                      </div>
                    )}
                    <div style={{marginTop:10,display:"flex",alignItems:"center",gap:6}}>
                      <div style={{width:6,height:6,borderRadius:"50%",background:"#00D97E",boxShadow:"0 0 6px #00D97E"}}/>
                      <span style={{fontSize:10,color:"#00D97E",fontFamily:"'Barlow',sans-serif"}}>Latest: {post.brand} collab · {post.timeAgo}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

// ─── FEED PAGE ────────────────────────────────────────────────────────────────
const FeedPage = () => {
  const [filter,setFilter]=useState("All");
  const [detail,setDetail]=useState(null);
  const [watchlistOpen,setWatchlistOpen]=useState(false);
  const [,forceWL]=useState(0);
  _setWatchlistVersion = ()=>forceWL(v=>v+1);
  const filters=["All","Football","Gymnastics","Motorsports","Basketball"];
  const [liked,setLiked]=useState({});
  const filtered=filter==="All"?POSTS:POSTS.filter(p=>p.sport.includes(filter));
  return (
    <div>
      <div style={{padding:"14px 16px 0",background:"rgba(7,9,15,0.97)",position:"sticky",top:0,zIndex:50,backdropFilter:"blur(20px)",borderBottom:"1px solid rgba(255,255,255,0.05)"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
          <div style={{display:"flex",alignItems:"center",gap:9}}><Bolt size={28}/><Wordmark h={17}/></div>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <div style={{display:"flex",alignItems:"center",gap:5}}>
              <div style={{width:6,height:6,borderRadius:"50%",background:"#00D97E",boxShadow:"0 0 6px #00D97E",animation:"pulse 2s infinite"}}/>
              <span style={{fontSize:9,color:"#00D97E",fontWeight:700,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1}}>LIVE</span>
            </div>
            <button onClick={()=>setWatchlistOpen(true)} style={{background:"none",border:"none",cursor:"pointer",padding:0,position:"relative"}}>
              <Ic n="bookmark" size={18} color={_watchlist.size>0?"#A78BFF":C.sub} sw={1.5}/>
              {_watchlist.size>0&&<div style={{position:"absolute",top:-3,right:-3,width:12,height:12,borderRadius:"50%",background:"#7B2FFF",display:"flex",alignItems:"center",justifyContent:"center",fontSize:7,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{_watchlist.size}</div>}
            </button>
            <ProfileAvatar/>
          </div>
        </div>
        <div style={{display:"flex",gap:8,paddingBottom:12,overflowX:"auto",scrollbarWidth:"none"}}>
          {filters.map(f=>(
            <button key={f} onClick={()=>setFilter(f)} style={{background:filter===f?"linear-gradient(135deg,rgba(123,47,255,0.25),rgba(255,77,0,0.15))":"rgba(255,255,255,0.05)",border:`1px solid ${filter===f?"rgba(123,47,255,0.5)":"rgba(255,255,255,0.07)"}`,borderRadius:20,padding:"5px 14px",fontSize:10,fontWeight:700,color:filter===f?"#A78BFF":C.sub,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.8,cursor:"pointer",whiteSpace:"nowrap",textTransform:"uppercase"}}>
              {f}
            </button>
          ))}
        </div>
      </div>
      <div style={{paddingBottom:90}}>
        {filtered.map(post=>(
          <div key={post.id} style={{background:"#111318",marginBottom:2,overflow:"hidden"}}>
            {/* Athlete header */}
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"11px 14px 10px"}}>
              <div style={{display:"flex",alignItems:"center",gap:10}}>
                <div style={{position:"relative"}}>
                  <div style={{width:38,height:38,borderRadius:"50%",background:`linear-gradient(135deg,${post.avatarColor}88,${post.avatarColor}44)`,border:`2px solid ${post.avatarColor}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{post.avatar}</div>
                  <div style={{position:"absolute",bottom:-1,right:-1,width:16,height:16,borderRadius:"50%",background:post.platform==="tiktok"?"#111":PLC[post.platform],border:"1.5px solid #111318",display:"flex",alignItems:"center",justifyContent:"center",color:PLC[post.platform]}}>
                    {PLI[post.platform]}
                  </div>
                </div>
                <div>
                  <div style={{fontSize:13,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{post.athlete}</div>
                  <div style={{fontSize:10,color:C.sub,fontFamily:"'Barlow',sans-serif",marginTop:1}}>{post.sport}</div>
                </div>
              </div>
              <Ic n="more" size={18} color="#3A4060" sw={1.5}/>
            </div>
            {/* Media — tap to open detail */}
            <div onClick={()=>setDetail(post)} style={{width:"100%",aspectRatio:"1/1",background:`linear-gradient(160deg,${post.grad[0]} 0%,${post.grad[1]} 100%)`,position:"relative",display:"flex",flexDirection:"column",justifyContent:"space-between",cursor:"pointer"}}>
              {post.tag&&(
                <div style={{padding:"12px 14px"}}>
                  <div style={{display:"inline-flex",alignItems:"center",gap:5,background:`${post.tagColor}22`,border:`1px solid ${post.tagColor}44`,backdropFilter:"blur(8px)",borderRadius:6,padding:"3px 10px",fontSize:9,fontWeight:800,color:post.tagColor,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1}}>
                    <Ic n="zap" size={9} color={post.tagColor} sw={2}/>{post.tag}
                  </div>
                </div>
              )}
              <div style={{flex:1,display:"flex",alignItems:"center",justifyContent:"center",opacity:.15}}>
                <Ic n="link" size={90} color="white" sw={.6}/>
              </div>
              {/* Brand hero */}
              <div style={{padding:"14px 14px 16px",background:"linear-gradient(0deg,rgba(0,0,0,0.88) 0%,transparent 100%)"}}>
                <div style={{display:"flex",alignItems:"center",gap:10}}>
                  <div style={{width:40,height:40,borderRadius:10,background:post.brandColor,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",boxShadow:`0 4px 16px ${post.brandColor}55`,flexShrink:0}}>{post.brandLogo}</div>
                  <div style={{flex:1}}>
                    <div style={{fontSize:16,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.5}}>{post.brand}</div>
                    <div style={{fontSize:10,color:"rgba(255,255,255,0.5)",fontFamily:"'Barlow',sans-serif"}}>Brand Partnership · #ad</div>
                  </div>
                  <div style={{background:`${post.brandColor}22`,border:`1px solid ${post.brandColor}44`,borderRadius:6,padding:"4px 10px",fontSize:10,fontWeight:700,color:post.brandColor,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.5,flexShrink:0}}>VIEW →</div>
                </div>
              </div>
            </div>
            {/* Actions */}
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"10px 14px 6px"}}>
              <div style={{display:"flex",gap:16,alignItems:"center"}}>
                <button onClick={()=>setLiked(l=>({...l,[post.id]:!l[post.id]}))} style={{background:"none",border:"none",cursor:"pointer",padding:0}}>
                  <Ic n="heart" size={21} color={liked[post.id]?"#FF4D6A":C.mid} sw={liked[post.id]?2:1.5}/>
                </button>
                <Ic n="chat" size={20} color={C.mid} sw={1.5}/>
                <Ic n="share" size={20} color={C.mid} sw={1.5}/>
              </div>
              <Ic n="bookmark" size={20} color={C.mid} sw={1.5}/>
            </div>
            <div style={{padding:"0 14px 5px"}}><span style={{fontSize:12,fontWeight:700,color:"#FFF",fontFamily:"'Barlow',sans-serif"}}>{post.likes} likes</span></div>
            <div style={{padding:"0 14px 8px"}}>
              <span style={{fontSize:12,fontWeight:700,color:"#FFF",fontFamily:"'Barlow',sans-serif"}}>{post.handle} </span>
              <span style={{fontSize:12,color:C.mid,fontFamily:"'Barlow',sans-serif"}}>{post.caption}</span>
            </div>
            {/* Metrics strip */}
            <div style={{display:"flex",margin:"2px 14px 10px",background:"rgba(255,255,255,0.03)",borderRadius:8,overflow:"hidden",border:"1px solid rgba(255,255,255,0.05)"}}>
              {[{l:"IMPRESSIONS",v:post.impressions,locked:true},{l:"ENG RATE",v:post.engRate,locked:true},{l:"PLATFORM",v:post.platform.charAt(0).toUpperCase()+post.platform.slice(1),locked:false}].map((s,i)=>(
                <div key={s.l} style={{flex:1,padding:"8px 8px",textAlign:"center",borderRight:i<2?"1px solid rgba(255,255,255,0.05)":"none",position:"relative"}}>
                  {s.locked?(
                    <>
                      <div style={{fontSize:12,fontWeight:800,color:"rgba(255,255,255,0.12)",fontFamily:"'Barlow Condensed',sans-serif",filter:"blur(4px)",userSelect:"none"}}>{s.v}</div>
                      <div style={{fontSize:8,color:"#2A3050",fontFamily:"'Barlow',sans-serif",fontWeight:600,textTransform:"uppercase",letterSpacing:.7,marginTop:1}}>{s.l}</div>
                      <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center"}}><Ic n="lock" size={11} color="#3A4060" sw={1.8}/></div>
                    </>
                  ):(
                    <>
                      <div style={{fontSize:12,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{s.v}</div>
                      <div style={{fontSize:8,color:"#3A4060",fontFamily:"'Barlow',sans-serif",fontWeight:600,textTransform:"uppercase",letterSpacing:.7,marginTop:1}}>{s.l}</div>
                    </>
                  )}
                </div>
              ))}
            </div>
            <div style={{padding:"0 14px 12px"}}><span style={{fontSize:10,color:"#3A4060",fontFamily:"'Barlow',sans-serif",textTransform:"uppercase",letterSpacing:.8}}>{post.timeAgo} ago</span></div>
          </div>
        ))}
        {/* Upgrade prompt */}
        <div style={{margin:"10px 16px 16px",background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,padding:"16px 18px",display:"flex",alignItems:"center",justifyContent:"space-between",gap:12}}>
          <div style={{flex:1}}>
            <div style={{fontSize:13,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",marginBottom:3}}>Unlock Performance Data</div>
            <div style={{fontSize:11,color:C.sub,fontFamily:"'Barlow',sans-serif",lineHeight:1.4}}>See impressions, engagement rates, and full analytics on every collab.</div>
          </div>
          <div style={{background:"linear-gradient(135deg,#7B2FFF,#FF4D00)",borderRadius:9,padding:"9px 14px",fontSize:11,fontWeight:800,color:"#fff",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1,textTransform:"uppercase",cursor:"pointer",flexShrink:0,whiteSpace:"nowrap"}}>Go Pro</div>
        </div>
      </div>
      {detail && <CollabDetailSheet post={detail} onClose={()=>setDetail(null)}/>}
      {watchlistOpen && <WatchlistSheet onClose={()=>setWatchlistOpen(false)}/>}
    </div>
  );
};

// ─── HIGHLIGHTS PAGE ──────────────────────────────────────────────────────────
const HighlightsPage = () => {
  const [tab,setTab]=useState("This Month");
  return (
    <div>
      <div style={{padding:"16px 16px 0",background:"rgba(7,9,15,0.97)",position:"sticky",top:0,zIndex:50,backdropFilter:"blur(20px)",borderBottom:"1px solid rgba(255,255,255,0.06)"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
          <div style={{display:"flex",alignItems:"center",gap:9}}><Bolt size={28}/><Wordmark h={17}/></div>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <div style={{background:"linear-gradient(135deg,rgba(123,47,255,0.2),rgba(255,77,0,0.12))",border:"1px solid rgba(123,47,255,0.3)",borderRadius:8,padding:"5px 13px",fontSize:11,fontWeight:800,color:"#A78BFF",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1,cursor:"pointer"}}>UPGRADE →</div>
            <ProfileAvatar/>
          </div>
        </div>
        <div style={{fontSize:22,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.5,marginBottom:4}}>HIGHLIGHTS</div>
        <div style={{display:"flex",gap:0,marginBottom:0}}>
          {["This Month","Last 90 Days","All Time"].map(t=>(
            <button key={t} onClick={()=>setTab(t)} style={{background:"none",border:"none",padding:"8px 14px 12px",fontSize:10,fontWeight:800,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.8,textTransform:"uppercase",color:tab===t?"#FFF":C.sub,borderBottom:tab===t?"2px solid #FFB800":"2px solid transparent",cursor:"pointer"}}>{t}</button>
          ))}
        </div>
      </div>
      <div style={{padding:"16px 14px 100px"}}>
        {/* Stat cards */}
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8,marginBottom:22}}>
          {[{l:"Collabs",v:"1,468",i:"link"},{l:"Impressions",v:"1.2B",i:"eye"},{l:"Avg Eng",v:"7.9%",i:"zap"}].map(s=>(
            <div key={s.l} style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:12,padding:"12px 8px",textAlign:"center"}}>
              <div style={{display:"flex",justifyContent:"center",marginBottom:5}}><Ic n={s.i} size={14} color={C.mid} sw={1.5}/></div>
              <div style={{fontSize:17,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{s.v}</div>
              <div style={{fontSize:8,color:C.sub,fontFamily:"'Barlow',sans-serif",textTransform:"uppercase",letterSpacing:.6,marginTop:2}}>{s.l}</div>
            </div>
          ))}
        </div>
        {/* Platform breakdown */}
        <div style={{marginBottom:22}}>
          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:12}}>
            <div style={{width:3,height:18,background:C.cyan,borderRadius:2}}/>
            <span style={{fontSize:16,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.8,textTransform:"uppercase"}}>Platform Breakdown</span>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
            {[{p:"YouTube",c:"#FF0000",pct:"45.9%",collabs:312},{p:"Instagram",c:"#E1306C",pct:"31.1%",collabs:541},{p:"TikTok",c:"#FFF",pct:"23.0%",collabs:428},{p:"Twitter/X",c:"#1DA1F2",pct:"—",collabs:187}].map(p=>(
              <div key={p.p} style={{background:C.surface,border:`1px solid ${p.c}22`,borderRadius:12,padding:13,position:"relative",overflow:"hidden"}}>
                <div style={{position:"absolute",top:0,left:0,right:0,height:2,background:`linear-gradient(90deg,${p.c}88,transparent)`}}/>
                <div style={{fontSize:12,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",marginBottom:6}}>{p.p}</div>
                <div style={{fontSize:19,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{p.pct}</div>
                <div style={{fontSize:9,color:p.c,fontFamily:"'Barlow',sans-serif",marginTop:4}}>{p.collabs} collabs</div>
              </div>
            ))}
          </div>
        </div>
        {/* Athlete leaderboard */}
        <div style={{marginBottom:22}}>
          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:12}}>
            <div style={{width:3,height:18,background:C.orange,borderRadius:2}}/>
            <span style={{fontSize:16,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.8,textTransform:"uppercase"}}>Top Athletes</span>
          </div>
          <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,overflow:"hidden",padding:6}}>
            {ATHLETES_LB.map((a,i)=>(
              <div key={a.rank} style={{display:"flex",alignItems:"center",gap:10,padding:"11px 12px",background:i%2===0?"rgba(255,255,255,0.015)":"transparent",borderRadius:8,position:"relative"}}>
                {a.locked&&<ProBlur/>}
                <div style={{width:24,height:24,borderRadius:5,background:{1:"#FFB80020",2:"#C0C0C020",3:"#CD7F3220"}[a.rank]||"rgba(255,255,255,0.04)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:900,color:{1:"#FFB800",2:"#C0C0C0",3:"#CD7F32"}[a.rank]||C.sub,fontFamily:"'Barlow Condensed',sans-serif",flexShrink:0}}>{a.rank}</div>
                <div style={{width:34,height:34,borderRadius:"50%",background:`linear-gradient(135deg,${a.color}44,${a.color}22)`,border:`1.5px solid ${a.color}55`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",flexShrink:0}}>{a.avatar}</div>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{display:"flex",alignItems:"center",gap:5}}>
                    <span style={{fontSize:13,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{a.name}</span>
                    {a.trending&&<Ic n="fire" size={11} color="#FF4D00" sw={1.5}/>}
                  </div>
                  <div style={{fontSize:10,color:C.sub,fontFamily:"'Barlow',sans-serif",marginTop:1}}>{a.sport} · {a.collabs} collabs</div>
                </div>
                <div style={{textAlign:"right",flexShrink:0}}>
                  <div style={{fontSize:13,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{a.impressions}</div>
                  <div style={{fontSize:10,fontWeight:700,color:a.change.startsWith("+")?"#00D97E":"#FF4D6A",fontFamily:"'Barlow',sans-serif"}}>{a.change}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* Brand leaderboard */}
        <div style={{marginBottom:22}}>
          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:12}}>
            <div style={{width:3,height:18,background:C.purple,borderRadius:2}}/>
            <span style={{fontSize:16,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.8,textTransform:"uppercase"}}>Top Brands</span>
          </div>
          <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,overflow:"hidden",padding:6}}>
            {BRANDS_LB.map((b,i)=>(
              <div key={b.rank} style={{display:"flex",alignItems:"center",gap:10,padding:"11px 12px",background:i%2===0?"rgba(255,255,255,0.015)":"transparent",borderRadius:8,position:"relative"}}>
                {b.locked&&<ProBlur/>}
                <div style={{width:24,height:24,borderRadius:5,background:{1:"#FFB80020",2:"#C0C0C020",3:"#CD7F3220"}[b.rank]||"rgba(255,255,255,0.04)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:900,color:{1:"#FFB800",2:"#C0C0C0",3:"#CD7F32"}[b.rank]||C.sub,fontFamily:"'Barlow Condensed',sans-serif",flexShrink:0}}>{b.rank}</div>
                <div style={{width:34,height:34,borderRadius:8,background:b.color,display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,fontWeight:900,color:b.colorAlt||"#FFF",fontFamily:"'Barlow Condensed',sans-serif",flexShrink:0}}>{b.logo}</div>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{display:"flex",alignItems:"center",gap:5}}>
                    <span style={{fontSize:13,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{b.name}</span>
                    {b.trending&&<Ic n="up" size={11} color="#00D97E" sw={2}/>}
                  </div>
                  <div style={{fontSize:10,color:C.sub,fontFamily:"'Barlow',sans-serif",marginTop:1}}>{b.collabs} collabs</div>
                </div>
                <div style={{textAlign:"right",flexShrink:0}}>
                  <div style={{fontSize:13,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{b.impressions}</div>
                  <div style={{fontSize:10,fontWeight:700,color:b.change.startsWith("+")?"#00D97E":"#FF4D6A",fontFamily:"'Barlow',sans-serif"}}>{b.change}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── RISING ATHLETES ───────────────────────────────────────────── */}
        <div style={{marginBottom:22}}>
          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:6}}>
            <div style={{width:3,height:18,background:"#00D97E",borderRadius:2}}/>
            <span style={{fontSize:16,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.8,textTransform:"uppercase"}}>Rising Athletes</span>
          </div>
          <div style={{fontSize:11,color:C.sub,fontFamily:"'Barlow',sans-serif",marginBottom:12}}>Engagement outpacing follower count — the metric brands actually care about</div>
          <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,overflow:"hidden",padding:6}}>
            {RISING_ATHLETES.map((a,i)=>(
              <div key={a.name} style={{display:"flex",alignItems:"center",gap:10,padding:"12px 12px",background:i%2===0?"rgba(255,255,255,0.015)":"transparent",borderRadius:8,position:"relative"}}>
                {a.locked&&<ProBlur/>}
                {/* Avatar */}
                <div style={{width:36,height:36,borderRadius:"50%",background:`linear-gradient(135deg,${a.color}55,${a.color}22)`,border:`1.5px solid ${a.color}55`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",flexShrink:0}}>{a.avatar}</div>
                {/* Info */}
                <div style={{flex:1,minWidth:0}}>
                  <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:2}}>
                    <span style={{fontSize:13,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{a.name}</span>
                    <div style={{background:a.badge==="Breakout"?"rgba(0,217,126,0.15)":"rgba(255,184,0,0.15)",border:`1px solid ${a.badge==="Breakout"?"rgba(0,217,126,0.3)":"rgba(255,184,0,0.3)"}`,borderRadius:4,padding:"1px 6px"}}>
                      <span style={{fontSize:8,fontWeight:800,color:a.badge==="Breakout"?C.green:C.gold,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.8}}>{a.badge.toUpperCase()}</span>
                    </div>
                  </div>
                  <div style={{fontSize:10,color:C.sub,fontFamily:"'Barlow',sans-serif"}}>{a.sport} · {a.school} · {a.followers} followers</div>
                  {/* Mini sparkline */}
                  <div style={{marginTop:6,height:20,position:"relative"}}>
                    <svg width="100%" height="20" viewBox="0 0 120 20" preserveAspectRatio="none">
                      <polyline
                        points={a.trend.map((v,j)=>`${j*(120/5)},${20-((v/16)*18)}`).join(" ")}
                        fill="none" stroke={a.color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
                      />
                      <circle cx={120} cy={20-((a.trend[5]/16)*18)} r="2.5" fill={a.color}/>
                    </svg>
                  </div>
                </div>
                {/* Stats */}
                <div style={{textAlign:"right",flexShrink:0}}>
                  <div style={{fontSize:15,fontWeight:900,color:C.green,fontFamily:"'Barlow Condensed',sans-serif"}}>{a.engRate}</div>
                  <div style={{fontSize:9,color:C.sub,fontFamily:"'Barlow',sans-serif"}}>eng rate</div>
                  <div style={{fontSize:10,fontWeight:700,color:C.green,fontFamily:"'Barlow',sans-serif",marginTop:2}}>{a.engVsAvg} vs avg</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── SPORT BENCHMARKS ──────────────────────────────────────────── */}
        <div style={{marginBottom:22}}>
          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:6}}>
            <div style={{width:3,height:18,background:C.cyan,borderRadius:2}}/>
            <span style={{fontSize:16,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.8,textTransform:"uppercase"}}>Sport Benchmarks</span>
          </div>
          <div style={{fontSize:11,color:C.sub,fontFamily:"'Barlow',sans-serif",marginBottom:12}}>Average engagement and impressions per collab by sport — know where you stand</div>
          <div style={{display:"flex",flexDirection:"column",gap:8}}>
            {SPORT_BENCHMARKS.map((s,i)=>{
              const barW = (parseFloat(s.avgEng)/14)*100;
              return (
                <div key={s.sport} style={{background:C.surface,border:`1px solid ${s.color}25`,borderRadius:12,padding:"13px 16px",position:"relative",overflow:"hidden"}}>
                  {s.locked&&<ProBlur/>}
                  <div style={{position:"absolute",top:0,left:0,right:0,height:2,background:`linear-gradient(90deg,${s.color},transparent)`}}/>
                  <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10}}>
                    <div>
                      <div style={{fontSize:14,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{s.sport}</div>
                      <div style={{fontSize:10,color:C.sub,fontFamily:"'Barlow',sans-serif",marginTop:1}}>{s.athletes.toLocaleString()} athletes · Top brand: {s.topBrand}</div>
                    </div>
                    <div style={{textAlign:"right"}}>
                      <div style={{fontSize:9,color:C.sub,fontFamily:"'Barlow',sans-serif",textTransform:"uppercase",letterSpacing:.6}}>avg impressions</div>
                      <div style={{fontSize:14,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{s.avgImpr}</div>
                    </div>
                  </div>
                  {/* Engagement bar */}
                  <div style={{display:"flex",alignItems:"center",gap:10}}>
                    <div style={{flex:1,height:6,borderRadius:3,background:"rgba(255,255,255,0.06)",overflow:"hidden"}}>
                      <div style={{height:"100%",width:`${barW}%`,background:s.color,borderRadius:3,transition:"width .6s ease"}}/>
                    </div>
                    <div style={{flexShrink:0,display:"flex",alignItems:"center",gap:6}}>
                      <span style={{fontSize:14,fontWeight:900,color:s.color,fontFamily:"'Barlow Condensed',sans-serif"}}>{s.avgEng}</span>
                      <span style={{fontSize:10,fontWeight:700,color:s.change.startsWith("+")?"#00D97E":"#FF4D6A",fontFamily:"'Barlow',sans-serif"}}>{s.change}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── CONFERENCE RANKINGS ───────────────────────────────────────── */}
        <div style={{marginBottom:22}}>
          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:6}}>
            <div style={{width:3,height:18,background:C.gold,borderRadius:2}}/>
            <span style={{fontSize:16,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.8,textTransform:"uppercase"}}>Conference Rankings</span>
          </div>
          <div style={{fontSize:11,color:C.sub,fontFamily:"'Barlow',sans-serif",marginBottom:12}}>Which conferences are producing the most brand partnership activity</div>
          <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,overflow:"hidden",padding:6}}>
            {CONFERENCE_RANKINGS.map((c,i)=>(
              <div key={c.conf} style={{display:"flex",alignItems:"center",gap:10,padding:"12px 14px",background:i%2===0?"rgba(255,255,255,0.015)":"transparent",borderRadius:8,position:"relative"}}>
                {c.locked&&<ProBlur/>}
                {/* Rank */}
                <div style={{width:24,height:24,borderRadius:5,background:{1:"#FFB80020",2:"#C0C0C020",3:"#CD7F3220"}[c.rank]||"rgba(255,255,255,0.04)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:900,color:{1:"#FFB800",2:"#C0C0C0",3:"#CD7F32"}[c.rank]||C.sub,fontFamily:"'Barlow Condensed',sans-serif",flexShrink:0}}>{c.rank}</div>
                {/* Conf badge */}
                <div style={{width:46,height:46,borderRadius:10,background:`${c.color}22`,border:`1.5px solid ${c.color}44`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                  <span style={{fontSize:11,fontWeight:900,color:c.color,fontFamily:"'Barlow Condensed',sans-serif",textAlign:"center",lineHeight:1.1}}>{c.conf}</span>
                </div>
                {/* Info */}
                <div style={{flex:1,minWidth:0}}>
                  <div style={{fontSize:13,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",marginBottom:2}}>{c.conf} Conference</div>
                  <div style={{fontSize:10,color:C.sub,fontFamily:"'Barlow',sans-serif"}}>{c.topSchool} leads · {c.topSport}</div>
                  {/* Mini impression bar */}
                  <div style={{marginTop:5,height:3,borderRadius:2,background:"rgba(255,255,255,0.06)",overflow:"hidden"}}>
                    <div style={{height:"100%",width:`${(parseFloat(c.impressions)/900)*100}%`,background:`linear-gradient(90deg,${c.color},${c.color}88)`,borderRadius:2}}/>
                  </div>
                </div>
                {/* Stats */}
                <div style={{textAlign:"right",flexShrink:0}}>
                  <div style={{fontSize:13,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{c.impressions}</div>
                  <div style={{fontSize:9,color:C.sub,fontFamily:"'Barlow',sans-serif",marginTop:1}}>{c.collabs.toLocaleString()} collabs</div>
                  <div style={{fontSize:10,fontWeight:700,color:c.change.startsWith("+")?"#00D97E":"#FF4D6A",fontFamily:"'Barlow',sans-serif",marginTop:2}}>{c.change}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

// ─── SEARCH PAGE ──────────────────────────────────────────────────────────────
const SearchPage = () => {
  const [q,setQ]=useState("");
  const [team,setTeam]=useState(null);
  const filtered=TEAMS.filter(t=>!q||t.name.toLowerCase().includes(q.toLowerCase())||t.sport.toLowerCase().includes(q.toLowerCase()));
  const roster={
    "oregon":[ {name:"Alyssa Nix",pos:"C",yr:"Sr",av:"AN",impressions:"8.4M",collabs:6,change:"+28%",trending:true},{name:"Terra McGowan",pos:"P",yr:"Jr",av:"TM",impressions:"5.1M",collabs:4,change:"+11%",trending:false},{name:"Hailey Decker",pos:"SS",yr:"Sr",av:"HD",impressions:"4.8M",collabs:5,change:"+6%",trending:false},{name:"Jenna Doyle",pos:"1B",yr:"So",av:"JD",impressions:"3.9M",collabs:3,change:"-2%",trending:false,locked:true} ],
    "alabama":[ {name:"Bryce Young",pos:"QB",yr:"Sr",av:"BY",impressions:"31.2M",collabs:3,change:"+9%",trending:true},{name:"Will Anderson Jr.",pos:"DE",yr:"Jr",av:"WA",impressions:"18.4M",collabs:4,change:"+14%",trending:true},{name:"Jahmyr Gibbs",pos:"RB",yr:"Jr",av:"JG",impressions:"12.1M",collabs:2,change:"+7%",trending:false},{name:"Jalen Milroe",pos:"QB",yr:"So",av:"JM",impressions:"9.8M",collabs:3,change:"+22%",trending:true,locked:true} ],
    "lsu":[ {name:"Livvy Dunne",pos:"All-Around",yr:"Jr",av:"LD",impressions:"48.1M",collabs:6,change:"+31%",trending:true},{name:"Haleigh Bryant",pos:"All-Around",yr:"Sr",av:"HB",impressions:"14.2M",collabs:3,change:"+8%",trending:false},{name:"KJ Johnson",pos:"Floor",yr:"Jr",av:"KJ",impressions:"8.7M",collabs:2,change:"+18%",trending:true,locked:true} ],
    "uconn":[ {name:"Paige Bueckers",pos:"G",yr:"Jr",av:"PB",impressions:"22.7M",collabs:5,change:"-4%",trending:false},{name:"Aaliyah Edwards",pos:"F",yr:"Sr",av:"AE",impressions:"9.4M",collabs:3,change:"+12%",trending:true},{name:"Ice Brady",pos:"G",yr:"Fr",av:"IB",impressions:"7.2M",collabs:4,change:"+54%",trending:true,locked:true} ],
  };
  return (
    <div>
      <div style={{padding:"16px 16px 0",background:"rgba(7,9,15,0.97)",position:"sticky",top:0,zIndex:50,backdropFilter:"blur(20px)",borderBottom:"1px solid rgba(255,255,255,0.06)"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
          <div style={{display:"flex",alignItems:"center",gap:9}}><Bolt size={28}/><Wordmark h={17}/></div>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <div style={{background:"linear-gradient(135deg,rgba(123,47,255,0.2),rgba(255,77,0,0.12))",border:"1px solid rgba(123,47,255,0.3)",borderRadius:8,padding:"5px 13px",fontSize:11,fontWeight:800,color:"#A78BFF",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1,cursor:"pointer"}}>UPGRADE →</div>
            <ProfileAvatar/>
          </div>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:8,background:C.surface,border:"1px solid rgba(255,255,255,0.1)",borderRadius:12,padding:"10px 14px",marginBottom:13}}>
          <Ic n="search" size={14} color={C.sub} sw={1.5}/>
          <input value={q} onChange={e=>{setQ(e.target.value);setTeam(null);}} placeholder="Search teams, athletes, sports..." style={{background:"none",border:"none",flex:1,fontSize:13,color:"#FFF",fontFamily:"'Barlow',sans-serif",outline:"none"}}/>
          {q&&<button onClick={()=>setQ("")} style={{background:"none",border:"none",cursor:"pointer",display:"flex"}}><Ic n="x" size={12} color={C.sub} sw={2}/></button>}
        </div>
      </div>
      <div style={{padding:"14px 14px 100px"}}>
        {team?(
          <div>
            <button onClick={()=>setTeam(null)} style={{background:"none",border:"none",cursor:"pointer",display:"flex",alignItems:"center",gap:6,padding:"0 0 14px",color:C.sub,fontFamily:"'Barlow Condensed',sans-serif",fontSize:11,fontWeight:700,letterSpacing:.8,textTransform:"uppercase"}}>← Back to Search</button>
            <div style={{background:`linear-gradient(135deg,${team.color}18,rgba(255,255,255,0.02))`,border:`1px solid ${team.color}30`,borderRadius:16,padding:18,marginBottom:18,position:"relative",overflow:"hidden"}}>
              <div style={{position:"absolute",top:0,left:0,right:0,height:3,background:`linear-gradient(90deg,${team.color},${team.accent}55)`}}/>
              <div style={{display:"flex",alignItems:"center",gap:11,marginBottom:12}}>
                <div style={{width:48,height:48,borderRadius:10,background:team.color,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,fontWeight:900,color:team.accent,fontFamily:"'Barlow Condensed',sans-serif"}}>{team.logo}</div>
                <div>
                  <div style={{fontSize:18,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{team.name}</div>
                  <div style={{fontSize:10,color:C.sub,marginTop:2,fontFamily:"'Barlow',sans-serif"}}>{team.conference} · {team.active}/{team.total} athletes active</div>
                </div>
              </div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:7}}>
                {[{l:"Collabs",v:team.collabs},{l:"Impressions",v:team.impressions},{l:"Avg Eng",v:team.eng}].map(s=><StatBox key={s.l} label={s.l} value={s.v}/>)}
              </div>
            </div>
            <div style={{fontSize:11,fontWeight:700,color:C.sub,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1,textTransform:"uppercase",marginBottom:10}}>Roster</div>
            <div style={{display:"flex",flexDirection:"column",gap:7}}>
              {(roster[team.id]||[]).map(a=>(
                <div key={a.name} style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:12,padding:13,position:"relative",overflow:"hidden"}}>
                  {a.locked&&<ProBlur/>}
                  <div style={{display:"flex",alignItems:"center",gap:9}}>
                    <div style={{width:38,height:38,borderRadius:"50%",background:`linear-gradient(135deg,${team.color}55,${team.color}22)`,border:`1.5px solid ${team.color}55`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",flexShrink:0}}>{a.av}</div>
                    <div style={{flex:1}}>
                      <div style={{display:"flex",alignItems:"center",gap:5}}>
                        <span style={{fontSize:13,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{a.name}</span>
                        {a.trending&&<Ic n="fire" size={11} color="#FF4D00" sw={1.5}/>}
                      </div>
                      <div style={{fontSize:10,color:C.sub,fontFamily:"'Barlow',sans-serif",marginTop:1}}>{a.pos} · {a.yr}</div>
                    </div>
                    <div style={{textAlign:"right"}}>
                      <div style={{fontSize:13,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{a.impressions}</div>
                      <div style={{fontSize:10,fontWeight:700,color:a.change.startsWith("+")?"#00D97E":"#FF4D6A",fontFamily:"'Barlow',sans-serif"}}>{a.change}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ):(
          <div>
            {!q&&<div style={{fontSize:10,fontWeight:700,color:C.sub,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1,textTransform:"uppercase",marginBottom:10}}>Featured Programs</div>}
            <div style={{display:"flex",flexDirection:"column",gap:9}}>
              {filtered.map(t=>(
                <div key={t.id} onClick={()=>setTeam(t)} style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,padding:15,cursor:"pointer",position:"relative",overflow:"hidden"}}>
                  <div style={{position:"absolute",top:0,left:0,right:0,height:2,background:`linear-gradient(90deg,${t.color},${t.accent}44)`}}/>
                  <div style={{display:"flex",alignItems:"center",gap:11,marginBottom:12}}>
                    <div style={{width:44,height:44,borderRadius:9,background:t.color,display:"flex",alignItems:"center",justifyContent:"center",fontSize:17,fontWeight:900,color:t.accent,fontFamily:"'Barlow Condensed',sans-serif",flexShrink:0}}>{t.logo}</div>
                    <div>
                      <div style={{fontSize:14,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{t.name}</div>
                      <div style={{fontSize:10,color:C.sub,marginTop:2,fontFamily:"'Barlow',sans-serif"}}>{t.conference} · {t.sport}</div>
                    </div>
                  </div>
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:7}}>
                    {[{l:"Collabs",v:t.collabs},{l:"Impressions",v:t.impressions},{l:"Avg Eng",v:t.eng}].map(s=><StatBox key={s.l} label={s.l} value={s.v}/>)}
                  </div>
                  <div style={{marginTop:11,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                    <span style={{fontSize:9,color:C.sub,fontFamily:"'Barlow',sans-serif"}}>{t.active} of {t.total} athletes with active collabs</span>
                    <span style={{fontSize:10,fontWeight:800,color:C.cyan,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.8}}>VIEW ROSTER →</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ─── BRANDS PAGE ──────────────────────────────────────────────────────────────
const BrandsPage = () => {
  const [mode,setMode]=useState("browse");
  const [view,setView]=useState(null);
  const [pickA,setPickA]=useState(null);
  const [pickB,setPickB]=useState(null);
  const [picking,setPicking]=useState(null);

  const startCompare=()=>{setMode("compare");setPickA(null);setPickB(null);setPicking("A");};
  const pickBrand=(b)=>{
    if(picking==="A"){setPickA(b);setPicking("B");}
    else{setPickB(b);setPicking(null);setMode("result");}
  };

  return (
    <div>
      <div style={{padding:"16px 16px 0",background:"rgba(7,9,15,0.97)",position:"sticky",top:0,zIndex:50,backdropFilter:"blur(20px)",borderBottom:"1px solid rgba(255,255,255,0.06)"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
          <div style={{display:"flex",alignItems:"center",gap:9}}><Bolt size={28}/><Wordmark h={17}/></div>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <div style={{background:"linear-gradient(135deg,rgba(123,47,255,0.2),rgba(255,77,0,0.12))",border:"1px solid rgba(123,47,255,0.3)",borderRadius:8,padding:"5px 13px",fontSize:11,fontWeight:800,color:"#A78BFF",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1,cursor:"pointer"}}>UPGRADE →</div>
            <ProfileAvatar/>
          </div>
        </div>
        <div style={{fontSize:22,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.5,marginBottom:12}}>BRANDS</div>
        <div style={{display:"flex",gap:8,paddingBottom:13}}>
          {["browse","compare"].map(m=>(
            <button key={m} onClick={()=>{setMode(m);if(m==="compare"){setPickA(null);setPickB(null);setPicking("A");}setView(null);}} style={{background:mode===m&&!view?"rgba(123,47,255,0.18)":C.surface,border:`1px solid ${mode===m&&!view?"rgba(123,47,255,0.45)":C.border}`,borderRadius:20,padding:"5px 16px",fontSize:10,fontWeight:800,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.8,color:mode===m&&!view?"#A78BFF":C.sub,cursor:"pointer",textTransform:"uppercase"}}>
              {m==="browse"?"Browse":"Compare"}
            </button>
          ))}
        </div>
      </div>
      <div style={{padding:"14px 14px 100px"}}>
        {/* BROWSE */}
        {mode==="browse"&&!view&&(
          <div>
            <div style={{background:"linear-gradient(135deg,rgba(123,47,255,0.1),rgba(255,77,0,0.07))",border:"1px solid rgba(123,47,255,0.2)",borderRadius:14,padding:16,marginBottom:20,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <div>
                <div style={{fontSize:14,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>Brand Compare</div>
                <div style={{fontSize:11,color:C.sub,fontFamily:"'Barlow',sans-serif",marginTop:3}}>Head-to-head campaign analytics</div>
              </div>
              <button onClick={startCompare} style={{background:"linear-gradient(135deg,#7B2FFF,#FF4D00)",borderRadius:9,padding:"9px 16px",fontSize:11,fontWeight:800,color:"#fff",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1,textTransform:"uppercase",cursor:"pointer",border:"none"}}>Start →</button>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:9}}>
              {BRANDS_ALL.map(b=>(
                <div key={b.id} onClick={()=>setView(b)} style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,padding:15,cursor:"pointer",position:"relative",overflow:"hidden"}}>
                  <div style={{position:"absolute",top:0,left:0,right:0,height:2,background:`linear-gradient(90deg,${b.color}88,transparent)`}}/>
                  <div style={{display:"flex",alignItems:"center",gap:11,marginBottom:12}}>
                    <div style={{width:46,height:46,borderRadius:10,background:b.color,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,fontWeight:900,color:b.colorAlt||"#FFF",fontFamily:"'Barlow Condensed',sans-serif",flexShrink:0}}>{b.logo}</div>
                    <div style={{flex:1}}>
                      <div style={{fontSize:16,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{b.name}</div>
                      <div style={{fontSize:10,color:C.sub,marginTop:2,fontFamily:"'Barlow',sans-serif"}}>{b.sports.join(" · ")}</div>
                    </div>
                    <div style={{textAlign:"right"}}>
                      <div style={{fontSize:14,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{b.impressions}</div>
                      <div style={{fontSize:10,fontWeight:700,color:b.change.startsWith("+")?"#00D97E":"#FF4D6A",fontFamily:"'Barlow',sans-serif"}}>{b.change}</div>
                    </div>
                  </div>
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:7}}>
                    {[{l:"Collabs",v:b.collabs},{l:"Avg Eng",v:b.avgEng},{l:"Platforms",v:Object.keys(b.platforms).length}].map(s=><StatBox key={s.l} label={s.l} value={s.v}/>)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        {/* BRAND DETAIL */}
        {mode==="browse"&&view&&(
          <div>
            <button onClick={()=>setView(null)} style={{background:"none",border:"none",cursor:"pointer",display:"flex",alignItems:"center",gap:6,padding:"0 0 14px",color:C.sub,fontFamily:"'Barlow Condensed',sans-serif",fontSize:11,fontWeight:700,letterSpacing:.8,textTransform:"uppercase"}}>← All Brands</button>
            <div style={{background:`linear-gradient(135deg,${view.color}18,rgba(255,255,255,0.02))`,border:`1px solid ${view.color}30`,borderRadius:16,padding:18,marginBottom:18,position:"relative",overflow:"hidden"}}>
              <div style={{position:"absolute",top:0,left:0,right:0,height:3,background:`linear-gradient(90deg,${view.color},transparent)`}}/>
              <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:14}}>
                <div style={{width:56,height:56,borderRadius:12,background:view.color,display:"flex",alignItems:"center",justifyContent:"center",fontSize:24,fontWeight:900,color:view.colorAlt||"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{view.logo}</div>
                <div>
                  <div style={{fontSize:22,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{view.name}</div>
                  <div style={{fontSize:10,color:C.sub,marginTop:2,fontFamily:"'Barlow',sans-serif"}}>{view.sports.join(" · ")}</div>
                  <div style={{fontSize:11,fontWeight:700,color:view.change.startsWith("+")?"#00D97E":"#FF4D6A",fontFamily:"'Barlow Condensed',sans-serif",marginTop:3}}>{view.change} this month</div>
                </div>
              </div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:7}}>
                {[{l:"Collabs",v:view.collabs},{l:"Impressions",v:view.impressions},{l:"Avg Eng",v:view.avgEng}].map(s=><StatBox key={s.l} label={s.l} value={s.v}/>)}
              </div>
            </div>
            <div style={{marginBottom:18}}>
              <div style={{fontSize:11,fontWeight:700,color:C.sub,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1,textTransform:"uppercase",marginBottom:10}}>Platform Mix</div>
              <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:12,padding:"14px 16px"}}>
                {Object.entries(view.platforms).map(([k,v])=>(
                  <div key={k} style={{marginBottom:8}}>
                    <div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}>
                      <span style={{fontSize:10,color:C.mid,fontFamily:"'Barlow',sans-serif",textTransform:"capitalize"}}>{k}</span>
                      <span style={{fontSize:10,fontWeight:700,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{v}%</span>
                    </div>
                    <div style={{height:5,borderRadius:3,background:"rgba(255,255,255,0.06)",overflow:"hidden"}}>
                      <div style={{height:"100%",width:`${v}%`,background:PLC[k]||"#888",borderRadius:3}}/>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <button onClick={startCompare} style={{width:"100%",background:"linear-gradient(135deg,#7B2FFF,#FF4D00)",border:"none",borderRadius:12,padding:"13px 0",fontSize:13,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1.2,textTransform:"uppercase",cursor:"pointer"}}>Compare {view.name} vs Another Brand</button>
          </div>
        )}
        {/* COMPARE PICK */}
        {mode==="compare"&&(
          <div>
            <div style={{background:"linear-gradient(135deg,rgba(123,47,255,0.1),rgba(0,194,255,0.07))",border:"1px solid rgba(123,47,255,0.2)",borderRadius:14,padding:16,marginBottom:20,textAlign:"center"}}>
              <div style={{fontSize:18,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",marginBottom:4}}>{picking==="A"?"Pick Brand A":`${pickA?.name} vs...`}</div>
              {pickA&&(
                <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:10,marginTop:10}}>
                  <div style={{width:34,height:34,borderRadius:8,background:pickA.color,display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,fontWeight:900,color:pickA.colorAlt||"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{pickA.logo}</div>
                  <span style={{fontSize:14,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{pickA.name}</span>
                  <div style={{width:32,height:32,borderRadius:"50%",background:"linear-gradient(135deg,#7B2FFF,#FF4D00)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>VS</div>
                  <span style={{fontSize:14,fontWeight:800,color:C.sub,fontFamily:"'Barlow Condensed',sans-serif"}}>???</span>
                </div>
              )}
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:8}}>
              {BRANDS_ALL.filter(b=>b.id!==pickA?.id).map(b=>(
                <div key={b.id} onClick={()=>pickBrand(b)} style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:12,padding:14,cursor:"pointer",display:"flex",alignItems:"center",gap:11}}>
                  <div style={{width:40,height:40,borderRadius:8,background:b.color,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,fontWeight:900,color:b.colorAlt||"#FFF",fontFamily:"'Barlow Condensed',sans-serif",flexShrink:0}}>{b.logo}</div>
                  <div style={{flex:1}}>
                    <div style={{fontSize:14,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{b.name}</div>
                    <div style={{fontSize:10,color:C.sub,marginTop:2}}>{b.collabs} collabs · {b.impressions}</div>
                  </div>
                  <Ic n="arrow" size={16} color={C.sub} sw={1.5}/>
                </div>
              ))}
            </div>
          </div>
        )}
        {/* COMPARE RESULT */}
        {mode==="result"&&pickA&&pickB&&(
          <div>
            <button onClick={()=>{setMode("browse");setPickA(null);setPickB(null);}} style={{background:"none",border:"none",cursor:"pointer",display:"flex",alignItems:"center",gap:6,padding:"0 0 14px",color:C.sub,fontFamily:"'Barlow Condensed',sans-serif",fontSize:11,fontWeight:700,letterSpacing:.8,textTransform:"uppercase"}}>← Back to Brands</button>
            <div style={{background:`linear-gradient(135deg,${pickA.color}14,${pickB.color}14)`,border:"1px solid rgba(255,255,255,0.07)",borderRadius:16,padding:18,marginBottom:16,position:"relative",overflow:"hidden"}}>
              <div style={{position:"absolute",top:0,left:0,width:"50%",height:3,background:pickA.color}}/>
              <div style={{position:"absolute",top:0,right:0,width:"50%",height:3,background:pickB.color}}/>
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                <div style={{textAlign:"center",flex:1}}>
                  <div style={{width:52,height:52,borderRadius:12,background:pickA.color,display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,fontWeight:900,color:pickA.colorAlt||"#FFF",fontFamily:"'Barlow Condensed',sans-serif",margin:"0 auto 7px"}}>{pickA.logo}</div>
                  <div style={{fontSize:13,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{pickA.name}</div>
                </div>
                <div style={{width:36,height:36,borderRadius:"50%",background:"linear-gradient(135deg,#7B2FFF,#FF4D00)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",flexShrink:0}}>VS</div>
                <div style={{textAlign:"center",flex:1}}>
                  <div style={{width:52,height:52,borderRadius:12,background:pickB.color,display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,fontWeight:900,color:pickB.colorAlt||"#FFF",fontFamily:"'Barlow Condensed',sans-serif",margin:"0 auto 7px"}}>{pickB.logo}</div>
                  <div style={{fontSize:13,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{pickB.name}</div>
                </div>
              </div>
            </div>
            {/* Metrics comparison */}
            <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,padding:"6px 16px 10px",marginBottom:14}}>
              {[{l:"Collabs",a:pickA.collabs,b:pickB.collabs},{l:"Impressions",a:parseFloat(pickA.impressions),b:parseFloat(pickB.impressions)},{l:"Avg Eng",a:parseFloat(pickA.avgEng),b:parseFloat(pickB.avgEng)},{l:"Growth",a:parseFloat(pickA.change),b:parseFloat(pickB.change)}].map((row,i)=>{
                const aWins=row.a>=row.b;
                const total=row.a+row.b||1;
                return (
                  <div key={row.l} style={{display:"flex",alignItems:"center",gap:8,padding:"10px 0",borderBottom:i<3?"1px solid rgba(255,255,255,0.04)":"none"}}>
                    <div style={{flex:1,textAlign:"right"}}>
                      <div style={{fontSize:14,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{pickA[["collabs","impressions","avgEng","change"][i]]}</div>
                      {aWins&&<div style={{fontSize:8,fontWeight:800,color:pickA.color,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.7}}>▲ LEADS</div>}
                    </div>
                    <div style={{width:90,textAlign:"center",flexShrink:0}}>
                      <div style={{fontSize:9,color:C.sub,fontFamily:"'Barlow',sans-serif",fontWeight:600,textTransform:"uppercase",letterSpacing:.7}}>{row.l}</div>
                      <div style={{height:4,borderRadius:2,background:"rgba(255,255,255,0.06)",marginTop:4,position:"relative",overflow:"hidden"}}>
                        <div style={{position:"absolute",left:0,top:0,bottom:0,width:`${(row.a/total)*100}%`,background:pickA.color}}/>
                      </div>
                    </div>
                    <div style={{flex:1}}>
                      <div style={{fontSize:14,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{pickB[["collabs","impressions","avgEng","change"][i]]}</div>
                      {!aWins&&<div style={{fontSize:8,fontWeight:800,color:pickB.color,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.7}}>▲ LEADS</div>}
                    </div>
                  </div>
                );
              })}
            </div>
            {/* Winner */}
            <div style={{background:"linear-gradient(135deg,rgba(255,184,0,0.1),rgba(255,184,0,0.05))",border:"1px solid rgba(255,184,0,0.25)",borderRadius:14,padding:16,textAlign:"center",marginBottom:14}}>
              <div style={{fontSize:11,color:C.gold,fontFamily:"'Barlow Condensed',sans-serif",fontWeight:800,letterSpacing:1,marginBottom:6}}>OVERALL EDGE</div>
              {(()=>{const aS=parseFloat(pickA.impressions)+parseFloat(pickA.avgEng)*10+pickA.collabs;const bS=parseFloat(pickB.impressions)+parseFloat(pickB.avgEng)*10+pickB.collabs;const w=aS>=bS?pickA:pickB;return(<div><div style={{fontSize:20,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",marginBottom:4}}>{w.name}</div><div style={{fontSize:11,color:C.sub,fontFamily:"'Barlow',sans-serif"}}>leads on impressions + engagement efficiency</div></div>);})()}
            </div>
            <button onClick={()=>{setMode("compare");setPickA(null);setPickB(null);setPicking("A");}} style={{width:"100%",background:C.surface,border:`1px solid ${C.border}`,borderRadius:12,padding:"12px 0",fontSize:12,fontWeight:800,color:C.mid,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1,textTransform:"uppercase",cursor:"pointer"}}>Compare Different Brands</button>
          </div>
        )}
      </div>
    </div>
  );
};



// ─── PROFILE PAGE ─────────────────────────────────────────────────────────────
const ProfilePage = ({ role, onBack }) => {
  const [activeTab, setActiveTab] = useState("overview");

  const ROLES = {
    fan:    { label:"Sports Fan",        color:"#7B2FFF", icon:"feed",      plan:"Free",    badge:null },
    brand:  { label:"Brand / Agency",    color:"#FF4D00", icon:"tag",       plan:"Pro",     badge:"BRAND VERIFIED" },
    agent:  { label:"Agent / Advisor",   color:"#00D97E", icon:"shield",    plan:"Elite",   badge:"AGENCY VERIFIED" },
    school: { label:"Athletic Dept.",    color:"#00C2FF", icon:"search",    plan:"Elite",   badge:"INSTITUTION VERIFIED" },
  };

  const r = ROLES[role] || ROLES.fan;
  const isFree = r.plan === "Free";

  const PLANS = {
    Free:  { color:"#4A5578", features:["Sync feed (collabs only)","Basic athlete profiles","Top 3 leaderboard rankings"], locked:["Full analytics","Roster views","Brand compare","Local brands"] },
    Pro:   { color:"#7B2FFF", features:["Everything in Free","Full athlete analytics","Complete roster views","Unlimited leaderboards","Brand campaign history","Agency leaderboard"], locked:["Brand compare engine"] },
    Elite: { color:"#FFB800", features:["Everything in Pro","Brand compare engine","Full campaign history","CSV & API export","Multi-user access","Local brand discovery"], locked:[] },
  };
  const plan = PLANS[r.plan];

  // Role-specific stats
  const STATS = {
    fan:    [ {l:"Athletes Followed",v:"12",i:"user"}, {l:"Collabs Viewed",v:"148",i:"eye"}, {l:"Brands Tracked",v:"6",i:"tag"} ],
    brand:  [ {l:"Collab Posts Tracked",v:"34",i:"clipboard"}, {l:"Total Impressions",v:"142.8M",i:"eye"}, {l:"Avg Eng Rate",v:"8.4%",i:"bar-up"} ],
    agent:  [ {l:"Athletes on Roster",v:"18",i:"user"}, {l:"Verified Profiles",v:"14",i:"award"}, {l:"Total Impressions",v:"284M",i:"eye"} ],
    school: [ {l:"Active Athletes",v:"31",i:"user"}, {l:"Total Collabs",v:"94",i:"clipboard"}, {l:"Avg Eng Rate",v:"7.3%",i:"bar-up"} ],
  };
  const stats = STATS[role] || STATS.fan;

  // Role-specific quick items
  const QUICK = {
    fan:    [ {label:"Watchlist", sub:"12 athletes · 3 new collabs", color:"#7B2FFF", i:"user"}, {label:"Saved Posts", sub:"24 collabs bookmarked", color:"#FF4D00", i:"bookmark"}, {label:"Following Brands", sub:"6 brands tracked", color:"#00C2FF", i:"tag"} ],
    brand:  [ {label:"Campaign History", sub:"34 collabs across 4 platforms", color:"#FF4D00", i:"clipboard"}, {label:"Top Athletes", sub:"Travis Pastrana · Oliver Solberg", color:"#00D100", i:"award"}, {label:"Agency Access", sub:"2 agencies linked", color:"#7B2FFF", i:"shield"} ],
    agent:  [ {label:"Client Roster", sub:"18 athletes · 14 verified", color:"#00D97E", i:"user"}, {label:"Agency Profile", sub:"Verified · Last updated today", color:"#7B2FFF", i:"shield"}, {label:"Deal Activity", sub:"7 active campaigns this month", color:"#FFB800", i:"zap"} ],
    school: [ {label:"Roster Overview", sub:"31 of 85 athletes active", color:"#00C2FF", i:"user"}, {label:"Top Performer", sub:"Bryce Young · 31.2M impressions", color:"#9E1B32", i:"award"}, {label:"Conference Rank", sub:"#1 in SEC this month", color:"#FFB800", i:"crown"} ],
  };
  const quick = QUICK[role] || QUICK.fan;

  return (
    <div style={{background:C.bg, minHeight:"100vh", paddingBottom:100}}>
      {/* Header */}
      <div style={{padding:"16px 16px 0", background:"rgba(7,9,15,0.97)", position:"sticky", top:0, zIndex:50, backdropFilter:"blur(20px)", borderBottom:"1px solid rgba(255,255,255,0.06)"}}>
        <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14}}>
          <div style={{display:"flex", alignItems:"center", gap:9}}><Bolt size={28}/><Wordmark h={17}/></div>
          <button onClick={()=>setActiveTab("settings")} style={{background:"none",border:"none",cursor:"pointer",padding:0}}>
            <Ic n="settings" size={20} color={activeTab==="settings"?"#A78BFF":C.sub} sw={1.5}/>
          </button>
        </div>
        {/* Tab bar */}
        <div style={{display:"flex",gap:0}}>
          {["overview","plan","activity"].map(t=>(
            <button key={t} onClick={()=>setActiveTab(t)} style={{background:"none",border:"none",padding:"8px 16px 12px",fontSize:10,fontWeight:800,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.8,textTransform:"uppercase",color:activeTab===t?"#FFF":C.sub,borderBottom:activeTab===t?"2px solid #FF4D00":"2px solid transparent",cursor:"pointer",textTransform:"capitalize"}}>{t}</button>
          ))}
        </div>
      </div>

      <div style={{padding:"20px 16px 0"}}>

        {/* ── OVERVIEW TAB ── */}
        {activeTab==="overview" && (
          <div>
            {/* Profile card */}
            <div style={{background:`linear-gradient(135deg,${r.color}18,rgba(255,255,255,0.02))`, border:`1px solid ${r.color}35`, borderRadius:18, padding:20, marginBottom:20, position:"relative", overflow:"hidden"}}>
              <div style={{position:"absolute",top:0,left:0,right:0,height:3,background:`linear-gradient(90deg,${r.color},${r.color}44)`}}/>
              <div style={{display:"flex",alignItems:"center",gap:14,marginBottom:16}}>
                {/* Avatar */}
                <div style={{width:60,height:60,borderRadius:"50%",background:`linear-gradient(135deg,${r.color}66,${r.color}33)`,border:`2px solid ${r.color}66`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                  <Ic n={r.icon} size={26} color="white" sw={1.5}/>
                </div>
                <div style={{flex:1}}>
                  <div style={{fontSize:18,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>Demo User</div>
                  <div style={{fontSize:11,color:C.sub,fontFamily:"'Barlow',sans-serif",marginTop:2}}>demo@sync.com</div>
                  <div style={{display:"flex",alignItems:"center",gap:7,marginTop:6}}>
                    <div style={{background:`${r.color}20`,border:`1px solid ${r.color}40`,borderRadius:6,padding:"3px 9px"}}>
                      <span style={{fontSize:9,fontWeight:800,color:r.color,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.8}}>{r.label.toUpperCase()}</span>
                    </div>
                    {r.badge && (
                      <div style={{background:"rgba(0,217,126,0.12)",border:"1px solid rgba(0,217,126,0.3)",borderRadius:6,padding:"3px 9px",display:"flex",alignItems:"center",gap:4}}>
                        <Ic n="check" size={8} color="#00D97E" sw={2.5}/>
                        <span style={{fontSize:9,fontWeight:800,color:"#00D97E",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.8}}>{r.badge}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              {/* Stats */}
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8}}>
                {stats.map(s=>(
                  <div key={s.l} style={{background:"rgba(0,0,0,0.3)",borderRadius:9,padding:"10px 8px",textAlign:"center"}}>
                    <div style={{display:"flex",justifyContent:"center",marginBottom:4}}><Ic n={s.i} size={12} color={r.color} sw={1.5}/></div>
                    <div style={{fontSize:15,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{s.v}</div>
                    <div style={{fontSize:8,color:C.sub,fontFamily:"'Barlow',sans-serif",textTransform:"uppercase",letterSpacing:.5,marginTop:2,lineHeight:1.2}}>{s.l}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Plan badge */}
            <div onClick={()=>setActiveTab("plan")} style={{background:isFree?"rgba(255,255,255,0.025)":r.plan==="Elite"?"rgba(255,184,0,0.08)":"rgba(123,47,255,0.08)", border:`1px solid ${isFree?"rgba(255,255,255,0.07)":r.plan==="Elite"?"rgba(255,184,0,0.25)":"rgba(123,47,255,0.25)"}`, borderRadius:12, padding:"12px 16px", marginBottom:18, display:"flex", alignItems:"center", gap:12, cursor:"pointer"}}>
              <div style={{width:36,height:36,borderRadius:9,background:isFree?"rgba(255,255,255,0.05)":`${plan.color}22`,border:`1px solid ${plan.color}33`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                <Ic n="crown" size={16} color={plan.color} sw={1.5}/>
              </div>
              <div style={{flex:1}}>
                <div style={{fontSize:13,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{r.plan} Plan</div>
                <div style={{fontSize:11,color:C.sub,fontFamily:"'Barlow',sans-serif",marginTop:1}}>{isFree?"Upgrade to unlock full analytics":"All features unlocked"}</div>
              </div>
              {isFree ? (
                <div style={{background:"linear-gradient(135deg,#7B2FFF,#FF4D00)",borderRadius:8,padding:"6px 12px",fontSize:10,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1,flexShrink:0}}>UPGRADE</div>
              ) : (
                <Ic n="chevron-r" size={14} color={C.sub} sw={1.5}/>
              )}
            </div>

            {/* Quick access cards */}
            <div style={{fontSize:10,fontWeight:700,color:C.sub,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1.2,textTransform:"uppercase",marginBottom:10}}>Quick Access</div>
            <div style={{display:"flex",flexDirection:"column",gap:8,marginBottom:20}}>
              {quick.map(item=>(
                <div key={item.label} style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:12,padding:"13px 16px",display:"flex",alignItems:"center",gap:12,cursor:"pointer"}}>
                  <div style={{width:38,height:38,borderRadius:9,background:`${item.color}18`,border:`1px solid ${item.color}28`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                    <Ic n={item.i} size={16} color={item.color} sw={1.5}/>
                  </div>
                  <div style={{flex:1}}>
                    <div style={{fontSize:13,fontWeight:700,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{item.label}</div>
                    <div style={{fontSize:11,color:C.sub,fontFamily:"'Barlow',sans-serif",marginTop:1}}>{item.sub}</div>
                  </div>
                  <Ic n="chevron-r" size={14} color={C.sub} sw={1.5}/>
                </div>
              ))}
            </div>

            {/* Sign out */}
            <button style={{width:"100%",background:"rgba(255,255,255,0.025)",border:"1px solid rgba(255,255,255,0.07)",borderRadius:12,padding:"13px 0",display:"flex",alignItems:"center",justifyContent:"center",gap:8,cursor:"pointer"}}>
              <Ic n="logout" size={15} color={C.sub} sw={1.5}/>
              <span style={{fontSize:12,fontWeight:700,color:C.sub,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.8}}>Sign Out</span>
            </button>
          </div>
        )}

        {/* ── PLAN TAB ── */}
        {activeTab==="plan" && (
          <div>
            {/* Current plan hero */}
            <div style={{background:`linear-gradient(135deg,${plan.color}18,rgba(255,255,255,0.02))`, border:`1px solid ${plan.color}35`, borderRadius:16, padding:20, marginBottom:20, position:"relative", overflow:"hidden"}}>
              <div style={{position:"absolute",top:0,left:0,right:0,height:3,background:`linear-gradient(90deg,${plan.color},${plan.color}44)`}}/>
              <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:16}}>
                <div style={{width:48,height:48,borderRadius:12,background:`${plan.color}22`,border:`1px solid ${plan.color}44`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                  <Ic n="crown" size={22} color={plan.color} sw={1.5}/>
                </div>
                <div>
                  <div style={{fontSize:22,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{r.plan} Plan</div>
                  <div style={{fontSize:11,color:C.sub,fontFamily:"'Barlow',sans-serif",marginTop:2}}>{r.plan==="Free"?"$0/month":r.plan==="Pro"?"$14/month":"$99/month"}</div>
                </div>
              </div>
              {/* Features */}
              <div style={{display:"flex",flexDirection:"column",gap:7}}>
                {plan.features.map(f=>(
                  <div key={f} style={{display:"flex",alignItems:"center",gap:8}}>
                    <Ic n="check" size={12} color={plan.color} sw={2.5}/>
                    <span style={{fontSize:12,color:"#C0C8E0",fontFamily:"'Barlow',sans-serif"}}>{f}</span>
                  </div>
                ))}
                {plan.locked.map(f=>(
                  <div key={f} style={{display:"flex",alignItems:"center",gap:8,opacity:.4}}>
                    <Ic n="lock" size={12} color={C.sub} sw={1.8}/>
                    <span style={{fontSize:12,color:C.sub,fontFamily:"'Barlow',sans-serif"}}>{f}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Upgrade options — only shown if not Elite */}
            {r.plan !== "Elite" && (
              <div>
                <div style={{fontSize:10,fontWeight:700,color:C.sub,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1.2,textTransform:"uppercase",marginBottom:12}}>Upgrade Your Plan</div>
                {r.plan==="Free" && (
                  <div style={{background:"linear-gradient(135deg,rgba(123,47,255,0.15),rgba(255,77,0,0.1))",border:"1px solid rgba(123,47,255,0.3)",borderRadius:14,padding:18,marginBottom:10}}>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"baseline",marginBottom:12}}>
                      <div style={{fontSize:18,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>Pro</div>
                      <div style={{fontSize:11,color:C.sub,fontFamily:"'Barlow',sans-serif"}}><span style={{fontSize:22,fontWeight:900,color:"#FFF"}}>$14</span>/mo</div>
                    </div>
                    {["Full athlete analytics","Complete roster views","Unlimited leaderboards","Agency leaderboard","Local brand discovery"].map(f=>(
                      <div key={f} style={{display:"flex",alignItems:"center",gap:7,marginBottom:5}}>
                        <Ic n="check" size={11} color="#A78BFF" sw={2.5}/>
                        <span style={{fontSize:11,color:"#C0C8E0",fontFamily:"'Barlow',sans-serif"}}>{f}</span>
                      </div>
                    ))}
                    <button style={{width:"100%",background:"linear-gradient(135deg,#7B2FFF,#FF4D00)",border:"none",borderRadius:10,padding:"12px 0",fontSize:12,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1.2,textTransform:"uppercase",cursor:"pointer",marginTop:14}}>
                      Start Pro — 7 Days Free →
                    </button>
                  </div>
                )}
                <div style={{background:"linear-gradient(135deg,rgba(255,184,0,0.12),rgba(255,77,0,0.08))",border:"1px solid rgba(255,184,0,0.25)",borderRadius:14,padding:18}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"baseline",marginBottom:12}}>
                    <div style={{fontSize:18,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>Elite</div>
                    <div style={{fontSize:11,color:C.sub,fontFamily:"'Barlow',sans-serif"}}><span style={{fontSize:22,fontWeight:900,color:"#FFF"}}>$99</span>/mo</div>
                  </div>
                  {["Brand compare engine","Full campaign history","CSV & API export","Multi-user access","Priority data refresh"].map(f=>(
                    <div key={f} style={{display:"flex",alignItems:"center",gap:7,marginBottom:5}}>
                      <Ic n="check" size={11} color="#FFB800" sw={2.5}/>
                      <span style={{fontSize:11,color:"#C0C8E0",fontFamily:"'Barlow',sans-serif"}}>{f}</span>
                    </div>
                  ))}
                  <button style={{width:"100%",background:"linear-gradient(135deg,#FFB800,#FF4D00)",border:"none",borderRadius:10,padding:"12px 0",fontSize:12,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1.2,textTransform:"uppercase",cursor:"pointer",marginTop:14}}>
                    Start Elite — 7 Days Free →
                  </button>
                </div>
              </div>
            )}
            {r.plan==="Elite" && (
              <div style={{background:"rgba(255,184,0,0.06)",border:"1px solid rgba(255,184,0,0.2)",borderRadius:12,padding:16,textAlign:"center"}}>
                <Ic n="award" size={28} color="#FFB800" sw={1.2}/>
                <div style={{fontSize:14,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",marginTop:8}}>You're on the top plan</div>
                <div style={{fontSize:11,color:C.sub,fontFamily:"'Barlow',sans-serif",marginTop:4}}>All features unlocked. Renews monthly.</div>
              </div>
            )}
          </div>
        )}

        {/* ── ACTIVITY TAB ── */}
        {activeTab==="activity" && (
          <div>
            <div style={{fontSize:10,fontWeight:700,color:C.sub,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1.2,textTransform:"uppercase",marginBottom:12}}>Recent Activity</div>
            {[
              {action:"Viewed",  target:"Travis Pastrana's profile",    time:"2m ago",   i:"user",      c:"#00D100"},
              {action:"Compared",target:"Monster Energy vs Gatorade",   time:"8m ago",   i:"zap",       c:"#FF4D00"},
              {action:"Searched",target:"Alabama Football roster",       time:"14m ago",  i:"search",    c:"#9E1B32"},
              {action:"Viewed",  target:"LSU Gymnastics benchmarks",     time:"1h ago",   i:"chart",     c:"#461D7C"},
              {action:"Browsed", target:"Tuscaloosa local brands",       time:"1h ago",   i:"pin",       c:"#FFB800"},
              {action:"Viewed",  target:"Rising Athletes leaderboard",   time:"2h ago",   i:"bar-up",    c:"#7B2FFF"},
              {action:"Saved",   target:"Livvy Dunne collab post",       time:"3h ago",   i:"bookmark",  c:"#461D7C"},
            ].map((item,i)=>(
              <div key={i} style={{display:"flex",alignItems:"center",gap:12,padding:"11px 14px",background:i%2===0?"rgba(255,255,255,0.015)":C.surface,borderRadius:10,marginBottom:6,border:`1px solid ${C.border}`}}>
                <div style={{width:34,height:34,borderRadius:8,background:`${item.c}18`,border:`1px solid ${item.c}28`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                  <Ic n={item.i} size={14} color={item.c} sw={1.5}/>
                </div>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{fontSize:12,color:"#FFF",fontFamily:"'Barlow',sans-serif"}}>
                    <span style={{fontWeight:700,color:item.c}}>{item.action} </span>
                    <span>{item.target}</span>
                  </div>
                </div>
                <div style={{fontSize:10,color:C.sub,fontFamily:"'Barlow',sans-serif",flexShrink:0,whiteSpace:"nowrap"}}>{item.time}</div>
              </div>
            ))}
          </div>
        )}

        {/* ── SETTINGS TAB ── */}
        {activeTab==="settings" && (
          <div>
            <div style={{fontSize:10,fontWeight:700,color:C.sub,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1.2,textTransform:"uppercase",marginBottom:12}}>Account Settings</div>
            {[
              {label:"Notifications",    sub:"Manage push and email alerts",    i:"zap",      t:"toggle", on:true},
              {label:"Email Digest",     sub:"Weekly performance summary",       i:"mail",     t:"toggle", on:true},
              {label:"Data Refresh",     sub:"How often your data updates",      i:"settings", t:"arrow"},
              {label:"Linked Accounts",  sub:"Social accounts connected",        i:"link",     t:"arrow"},
              {label:"Privacy",          sub:"Control your data and visibility",  i:"shield",   t:"arrow"},
              {label:"Billing",          sub:`${r.plan} plan · Manage subscription`, i:"crown", t:"arrow"},
            ].map((item,j)=>(
              <div key={j} style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:12,padding:"13px 16px",marginBottom:8,display:"flex",alignItems:"center",gap:12,cursor:"pointer"}}>
                <div style={{width:36,height:36,borderRadius:9,background:"rgba(255,255,255,0.05)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                  <Ic n={item.i} size={16} color={C.mid} sw={1.5}/>
                </div>
                <div style={{flex:1}}>
                  <div style={{fontSize:13,fontWeight:700,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{item.label}</div>
                  <div style={{fontSize:11,color:C.sub,fontFamily:"'Barlow',sans-serif",marginTop:1}}>{item.sub}</div>
                </div>
                {item.t==="toggle" ? (
                  <div style={{width:40,height:22,borderRadius:11,background:item.on?"linear-gradient(135deg,#7B2FFF,#FF4D00)":"rgba(255,255,255,0.1)",position:"relative",cursor:"pointer",flexShrink:0}}>
                    <div style={{width:18,height:18,borderRadius:"50%",background:"white",position:"absolute",top:2,left:item.on?20:2,transition:"left .2s",boxShadow:"0 1px 4px rgba(0,0,0,0.3)"}}/>
                  </div>
                ) : (
                  <Ic n="chevron-r" size={14} color={C.sub} sw={1.5}/>
                )}
              </div>
            ))}
            <div style={{marginTop:20}}>
              <button style={{width:"100%",background:"rgba(255,77,106,0.08)",border:"1px solid rgba(255,77,106,0.2)",borderRadius:12,padding:"13px 0",display:"flex",alignItems:"center",justifyContent:"center",gap:8,cursor:"pointer"}}>
                <Ic n="logout" size={15} color="#FF4D6A" sw={1.5}/>
                <span style={{fontSize:12,fontWeight:700,color:"#FF4D6A",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.8}}>Sign Out</span>
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

// ─── LOCAL BRANDS PAGE ───────────────────────────────────────────────────────
const LocalBrandsPage = () => {
  const [market, setMarket] = useState("tuscaloosa");
  const [category, setCategory] = useState("All");
  const [budget, setBudget] = useState("Any Budget");
  const [selected, setSelected] = useState(null);
  const [view, setView] = useState(null);

  const currentMarket = MARKETS.find(m=>m.id===market);
  const filtered = LOCAL_BRANDS.filter(b=>{
    if(b.market !== market) return false;
    if(category !== "All" && b.category !== category) return false;
    if(budget !== "Any Budget"){
      const bMin = parseFloat(b.budget.replace(/[^0-9]/g,""));
      if(budget==="Under $1,000" && bMin >= 1000) return false;
      if(budget==="$1,000–$5,000" && (bMin < 1000||bMin>=5000)) return false;
      if(budget==="$5,000+" && bMin < 5000) return false;
    }
    return true;
  });

  const active = filtered.filter(b=>b.status==="active");
  const open   = filtered.filter(b=>b.status==="open");

  const CAT_COLORS = {
    "Food & Bev":"#FF6600", "Automotive":"#00C2FF", "Health & Fitness":"#00D97E",
    "Finance":"#7B2FFF", "Apparel":"#FF4D00", "Retail":"#FFB800",
    "Real Estate":"#8A94B4"
  };

  if(view){
    const m = MARKETS.find(m=>m.id===view.market);
    return (
      <div>
        <div style={{padding:"16px 16px 0",background:"rgba(7,9,15,0.97)",position:"sticky",top:0,zIndex:50,backdropFilter:"blur(20px)",borderBottom:"1px solid rgba(255,255,255,0.06)"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
            <button onClick={()=>setView(null)} style={{background:"none",border:"none",cursor:"pointer",display:"flex",alignItems:"center",gap:6,padding:0,color:C.sub,fontFamily:"'Barlow Condensed',sans-serif",fontSize:11,fontWeight:700,letterSpacing:.8,textTransform:"uppercase"}}>← Local Brands</button>
            <div style={{display:"flex",alignItems:"center",gap:6,background:`${view.color}18`,border:`1px solid ${view.color}33`,borderRadius:8,padding:"4px 10px"}}>
              <Ic n="pin" size={11} color={view.color} sw={1.5}/>
              <span style={{fontSize:10,fontWeight:700,color:view.color,fontFamily:"'Barlow Condensed',sans-serif"}}>{m?.city}, {m?.state}</span>
            </div>
          </div>
        </div>
        <div style={{padding:"16px 16px 100px"}}>
          {/* Brand hero */}
          <div style={{background:`linear-gradient(135deg,${view.color}18,rgba(255,255,255,0.02))`,border:`1px solid ${view.color}35`,borderRadius:16,padding:20,marginBottom:20,position:"relative",overflow:"hidden"}}>
            <div style={{position:"absolute",top:0,left:0,right:0,height:3,background:`linear-gradient(90deg,${view.color},transparent)`}}/>
            <div style={{display:"flex",alignItems:"center",gap:14,marginBottom:16}}>
              <div style={{width:56,height:56,borderRadius:14,background:view.color,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",flexShrink:0}}>{view.logo}</div>
              <div style={{flex:1}}>
                <div style={{fontSize:20,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{view.name}</div>
                <div style={{display:"flex",alignItems:"center",gap:8,marginTop:4}}>
                  <div style={{background:`${CAT_COLORS[view.category]||"#888"}18`,border:`1px solid ${CAT_COLORS[view.category]||"#888"}30`,borderRadius:5,padding:"2px 8px"}}>
                    <span style={{fontSize:9,fontWeight:800,color:CAT_COLORS[view.category]||"#888",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.8}}>{view.category}</span>
                  </div>
                  {view.verified && (
                    <div style={{background:"rgba(0,217,126,0.12)",border:"1px solid rgba(0,217,126,0.25)",borderRadius:5,padding:"2px 8px",display:"flex",alignItems:"center",gap:4}}>
                      <Ic n="check" size={8} color="#00D97E" sw={2.5}/>
                      <span style={{fontSize:9,fontWeight:800,color:"#00D97E",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.8}}>VERIFIED</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
            <p style={{fontSize:12,color:C.mid,fontFamily:"'Barlow',sans-serif",lineHeight:1.6,marginBottom:16}}>{view.desc}</p>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8}}>
              {[
                {l:"Budget Range",v:view.budget,icon:"dollar",c:C.gold},
                {l:"Active Athletes",v:view.athletes,icon:"user",c:C.cyan},
                {l:"Partnership",v:view.status==="active"?"Active":"Open",icon:"star",c:view.status==="active"?C.green:C.orange},
              ].map(s=>(
                <div key={s.l} style={{background:"rgba(0,0,0,0.3)",borderRadius:9,padding:"10px 8px",textAlign:"center"}}>
                  <div style={{display:"flex",justifyContent:"center",marginBottom:4}}><Ic n={s.icon} size={13} color={s.c} sw={1.5}/></div>
                  <div style={{fontSize:12,fontWeight:900,color:s.c,fontFamily:"'Barlow Condensed',sans-serif",lineHeight:1.2}}>{s.v}</div>
                  <div style={{fontSize:8,color:C.sub,fontFamily:"'Barlow',sans-serif",textTransform:"uppercase",letterSpacing:.5,marginTop:2}}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Sports fit */}
          <div style={{marginBottom:18}}>
            <div style={{fontSize:11,fontWeight:700,color:C.sub,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1,textTransform:"uppercase",marginBottom:10}}>Best Athlete Fit</div>
            <div style={{display:"flex",gap:7,flexWrap:"wrap"}}>
              {view.sports.map(sp=>(
                <div key={sp} style={{background:`${view.color}14`,border:`1px solid ${view.color}30`,borderRadius:8,padding:"6px 12px",fontSize:11,fontWeight:700,color:view.color,fontFamily:"'Barlow Condensed',sans-serif"}}>{sp}</div>
              ))}
            </div>
          </div>

          {/* Contact / reach out */}
          <div style={{marginBottom:18}}>
            <div style={{fontSize:11,fontWeight:700,color:C.sub,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1,textTransform:"uppercase",marginBottom:10}}>Partnership Contact</div>
            <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:12,padding:"14px 16px"}}>
              <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:12}}>
                <Ic n="mail" size={16} color={C.mid} sw={1.5}/>
                <span style={{fontSize:12,color:"#FFF",fontFamily:"'Barlow',sans-serif"}}>{view.contact}</span>
              </div>
              <div style={{fontSize:10,color:C.sub,fontFamily:"'Barlow',sans-serif",lineHeight:1.5}}>
                Mention you found them on Sync. Reference the athlete's profile and estimated audience reach when reaching out.
              </div>
            </div>
          </div>

          {/* Location context */}
          <div style={{background:`linear-gradient(135deg,${currentMarket?.color||"#9E1B32"}12,rgba(255,255,255,0.02))`,border:`1px solid ${currentMarket?.color||"#9E1B32"}25`,borderRadius:12,padding:"14px 16px",marginBottom:18}}>
            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:6}}>
              <Ic n="pin" size={14} color={currentMarket?.color||C.orange} sw={1.5}/>
              <span style={{fontSize:12,fontWeight:700,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>Local to {m?.city}, {m?.state}</span>
            </div>
            <div style={{fontSize:11,color:C.mid,fontFamily:"'Barlow',sans-serif",lineHeight:1.5}}>
              This brand operates in the {m?.school} market and is actively looking for athlete partners from that program.
            </div>
          </div>

          {/* CTA */}
          <button style={{width:"100%",background:`linear-gradient(135deg,${view.color},${view.color}99)`,border:"none",borderRadius:12,padding:"14px 0",fontSize:13,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1.2,textTransform:"uppercase",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:8}}>
            <Ic n="mail" size={15} color="white" sw={2}/> Reach Out to {view.name.split(" ")[0]}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div style={{padding:"16px 16px 0",background:"rgba(7,9,15,0.97)",position:"sticky",top:0,zIndex:50,backdropFilter:"blur(20px)",borderBottom:"1px solid rgba(255,255,255,0.06)"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
          <div style={{display:"flex",alignItems:"center",gap:9}}><Bolt size={28}/><Wordmark h={17}/></div>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <div style={{background:"rgba(0,217,126,0.1)",border:"1px solid rgba(0,217,126,0.25)",borderRadius:8,padding:"5px 12px",display:"flex",alignItems:"center",gap:6}}>
              <Ic n="pin" size={11} color={C.green} sw={2}/>
              <span style={{fontSize:10,fontWeight:800,color:C.green,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1}}>LOCAL</span>
            </div>
            <ProfileAvatar/>
          </div>
        </div>
        <div style={{fontSize:22,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.5,marginBottom:4}}>LOCAL BRANDS</div>
        <div style={{fontSize:11,color:C.sub,fontFamily:"'Barlow',sans-serif",marginBottom:12}}>Discover brand partnership opportunities near your athletes</div>
        {/* Market selector */}
        <div style={{display:"flex",gap:7,marginBottom:10,overflowX:"auto",scrollbarWidth:"none"}}>
          {MARKETS.map(m=>(
            <button key={m.id} onClick={()=>setMarket(m.id)} style={{background:market===m.id?`${m.color}25`:"rgba(255,255,255,0.04)",border:`1px solid ${market===m.id?m.color+"55":"rgba(255,255,255,0.08)"}`,borderRadius:20,padding:"5px 13px",fontSize:10,fontWeight:700,color:market===m.id?m.color:C.sub,fontFamily:"'Barlow Condensed',sans-serif",cursor:"pointer",whiteSpace:"nowrap",letterSpacing:.5,flexShrink:0,display:"flex",alignItems:"center",gap:5}}>
              <Ic n="pin" size={9} color={market===m.id?m.color:C.sub} sw={1.5}/>{m.city}
            </button>
          ))}
        </div>
        {/* Category filter */}
        <div style={{display:"flex",gap:6,paddingBottom:12,overflowX:"auto",scrollbarWidth:"none"}}>
          {CATEGORIES.map(cat=>(
            <button key={cat} onClick={()=>setCategory(cat)} style={{background:category===cat?"rgba(123,47,255,0.18)":"rgba(255,255,255,0.03)",border:`1px solid ${category===cat?"rgba(123,47,255,0.4)":"rgba(255,255,255,0.06)"}`,borderRadius:20,padding:"4px 11px",fontSize:9,fontWeight:700,color:category===cat?"#A78BFF":C.sub,fontFamily:"'Barlow Condensed',sans-serif",cursor:"pointer",whiteSpace:"nowrap",letterSpacing:.8,textTransform:"uppercase",flexShrink:0}}>
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div style={{padding:"14px 14px 100px"}}>
        {/* Market context card */}
        <div style={{background:`linear-gradient(135deg,${currentMarket?.color||"#9E1B32"}18,rgba(255,255,255,0.02))`,border:`1px solid ${currentMarket?.color||"#9E1B32"}30`,borderRadius:14,padding:"14px 16px",marginBottom:18,display:"flex",alignItems:"center",gap:12,position:"relative",overflow:"hidden"}}>
          <div style={{position:"absolute",top:0,left:0,right:0,height:2,background:`linear-gradient(90deg,${currentMarket?.color||"#9E1B32"},transparent)`}}/>
          <div style={{width:44,height:44,borderRadius:10,background:currentMarket?.color||"#9E1B32",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
            <Ic n="map" size={20} color="white" sw={1.5}/>
          </div>
          <div style={{flex:1}}>
            <div style={{fontSize:15,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{currentMarket?.city}, {currentMarket?.state}</div>
            <div style={{fontSize:11,color:C.sub,fontFamily:"'Barlow',sans-serif",marginTop:2}}>{currentMarket?.school}</div>
          </div>
          <div style={{textAlign:"right"}}>
            <div style={{fontSize:18,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{filtered.length}</div>
            <div style={{fontSize:9,color:C.sub,fontFamily:"'Barlow',sans-serif",textTransform:"uppercase",letterSpacing:.6}}>Local Brands</div>
          </div>
        </div>

        {/* Stats row */}
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8,marginBottom:20}}>
          {[
            {l:"Active Partners",v:active.length,c:C.green,i:"star"},
            {l:"Open to Deals",v:open.length,c:C.orange,i:"zap"},
            {l:"Verified",v:filtered.filter(b=>b.verified).length,c:C.cyan,i:"shield"},
          ].map(s=>(
            <div key={s.l} style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:12,padding:"11px 8px",textAlign:"center"}}>
              <div style={{display:"flex",justifyContent:"center",marginBottom:4}}><Ic n={s.i} size={13} color={s.c} sw={1.5}/></div>
              <div style={{fontSize:18,fontWeight:900,color:s.c,fontFamily:"'Barlow Condensed',sans-serif"}}>{s.v}</div>
              <div style={{fontSize:8,color:C.sub,fontFamily:"'Barlow',sans-serif",textTransform:"uppercase",letterSpacing:.5,marginTop:2}}>{s.l}</div>
            </div>
          ))}
        </div>

        {/* Active partners first */}
        {active.length > 0 && (
          <div style={{marginBottom:20}}>
            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:10}}>
              <div style={{width:3,height:18,background:C.green,borderRadius:2}}/>
              <span style={{fontSize:14,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.8,textTransform:"uppercase"}}>Active Partners</span>
              <div style={{background:"rgba(0,217,126,0.12)",border:"1px solid rgba(0,217,126,0.25)",borderRadius:10,padding:"2px 8px",fontSize:9,fontWeight:800,color:C.green,fontFamily:"'Barlow Condensed',sans-serif"}}>Already working with athletes</div>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:8}}>
              {active.map(brand=>(
                <div key={brand.id} onClick={()=>setView(brand)} style={{background:C.surface,border:"1px solid rgba(0,217,126,0.15)",borderRadius:14,padding:"14px 16px",cursor:"pointer",position:"relative",overflow:"hidden",transition:"all .15s"}}>
                  <div style={{position:"absolute",top:0,left:0,bottom:0,width:3,background:"linear-gradient(180deg,#00D97E,#00D97E44)"}}/>
                  <div style={{display:"flex",alignItems:"center",gap:12,paddingLeft:8}}>
                    <div style={{width:44,height:44,borderRadius:11,background:brand.color,display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",flexShrink:0}}>{brand.logo}</div>
                    <div style={{flex:1,minWidth:0}}>
                      <div style={{display:"flex",alignItems:"center",gap:7,marginBottom:2}}>
                        <span style={{fontSize:14,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{brand.name}</span>
                        {brand.verified && <Ic n="shield" size={11} color={C.green} sw={1.5}/>}
                      </div>
                      <div style={{display:"flex",alignItems:"center",gap:6}}>
                        <div style={{background:`${CAT_COLORS[brand.category]||"#888"}18`,border:`1px solid ${CAT_COLORS[brand.category]||"#888"}25`,borderRadius:4,padding:"1px 7px"}}>
                          <span style={{fontSize:9,fontWeight:700,color:CAT_COLORS[brand.category]||"#888",fontFamily:"'Barlow Condensed',sans-serif"}}>{brand.category}</span>
                        </div>
                        <span style={{fontSize:10,color:C.sub,fontFamily:"'Barlow',sans-serif"}}>{brand.athletes} athlete{brand.athletes!==1?"s":""} active</span>
                      </div>
                    </div>
                    <div style={{textAlign:"right",flexShrink:0}}>
                      <div style={{fontSize:11,fontWeight:700,color:C.gold,fontFamily:"'Barlow Condensed',sans-serif"}}>{brand.budget}</div>
                      <div style={{fontSize:9,color:C.sub,fontFamily:"'Barlow',sans-serif",marginTop:2}}>per deal</div>
                      <Ic n="chevron-r" size={13} color={C.sub} sw={1.5}/>
                    </div>
                  </div>
                  <div style={{marginTop:10,paddingLeft:8}}>
                    <div style={{fontSize:11,color:C.mid,fontFamily:"'Barlow',sans-serif",lineHeight:1.5}}>{brand.desc}</div>
                  </div>
                  <div style={{marginTop:10,paddingLeft:8,display:"flex",gap:6,flexWrap:"wrap"}}>
                    {brand.sports.map(sp=>(
                      <span key={sp} style={{fontSize:9,color:brand.color,background:`${brand.color}12`,border:`1px solid ${brand.color}25`,borderRadius:4,padding:"2px 7px",fontFamily:"'Barlow Condensed',sans-serif",fontWeight:700}}>{sp}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Open to deals */}
        {open.length > 0 && (
          <div style={{marginBottom:20}}>
            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:10}}>
              <div style={{width:3,height:18,background:C.orange,borderRadius:2}}/>
              <span style={{fontSize:14,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.8,textTransform:"uppercase"}}>Open to Deals</span>
              <div style={{background:"rgba(255,77,0,0.12)",border:"1px solid rgba(255,77,0,0.25)",borderRadius:10,padding:"2px 8px",fontSize:9,fontWeight:800,color:C.orange,fontFamily:"'Barlow Condensed',sans-serif"}}>No active deals yet</div>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:8}}>
              {open.map(brand=>(
                <div key={brand.id} onClick={()=>setView(brand)} style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,padding:"14px 16px",cursor:"pointer",position:"relative",overflow:"hidden"}}>
                  <div style={{position:"absolute",top:0,left:0,bottom:0,width:3,background:"linear-gradient(180deg,#FF4D0088,#FF4D0022)"}}/>
                  <div style={{display:"flex",alignItems:"center",gap:12,paddingLeft:8}}>
                    <div style={{width:40,height:40,borderRadius:10,background:brand.color,display:"flex",alignItems:"center",justifyContent:"center",fontSize:15,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",flexShrink:0}}>{brand.logo}</div>
                    <div style={{flex:1,minWidth:0}}>
                      <div style={{display:"flex",alignItems:"center",gap:7,marginBottom:2}}>
                        <span style={{fontSize:13,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{brand.name}</span>
                        {brand.verified&&<Ic n="shield" size={10} color={C.cyan} sw={1.5}/>}
                      </div>
                      <div style={{fontSize:10,color:C.sub,fontFamily:"'Barlow',sans-serif"}}>{brand.category} · {brand.budget}</div>
                    </div>
                    <Ic n="chevron-r" size={13} color={C.sub} sw={1.5}/>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* List your brand CTA */}
        <div style={{background:"linear-gradient(135deg,rgba(123,47,255,0.1),rgba(255,77,0,0.07))",border:"1px solid rgba(123,47,255,0.2)",borderRadius:14,padding:"18px 16px",textAlign:"center"}}>
          <div style={{display:"flex",justifyContent:"center",marginBottom:8}}><Bolt size={32}/></div>
          <div style={{fontSize:16,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",marginBottom:6}}>Is your business missing?</div>
          <div style={{fontSize:12,color:C.sub,fontFamily:"'Barlow',sans-serif",lineHeight:1.5,marginBottom:14}}>Local brands can create a free profile on Sync and get discovered by agents looking for athlete partners in your area.</div>
          <div style={{background:"linear-gradient(135deg,#7B2FFF,#FF4D00)",borderRadius:10,padding:"11px 22px",fontSize:12,fontWeight:800,color:"#fff",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1.2,textTransform:"uppercase",cursor:"pointer",display:"inline-block"}}>List Your Brand Free →</div>
        </div>
      </div>
    </div>
  );
};

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App() {
  // screen: "onboarding" → "app"
  const [screen,setScreen]=useState("onboarding");
  const [obStep,setObStep]=useState(0);          // onboarding step 0-3
  const [obData,setObData]=useState({ email:"", password:"", role:null, athletes:[], listName:"" });
  const [nav,setNav]=useState("feed");
  const [role,setRole]=useState("fan");
  const [profileOpen,setProfileOpen]=useState(false);

  // Called from Welcome screen CTA — hand off to platform
  const handleOnboardComplete = () => {
    const r = obData.role||"fan";
    const navMap={fan:"feed",brand:"brands",agent:"local",school:"local"};
    setRole(r); _role=r;
    setNav(navMap[r]||"feed");
    setScreen("app");
  };

  // Keep module refs in sync
  _setProfileOpen = setProfileOpen;
  _role = role;

  return (
    <div style={{maxWidth:480,margin:"0 auto",minHeight:"100vh",background:C.bg,fontFamily:"'Barlow',sans-serif",animation:"appFadeIn .35s ease both"}}>
      {/* styles loaded via index.css */}

      {/* ── ONBOARDING ── */}
      {screen==="onboarding" && (
        <div>
          {obStep>0&&obStep<3&&(
            <div style={{position:"sticky",top:0,zIndex:20,paddingTop:14,background:C.bg}}>
              <ProgressBar step={obStep}/>
            </div>
          )}
          {obStep===0&&<Splash onNext={()=>setObStep(1)}/>}
          {obStep===1&&<AccountScreen onNext={()=>setObStep(2)} data={obData} setData={setObData}/>}
          {obStep===2&&<FirstValueScreen onNext={()=>setObStep(3)} data={obData} setData={setObData}/>}
          {obStep===3&&<Welcome data={obData} onEnter={handleOnboardComplete}/>}
        </div>
      )}

      {/* ── PLATFORM ── */}
      {screen==="app" && (
        <div>
          {/* Demo mode banner — always visible once in platform */}
          <DemoBanner/>

          {nav==="feed"       && <FeedPage/>}
          {nav==="highlights" && <HighlightsPage/>}
          {nav==="search"     && <SearchPage/>}
          {nav==="brands"     && <BrandsPage/>}
          {nav==="local"      && <LocalBrandsPage/>}
          {profileOpen        && <ProfileSheet onClose={()=>setProfileOpen(false)}/>}
          <DemoHeader nav={nav} setNav={setNav}/>
        </div>
      )}
    </div>
  );
}
