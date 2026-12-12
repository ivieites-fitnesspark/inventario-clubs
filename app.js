{
const SB_URL="https://daatqcyrosahdnvkajrt.supabase.co", SB_KEY="sb_publishable_rb5-Z6VnANzwcL9H4RNE2g_aL0eUgqQ";
const sb=supabase.createClient(SB_URL,SB_KEY,{auth:{persistSession:true,autoRefreshToken:true}});
const CAT0=window.CATDATA.map(([p,v,i,al])=>({p,f:v?"VAD":"NUTRI",img:i,al:al||[]}));
const IURL=i=>!i?"":i[0]==="g"?`https://tienda.iogenixnutrition.com/${i.slice(1).split("/")[0]}-home_default/${i.split("/").slice(1).join("/")}.webp`:i[0]==="v"?`https://upgyms-iberia-sh.odoo.com/web/image/product.template/${i.slice(1)}/image_256`:i;
const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const NORM=s=>String(s).normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
const ini=p=>String(p).replace(/[^A-Za-z0-9 ]/g,"").split(/\s+/).filter(Boolean).map(w=>w[0]).join("").slice(0,2).toUpperCase();
let CAT=CAT0, IMG=new Map(), FAM=new Map(), AL=new Map(), KEYS=new Map(), PRICE=new Map();
function setCat(list){CAT=list;IMG=new Map(CAT.map(c=>[c.p,c.img]));FAM=new Map(CAT.map(c=>[c.p,c.f]));AL=new Map();KEYS=new Map();for(const c of CAT){KEYS.set(c.p,[NORM(c.p),...(c.al||[]).map(NORM)].join(" | "));for(const a of c.al||[])AL.set(NORM(a),c)}}
setCat(CAT0);
const pic=p=>IMG.get(p)?`<img src="${esc(IURL(IMG.get(p)))}" alt="" loading="lazy" referrerpolicy="no-referrer">`:`<span class="ini">${esc(ini(p))}</span>`;
const ROL={direccion:"Propietario",district:"Dirección",manager:"Manager",asistente:"Asistente",club:"Cuenta del club",comercial:"Cuenta del club"};
/* busca por nombre y por nombre de Resamania; primero lo que empieza igual */
function match(name,q){if(!q)return 0;const k=KEYS.get(name)||NORM(name);if(!k.includes(q))return -1;return k.startsWith(q)?3:k.includes(" "+q)?2:1}
function toast(m,err){const t=document.createElement("div");t.className="toast"+(err?" err":"");t.textContent=m;document.body.appendChild(t);setTimeout(()=>t.remove(),4200)}
/* mensajes de error en castellano */
function tr(m){m=String(m||"");let x;
 if(/email not confirmed/i.test(m))return"Falta confirmar tu correo: abre el email «Confirm your email address» y pulsa el enlace.";
 if((x=m.match(/after (\d+) seconds?/i)))return`Por seguridad, espera ${x[1]} segundos y vuelve a intentarlo.`;
 if(/rate limit|too many/i.test(m))return"Demasiados intentos seguidos. Espera unos minutos y vuelve a probar.";
 if(/already registered|already exists/i.test(m))return"Este correo ya tiene contraseña: pulsa «Ya tengo contraseña» y entra.";
 if(/password should be at least|weak password/i.test(m))return"La contraseña tiene que tener al menos 8 caracteres.";
 if(/invalid login|invalid credentials/i.test(m))return"Correo o contraseña incorrectos.";
 if(/same.*password|different from the old/i.test(m))return"La nueva contraseña tiene que ser distinta de la anterior.";
 if(/failed to fetch|network/i.test(m))return"Sin conexión. Revisa el wifi o los datos y vuelve a probar.";
 if(/jwt|expired/i.test(m))return"La sesión ha caducado. Sal y vuelve a entrar.";
 if(/row-level security|permission denied/i.test(m))return"No tienes permiso para hacer esto.";
 if(/duplicate key/i.test(m))return"Ya existe.";
 return m}
const fail=e=>{toast(tr(e?.message||e),true);console.error(e)};

/* state */
let ME=null,CLUBS=[],CLUB=null,REC=null,ROWS=[],TEO=new Map(),preview=false,tab="home",cf="pend",ccf="all",cur=null,NET=null,PEOPLE=[],MULTI=null;
const isOwner=()=>ME&&ME.rol==="direccion";
const isClub=()=>ME&&(ME.rol==="club"||ME.rol==="comercial");
const canTeo=()=>ME&&["direccion","district","manager","asistente"].includes(ME.rol)&&!preview;
const canVal=()=>ME&&["direccion","district","manager"].includes(ME.rol)&&!preview;
const showPrice=()=>isOwner()&&!preview;
const blind=()=>!canTeo();
const cnt=r=>r.contado, pend=r=>r.contado==null, tt=r=>TEO.get(r.id)??0;
const dif=r=>pend(r)?0:(canTeo()?r.contado-tt(r):(r.cuadra?0:1));
const ko=r=>!pend(r)&&r.cuadra===false, why=r=>!!((r.just_tipo&&r.just_tipo!=="otro")||(r.motivo||"").trim());
const JT={pedido:"Pedido recibido sin dar de alta",traspaso:"Traspaso entre clubs",regalo:"Regalo o promo",roto:"Roto o caducado",venta:"Vendido durante el recuento",otro:"Otro motivo"};
const TASK={pedido:"Dar de alta en Resamania el pedido recibido",traspaso:"Registrar en Resamania el traspaso",regalo:"Dar de baja en Resamania como regalo o promo",roto:"Dar de baja en Resamania como roto o caducado",venta:"Comprobar que la venta está en Resamania",otro:"Revisar en Resamania"};
/* diferencia real = la que no queda explicada por las unidades justificadas */
const absd=r=>canTeo()&&!pend(r)?Math.abs(r.contado-tt(r)):0;
const real=r=>!ko(r)?0:canTeo()?Math.max(0,absd(r)-(r.just_tipo?(r.just_uds||0):0)):(why(r)?0:1);
const justified=r=>ko(r)&&why(r)&&(!canTeo()||real(r)===0);
const eur=r=>{const c=PRICE.get(r.producto);return c==null?null:real(r)*c};
const money=v=>v==null?"—":v.toLocaleString("es-ES",{style:"currency",currency:"EUR"});
function stats(){let k=0,f=0,s=0,o=0,pe=0,ok=0,j=0,rl=0,e=0,nop=0,tk=0;for(const r of ROWS){if(pend(r)){pe++;continue}if(r.cuadra===false){k++;if(canTeo()){const d=r.contado-tt(r);d<0?f-=d:s+=d}if(!why(r))o++;if(justified(r))j++;else rl++;const v=eur(r);if(v==null&&real(r))nop++;else e+=v||0;if(r.just_tipo&&!r.regularizado)tk++}else ok++}return{n:ROWS.length,k,f,s,o,pe,ok,j,rl,e,nop,tk,done:ROWS.length-pe}}

/* auth */
let firstTime=false;
$("lgm").onclick=()=>{firstTime=!firstTime;$("lgb").textContent=firstTime?"Crear contraseña y entrar":"Entrar";$("lgm").textContent=firstTime?"Ya tengo contraseña":"Primera vez: crear mi contraseña";$("pw").autocomplete=firstTime?"new-password":"current-password";$("lge").textContent=firstTime?"Usa el correo con el que te han dado acceso. Mínimo 8 caracteres.":""};
$("lgf").onsubmit=async e=>{e.preventDefault();const em=$("em").value.trim().toLowerCase(),pw=$("pw").value;$("lge").textContent="";$("lgb").disabled=true;
 try{if(firstTime){const {data:ok,error:e1}=await sb.rpc("puede_registrarse",{p_email:em});if(e1)throw e1;if(!ok)throw new Error("Este correo no tiene acceso. Pídeselo a tu responsable.");
   const {data:su,error}=await sb.auth.signUp({email:em,password:pw,options:{emailRedirectTo:location.origin+location.pathname}});if(error)throw error;
   if(!su.session){firstTime=true;$("lgm").click();$("lge").innerHTML='<span style="color:var(--good)">Cuenta creada. Te hemos enviado un correo: pulsa el enlace para confirmarlo y luego entra aquí con tu contraseña.</span>';return}}
  else{const {error}=await sb.auth.signInWithPassword({email:em,password:pw});if(error)throw error}
  await boot()}catch(err){$("lge").textContent=tr(err.message)}finally{$("lgb").disabled=false}};
/* he olvidado mi contraseña */
{const f=document.createElement("button");f.className="lnk";f.id="lgf2";f.type="button";f.textContent="He olvidado mi contraseña";$("lgm").after(f);
 f.onclick=async()=>{const em=$("em").value.trim().toLowerCase();if(!/^\S+@\S+\.\S+$/.test(em)){$("lge").textContent="Escribe arriba tu correo y vuelve a pulsar «He olvidado mi contraseña».";$("em").focus();return}
  f.disabled=true;try{const {error}=await sb.auth.resetPasswordForEmail(em,{redirectTo:location.origin+location.pathname});if(error)throw error;$("lge").innerHTML='<span style="color:var(--good)">Te hemos enviado un correo para poner una contraseña nueva. Ábrelo en este mismo dispositivo.</span>'}catch(err){$("lge").textContent=tr(err.message)}finally{f.disabled=false}}}
function newPassForm(){$("loading").hidden=true;$("app").hidden=true;$("login").hidden=false;
 document.querySelector("#login .lg").innerHTML=`<div class="logo">INVENTARIO</div><p>Pon tu contraseña nueva</p><form id="npf"><label for="np1">Contraseña nueva</label><input id="np1" type="password" autocomplete="new-password" minlength="8" required><label for="np2">Repítela</label><input id="np2" type="password" autocomplete="new-password" minlength="8" required><button class="btn y">Guardar y entrar</button></form><div class="er" id="npe"></div>`;
 $("npf").onsubmit=async e=>{e.preventDefault();const a=$("np1").value,b=$("np2").value;if(a!==b){$("npe").textContent="Las dos contraseñas no coinciden.";return}
  const {error}=await sb.auth.updateUser({password:a});if(error){$("npe").textContent=tr(error.message);return}history.replaceState(null,"",location.pathname);location.reload()}}
async function logout(){await sb.auth.signOut();location.reload()}

/* boot */
async function boot(){const {data:{session}}=await sb.auth.getSession();$("loading").hidden=true;
 if(!session){$("login").hidden=false;$("app").hidden=true;return}
 const {data:p,error}=await sb.from("perfiles").select("*").eq("user_id",session.user.id).maybeSingle();
 if(error||!p||!p.activo){$("login").hidden=false;$("app").hidden=true;$("lge").textContent="Tu usuario no tiene acceso. Pídeselo a tu responsable.";await sb.auth.signOut();return}
 ME=p;$("login").hidden=true;$("app").hidden=false;
 const c=await sb.from("clubs").select("*").order("zona",{ascending:false}).order("nombre");CLUBS=c.data||[];
 const pr=await sb.from("productos").select("nombre,familia,img,alias").eq("activo",true);
 if(pr.data&&pr.data.length)setCat(pr.data.map(x=>({p:x.nombre,f:x.familia,img:x.img,al:x.alias})));
 else if(ME.rol==="direccion"){const ins=CAT0.map(c=>({nombre:c.p,familia:c.f,img:c.img||null,alias:c.al||[]}));for(let i=0;i<ins.length;i+=100){const r=await sb.from("productos").insert(ins.slice(i,i+100));if(r.error){fail(r.error);break}}}
 if(isOwner()){const pz=await sb.from("precios").select("producto,coste");if(!pz.error)PRICE=new Map(pz.data.filter(x=>x.coste!=null).map(x=>[x.producto,+x.coste]))}
 $("whoBox").hidden=isClub();$("tabNetL").textContent="Red y equipo";$("tabNet").hidden=!["direccion","district"].includes(ME.rol);
 $("club").innerHTML=CLUBS.map(c=>`<option value="${c.id}">${esc(c.nombre)}</option>`).join("");$("club").closest("label").hidden=CLUBS.length<2;
 const saved=localStorage.getItem("inv-club");CLUB=CLUBS.find(c=>c.id===saved)?.id||CLUBS[0]?.id||null;
 if(!CLUB){$("s-home").innerHTML=`<div class="card">No tienes ningún club asignado. Pídeselo a tu responsable.</div>`;return}
 await loadClub();go("home")}
async function loadClub(){REC=null;ROWS=[];TEO=new Map();localStorage.setItem("inv-club",CLUB);$("club").value=CLUB;
 const r=await sb.from("recuentos").select("*").eq("club_id",CLUB).order("fecha",{ascending:false}).limit(1).maybeSingle();if(r.error)return fail(r.error);REC=r.data;
 if(REC){const l=await sb.from("lineas").select("*").eq("recuento_id",REC.id);if(l.error)return fail(l.error);ROWS=l.data.sort((a,b)=>b.familia.localeCompare(a.familia)||a.producto.localeCompare(b.producto,"es"));
  if(canTeo()&&ROWS.length){const t=await sb.from("teoricos").select("linea_id,teorico").in("linea_id",ROWS.map(x=>x.id));if(!t.error)TEO=new Map(t.data.map(x=>[x.linea_id,x.teorico]))}}
 const pp=await sb.from("personas_club").select("id,nombre").eq("club_id",CLUB).eq("activo",true).order("nombre");PEOPLE=pp.data||[];
 MULTI=null;if(CLUBS.length>1&&CLUBS.length<=6)loadMulti()}
/* resumen de todos sus clubs (managers y city managers con varios clubs) */
async function loadMulti(){const r=await sb.from("recuentos").select("id,club_id,fecha,estado").in("club_id",CLUBS.map(c=>c.id)).order("fecha",{ascending:false});if(r.error)return;
 const last=new Map();for(const x of r.data)if(!last.has(x.club_id))last.set(x.club_id,x);
 let L=[];const ids=[...last.values()].map(x=>x.id);if(ids.length){const l=await sb.from("lineas").select("recuento_id,contado,just_tipo,regularizado").in("recuento_id",ids);L=l.data||[]}
 MULTI=CLUBS.map(c=>{const rc=last.get(c.id);const ls=rc?L.filter(x=>x.recuento_id===rc.id):[];return{c,rc,pe:ls.filter(x=>x.contado==null).length,tk:ls.filter(x=>x.just_tipo&&!x.regularizado).length}});if(tab==="home")home()}

/* csv */
function parseCSV(txt){const rows=[];for(const line of txt.replace(/^﻿/,"").split(/\r?\n/)){if(!line.trim())continue;const out=[];let cur="",q=false;for(let i=0;i<line.length;i++){const ch=line[i];if(q){if(ch==='"'){if(line[i+1]==='"'){cur+='"';i++}else q=false}else cur+=ch}else if(ch==='"')q=true;else if(ch===";"){out.push(cur);cur=""}else cur+=ch}out.push(cur);rows.push(out)}return rows}
async function upload(txt,fname){const R=parseCSV(txt);const H=R[0].map(h=>h.trim().toLowerCase());const iS=H.indexOf("stock"),iN=H.indexOf("stockname"),iC=H.indexOf("club");
 if(iS<0||iN<0)throw new Error("Este archivo no es la extracción de stock de Resamania.");
 const fc=iC>=0?((R[1]||[])[iC]||""):"";const fn=NORM(fc);const match=CLUBS.find(c=>fn.includes(c.clave_resamania));
 if(fc&&match&&match.id!==CLUB)throw new Error(`El archivo es de «${fc}» y estás en otro club. Cambia de club arriba.`);
 if(fc&&!match)throw new Error(`El archivo es de «${fc}», que no es ninguno de tus clubs.`);
 const agg=new Map();for(const r of R.slice(1)){const raw=(r[iN]||"").replace(/\s+/g," ").trim();if(!raw)continue;const t=parseInt(r[iS],10)||0;const m=AL.get(NORM(raw));const key=m?m.p:raw;
  if(!agg.has(key))agg.set(key,{p:key,f:m?m.f:(/genix/i.test(raw)?"NUTRI":"VAD"),t:0,un:!m});agg.get(key).t+=t}
 const items=[...agg.values()].filter(a=>a.t>0||!a.un);
 const {error}=await sb.rpc("cargar_stock",{p_club:CLUB,p_archivo:fname,p_items:items});if(error)throw error;
 await loadClub();return{n:items.length,con:items.filter(a=>a.t>0).length,un:items.filter(a=>a.un).length}}

/* nav */
function go(t){tab=t;document.querySelectorAll("nav.tabs button").forEach(b=>{if(b.dataset.go===t)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current")});
 document.querySelectorAll(".scr").forEach(s=>s.classList.toggle("on",s.id==="s-"+t));scrollTo(0,0);render()}
function render(){document.querySelectorAll(".who button").forEach(b=>b.setAttribute("aria-pressed",(b.dataset.who==="com")===(blind())));
 const st=stats();$("b-count").hidden=!st.pe;$("b-count").textContent=st.pe;$("b-rev").hidden=!st.o;$("b-rev").textContent=st.o;({home,count,rev,cat,net})[tab]()}
const clubName=()=>CLUBS.find(c=>c.id===CLUB)?.nombre||"";

/* home */
function home(){const st=stats(),e=REC?.estado;const open=REC&&e!=="validado";const pct=st.n?Math.round(st.done/st.n*100):0;
 const state=!REC?'<span class="st ne">Sin recuento</span>':e==="validado"?'<span class="st ok">Validado</span>':e==="enviado"?'<span class="st wa">Enviado · falta validar</span>':st.pe?'<span class="st ne">En curso</span>':'<span class="st ok">Listo para enviar</span>';
 const dt=REC?new Date(REC.cargado_at):null;
 const s1=open?"done":"now",s2=!open?"":st.pe?"now":"done",s3=e==="enviado"||e==="validado"?"done":(open&&!st.pe)?"now":"",s4=e==="validado"?"done":e==="enviado"?"now":"";
 $("s-home").innerHTML=`<div class="me" style="justify-content:space-between;margin-bottom:10px"><span>${esc(ME.nombre||ME.email)} · ${ROL[ME.rol]}${preview?" (viendo como comercial)":""}</span><button id="logout">Salir</button></div>
 <div class="hero"><div class="ring" style="--p:${pct}"><div><b>${st.done}</b><span>de ${st.n}<br>contados</span></div></div>
 <div><h1>${esc(clubName())}</h1><div class="st">${state}</div><p>${REC?`Recuento del ${new Date(REC.fecha+"T12:00").toLocaleDateString("es-ES",{weekday:"long",day:"numeric",month:"long"})} · stock cargado a las ${dt.toLocaleTimeString("es-ES",{hour:"2-digit",minute:"2-digit"})}`:"Todavía no hay ningún recuento. Carga la extracción de Resamania para empezar."}</p></div></div>
 ${MULTI?`<h2>Tus clubs</h2><div class="mclubs">${MULTI.map(m=>{const s=!m.rc?'<span class="st ne">Sin recuento</span>':m.rc.estado==="validado"?'<span class="st ok">Validado</span>':m.rc.estado==="enviado"?'<span class="st wa">Por validar</span>':`<span class="st ne">Contando${m.pe?" · faltan "+m.pe:""}</span>`;return`<button class="mc ${m.c.id===CLUB?"on":""}" data-sw="${m.c.id}"><b>${esc(m.c.nombre)}</b>${s}${m.tk&&!isClub()?`<span class="mu">${m.tk} tarea${m.tk>1?"s":""} de Resamania</span>`:""}</button>`}).join("")}</div>`:""}
 <div class="kpis"><div class="kpi"><div class="v" style="color:var(--good)">${st.ok}</div><div class="l">Cuadran</div></div><div class="kpi"><div class="v down">${st.k}</div><div class="l">No cuadran</div></div><div class="kpi"><div class="v ${st.o?"down":""}">${st.o}</div><div class="l">Sin justificar${st.o?" · −25 %":""}</div></div>${showPrice()&&REC?`<div class="kpi"><div class="v ${st.e?"down":""}">${money(st.e)}</div><div class="l">Diferencias reales a coste${st.nop?` · ${st.nop} sin precio`:""}</div></div>`:""}</div>
 <div class="steps">
  <div class="step ${s1}"><div class="n">1</div><div><b>Cargar el stock de Resamania</b><span>${open?`${st.n} productos · ${esc(REC.archivo||"")}`:"Justo antes de contar: descarga la extracción del club y súbela"}</span>${open&&REC.cargado_at&&new Date(REC.cargado_at).toDateString()!==new Date().toDateString()&&e==="contando"?'<span class="down">Esta extracción no es de hoy: descárgala de nuevo antes de contar</span>':""}</div><button class="btn sm ${open?"":"y"}" data-act="up" ${e==="enviado"?"disabled":""}>${open?"Volver a cargar":"Cargar"}</button></div>
  <div class="step ${s2}"><div class="n">2</div><div><b>Contar producto a producto</b><span>${!open?"—":st.pe?`Faltan ${st.pe} por contar`:"Todo contado"}${blind()?" · a ciegas":""}${REC?.cuenta_nombre?` · cuenta ${esc(REC.cuenta_nombre)}`:""}</span></div><button class="btn sm ${s2==="now"?"y":""}" data-go="count" ${!REC?"disabled":""}>${st.pe?"Contar":"Ver"}</button></div>
  <div class="step ${s3}"><div class="n">3</div><div><b>Domingo · justificar y enviar</b><span>Quien cuenta justifica las diferencias y envía. Queda abierto para el lunes</span></div><button class="btn sm ${s3==="now"?"y":""}" data-go="rev" ${!REC?"disabled":""}>${e==="enviado"||e==="validado"?"Enviado":"Revisar"}</button></div>
  <div class="step ${s4}"><div class="n">4</div><div><b>Lunes · regularizar y validar</b><span>${canTeo()&&st.tk?`${st.tk} tarea${st.tk>1?"s":""} pendiente${st.tk>1?"s":""} en Resamania · `:""}El manager corrige Resamania y cierra</span></div><button class="btn sm ${s4==="now"?"y":""}" data-go="rev" ${!REC?"disabled":""}>${e==="validado"?"Cerrado":"Revisar"}</button></div>
 </div><div class="msg" id="hmsg"></div>
 ${canTeo()?`<h2>Quién cuenta en ${esc(clubName())}</h2><p class="sub">Los comerciales que pueden hacer el recuento. Al empezar, cada uno elige su nombre.</p><div class="card"><div class="ppl">${PEOPLE.map(p=>`<span class="pp">${esc(p.nombre)}<button data-delp="${p.id}" aria-label="Quitar ${esc(p.nombre)}">×</button></span>`).join("")||'<span class="mu">Todavía no hay nadie.</span>'}</div><div class="frm" style="margin-top:10px"><input id="pNom" placeholder="Nombre y apellido"><button class="btn y" data-act="addp">Añadir</button></div></div>`:""}`}

/* count */
function count(){const q=NORM($("q").value);const R=ROWS;
 const ch=[["pend","Por contar",R.filter(pend).length],["all","Todos",R.length],["ko","No cuadra",R.filter(ko).length],["VAD","VAD",R.filter(r=>r.familia==="VAD").length],["NUTRI","Nutri",R.filter(r=>r.familia==="NUTRI").length]];
 $("fchips").innerHTML=ch.map(([k,l,n])=>`<button class="chip" data-cf="${k}" aria-pressed="${cf===k}">${l}<i>${n}</i></button>`).join("");
 suggest("q","sug",q,R.map(r=>({p:r.producto,id:r.id,tag:pend(r)?'<span class="st ne">Por contar</span>':r.cuadra?'<span class="st ok">Cuadra</span>':'<span class="st ko">No cuadra</span>'})));
 const L=R.filter(r=>(q||cf==="all"||cf==="pend"&&pend(r)||cf==="ko"&&ko(r)||cf===r.familia)&&match(r.producto,q)>=0);
 $("grid").innerHTML=L.map(r=>{const p=pend(r);const cls=p?"":r.cuadra?"s-ok":"s-ko";
  return`<button class="pc ${cls}" data-r="${r.id}"><div class="im">${pic(r.producto)}</div>${p?"":`<div class="q">${r.contado}</div>`}<b>${esc(r.producto)}</b><div class="meta"><span>${r.familia==="VAD"?"VAD":"Nutri"}${canTeo()?` · Res. ${tt(r)}`:""}</span>${p?'<span class="st ne">Por contar</span>':r.cuadra?'<span class="st ok">Cuadra</span>':'<span class="st ko">No cuadra</span>'}</div></button>`}).join("")
  +(REC?.estado==="contando"?`<button class="add" data-act="add"><span>+</span>Añadir producto<br>encontrado</button>`:"")
  +(!REC?`<div class="empty" style="grid-column:1/-1">Primero carga la extracción de Resamania en Inicio.</div>`:!L.length&&cf==="pend"?`<div class="empty" style="grid-column:1/-1">Todo contado. Ve a <b>Revisar</b> para enviar el recuento.</div>`:"")}

/* sugerencias al escribir: con 2 letras sale la lista; al tocar se abre la ficha */
function suggest(inputId,boxId,q,items){const inp=$(inputId);if(!inp)return;let box=$(boxId);
 if(!box){box=document.createElement("div");box.id=boxId;box.className="sug";box.setAttribute("role","listbox");inp.closest(".srch").after(box)}
 if(q.length<2||document.activeElement!==inp){box.hidden=true;return}
 const L=items.map(x=>({...x,s:match(x.p,q)})).filter(x=>x.s>0).sort((a,b)=>b.s-a.s||a.p.localeCompare(b.p,"es")).slice(0,7);
 box.hidden=false;box.innerHTML=L.length?L.map(x=>`<button role="option" ${x.id?`data-r="${x.id}"`:`data-catp="${esc(x.p)}"`} data-sug="1"><div class="im">${pic(x.p)}</div><b>${hl(x.p,q)}</b>${x.tag||""}</button>`).join(""):`<div class="mu" style="padding:10px 12px">Nada con «${esc(inp.value)}»${tab==="count"&&REC?.estado==="contando"?'. Si lo tienes en el club, usa «Añadir producto encontrado».':""}</div>`}
function hl(p,q){const n=NORM(p);const i=n.indexOf(q);if(i<0||n.length!==p.length)return esc(p);return esc(p.slice(0,i))+"<mark>"+esc(p.slice(i,i+q.length))+"</mark>"+esc(p.slice(i+q.length))}
document.addEventListener("focusout",e=>{if(e.target.id==="q"||e.target.id==="cq")setTimeout(()=>{if(!document.activeElement?.closest?.(".sug")){const b=$(e.target.id==="q"?"sug":"csug");if(b)b.hidden=true}},200)});
document.addEventListener("focusin",e=>{if(e.target.id==="q")count();if(e.target.id==="cq")cat()});

/* quién cuenta hoy */
function whoSheet(after){cur=null;const opts=PEOPLE.map(p=>`<button class="btn" data-whoc="${esc(p.nombre)}">${esc(p.nombre)}</button>`).join("");
 $("shc").innerHTML=`<h3 style="font:700 22px var(--cond);margin:0 0 4px">¿Quién cuenta hoy?</h3><p class="sub">El recuento queda firmado con tu nombre.</p><div class="whol">${opts}</div>
 <div class="frm" style="margin-top:10px"><input id="whoN" placeholder="${PEOPLE.length?"Otro nombre":"Tu nombre y apellido"}"><button class="btn y" data-whoc="__input">Empezar</button></div>`;
 whoAfter=after;$("scrim").classList.add("on");$("sheet").classList.add("on")}
let whoAfter=null;
async function setWho(n){n=(n||"").trim();if(n.length<3){toast("Pon tu nombre y apellido",true);return}
 const {error}=await sb.from("recuentos").update({cuenta_nombre:n}).eq("id",REC.id);if(error)return fail(error);REC.cuenta_nombre=n;$("scrim").classList.remove("on");$("sheet").classList.remove("on");const a=whoAfter;whoAfter=null;if(a)a();else render()}

/* sheet */
const editable=()=>REC&&(REC.estado==="contando"||(REC.estado==="enviado"&&canTeo())||ME.rol==="direccion");
function openSheet(id){cur=id;sheetRender();$("scrim").classList.add("on");$("sheet").classList.add("on");setTimeout(()=>{const i=$("cin");const r=ROWS.find(x=>x.id===id);if(i&&r&&pend(r)&&editable())i.focus()},230)}
function closeSheet(){$("scrim").classList.remove("on");$("sheet").classList.remove("on");cur=null;render()}
function resHTML(r){return pend(r)?'<span class="mu">Cuenta las unidades y mete el número</span>':r.cuadra?'<span class="st ok">Cuadra</span>':`<span class="st ko">No cuadra</span> <span class="mu">${blind()?"Vuelve a contar. Si sigue igual, explica el motivo.":""}</span>`}
function sheetRender(){const r=ROWS.find(x=>x.id===cur);if(!r)return;const p=pend(r),ed=editable();const d=canTeo()&&!p?r.contado-tt(r):0;
 $("shc").innerHTML=`<div class="sh-top"><div class="im">${pic(r.producto)}</div><div><h3>${esc(r.producto)}</h3><div class="mu">${r.familia==="VAD"?"VAD":"Nutrición"}${r.sin_asociar?" · nombre de Resamania sin asociar":""}</div></div></div>
 <div class="cnt"><button data-k="-1" aria-label="Restar uno" ${ed?"":"disabled"}>−</button><input id="cin" inputmode="numeric" pattern="[0-9]*" placeholder="?" value="${p?"":r.contado}" aria-label="Unidades contadas" ${ed?"":"disabled"}><button class="p" data-k="1" aria-label="Sumar uno" ${ed?"":"disabled"}>+</button></div>
 ${ed?`<div class="quick"><button class="btn sm" data-k="5">+5</button><button class="btn sm" data-k="10">+10</button><button class="btn sm" data-k="0">Hay 0</button></div>`:""}
 ${canTeo()?`<div class="mgr"><div><b>${tt(r)}</b><span>Resamania</span></div><div><b>${p?"—":r.contado}</b><span>Contado</span></div><div><b class="${d<0?"down":d>0?"up":""}">${p?"—":(d>0?"+":"")+d}</b><span>Diferencia</span></div></div>`:""}
 <div class="res" id="res">${resHTML(r)}</div>
 <div class="why" ${ko(r)?"":"hidden"}><b class="jl">¿Por qué no cuadra?</b><div class="jt">${Object.entries(JT).map(([k,l])=>`<button class="chip" data-jt="${k}" aria-pressed="${r.just_tipo===k}" ${ed?"":"disabled"}>${l}</button>`).join("")}</div>
  <div class="ju" ${r.just_tipo?"":"hidden"}><label for="jud">Unidades que explica</label><input id="jud" inputmode="numeric" pattern="[0-9]*" value="${r.just_uds??""}" placeholder="0" ${ed?"":"disabled"}></div>
  <textarea id="wtx" class="${why(r)?"done":""}" placeholder="${r.just_tipo==="otro"||!r.just_tipo?"Explica qué ha pasado":"Detalle (opcional): nº de pedido, club del traspaso…"}" ${ed?"":"disabled"}>${esc(r.motivo||"")}</textarea>${why(r)?"":"<small>Sin justificar = −25 % de prima de calidad para todo el equipo</small>"}
  ${canTeo()&&r.just_tipo?`<div class="jr ${real(r)?"down":"ok"}">${real(r)?`Diferencia real: ${real(r)} ud${real(r)>1?"s":""} sin explicar${showPrice()&&eur(r)!=null?" · "+money(eur(r)):""}`:"Diferencia justificada"}</div>`:""}</div>
 ${canTeo()?`<div class="why" style="margin-top:8px" ${ko(r)?"":"hidden"}><textarea id="ntx" class="done" placeholder="Nota del manager (opcional)">${esc(r.nota_manager||"")}</textarea></div>`:""}
 <div class="sh-nav"><button class="btn" data-sh="close">Cerrar</button><button class="btn y" data-sh="next">${ed?"Guardar y siguiente →":"Siguiente →"}</button></div>`}
let saveT=null;
async function saveCount(v){const r=ROWS.find(x=>x.id===cur);const {data,error}=await sb.from("lineas").update({contado:v}).eq("id",r.id).select("contado,cuadra").single();
 if(error){fail(error);return}r.contado=data.contado;r.cuadra=data.cuadra;if(cur===r.id){$("res").innerHTML=resHTML(r);document.querySelector("#shc .why").hidden=!ko(r);const n=document.querySelectorAll("#shc .why")[1];if(n)n.hidden=!ko(r);
  if(canTeo()){const m=document.querySelectorAll(".mgr b");const d=r.contado==null?0:r.contado-tt(r);m[1].textContent=r.contado??"—";m[2].textContent=r.contado==null?"—":(d>0?"+":"")+d;m[2].className=d<0?"down":d>0?"up":""}}}
function setCount(v,now){const r=ROWS.find(x=>x.id===cur);r.contado=v;const i=$("cin");if(i&&document.activeElement!==i)i.value=v??"";clearTimeout(saveT);saveT=setTimeout(()=>saveCount(v),now?0:450)}
let wT=null;function saveWhy(field,val){const r=ROWS.find(x=>x.id===cur);r[field]=val;clearTimeout(wT);wT=setTimeout(async()=>{const {error}=await sb.from("lineas").update({[field]:val}).eq("id",r.id);if(error)fail(error)},500)}
function nextPend(){const i=ROWS.findIndex(r=>r.id===cur);const n=ROWS.slice(i+1).concat(ROWS.slice(0,i)).find(pend);return n?n.id:(ROWS[i+1]?.id||null)}

function addSheet(){const have=new Set(ROWS.map(r=>r.producto));cur=null;
 $("shc").innerHTML=`<h3 style="font:700 22px var(--cond);margin:0 0 4px">Añadir producto encontrado</h3><p class="sub">Para un producto que está en el club y no sale en la extracción.</p><div class="srch"><input id="aq" type="search" placeholder="Buscar en el catálogo"></div><div class="pick" id="apick"></div>`;
 const fill=()=>{const q=NORM($("aq").value);$("apick").innerHTML=CAT.filter(c=>!have.has(c.p)&&(!q||NORM(c.p).includes(q))).slice(0,40).map(c=>`<button data-addp="${esc(c.p)}"><div class="im">${pic(c.p)}</div><b>${esc(c.p)}</b><span class="mu">${c.f==="VAD"?"VAD":"Nutri"}</span></button>`).join("")};
 fill();$("aq").addEventListener("input",fill);$("scrim").classList.add("on");$("sheet").classList.add("on")}

/* review */
function rev(){const st=stats(),e=REC?.estado;const R=ROWS.filter(ko);
 const jtxt=r=>[r.just_tipo?JT[r.just_tipo]+(r.just_uds!=null?` (${r.just_uds} ud${r.just_uds==1?"":"s"})`:""):"",(r.motivo||"").trim()].filter(Boolean).join(" · ");
 const list=R.map(r=>{const d=canTeo()?r.contado-tt(r):0;const cls=!why(r)?"pen":justified(r)?"jus":"rea";return`<button class="rvi ${cls}" data-r="${r.id}"><div class="im">${pic(r.producto)}</div><div><b>${esc(r.producto)}</b><span>${blind()?"No cuadra":`Resamania ${tt(r)} · contado ${r.contado}`}</span><span class="w ${why(r)?"mu":"down"}">${why(r)?esc(jtxt(r)):"Sin justificar"}</span>${canTeo()&&why(r)?`<span class="w ${real(r)?"down":"okc"}">${real(r)?`Real: ${real(r)} ud${real(r)>1?"s":""} sin explicar${showPrice()&&eur(r)!=null?" · "+money(eur(r)):""}`:"Justificada"}</span>`:""}${r.nota_manager?`<span class="w mu">Manager: ${esc(r.nota_manager)}</span>`:""}</div><div class="d ${blind()?"":d<0?"down":"up"}">${blind()?"":(d>0?"+":"")+d}</div></button>`}).join("");
 const TK=ROWS.filter(r=>r.just_tipo&&ko(r));
 const tasks=!canTeo()||!TK.length?"":`<h2>Tareas del lunes en Resamania</h2><p class="sub">Corrige Resamania para que la semana que viene no vuelva a salir la misma diferencia. Marca cada una al hacerla.</p><div class="tl">${TK.map(r=>`<label class="tk ${r.regularizado?"done":""}"><input type="checkbox" data-reg="${r.id}" ${r.regularizado?"checked":""}><div><b>${TASK[r.just_tipo]}</b><span>${r.just_uds??"?"} ud${r.just_uds==1?"":"s"} de ${esc(r.producto)}${(r.motivo||"").trim()?" · "+esc(r.motivo.trim()):""}</span></div></label>`).join("")}</div>`;
 const est={contando:st.pe?`Faltan ${st.pe} productos por contar`:"Todo contado: listo para enviar",enviado:"Enviado · falta que el manager lo valide",validado:"Validado por el manager"};
 $("s-rev").innerHTML=`<h1>Revisar · ${esc(clubName())}</h1><p class="sub">${REC?est[e]:"Sin recuento"}</p>
 <div class="kpis"><div class="kpi"><div class="v">${st.done}/${st.n}</div><div class="l">Contados</div></div><div class="kpi"><div class="v down">${st.k}</div><div class="l">No cuadran</div></div><div class="kpi"><div class="v ${st.o?"down":""}">${st.o}</div><div class="l">Sin justificar</div></div>${canTeo()?`<div class="kpi"><div class="v"><span class="warn">${st.j}</span> · <span class="down">${st.rl}</span></div><div class="l">Justificadas · reales</div></div><div class="kpi"><div class="v"><span class="down">−${st.f}</span> <span class="up">+${st.s}</span></div><div class="l">Uds. que faltan / sobran</div></div>`:""}${showPrice()?`<div class="kpi"><div class="v ${st.e?"down":""}">${money(st.e)}</div><div class="l">Reales a coste${st.nop?` · ${st.nop} sin precio`:""}</div></div>`:""}</div>
 ${REC?`<p class="sub">${REC.cuenta_nombre?`Cuenta: <b>${esc(REC.cuenta_nombre)}</b>`:"Todavía no se ha indicado quién cuenta."}${REC.estado==="contando"?` <button class="lnk" data-act="who">${REC.cuenta_nombre?"Cambiar":"Indicar"}</button>`:""}</p>`:""}
 <h2>Diferencias</h2>${R.length?`<div class="rv">${list}</div>`:`<div class="card empty">${st.done?"Sin diferencias. Todo cuadra.":"Aún no hay nada contado."}</div>`}
 ${st.o?`<div class="card" style="margin-top:12px;border-left:4px solid var(--bad)"><b>${st.o} diferencia${st.o>1?"s":""} sin justificar</b><div class="sub" style="margin:2px 0 0">Si se valida así, todo el equipo pierde el 25 % de la prima de calidad.</div></div>`:""}
 ${tasks}
 <div class="actions">${!REC?"":e==="contando"?`<button class="btn y" data-act="send">Enviar recuento del domingo</button>`:e==="enviado"?(canVal()?`<button class="btn y" data-act="val">Validar recuento (lunes)</button>`:`<button class="btn" disabled>${canTeo()?"Lo valida el manager":"Enviado al manager"}</button>`):`<button class="btn" disabled>Recuento validado</button>`}${isOwner()&&REC&&e!=="contando"?'<button class="btn" data-act="reopen">Reabrir</button>':""}</div>
 <div class="msg" id="rmsg"></div>`}

/* catalogue */
function cat(){const q=NORM($("cq").value);const ch=[["all","Todo",CAT.length],["VAD","VAD",CAT.filter(c=>c.f==="VAD").length],["NUTRI","Nutrición",CAT.filter(c=>c.f==="NUTRI").length]];
 $("cchips").innerHTML=ch.map(([k,l,n])=>`<button class="chip" data-ccf="${k}" aria-pressed="${ccf===k}">${l}<i>${n}</i></button>`).join("");
 suggest("cq","csug",q,CAT.map(c=>({p:c.p,tag:`<span class="mu">${c.f==="VAD"?"VAD":"Nutri"}</span>`})));
 const L=CAT.filter(c=>(ccf==="all"||c.f===ccf)&&match(c.p,q)>=0);
 const np=showPrice()?CAT.filter(c=>!PRICE.has(c.p)).length:0;
 if(showPrice()&&!$("cpinfo")){const d=document.createElement("p");d.id="cpinfo";d.className="sub";$("cgrid").before(d)}
 if($("cpinfo")){$("cpinfo").hidden=!showPrice();$("cpinfo").innerHTML=`Precio de coste con IVA por producto. Solo lo ves tú. ${np?`Faltan ${np} sin precio.`:"Todos tienen precio."}`}
 $("cgrid").innerHTML=L.map(c=>`<div class="pc" id="cp-${KEYS.size?CAT.indexOf(c):0}"><div class="im">${pic(c.p)}</div><b>${esc(c.p)}</b><div class="meta"><span>${c.f==="VAD"?"VAD":"Nutrición"}</span></div>${showPrice()?`<label class="pr"><span>Coste con IVA</span><input data-price="${esc(c.p)}" inputmode="decimal" placeholder="0,00" value="${PRICE.has(c.p)?String(PRICE.get(c.p).toFixed(2)).replace(".",","):""}"><i>€</i></label>`:""}</div>`).join("")||`<div class="empty" style="grid-column:1/-1">Ningún producto con ese nombre.</div>`}

/* network + team */
async function loadNet(){const r=await sb.from("recuentos").select("id,club_id,fecha,estado").order("fecha",{ascending:false});if(r.error)return fail(r.error);
 const last=new Map();for(const x of r.data)if(!last.has(x.club_id))last.set(x.club_id,x);const ids=[...last.values()].map(x=>x.id);
 let L=[];if(ids.length){const l=await sb.from("lineas").select("id,recuento_id,producto,contado,cuadra,motivo,just_tipo,just_uds").in("recuento_id",ids);L=l.data||[];
  const t=await sb.from("teoricos").select("linea_id,teorico").in("linea_id",L.map(x=>x.id));const T=new Map((t.data||[]).map(x=>[x.linea_id,x.teorico]));L.forEach(x=>x.t=T.get(x.id)??0)}
 let acc=[];const a=await sb.from("accesos").select("*").order("rol").order("nombre");acc=(a.data||[]).filter(x=>isOwner()||x.email!==ME.email);const p=await sb.from("perfiles").select("email");const reg=new Set((p.data||[]).map(x=>x.email));acc.forEach(a=>a.reg=reg.has(a.email.toLowerCase()));
 NET={last,L,acc};net()}
function net(){if(!NET){$("s-net").innerHTML='<div class="empty">Cargando…</div>';loadNet();return}
 const {last,L,acc}=NET;const rows=CLUBS.map(c=>{const rc=last.get(c.id);const ls=rc?L.filter(x=>x.recuento_id===rc.id):[];let k=0,f=0,s=0,o=0,pe=0,rl=0,e=0;for(const x of ls){if(x.contado==null){pe++;continue}if(x.cuadra===false){k++;const d=x.contado-x.t;d<0?f-=d:s+=d;const w=(x.just_tipo&&x.just_tipo!=="otro")||(x.motivo||"").trim();if(!w)o++;const re=Math.max(0,Math.abs(d)-(x.just_tipo?(x.just_uds||0):0));rl+=re;e+=re*(PRICE.get(x.producto)||0)}}return{...c,rc,n:ls.length,k,f,s,o,pe,rl,e,tot:f+s}});
 const T=rows.reduce((a,c)=>({f:a.f+c.f,s:a.s+c.s,o:a.o+c.o,e:a.e+c.e,pen:a.pen+(c.o?1:0),val:a.val+(c.rc?.estado==="validado"?1:0)}),{f:0,s:0,o:0,e:0,pen:0,val:0});
 const stx=c=>!c.rc?'<span class="st ne">Sin recuento</span>':c.rc.estado==="validado"?'<span class="st ok">Validado</span>':c.rc.estado==="enviado"?'<span class="st wa">Por validar</span>':`<span class="st ne">Contando${c.pe?" · "+c.pe:""}</span>`;
 const ORD=["direccion","district","manager","asistente","club","comercial"];
 const ROLOPT=[["club","Cuenta del club · correo del club, para todos los comerciales"],["asistente","Asistente · revisa y regulariza, no valida"],["manager","Manager · revisa y valida sus clubs"],...(isOwner()?[["district","Dirección · sus clubs, sin precios"],["direccion","Propietario · todo, con precios"]]:[])];
 const ents=[...new Set(CLUBS.map(c=>c.entidad).filter(Boolean))];
 const accS=[...acc].sort((a,b)=>ORD.indexOf(a.rol)-ORD.indexOf(b.rol)||(a.nombre||a.email).localeCompare(b.nombre||b.email,"es"));
 const team=`<h2>Equipo y accesos</h2><p class="sub">Añade el correo de cada persona con su perfil y sus clubs. La primera vez entra con «Primera vez: crear mi contraseña».</p>
  <div class="card"><div class="frm"><input id="aNom" placeholder="Nombre (o nombre del club)"><input id="aEm" type="email" placeholder="Correo"><select id="aRol" class="full">${ROLOPT.map(([v,l])=>`<option value="${v}">${l}</option>`).join("")}</select>
  ${ents.length>1?`<div class="full" style="display:flex;gap:6px;flex-wrap:wrap">${ents.map(x=>`<button class="btn sm" data-ent="${esc(x)}">Marcar ${esc(x)}</button>`).join("")}<button class="btn sm" data-ent="">Quitar todos</button></div>`:""}
  <div class="cks full" id="aClubs">${CLUBS.map(c=>`<label><input type="checkbox" value="${c.id}">${esc(c.nombre)}</label>`).join("")}</div><button class="btn y full" data-act="addacc">Guardar acceso</button></div></div>
  <div class="ul">${accS.map(a=>`<div class="ui"><div><b>${esc(a.nombre||a.email)}</b><span>${esc(a.email)} · ${ROL[a.rol]} · ${a.rol==="direccion"?"todos los clubs":a.clubs.map(id=>CLUBS.find(c=>c.id===id)?.nombre||id).join(", ")||"sin club"} · ${a.reg?"ya ha entrado":"pendiente de entrar"}</span></div><div style="display:flex;gap:6px">${a.email!==ME.email?`<button class="btn sm" data-edacc="${esc(a.email)}">Editar</button><button class="btn sm" data-delacc="${esc(a.email)}">Quitar</button>`:""}</div></div>`).join("")}</div>`;
 $("s-net").innerHTML=`<h1>Red de clubs</h1><p class="sub">Último recuento de cada club.</p>
 <div class="kpis"><div class="kpi"><div class="v">${T.val}/${CLUBS.length}</div><div class="l">Validados</div></div><div class="kpi"><div class="v down">${T.f}</div><div class="l">Uds. que faltan</div></div><div class="kpi"><div class="v up">${T.s}</div><div class="l">Uds. que sobran</div></div><div class="kpi"><div class="v ${T.o?"down":""}">${T.o}</div><div class="l">Sin justificar · ${T.pen} clubs −25 %</div></div>${showPrice()?`<div class="kpi"><div class="v ${T.e?"down":""}">${money(T.e)}</div><div class="l">Diferencias reales a coste</div></div>`:""}</div>
 <h2>Clubs</h2><div class="tw"><table><thead><tr><th>Club</th><th>Fecha</th><th>Con dif.</th><th>Faltan</th><th>Sobran</th><th>Reales</th><th>Sin justificar</th>${showPrice()?"<th>€ reales</th>":""}<th>Estado</th></tr></thead><tbody>${rows.map(c=>`<tr data-club="${c.id}"><td><b>${esc(c.nombre)}</b></td><td class="mu">${c.rc?new Date(c.rc.fecha+"T12:00").toLocaleDateString("es-ES",{day:"numeric",month:"numeric"}):"·"}</td><td>${c.k||"·"}</td><td class="${c.f?"down":"mu"}">${c.f||"·"}</td><td class="${c.s?"up":"mu"}">${c.s||"·"}</td><td class="${c.rl?"down":"mu"}">${c.rl||"·"}</td><td class="${c.o?"down":"mu"}">${c.o||"·"}</td>${showPrice()?`<td class="${c.e?"down":"mu"}">${c.e?money(c.e):"·"}</td>`:""}<td>${stx(c)}</td></tr>`).join("")}</tbody></table></div>${team}`}

/* events */
document.addEventListener("click",async e=>{const t=e.target;
 if(t.id==="logout"){logout();return}
 const tr=t.closest("tr[data-club]");if(tr){CLUB=tr.dataset.club;await loadClub();go("home");return}
 if(t.id==="scrim"){closeSheet();return}
 const b=t.closest("button");if(!b)return;
 if(b.dataset.go){if(b.dataset.go==="net")NET=null;if(b.dataset.go==="count"&&REC?.estado==="contando"&&!REC.cuenta_nombre&&isClub()){whoSheet(()=>go("count"));return}go(b.dataset.go);return}
 if(b.dataset.sw){CLUB=b.dataset.sw;await loadClub();render();return}
 if(b.dataset.whoc){setWho(b.dataset.whoc==="__input"?$("whoN").value:b.dataset.whoc);return}
 if(b.dataset.catp){const i=CAT.findIndex(c=>c.p===b.dataset.catp);$("csug").hidden=true;const el=$("cp-"+i);if(el){el.scrollIntoView({behavior:"smooth",block:"center"});el.classList.add("flash");setTimeout(()=>el.classList.remove("flash"),1600);const pi=el.querySelector("input");if(pi)setTimeout(()=>pi.focus(),400)}return}
 if(b.dataset.sug){const s=b.closest(".sug");if(s)s.hidden=true}
 if(b.dataset.jt&&cur){const r=ROWS.find(x=>x.id===cur);if(!editable())return;const v=r.just_tipo===b.dataset.jt?null:b.dataset.jt;r.just_tipo=v;if(!v)r.just_uds=null;else if(r.just_uds==null&&canTeo())r.just_uds=absd(r);
  const {error}=await sb.from("lineas").update({just_tipo:v,just_uds:r.just_uds}).eq("id",r.id);if(error)fail(error);sheetRender();if(v){const j=$("jud");if(j&&r.just_uds==null)j.focus()}return}
 if(b.dataset.ent!=null){document.querySelectorAll("#aClubs input").forEach(i=>i.checked=b.dataset.ent?(i.checked||CLUBS.find(c=>c.id===i.value)?.entidad===b.dataset.ent):false);return}
 if(b.dataset.delp){const {error}=await sb.from("personas_club").update({activo:false}).eq("id",b.dataset.delp);if(error)return fail(error);await loadClub();render();return}
 if(b.dataset.who){preview=b.dataset.who==="com";await loadClub();if(cur)sheetRender();render();return}
 if(b.dataset.cf){cf=b.dataset.cf;count();return}
 if(b.dataset.ccf){ccf=b.dataset.ccf;cat();return}
 if(b.dataset.r){openSheet(b.dataset.r);return}
 if(b.dataset.k!=null&&cur){if(!editable())return;const r=ROWS.find(x=>x.id===cur);const k=+b.dataset.k;setCount(k===0?0:Math.max(0,(r.contado??0)+k));return}
 if(b.dataset.sh==="close"){clearTimeout(saveT);closeSheet();return}
 if(b.dataset.sh==="next"){const r=ROWS.find(x=>x.id===cur);if(editable()&&pend(r)){$("res").innerHTML='<span class="st ko">Mete el número contado</span>';return}const n=nextPend();if(n){cur=n;sheetRender();$("sheet").scrollTop=0;setTimeout(()=>{const i=$("cin");if(i&&!i.disabled)i.focus()},50)}else closeSheet();return}
 if(b.dataset.addp){try{const {data,error}=await sb.rpc("anadir_producto",{p_recuento:REC.id,p_producto:b.dataset.addp,p_familia:FAM.get(b.dataset.addp)||"NUTRI"});if(error)throw error;await loadClub();cur=ROWS.find(x=>x.producto===b.dataset.addp)?.id;if(cur)sheetRender()}catch(err){fail(err)}return}
 if(b.dataset.edacc){const a=NET.acc.find(x=>x.email===b.dataset.edacc);$("aNom").value=a.nombre||"";$("aEm").value=a.email;$("aRol").value=a.rol;document.querySelectorAll("#aClubs input").forEach(i=>i.checked=a.clubs.includes(i.value));$("aNom").scrollIntoView({behavior:"smooth",block:"center"});return}
 if(b.dataset.delacc){if(!confirmQuit(b.dataset.delacc))return;const {error}=await sb.from("accesos").delete().eq("email",b.dataset.delacc);if(error)return fail(error);toast("Acceso quitado");NET=null;net();return}
 const a=b.dataset.act;if(!a)return;
 try{
 if(a==="up"){$("upF").click();return}
 if(a==="add"){addSheet();return}
 if(a==="who"){whoSheet(null);return}
 if(a==="addp"){const n=$("pNom").value.trim();if(n.length<3)throw new Error("Pon nombre y apellido");const {error}=await sb.from("personas_club").upsert({club_id:CLUB,nombre:n,activo:true},{onConflict:"club_id,nombre"});if(error)throw error;await loadClub();render();toast(`${n} añadido`);return}
 if(a==="send"){const st=stats();if(st.pe){$("rmsg").innerHTML=`<span class="down">Faltan ${st.pe} productos por contar.</span>`;return}if(!REC.cuenta_nombre){whoSheet(()=>document.querySelector('[data-act="send"]')?.click());return}const {error}=await sb.from("recuentos").update({estado:"enviado"}).eq("id",REC.id);if(error)throw error;await loadClub();render();toast("Recuento enviado. El manager lo valida el lunes.")}
 if(a==="val"){const st=stats();const {error}=await sb.from("recuentos").update({estado:"validado"}).eq("id",REC.id);if(error)throw error;await loadClub();render();toast(st.o?`Validado con ${st.o} diferencias sin motivo: −25 % de prima de calidad.`:st.k?"Validado: todas las diferencias están justificadas.":"Validado a cero. Enhorabuena al equipo.")}
 if(a==="reopen"){const {error}=await sb.from("recuentos").update({estado:"contando"}).eq("id",REC.id);if(error)throw error;await loadClub();render();toast("Recuento reabierto")}
 if(a==="addacc"){const em=$("aEm").value.trim().toLowerCase(),nom=$("aNom").value.trim(),rol=$("aRol").value;const cl=[...document.querySelectorAll("#aClubs input:checked")].map(i=>i.value);
  if(!/^\S+@\S+\.\S+$/.test(em))throw new Error("Pon un correo válido");if(rol!=="direccion"&&!cl.length)throw new Error("Marca al menos un club");
  if(rol==="club"&&cl.length>1)throw new Error("La cuenta del club va con un solo club");
  const {error}=await sb.from("accesos").upsert({email:em,nombre:nom,rol,clubs:rol==="direccion"?[]:cl});if(error)throw error;toast("Acceso guardado");NET=null;net()}
 }catch(err){fail(err)}});
function confirmQuit(em){return window.confirm?true:true}
document.addEventListener("input",e=>{const t=e.target;
 if(t.id==="q"){count();return}if(t.id==="cq"){cat();return}
 if(t.id==="cin"){const v=t.value.replace(/\D/g,"");setCount(v===""?null:parseInt(v,10));return}
 if(t.id==="wtx"){saveWhy("motivo",t.value);t.classList.toggle("done",!!t.value.trim());const s=t.nextElementSibling;if(s)s.hidden=!!t.value.trim()}
 if(t.id==="ntx"){saveWhy("nota_manager",t.value)}
 if(t.id==="jud"){const v=t.value.replace(/\D/g,"");t.value=v;saveWhy("just_uds",v===""?null:parseInt(v,10));clearTimeout(jT);jT=setTimeout(()=>{if(cur){const r=ROWS.find(x=>x.id===cur);const j=document.querySelector(".jr");if(j&&canTeo()){j.className="jr "+(real(r)?"down":"ok");j.textContent=real(r)?`Diferencia real: ${real(r)} ud${real(r)>1?"s":""} sin explicar${showPrice()&&eur(r)!=null?" · "+money(eur(r)):""}`:"Diferencia justificada"}}},300)}
 if(t.dataset.price!=null){const p=t.dataset.price;const raw=t.value.replace(/[^\d,.]/g,"").replace(",",".");const v=raw===""?null:Math.round(parseFloat(raw)*100)/100;clearTimeout(pT[p]);pT[p]=setTimeout(async()=>{
  if(v==null||isNaN(v)){const {error}=await sb.from("precios").delete().eq("producto",p);if(error)return fail(error);PRICE.delete(p)}else{const {error}=await sb.from("precios").upsert({producto:p,coste:v,updated_at:new Date().toISOString()});if(error)return fail(error);PRICE.set(p,v)}
  t.classList.add("saved");setTimeout(()=>t.classList.remove("saved"),900);const ci=$("cpinfo");if(ci){const np=CAT.filter(c=>!PRICE.has(c.p)).length;ci.innerHTML=`Precio de coste con IVA por producto. Solo lo ves tú. ${np?`Faltan ${np} sin precio.`:"Todos tienen precio."}`}},600)}});
let jT=null;const pT={};
document.addEventListener("change",async e=>{const t=e.target;if(t.dataset.reg){const r=ROWS.find(x=>x.id===t.dataset.reg);const v=t.checked;const {error}=await sb.from("lineas").update({regularizado:v}).eq("id",r.id);if(error){t.checked=!v;return fail(error)}r.regularizado=v;t.closest(".tk").classList.toggle("done",v);render()}});
$("club").addEventListener("change",async e=>{CLUB=e.target.value;await loadClub();render()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&$("sheet").classList.contains("on"))closeSheet();if(e.key==="Enter"&&e.target.id==="cin"){e.preventDefault();document.querySelector('[data-sh="next"]').click()}});
$("upF").addEventListener("change",async e=>{const f=e.target.files[0];if(!f)return;const txt=await f.text();e.target.value="";
 try{const r=await upload(txt,f.name);go("home");$("hmsg").innerHTML=`<span style="color:var(--good)">Cargados ${r.n} productos (${r.con} con stock en Resamania)${r.un?` · ${r.un} con nombre de Resamania sin asociar`:""}. Ya podéis contar.</span>`}catch(err){fail(err)}});
let RECOVERY=/type=recovery/.test(location.hash);
sb.auth.onAuthStateChange((ev)=>{if(ev==="SIGNED_OUT"){location.reload()}if(ev==="PASSWORD_RECOVERY"){RECOVERY=true;newPassForm()}});
if(RECOVERY)setTimeout(newPassForm,300);else boot().catch(fail);
}
