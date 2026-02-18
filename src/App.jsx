import { useState, useEffect, useCallback } from "react";

const NG="#39ff14",NGD="#2acc10",NR="#ff0000",NB="#0080ff",NY="#ffff00",DB="#000000",CB="#0a0a0a",CBD="#1a1a1a";
const mono="'Courier New',monospace";
const DEF=["cybersecurity","AI & machine learning","indie game dev","privacy & surveillance","open source","digital art","space tech","biotech"];
const SUG=["retro computing","VR/AR","blockchain","robotics","climate tech","quantum computing","DIY electronics","hacktivism","net neutrality","data science","creative coding","synth music","manga & anime tech","infosec CTFs","linux","mechanical keyboards","3D printing","neural interfaces","digital fashion","solarpunk"];

function Glow({text,tag:T="span",style={}}){return <T style={{...style,textShadow:`0 0 10px ${NG},0 0 15px ${NG}80`}}>{text}</T>}

function Btn({children,onClick,color=NG,small,disabled,style={}}){
  const[h,sH]=useState(false);
  return <button onClick={onClick} disabled={disabled} onMouseEnter={()=>sH(true)} onMouseLeave={()=>sH(false)} style={{background:h?`${NG}15`:"transparent",border:`1px solid ${color}`,color,padding:small?"6px 14px":"10px 20px",fontSize:small?"11px":"13px",fontFamily:mono,fontWeight:700,textTransform:"uppercase",letterSpacing:"1.5px",cursor:disabled?"not-allowed":"pointer",opacity:disabled?.4:1,transition:"all .2s",boxShadow:h?`0 0 15px ${NG}40`:`0 0 5px ${NG}20`,borderRadius:0,...style}}>{children}</button>
}

function Chip({label,on,onClick}){
  return <button onClick={onClick} style={{background:on?`${NG}20`:CB,border:`1px solid ${on?NG:CBD}`,color:on?NG:"#2a5c1a",padding:"5px 12px",fontSize:"11px",fontFamily:mono,cursor:"pointer",transition:"all .2s",boxShadow:on?`0 0 8px ${NG}30`:"none",borderRadius:0}}>{on?"✦ ":""}{label}</button>
}

function Loader(){
  const[f,sF]=useState(0),[m,sM]=useState(0);
  const fr=["⠋","⠙","⠹","⠸","⠼","⠴","⠦","⠧","⠇","⠏"];
  const ms=["scanning the net...","intercepting signals...","decrypting data streams...","filtering noise...","compiling intel...","bypassing mediocrity...","hacking the algorithm..."];
  useEffect(()=>{const a=setInterval(()=>sF(x=>(x+1)%10),80),b=setInterval(()=>sM(x=>(x+1)%7),2e3);return()=>{clearInterval(a);clearInterval(b)}},[]);
  return <div style={{textAlign:"center",padding:"60px 20px"}}>
    <div style={{fontSize:48,color:NG,textShadow:`0 0 20px ${NG}`,fontFamily:"monospace",marginBottom:20}}>{fr[f]}</div>
    <div style={{color:NG,fontFamily:mono,fontSize:12,letterSpacing:2,textTransform:"uppercase",textShadow:`0 0 10px ${NG}60`}}>{ms[m]}</div>
  </div>
}

function Card({article:a,index:i}){
  const[ex,sE]=useState(false);
  const pl={high:"▲ HIGH",medium:"● MED",low:"▽ LOW"};
  const pc={high:NR,medium:NG,low:NB};
  return <div onClick={()=>sE(!ex)} style={{background:CB,border:`1px solid ${CBD}`,borderLeft:`3px solid ${NG}`,padding:16,cursor:"pointer",transition:"all .2s",boxShadow:ex?`0 0 20px ${NG}15`:"none",position:"relative",overflow:"hidden"}}>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8,gap:8}}>
      <div style={{fontSize:9,fontFamily:mono,color:NG,letterSpacing:1.5,textTransform:"uppercase"}}>{a.category}</div>
      <div style={{fontSize:9,fontFamily:mono,color:pc[a.priority]||NG,letterSpacing:1}}>{pl[a.priority]||""}</div>
    </div>
    <h3 style={{color:NG,fontSize:15,fontFamily:mono,fontWeight:700,lineHeight:1.4,margin:"0 0 8px"}}>{a.title}</h3>
    <div style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",marginBottom:ex?12:0}}>
      <span style={{fontSize:10,fontFamily:mono,color:"#2a5c1a",background:"#050505",padding:"2px 8px",border:"1px solid #151515"}}>{a.source}</span>
      {a.obscurity==="hidden gem"&&<span style={{fontSize:9,fontFamily:mono,color:NY,textShadow:`0 0 5px ${NY}40`}}>◆ HIDDEN GEM</span>}
    </div>
    {ex&&<div style={{marginTop:12,paddingTop:12,borderTop:`1px solid ${CBD}`}}>
      <p style={{color:"#4a8c2a",fontSize:13,fontFamily:mono,lineHeight:1.7,margin:"0 0 12px"}}>{a.summary}</p>
      {a.why&&<div style={{background:`${NG}08`,border:`1px solid ${NG}30`,padding:"10px 12px",marginBottom:12}}>
        <div style={{fontSize:9,color:NG,fontFamily:mono,letterSpacing:1.5,marginBottom:4}}>WHY THIS MATTERS TO YOU</div>
        <div style={{fontSize:11,color:"#3a7c1a",fontFamily:mono,lineHeight:1.5}}>{a.why}</div>
      </div>}
      {a.tags?.length>0&&<div style={{display:"flex",flexWrap:"wrap",gap:6}}>{a.tags.map((t,j)=><span key={j} style={{fontSize:9,fontFamily:mono,color:"#2a5c1a",padding:"2px 6px",border:"1px solid #151515"}}>#{t}</span>)}</div>}
    </div>}
    <div style={{position:"absolute",bottom:8,right:12,fontSize:10,color:"#1a3310",fontFamily:"monospace"}}>{ex?"▲":"▼"}</div>
  </div>
}

function Cfg({interests:ii,setInterests:sI,onClose,onRefresh}){
  const[ci,sCi]=useState("");
  const tog=x=>sI(p=>p.includes(x)?p.filter(i=>i!==x):[...p,x]);
  const add=()=>{const t=ci.trim().toLowerCase();if(t&&!ii.includes(t)){sI(p=>[...p,t]);sCi("")}};
  return <div style={{position:"fixed",inset:0,background:`${DB}f5`,zIndex:100,overflowY:"auto",padding:20}}>
    <div style={{maxWidth:500,margin:"0 auto"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:30}}>
        <Glow text="// CONFIGURE FEED" tag="h2" style={{color:NG,fontSize:16,fontFamily:mono,margin:0}}/>
        <Btn onClick={onClose} small>✕ CLOSE</Btn>
      </div>
      <div style={{color:"#2a5c1a",fontSize:10,fontFamily:mono,letterSpacing:2,textTransform:"uppercase",marginBottom:12}}>YOUR ACTIVE INTERESTS</div>
      <div style={{display:"flex",flexWrap:"wrap",gap:8,marginBottom:24}}>{ii.map(i=><Chip key={i} label={i} on onClick={()=>tog(i)}/>)}</div>
      <div style={{color:"#2a5c1a",fontSize:10,fontFamily:mono,letterSpacing:2,textTransform:"uppercase",marginBottom:12}}>ADD CUSTOM INTEREST</div>
      <div style={{display:"flex",gap:8,marginBottom:24}}>
        <input value={ci} onChange={e=>sCi(e.target.value)} onKeyDown={e=>e.key==="Enter"&&add()} placeholder="type something..." style={{flex:1,background:CB,border:`1px solid ${CBD}`,color:NG,padding:"10px 14px",fontSize:12,fontFamily:mono,outline:"none",borderRadius:0}}/>
        <Btn onClick={add} small>+ ADD</Btn>
      </div>
      <div style={{color:"#2a5c1a",fontSize:10,fontFamily:mono,letterSpacing:2,textTransform:"uppercase",marginBottom:12}}>SUGGESTED</div>
      <div style={{display:"flex",flexWrap:"wrap",gap:8,marginBottom:30}}>{SUG.filter(s=>!ii.includes(s)).map(s=><Chip key={s} label={s} on={false} onClick={()=>tog(s)}/>)}</div>
      <Btn onClick={()=>{onRefresh();onClose()}} style={{width:"100%"}}>⟳ RELOAD FEED WITH NEW CONFIG</Btn>
    </div>
  </div>
}

export default function App(){
  const[arts,sA]=useState([]),[ld,sL]=useState(false),[ii,sI]=useState(DEF),[cfg,sCfg]=useState(false),[err,sE]=useState(null),[ok,sOk]=useState(false);

  const go=useCallback(async()=>{
    sL(true);sE(null);sA([]);
    try{
      const r=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:4000,tools:[{type:"web_search_20250305",name:"web_search"}],messages:[{role:"user",content:`You are a curator for a cyberpunk-themed personalized news feed. The user's interests are: ${ii.join(", ")}.

Search the web for the most interesting, recent, and high-quality articles across these interests. Prioritize: 1) Content from lesser-known, niche, or independent sources 2) Genuinely interesting or surprising findings 3) Filter out clickbait and SEO spam 4) Mix of deep dives, breaking news, and obscure gems.

Search for several interests to get a diverse feed. After searching, respond ONLY with a JSON array (no markdown, no backticks) of 8-12 objects: {"title":"headline","source":"site name","category":"interest area","summary":"2-3 sentences, edgy cyberpunk tone like a hacker friend","why":"1 sentence matching user interests","priority":"high/medium/low","obscurity":"mainstream/niche/hidden gem","tags":["tag1","tag2"]}

Return ONLY the JSON array.`}]})});
      const d=await r.json();
      let t=d.content.filter(i=>i.type==="text").map(i=>i.text).join("\n").replace(/```json|```/g,"").trim();
      sA(JSON.parse(t));sOk(true);
    }catch(e){console.error(e);sE("Signal lost. Connection disrupted. Try again.")}
    finally{sL(false)}
  },[ii]);

  return <div style={{minHeight:"100vh",background:DB,color:NG,fontFamily:mono,position:"relative"}}>
    <div style={{position:"fixed",inset:0,pointerEvents:"none",zIndex:9999,background:"repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(57,255,20,.02) 2px,rgba(57,255,20,.02) 4px)"}}/>
    {cfg&&<Cfg interests={ii} setInterests={sI} onClose={()=>sCfg(false)} onRefresh={go}/>}

    <div style={{padding:"16px 20px",borderBottom:`1px solid ${CBD}`,background:`linear-gradient(180deg,${DB},#050505)`,position:"sticky",top:0,zIndex:50}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",maxWidth:600,margin:"0 auto"}}>
        <div>
          <Glow text="NETRUNNER" tag="h1" style={{fontSize:20,fontWeight:900,letterSpacing:4,color:NG,margin:0}}/>
          <div style={{fontSize:8,letterSpacing:3,color:"#1a3310",textTransform:"uppercase",marginTop:2}}>AI-CURATED INTEL FEED ◆ v2.0.77</div>
        </div>
        <div style={{display:"flex",gap:8}}>
          <Btn onClick={()=>sCfg(true)} small>⚙</Btn>
          <Btn onClick={go} small disabled={ld}>⟳</Btn>
        </div>
      </div>
    </div>

    <div style={{maxWidth:600,margin:"0 auto",padding:"0 12px 40px"}}>
      {!ok&&!ld&&<div style={{textAlign:"center",padding:"60px 20px"}}>
        <div style={{fontSize:64,marginBottom:20,filter:`drop-shadow(0 0 15px ${NG})`}}>☠</div>
        <Glow text="JACK IN" tag="h2" style={{fontSize:24,color:NG,letterSpacing:6,marginBottom:16}}/>
        <p style={{color:"#2a5c1a",fontSize:12,lineHeight:1.8,maxWidth:320,margin:"0 auto 24px"}}>Your AI-powered intel feed awaits, runner. Configure your interests and let the algorithm find what the mainstream misses.</p>
        <div style={{display:"flex",gap:12,justifyContent:"center",flexWrap:"wrap"}}>
          <Btn onClick={()=>sCfg(true)}>⚙ CONFIGURE</Btn>
          <Btn onClick={go}>▶ LAUNCH FEED</Btn>
        </div>
        <div style={{marginTop:30,padding:16,border:`1px solid ${CBD}`,background:CB,textAlign:"left"}}>
          <div style={{fontSize:9,color:NG,letterSpacing:2,marginBottom:8}}>ACTIVE INTERESTS ({ii.length})</div>
          <div style={{display:"flex",flexWrap:"wrap",gap:6}}>{ii.map(i=><span key={i} style={{fontSize:10,color:NG,padding:"2px 8px",border:`1px solid ${NG}30`,background:`${NG}08`}}>{i}</span>)}</div>
        </div>
      </div>}

      {ld&&<Loader/>}
      {err&&<div style={{textAlign:"center",padding:"40px 20px",color:NG}}><div style={{fontSize:32,marginBottom:16}}>⚠</div><p style={{fontSize:12,marginBottom:16}}>{err}</p><Btn onClick={go}>RETRY CONNECTION</Btn></div>}

      {arts.length>0&&!ld&&<>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"16px 4px 8px"}}>
          <div style={{fontSize:9,color:"#1a3310",letterSpacing:2}}>{arts.length} SIGNALS INTERCEPTED</div>
          <div style={{fontSize:9,color:NG,letterSpacing:1,textShadow:`0 0 5px ${NG}40`}}>● LIVE</div>
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:8}}>{arts.map((a,i)=><Card key={i} article={a} index={i}/>)}</div>
        <div style={{textAlign:"center",padding:"30px 0"}}><Btn onClick={go}>⟳ SCAN AGAIN</Btn><div style={{fontSize:9,color:"#1a3310",marginTop:12,letterSpacing:1}}>EACH SCAN DISCOVERS NEW SIGNALS</div></div>
      </>}
    </div>

    <div style={{position:"fixed",bottom:0,left:0,right:0,height:2,background:NG,boxShadow:`0 0 10px ${NG}`}}/>
  </div>
}