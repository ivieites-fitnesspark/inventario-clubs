{
const SB_URL="https://daatqcyrosahdnvkajrt.supabase.co", SB_KEY="sb_publishable_rb5-Z6VnANzwcL9H4RNE2g_aL0eUgqQ";
const sb=supabase.createClient(SB_URL,SB_KEY,{auth:{persistSession:true,autoRefreshToken:true}});
const CAT0=window.CATDATA.map(([p,v,i,al])=>({p,f:v?"VAD":"NUTRI",img:i,al:al||[]}));
const IURL=i=>!i?"":i[0]==="g"?`https://tienda.iogenixnutrition.com/${i.slice(1).split("/")[0]}-home_default/${i.split("/").slice(1).join("/")}.webp`:i[0]==="v"?`https://upgyms-iberia-sh.odoo.com/web/image/product.template/${i.slice(1)}/image_256`:i;
const $=id=>document.getElementById(id);
/* entrada con animación y destellos */
const LOGO=`<svg viewBox="0 0 452 417" aria-hidden="true"><defs><linearGradient id="lw" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f7f7f7"/><stop offset="1" stop-color="#cfd2d6"/></linearGradient><linearGradient id="ly" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3d542"/><stop offset="1" stop-color="#cfae27"/></linearGradient></defs><polygon class="c1" points="0,0 98,0 98,417 0,417" fill="url(#lw)"/><polygon class="c2" points="127,0 218,0 270,208 218,417 127,417 178,208" fill="url(#lw)"/><polygon class="c3" points="248,0 348,0 452,208 348,417 248,417 352,208" fill="url(#ly)"/></svg>`;
function sparkles(el,n,big){for(let i=0;i<n;i++){const s=document.createElement("i");s.className="spk";const a=Math.random()*Math.PI*2,r=(big?140:90)+Math.random()*(big?220:120);s.style.setProperty("--x",Math.cos(a)*r+"px");s.style.setProperty("--y",Math.sin(a)*r+"px");s.style.setProperty("--d",Math.round(Math.random()*500)+"ms");s.style.setProperty("--s",(.5+Math.random()*1.1).toFixed(2));if(Math.random()<.35)s.classList.add("w");el.appendChild(s)}}
{const rm=matchMedia("(prefers-reduced-motion: reduce)").matches;const sp=document.createElement("div");sp.id="splash";sp.innerHTML=`<div class="sp-in"><div class="sp-logo">${LOGO}</div><div class="sp-t">INVENTARIO</div><div class="sp-s">VAD &amp; NUTRI · FITNESS PARK</div></div>`;
 document.body.appendChild(sp);if(!rm)sparkles(sp.querySelector(".sp-in"),26);setTimeout(()=>sp.classList.add("out"),rm?300:1700);setTimeout(()=>sp.remove(),rm?700:2300)}
function pop(el,n){if(!el||matchMedia("(prefers-reduced-motion: reduce)").matches)return;const r=el.getBoundingClientRect(),c=document.createElement("div");c.className="popk";c.style.left=(r.left+r.width/2)+"px";c.style.top=(r.top+r.height/2)+"px";document.body.appendChild(c);sparkles(c,n||10);setTimeout(()=>c.remove(),1600)}
function celebrate(){if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;const c=document.createElement("div");c.className="celeb";document.body.appendChild(c);sparkles(c,40,true);setTimeout(()=>c.remove(),2000)}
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
let CONF=false,ME=null,CLUBS=[],CLUB=null,REC=null,ROWS=[],TEO=new Map(),preview=false,tab="home",cf="pend",ccf="all",cur=null,NET=null,PEOPLE=[],MULTI=null;
const isOwner=()=>ME&&ME.rol==="direccion";
const todayISO=()=>{const d=new Date();return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`};
const fresh=()=>!!(REC&&REC.estado==="contando"&&new Date(REC.cargado_at).toDateString()===new Date().toDateString());
const isGroup=()=>typeof CLUB==="string"&&CLUB.startsWith("*");
const groupClubs=()=>CLUB==="*ALL"?CLUBS:CLUBS.filter(c=>"*"+c.entidad===CLUB);
const canGroups=()=>ME&&["direccion","district"].includes(ME.rol)&&CLUBS.length>1;
const isClub=()=>ME&&(ME.rol==="club"||ME.rol==="comercial");
const canTeo=()=>ME&&["direccion","district","manager","asistente"].includes(ME.rol)&&!preview;
const canVal=()=>ME&&["direccion","district","manager"].includes(ME.rol)&&!preview;
const showPrice=()=>isOwner()&&!preview;
const blind=()=>!canTeo();
const cnt=r=>r.contado, pend=r=>r.contado==null, tt=r=>TEO.get(r.id)??0;
const dif=r=>pend(r)?0:(canTeo()?r.contado-tt(r):(r.cuadra?0:1));
const hideRes=()=>blind()&&REC?.estado==="contando"&&ROWS.some(pend);
const tagOf=r=>pend(r)?'<span class="st ne">Por contar</span>':hideRes()?'<span class="st an">Anotado</span>':r.cuadra?'<span class="st ok">Cuadra</span>':'<span class="st ko">No cuadra</span>';
const canEditCount=r=>{if(!editable())return false;if(!blind()||REC.estado!=="contando")return true;if(hideRes())return true;return ko(r)&&(!r.recontado||r._rc)};
const ko=r=>!pend(r)&&r.cuadra===false, why=r=>!!((r.just_tipo&&r.just_tipo!=="otro")||(r.motivo||"").trim());
const JT={pedido:"Pedido recibido sin dar de alta",traspaso:"Traspaso entre clubs",regalo:"Regalo o promo",roto:"Roto o caducado",venta:"Vendido durante el recuento",otro:"Otro motivo"};
const TASK={pedido:"Dar de alta en Resamania el pedido recibido",traspaso:"Registrar en Resamania el traspaso",regalo:"Dar de baja en Resamania como regalo o promo",roto:"Dar de baja en Resamania como roto o caducado",venta:"Comprobar que la venta está en Resamania",otro:"Revisar en Resamania"};
/* diferencia real = la que no queda explicada por las unidades justificadas */
const absd=r=>canTeo()&&!pend(r)?Math.abs(r.contado-tt(r)):0;
let ARR=new Set(),VIEW=null,HIST=[];const isArr=r=>ARR.has(r.id);
const real=r=>!ko(r)||isArr(r)?0:canTeo()?Math.max(0,absd(r)-(r.just_tipo?(r.just_uds||0):0)):(why(r)?0:1);
const justified=r=>ko(r)&&(isArr(r)||why(r)&&(!canTeo()||real(r)===0));
const eur=r=>{const c=PRICE.get(r.producto);return c==null?null:real(r)*c};
const money=v=>v==null?"—":v.toLocaleString("es-ES",{style:"currency",currency:"EUR"});
/* precios: coste de compra SIN IVA + IVA % + PVP con IVA. Las diferencias se valoran a coste CON IVA. Central (UpGym) cobra un 6 % sobre la venta sin IVA */
const RT=0.06;let PINFO=new Map();
function setPrices(list){PINFO=new Map(list.filter(x=>x.coste!=null||x.pvp!=null).map(x=>[x.producto,{coste:x.coste==null?null:+x.coste,iva:+(x.iva??21),pvp:x.pvp==null?null:+x.pvp}]));PRICE=new Map();for(const [p,v] of PINFO)if(v.coste!=null)PRICE.set(p,Math.round(v.coste*(1+v.iva/100)*100)/100)}
function margin(v){if(!v||v.coste==null||v.pvp==null)return null;const pvpSin=v.pvp/(1+v.iva/100);const rt=pvpSin*RT;const m=pvpSin-v.coste-rt;return{pvpSin,rt,m,pct:pvpSin?m/pvpSin:0,costeIva:v.coste*(1+v.iva/100)}}
const num=s=>{const t=String(s??"").replace(/[^\d,.]/g,"").replace(",",".");return t===""?null:Math.round(parseFloat(t)*100)/100};
const fmt2=v=>v==null?"":String(v.toFixed(2)).replace(".",",");
function stats(){let k=0,f=0,s=0,o=0,pe=0,ok=0,j=0,rl=0,e=0,nop=0,tk=0,ar=0;for(const r of ROWS){if(pend(r)){pe++;continue}if(r.cuadra===false){k++;if(canTeo()){const d=r.contado-tt(r);d<0?f-=d:s+=d}if(isArr(r))ar++;else if(!why(r))o++;if(justified(r))j++;else rl++;const v=eur(r);if(v==null&&real(r))nop++;else e+=v||0;if(!r.regularizado)tk++}else ok++}return{n:ROWS.length,k,f,s,o,pe,ok,j,rl,e,nop,tk,ar,done:ROWS.length-pe}}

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
 ME=p;$("login").hidden=true;$("app").hidden=false;{const wb=$("whoBox");if(isClub())wb.innerHTML='<span class="rolb">Comercial</span>';else wb.querySelector('[data-who="man"]').textContent=ROL[ME.rol]||"Manager"}
 const c=await sb.from("clubs").select("*").order("zona",{ascending:false}).order("nombre");CLUBS=c.data||[];
 const pr=await sb.from("productos").select("nombre,familia,img,alias,obligatorio,pack").eq("activo",true);
 if(pr.data&&pr.data.length)setCat(pr.data.map(x=>({p:x.nombre,f:x.familia,img:x.img,al:x.alias,ob:x.obligatorio,pk:x.pack})));
 else if(ME.rol==="direccion"){const ins=CAT0.map(c=>({nombre:c.p,familia:c.f,img:c.img||null,alias:c.al||[]}));for(let i=0;i<ins.length;i+=100){const r=await sb.from("productos").insert(ins.slice(i,i+100));if(r.error){fail(r.error);break}}}
 if(isOwner()){const pz=await sb.from("precios").select("producto,coste,iva,pvp");if(!pz.error)setPrices(pz.data)}
 $("whoBox").hidden=isClub();$("tabNetL").textContent="Red y equipo";$("tabNet").hidden=!["direccion","district"].includes(ME.rol);
 fillClubSel();$("club").closest("label").hidden=CLUBS.length<2;
 const saved=localStorage.getItem("inv-club-beta")||"BOLU";CLUB=(canGroups()&&saved&&saved.startsWith("*")&&[...$("club").options].some(o=>o.value===saved))?saved:CLUBS.find(c=>c.id===saved)?.id||(canGroups()?"*ALL":CLUBS[0]?.id)||null;
 if(!CLUB){$("s-home").innerHTML=`<div class="card">No tienes ningún club asignado. Pídeselo a tu responsable.</div>`;return}
 await loadClub();go("home")}
function fillClubSel(){const ents=[...new Set(CLUBS.map(c=>c.entidad).filter(Boolean))];
 const g=canGroups()?`<optgroup label="Vista conjunta"><option value="*ALL">★ Todos los clubs (${CLUBS.length})</option>${ents.length>1?ents.map(x=>`<option value="*${esc(x)}">★ ${esc(x)} (${CLUBS.filter(c=>c.entidad===x).length})</option>`).join(""):""}</optgroup>`:"";
 const by=ents.length>1?ents.map(x=>`<optgroup label="${esc(x)}">${CLUBS.filter(c=>c.entidad===x).map(c=>`<option value="${c.id}">${esc(c.nombre)}</option>`).join("")}</optgroup>`).join(""):CLUBS.map(c=>`<option value="${c.id}">${esc(c.nombre)}</option>`).join("");
 $("club").innerHTML=g+by}
async function fetchAll(mk){let out=[];for(let i=0;;i+=1000){const r=await mk().range(i,i+999);if(r.error)throw r.error;out=out.concat(r.data);if(r.data.length<1000)break}return out}
async function loadArr(){ARR=new Set();if(!REC)return;const a=await sb.rpc("arrastradas",{p_recuentos:[REC.id]});if(!a.error)ARR=new Set(a.data.map(x=>x.linea_id))}
async function loadClub(){REC=null;ROWS=[];TEO=new Map();CONF=false;ARR=new Set();HIST=[];localStorage.setItem("inv-club-beta",CLUB);$("club").value=CLUB;
 if(isGroup()){PEOPLE=[];MULTI=null;await loadNet(true);return}
 const r=VIEW?await sb.from("recuentos").select("*").eq("id",VIEW).maybeSingle():await sb.from("recuentos").select("*").eq("club_id",CLUB).order("fecha",{ascending:false}).limit(1).maybeSingle();if(r.error)return fail(r.error);REC=r.data;
 if(REC){const l=await sb.from("lineas").select("*").eq("recuento_id",REC.id);if(l.error)return fail(l.error);ROWS=l.data.sort((a,b)=>b.familia.localeCompare(a.familia)||a.producto.localeCompare(b.producto,"es"));ROWS.forEach(r=>r._sv=r.contado);
  if(canTeo()&&ROWS.length){const t=await sb.from("teoricos").select("linea_id,teorico").in("linea_id",ROWS.map(x=>x.id));if(!t.error)TEO=new Map(t.data.map(x=>[x.linea_id,x.teorico]))}
  await loadArr()}
 const h=await sb.rpc("resumen_semanas",{p_club:CLUB,p_n:26});HIST=h.error?[]:h.data;
 const pp=await sb.from("personas_club").select("id,nombre").eq("club_id",CLUB).eq("activo",true).order("nombre");PEOPLE=pp.data||[];
 MULTI=null;if(CLUBS.length>1&&CLUBS.length<=6)loadMulti()}
/* resumen de todos sus clubs (managers y city managers con varios clubs) */
async function loadMulti(){const r=await sb.from("recuentos").select("id,club_id,fecha,estado").in("club_id",CLUBS.map(c=>c.id)).order("fecha",{ascending:false});if(r.error)return;
 const last=new Map();for(const x of r.data)if(!last.has(x.club_id))last.set(x.club_id,x);
 let L=[];const ids=[...last.values()].map(x=>x.id);if(ids.length){const l=await sb.from("lineas").select("recuento_id,contado,cuadra,regularizado").in("recuento_id",ids);L=l.data||[]}
 MULTI=CLUBS.map(c=>{const rc=last.get(c.id);const ls=rc?L.filter(x=>x.recuento_id===rc.id):[];return{c,rc,pe:ls.filter(x=>x.contado==null).length,tk:ls.filter(x=>x.contado!=null&&x.cuadra===false&&!x.regularizado).length}});if(tab==="home")home()}

/* csv */
function parseCSV(txt){const rows=[];for(const line of txt.replace(/^﻿/,"").split(/\r?\n/)){if(!line.trim())continue;const out=[];let cur="",q=false;for(let i=0;i<line.length;i++){const ch=line[i];if(q){if(ch==='"'){if(line[i+1]==='"'){cur+='"';i++}else q=false}else cur+=ch}else if(ch==='"')q=true;else if(ch===";"){out.push(cur);cur=""}else cur+=ch}out.push(cur);rows.push(out)}return rows}
async function upload(txt,fname){const R=parseCSV(txt);const H=R[0].map(h=>h.trim().toLowerCase());const iS=H.indexOf("stock"),iN=H.indexOf("stockname"),iC=H.indexOf("club");
 if(iS<0||iN<0)throw new Error("Este archivo no es la extracción de stock de Resamania.");
 const fc=iC>=0?((R[1]||[])[iC]||""):"";const fn=NORM(fc);const match=CLUBS.find(c=>fn.includes(c.clave_resamania));
 if(fc&&match&&match.id!==CLUB)throw new Error(`El archivo es de «${fc}» y estás en otro club. Cambia de club arriba.`);
 if(fc&&!match)throw new Error(`El archivo es de «${fc}», que no es ninguno de tus clubs.`);
 const agg=new Map();for(const r of R.slice(1)){const raw=(r[iN]||"").replace(/\s+/g," ").trim();if(!raw)continue;const t=parseInt(r[iS],10)||0;const m=AL.get(NORM(raw));const key=m?m.p:raw;
  if(!agg.has(key))agg.set(key,{p:key,f:m?m.f:(/genix/i.test(raw)?"NUTRI":"VAD"),t:0,un:!m});agg.get(key).t+=t}
 const items=[...agg.values()].filter(a=>a.t>0||!a.un);for(const c of CAT)if(c.ob&&!agg.has(c.p))items.push({p:c.p,f:c.f,t:0,un:false});
 const {error}=await sb.rpc("cargar_stock",{p_club:CLUB,p_archivo:fname,p_items:items});if(error)throw error;
 await loadClub();return{n:items.length,con:items.filter(a=>a.t>0).length,un:items.filter(a=>a.un).length}}


/* si cuentan dos a la vez (ordenador y móvil), cada 15 s se trae lo que ha contado el otro */
setInterval(async()=>{if(!REC||REC.estado!=="contando"||VIEW||isGroup()||document.visibilityState!=="visible"||!["home","count","rev"].includes(tab))return;
 const {data,error}=await sb.from("lineas").select("id,contado,cuadra,recontado,contado_1").eq("recuento_id",REC.id);if(error||!data)return;let ch=false;
 for(const x of data){const r=ROWS.find(y=>y.id===x.id);if(!r||r.id===cur)continue;if(r.contado!==x.contado||r.cuadra!==x.cuadra||r.recontado!==x.recontado){Object.assign(r,x);r._sv=x.contado;ch=true}}
 if(ch&&!document.querySelector(".sug:not([hidden])"))render()},15000);
/* nav */
function go(t){tab=t;document.querySelectorAll("nav.tabs button").forEach(b=>{if(b.dataset.go===t)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current")});
 document.querySelectorAll(".scr").forEach(s=>s.classList.toggle("on",s.id==="s-"+t));scrollTo(0,0);render()}
function render(){document.querySelectorAll(".who button").forEach(b=>b.setAttribute("aria-pressed",(b.dataset.who==="com")===(blind())));
 const st=stats();$("b-count").hidden=!st.pe;$("b-count").textContent=st.pe;$("b-rev").hidden=!st.o||hideRes();$("b-rev").textContent=st.o;({home,count,rev,cat,net})[tab]()}
const clubName=()=>CLUBS.find(c=>c.id===CLUB)?.nombre||"";

/* home */
function home(){if(isGroup())return groupHome();const st=stats(),e=REC?.estado;const pct=st.n?Math.round(st.done/st.n*100):0;
 const state=!REC?'<span class="st ne">Sin recuento</span>':e==="validado"?'<span class="st ok">Revisado por el manager</span>':e==="enviado"?'<span class="st wa">Cerrado por el club · falta revisión</span>':st.pe?'<span class="st ne">Contando</span>':st.o?'<span class="st wa">Faltan justificaciones</span>':'<span class="st ok">Listo para cerrar</span>';
 const dt=REC?new Date(REC.cargado_at):null;const fr=fresh(),closed=REC&&e!=="contando";
 const canUp=!REC||e==="contando"||REC.fecha!==todayISO();
 const s1=fr||closed?"done":"now";
 const s2=closed?"done":!fr&&isClub()?"lock":!REC?"lock":st.pe?"now":"done";
 const s3=closed?"done":!REC||st.pe?"lock":st.o?"now":"done";
 const s4=closed?"done":!REC||st.pe?"lock":"now";
 const s5=e==="validado"?"done":e==="enviado"?(canVal()?"now":"wait"):"lock";
 const ic=s=>s==="done"?"✓":s==="lock"?"🔒":"";
 $("s-home").innerHTML=`<div class="me" style="justify-content:space-between;margin-bottom:10px"><span>${esc(ME.nombre||ME.email)} · ${ROL[ME.rol]}${preview?" (viendo como comercial)":""}</span><button id="logout">Salir</button></div>
 <div class="hhead"><div class="mu">${REC?new Date(REC.fecha+"T12:00").toLocaleDateString("es-ES",{weekday:"long",day:"numeric",month:"long"}):"Inventario semanal"}</div><h1>${esc(clubName())}</h1>${state}</div>
 <div class="bento">
  <button class="bx big" ${!REC||s2==="lock"?(canUp?'data-act="up"':"disabled"):closed||!st.pe?'data-go="rev"':'data-go="count"'}><span class="bl">Recuento</span><span class="bp num">${pct}<small>%</small></span><span class="bs">${REC?`${st.done} de ${st.n} contados`:"Sin empezar"}</span><span class="bc">${!REC||s2==="lock"?"Cargar el stock de hoy":closed?"Ver el recuento":st.pe?(st.done?"Seguir contando":"Empezar a contar"):st.o?"Justificar diferencias":"Validar y cerrar"}</span></button>
  ${hideRes()?`<div class="bx"><span class="bl">Anotados</span><span class="bv num">${st.done}</span></div>
  <div class="bx"><span class="bl">Por contar</span><span class="bv num">${st.pe}</span></div>`:`<div class="bx"><span class="bl">Cuadran</span><span class="bv num" style="color:var(--good)">${st.ok}</span></div>
  <div class="bx"><span class="bl">No cuadran</span><span class="bv num ${st.k?"down":""}">${st.k}</span></div>`}
  <div class="bx info"><span class="bl">${REC?"Stock cargado":"Stock"}</span><span class="bt">${REC?dt.toLocaleTimeString("es-ES",{hour:"2-digit",minute:"2-digit"}):"Pendiente"}</span><span class="bl">${REC?.cuenta_nombre?"Cuenta "+esc(REC.cuenta_nombre):REC?"Falta quién cuenta":"Carga la extracción de Resamania"}</span></div>
  <div class="bx wide ${st.o&&!hideRes()?"alert":""}"><span class="bl">Sin justificar${st.o&&!hideRes()?" · −25 % de prima":""}</span><span class="bv num ${st.o&&!hideRes()?"down":""}">${hideRes()?"—":st.o}</span>${showPrice()&&REC?`<span class="bl">Diferencias reales a coste: <b>${money(st.e)}</b>${st.nop?` · ${st.nop} sin precio`:""}</span>`:""}</div>
 </div>
  ${MULTI?`<h2>Tus clubs</h2><div class="mclubs">${MULTI.map(m=>{const s=!m.rc?'<span class="st ne">Sin recuento</span>':m.rc.estado==="validado"?'<span class="st ok">Revisado</span>':m.rc.estado==="enviado"?'<span class="st wa">Cerrado · por revisar</span>':`<span class="st ne">Contando${m.pe?" · faltan "+m.pe:""}</span>`;return`<button class="mc ${m.c.id===CLUB?"on":""}" data-sw="${m.c.id}"><b>${esc(m.c.nombre)}</b>${s}${m.tk&&!isClub()?`<span class="mu">${m.tk} tarea${m.tk>1?"s":""} de Resamania</span>`:""}</button>`}).join("")}</div>`:""}
 <h2>Domingo · por orden</h2><div class="steps">
  <div class="step ${s1}"><div class="n">${ic(s1)||1}</div><div><b>Cargar el stock de Resamania</b><span>${REC&&(fr||closed)?`${st.n} productos · ${esc(REC.archivo||"")}`:"Justo antes de contar: descarga la extracción de stock del club y súbela. Cuenta antes de abrir o después de cerrar: si se vende VAD mientras cuentas, saldrán diferencias falsas"}</span>${REC&&e==="contando"&&!fr?'<span class="down">Esta extracción no es de hoy: descárgala de nuevo antes de contar</span>':""}</div><button class="btn sm ${s1==="now"?"y":""}" data-act="up" ${canUp?"":"disabled"}>${!REC||closed?"Cargar":"Volver a cargar"}</button></div>
  <div class="step ${s2}"><div class="n">${ic(s2)||2}</div><div><b>Contar todo, producto a producto</b><span>${s2==="lock"?"Se desbloquea al cargar el stock de hoy":st.pe?`Faltan ${st.pe} por contar${blind()?" · al terminar verás qué recontar":""}`:"Todo contado"}</span></div><button class="btn sm ${s2==="now"?"y":""}" data-go="count" ${s2==="lock"?"disabled":""}>${st.pe&&!closed?"Contar":"Ver"}</button></div>
  <div class="step ${s3}"><div class="n">${ic(s3)||3}</div><div><b>Justificar las diferencias</b><span>${s3==="lock"?"Cuando esté todo contado":st.o?`${st.o} sin justificar · sin justificar = −25 % de prima`:st.k?"Todas justificadas":"No hay diferencias"}</span></div><button class="btn sm ${s3==="now"?"y":""}" data-go="rev" ${s3==="lock"?"disabled":""}>Justificar</button></div>
  <div class="step ${s4}"><div class="n">${ic(s4)||4}</div><div><b>Validar y cerrar el recuento</b><span>${closed?`Cerrado${REC.enviado_at?" el "+new Date(REC.enviado_at).toLocaleDateString("es-ES",{weekday:"long",day:"numeric"})+" a las "+new Date(REC.enviado_at).toLocaleTimeString("es-ES",{hour:"2-digit",minute:"2-digit"}):""}`:"Lo hace quien cuenta, el mismo domingo. Queda terminado"}</span></div><button class="btn sm ${s4==="now"?"y":""}" data-go="rev" ${s4==="lock"?"disabled":""}>${closed?"Cerrado":"Cerrar"}</button></div>
 </div>
 <h2>Lunes · el manager</h2><div class="steps">
  <div class="step ${s5}"><div class="n">${ic(s5)||5}</div><div><b>Revisar lo hecho y dar el visto bueno</b><span>${canTeo()&&st.tk?`${st.tk} tarea${st.tk>1?"s":""} pendiente${st.tk>1?"s":""} en Resamania · `:""}${e==="validado"?"Revisado":"No recuenta: mira las diferencias y corrige Resamania"}</span></div><button class="btn sm ${s5==="now"?"y":""}" data-go="rev" ${s5==="lock"?"disabled":""}>${e==="validado"?"Revisado":"Revisar"}</button></div>
 </div><div class="msg" id="hmsg"></div>
 ${canTeo()?`<h2>Quién cuenta en ${esc(clubName())}</h2><p class="sub">Los comerciales que pueden hacer el recuento. Al empezar, cada uno elige su nombre.</p><div class="card"><div class="ppl">${PEOPLE.map(p=>`<span class="pp">${esc(p.nombre)}<button data-delp="${p.id}" aria-label="Quitar ${esc(p.nombre)}">×</button></span>`).join("")||'<span class="mu">Todavía no hay nadie.</span>'}</div><div class="frm" style="margin-top:10px"><input id="pNom" placeholder="Nombre y apellido"><button class="btn y" data-act="addp">Añadir</button></div></div>`:""}`}

/* count */
function count(){const q=NORM($("q").value);const R=ROWS;
 if(!REC||isGroup()||(isClub()&&REC.estado==="contando"&&!fresh())){$("fchips").innerHTML="";
  suggest("q","sug",q,CAT.map(c=>({p:c.p,info:1,tag:`<span class="mu">${c.f==="VAD"?"VAD":"Nutri"}</span>`})));
  const L=CAT.filter(c=>match(c.p,q)>=0);
  $("grid").innerHTML=`<div class="card" style="grid-column:1/-1;border-left:4px solid var(--y)"><b>${isGroup()?"Para contar, elige arriba un club.":"Para contar, primero carga en Inicio la extracción de stock de hoy."}</b><div class="sub" style="margin:2px 0 0">Mientras, aquí tienes todos los productos del catálogo.</div></div>`+L.map(c=>`<div class="pc"><div class="im">${pic(c.p)}</div><b>${esc(c.p)}</b><div class="meta"><span>${c.f==="VAD"?"VAD":"Nutri"}</span></div></div>`).join("");return}
 const ch=[["pend","Por contar",R.filter(pend).length],["all","Todos",R.length],...(hideRes()?[]:[["ko","No cuadra",R.filter(ko).length]]),["VAD","VAD",R.filter(r=>r.familia==="VAD").length],["NUTRI","Nutri",R.filter(r=>r.familia==="NUTRI").length]];
 $("fchips").innerHTML=ch.map(([k,l,n])=>`<button class="chip" data-cf="${k}" aria-pressed="${cf===k}">${l}<i>${n}</i></button>`).join("");
 suggest("q","sug",q,R.map(r=>({p:r.producto,id:r.id,pend:pend(r),tag:tagOf(r)})));
 const L=R.filter(r=>(q||cf==="all"||cf==="pend"&&pend(r)||cf==="ko"&&ko(r)||cf===r.familia)&&match(r.producto,q)>=0);
 $("grid").innerHTML=L.map(r=>{const p=pend(r);const cls=p||hideRes()?"":r.cuadra?"s-ok":"s-ko";
  return`<button class="pc ${cls}" data-r="${r.id}"><div class="im">${pic(r.producto)}</div>${p?"":`<div class="q">${r.contado}</div>`}<b>${esc(r.producto)}</b><div class="meta"><span>${r.familia==="VAD"?"VAD":"Nutri"}${canTeo()?` · Res. ${tt(r)}`:""}</span>${tagOf(r)}</div></button>`}).join("")
  +(REC?.estado==="contando"?`<button class="add" data-act="add"><span>+</span>Añadir producto<br>encontrado</button>`:"")
  +(!REC?`<div class="empty" style="grid-column:1/-1">Primero carga la extracción de Resamania en Inicio.</div>`:!L.length&&cf==="pend"?`<div class="empty" style="grid-column:1/-1">Todo contado. Ve a <b>Revisar</b> para enviar el recuento.</div>`:"")}

/* sugerencias al escribir: con 2 letras sale la lista; al tocar se abre la ficha */
function suggest(inputId,boxId,q,items){const inp=$(inputId);if(!inp)return;let box=$(boxId);
 if(!box){box=document.createElement("div");box.id=boxId;box.className="sug";box.setAttribute("role","listbox");inp.closest(".srch").after(box)}
 if(document.activeElement!==inp||(q.length<2&&!(q===""&&inputId==="q"&&items.length))){box.hidden=true;return}
 const L=q===""?(items.some(x=>x.pend)?items.filter(x=>x.pend):items).slice(0,40):items.map(x=>({...x,s:match(x.p,q)})).filter(x=>x.s>0).sort((a,b)=>(b.pend?1:0)-(a.pend?1:0)||b.s-a.s||a.p.localeCompare(b.p,"es")).slice(0,8);
 box.dataset.head=q===""?(items.some(x=>x.pend)?"Por contar · toca uno para contarlo":items[0]?.info?"Catálogo · carga el stock para contar":"Todos los productos"):"";
 box.hidden=false;box.innerHTML=(box.dataset.head?`<div class="sgh">${box.dataset.head}</div>`:"")+(L.length?L.map(x=>`<button role="option" ${x.id?`data-r="${x.id}"`:x.info?`data-cinfo="1"`:`data-catp="${esc(x.p)}"`} data-sug="1"><div class="im">${pic(x.p)}</div><b>${hl(x.p,q)}</b>${x.tag||""}</button>`).join(""):`<div class="mu" style="padding:10px 12px">Nada con «${esc(inp.value)}»${tab==="count"&&REC?.estado==="contando"?'. Si lo tienes en el club, usa «Añadir producto encontrado».':""}</div>`)}
function hl(p,q){const n=NORM(p);const i=n.indexOf(q);if(i<0||n.length!==p.length)return esc(p);return esc(p.slice(0,i))+"<mark>"+esc(p.slice(i,i+q.length))+"</mark>"+esc(p.slice(i+q.length))}
document.addEventListener("focusout",e=>{if(e.target.id==="q"||e.target.id==="cq")setTimeout(()=>{if(!document.activeElement?.closest?.(".sug")){const b=$(e.target.id==="q"?"sug":"csug");if(b)b.hidden=true}},200)});
document.addEventListener("focusin",e=>{if(e.target.id==="q")count();if(e.target.id==="cq")cat()});

/* quién cuenta hoy */
function whoSheet(after){cur=null;const opts=PEOPLE.map(p=>`<button class="btn" data-whoc="${esc(p.nombre)}">${esc(p.nombre)}</button>`).join("");const ya=REC&&REC.cuenta_nombre;
 $("shc").innerHTML=`<h3 style="font:700 22px var(--cond);margin:0 0 4px">${ya?"¿Quién sigue contando?":"¿Quién empieza el recuento?"}</h3><p class="sub">${ya?`Ya ha contado: <b>${esc(REC.cuenta_nombre)}</b>. Si sigues tú, pulsa tu nombre. Si entra otro compañero, elige el suyo: el recuento queda firmado por los dos y cada producto, con quien lo contó.`:"Antes de empezar, elige tu nombre. El recuento queda firmado por quien cuenta, y si lo sigue otro compañero, se añade su nombre."}</p><div class="whol">${opts}</div>
 <div class="frm" style="margin-top:10px"><input id="whoN" placeholder="${PEOPLE.length?"Otro nombre":"Tu nombre y apellido"}"><button class="btn y" data-whoc="__input">${ya?"Seguir":"Empezar"}</button></div>`;
 whoAfter=after;$("scrim").classList.add("on");$("sheet").classList.add("on")}
let whoAfter=null;
const needWho=()=>isClub()&&REC?.estado==="contando"&&!(WHO&&WHO_REC===REC.id);
let WHO=null,WHO_REC=null;
async function setWho(n){n=(n||"").trim();if(n.length<3){toast("Pon tu nombre y apellido",true);return}
 const prev=(REC.cuenta_nombre||"").split(" · ").filter(Boolean);const all=prev.includes(n)?prev:[...prev,n];const cn=all.join(" · ");
 if(cn!==REC.cuenta_nombre){const {error}=await sb.from("recuentos").update({cuenta_nombre:cn}).eq("id",REC.id);if(error)return fail(error);REC.cuenta_nombre=cn}WHO=n;WHO_REC=REC.id;$("scrim").classList.remove("on");$("sheet").classList.remove("on");const a=whoAfter;whoAfter=null;if(a)a();else render()}

/* sheet */
const editable=()=>REC&&!VIEW&&(REC.estado==="contando"||(REC.estado==="enviado"&&canTeo())||ME.rol==="direccion");
function openSheet(id){cur=id;sheetRender();$("scrim").classList.add("on");$("sheet").classList.add("on");setTimeout(()=>{const i=$("cin");const r=ROWS.find(x=>x.id===id);if(i&&r&&pend(r)&&editable())i.focus()},230)}
function closeSheet(){$("scrim").classList.remove("on");$("sheet").classList.remove("on");cur=null;render()}
function resHTML(r){if(!pend(r)&&hideRes())return'<span class="st an">Anotado</span> <span class="mu">Cuando termines de contar todo verás qué productos hay que volver a contar.</span>';if(blind()&&REC?.estado==="contando"&&ko(r)&&!r.recontado&&!isArr(r))return'<span class="st ko">No cuadra</span> <span class="mu">Vuelve a contarlo con calma. Solo se puede recontar una vez; si sigue igual, explica el motivo.</span>';if(ko(r)&&isArr(r))return`<span class="st wa">Arrastrada</span> <span class="mu">Es la misma diferencia del domingo pasado, que no se regularizó en Resamania. No hace falta justificarla: no resta prima al equipo.</span>`;return pend(r)?'<span class="mu">Cuenta las unidades y mete el número</span>':r.cuadra?'<span class="st ok">Cuadra</span>':`<span class="st ko">No cuadra</span> <span class="mu">${blind()?"Vuelve a contar. Si sigue igual, explica el motivo.":""}</span>`}
function sheetRender(){const r=ROWS.find(x=>x.id===cur);if(!r)return;const p=pend(r),ed=canEditCount(r),edj=editable();const d=canTeo()&&!p?r.contado-tt(r):0;
 $("shc").innerHTML=`<div class="sh-top"><div class="im">${pic(r.producto)}</div><div><h3>${esc(r.producto)}</h3><div class="mu">${r.familia==="VAD"?"VAD":"Nutrición"}${r.sin_asociar?" · nombre de Resamania sin asociar":""}</div></div></div>
 <div class="cnt"><button data-k="-1" aria-label="Restar uno" ${ed?"":"disabled"}>−</button><input id="cin" inputmode="numeric" pattern="[0-9]*" placeholder="?" value="${p?"":r.contado}" aria-label="Unidades contadas" ${ed?"":"disabled"}><button class="p" data-k="1" aria-label="Sumar uno" ${ed?"":"disabled"}>+</button></div>
 ${ed?`<div class="quick"><button class="btn sm" data-k="5">+5</button><button class="btn sm" data-k="10">+10</button><button class="btn sm" data-k="0">Hay 0</button></div>`:""}
 ${ed&&!p&&REC.estado==="contando"?`<div class="addm"><span>¿Hay más en otro sitio (almacén, vitrina)?</span><div class="frm"><input id="addn" inputmode="numeric" pattern="[0-9]*" placeholder="Unidades"><button class="btn sm y" data-act="sumar">Sumar a las ${r.contado}</button></div></div>`:""}
 ${canTeo()&&r.recontado?`<div class="mu" style="margin:6px 0">Recontado: primer conteo ${r.contado_1??"—"} → ahora ${r.contado??"—"}</div>`:""}
 ${canTeo()?`<div class="mgr"><div><b>${tt(r)}</b><span>Resamania</span></div><div><b>${p?"—":r.contado}</b><span>Contado</span></div><div><b class="${d<0?"down":d>0?"up":""}">${p?"—":(d>0?"+":"")+d}</b><span>Diferencia</span></div></div>${r.contado_nombre?`<div class="mu" style="margin:6px 0">Contado por <b>${esc(r.contado_nombre)}</b></div>`:""}`:""}
 <div class="res" id="res">${resHTML(r)}</div>
 <div class="why" ${ko(r)&&!isArr(r)&&!hideRes()?"":"hidden"}><b class="jl">¿Por qué no cuadra?</b><div class="jt">${Object.entries(JT).map(([k,l])=>`<button class="chip" data-jt="${k}" aria-pressed="${r.just_tipo===k}" ${edj?"":"disabled"}>${l}</button>`).join("")}</div>
  <div class="ju" ${r.just_tipo?"":"hidden"}><label for="jud">Unidades que explica</label><input id="jud" inputmode="numeric" pattern="[0-9]*" value="${r.just_uds??""}" placeholder="0" ${edj?"":"disabled"}></div>
  <textarea id="wtx" class="${why(r)?"done":""}" placeholder="${r.just_tipo==="otro"||!r.just_tipo?"Explica qué ha pasado":"Detalle (opcional): nº de pedido, club del traspaso…"}" ${edj?"":"disabled"}>${esc(r.motivo||"")}</textarea>${why(r)?"":"<small>Sin justificar = −25 % de prima de calidad para todo el equipo</small>"}
  ${canTeo()&&r.just_tipo?`<div class="jr ${real(r)?"down":"ok"}">${real(r)?`Diferencia real: ${real(r)} ud${real(r)>1?"s":""} sin explicar${showPrice()&&eur(r)!=null?" · "+money(eur(r)):""}`:"Diferencia justificada"}</div>`:""}</div>
 ${canTeo()?`<div class="why" style="margin-top:8px" ${ko(r)?"":"hidden"}><textarea id="ntx" class="done" placeholder="Nota del manager (opcional)">${esc(r.nota_manager||"")}</textarea></div>`:""}
 <div class="sh-nav"><button class="btn" data-sh="close">Cerrar</button><button class="btn y" data-sh="next">${edj?"Guardar y siguiente →":"Siguiente →"}</button></div>`}
let saveT=null;
async function saveCount(v){const r=ROWS.find(x=>x.id===cur);if(needWho()){closeSheet();whoSheet(()=>go("count"));return}const wasP=r._sv==null;const upd={contado:v};if(WHO&&v!=null){upd.contado_nombre=WHO;r.contado_nombre=WHO}if(blind()&&REC.estado==="contando"&&!hideRes()&&r._sv!=null&&!r.recontado&&r.cuadra===false){upd.contado_1=r._sv;upd.recontado=true;r._rc=true}const {data,error}=await sb.from("lineas").update(upd).eq("id",r.id).select("contado,cuadra").single();
 if(error){fail(error);return}r.contado=data.contado;r.cuadra=data.cuadra;r._sv=data.contado;if(upd.recontado){r.recontado=true;r.contado_1=upd.contado_1}await loadArr();if(data.contado!=null){pop($("cin"),10);if(wasP&&!ROWS.some(x=>x._sv==null)){celebrate();toast("¡Todo contado! Ahora revisa las diferencias")}}if(cur===r.id){$("res").innerHTML=resHTML(r);document.querySelector("#shc .why").hidden=!ko(r)||isArr(r);const n=document.querySelectorAll("#shc .why")[1];if(n)n.hidden=!ko(r);
  if(canTeo()){const m=document.querySelectorAll(".mgr b");const d=r.contado==null?0:r.contado-tt(r);m[1].textContent=r.contado??"—";m[2].textContent=r.contado==null?"—":(d>0?"+":"")+d;m[2].className=d<0?"down":d>0?"up":""}}}
function setCount(v,now){const r=ROWS.find(x=>x.id===cur);r.contado=v;const i=$("cin");if(i&&document.activeElement!==i)i.value=v??"";clearTimeout(saveT);saveT=setTimeout(()=>saveCount(v),now?0:450)}
let wT=null;function saveWhy(field,val){const r=ROWS.find(x=>x.id===cur);const o0=stats().o;r[field]=val;{const st=stats();if(o0>0&&st.o===0&&!st.pe){celebrate();toast("Todo justificado. Ya puedes validar y cerrar")}}clearTimeout(wT);wT=setTimeout(async()=>{const {error}=await sb.from("lineas").update({[field]:val}).eq("id",r.id);if(error)fail(error)},500)}
function nextPend(){const i=ROWS.findIndex(r=>r.id===cur);const n=ROWS.slice(i+1).concat(ROWS.slice(0,i)).find(pend);return n?n.id:(ROWS[i+1]?.id||null)}

function addSheet(){const have=new Set(ROWS.map(r=>r.producto));cur=null;
 $("shc").innerHTML=`<h3 style="font:700 22px var(--cond);margin:0 0 4px">Añadir producto encontrado</h3><p class="sub">Para un producto que está en el club y no sale en la extracción.</p><div class="srch"><input id="aq" type="search" placeholder="Buscar en el catálogo"></div><div class="pick" id="apick"></div>`;
 const fill=()=>{const q=NORM($("aq").value);$("apick").innerHTML=CAT.filter(c=>!have.has(c.p)&&(!q||NORM(c.p).includes(q))).slice(0,40).map(c=>`<button data-addp="${esc(c.p)}"><div class="im">${pic(c.p)}</div><b>${esc(c.p)}</b><span class="mu">${c.f==="VAD"?"VAD":"Nutri"}</span></button>`).join("")};
 fill();$("aq").addEventListener("input",fill);$("scrim").classList.add("on");$("sheet").classList.add("on")}

/* review */
function rev(){if(isGroup())return groupRev();if(hideRes()){$("s-rev").innerHTML=`<h1>Revisar</h1><div class="card empty">Primero termina de contar todo. Te faltan ${ROWS.filter(pend).length} productos. Luego aquí verás qué hay que volver a contar y justificar.</div>`;return}const st=stats(),e=REC?.estado;const R=ROWS.filter(ko);
 const jtxt=r=>[r.just_tipo?JT[r.just_tipo]+(r.just_uds!=null?` (${r.just_uds} ud${r.just_uds==1?"":"s"})`:""):"",(r.motivo||"").trim()].filter(Boolean).join(" · ");
 const list=R.map(r=>{const d=canTeo()?r.contado-tt(r):0;const cls=isArr(r)?"arr":!why(r)?"pen":justified(r)?"jus":"rea";return`<button class="rvi ${cls}" data-r="${r.id}"><div class="im">${pic(r.producto)}</div><div><b>${esc(r.producto)}</b><span>${blind()?"No cuadra":`Resamania ${tt(r)} · contado ${r.contado}`}</span><span class="w ${why(r)||isArr(r)?"mu":"down"}">${isArr(r)?"Arrastrada del domingo anterior · no se regularizó en Resamania":why(r)?esc(jtxt(r)):"Sin justificar"}</span>${canTeo()&&why(r)?`<span class="w ${real(r)?"down":"okc"}">${real(r)?`Real: ${real(r)} ud${real(r)>1?"s":""} sin explicar${showPrice()&&eur(r)!=null?" · "+money(eur(r)):""}`:"Justificada"}</span>`:""}${r.nota_manager?`<span class="w mu">Manager: ${esc(r.nota_manager)}</span>`:""}</div><div class="d ${blind()?"":d<0?"down":"up"}">${blind()?"":(d>0?"+":"")+d}</div></button>`}).join("");
 const TK=ROWS.filter(ko);
 const ttxt=r=>{const d=r.contado-tt(r);const adj=`ajustar el stock de ${esc(r.producto)} a ${r.contado} uds (${d>0?"+":""}${d})`;
  if(isArr(r))return[`Regularizar: viene del domingo anterior`,`Hay que ${adj}`];
  if(r.just_tipo&&real(r)===0)return[TASK[r.just_tipo],`${r.just_uds??"?"} ud${r.just_uds==1?"":"s"} de ${esc(r.producto)}${(r.motivo||"").trim()?" · "+esc(r.motivo.trim()):""}`];
  if(r.just_tipo)return[TASK[r.just_tipo]+" y ajustar el resto como merma",`${r.just_uds??0} uds por el motivo y ${real(r)} como merma · en total, ${adj}`];
  return["Ajustar en Resamania como merma",`Hay que ${adj}`]};
 const tasks=!canTeo()||!TK.length?"":`<h2>Tareas del lunes en Resamania</h2><p class="sub">Todas las diferencias se corrigen en Resamania, las justificadas por su motivo y las reales como merma. Así el domingo siguiente se empieza de cero. Si una no se regulariza, la semana que viene saldrá como «arrastrada» y contará como tarea no hecha del manager.</p><div class="tl">${TK.map(r=>{const [a,b]=ttxt(r);return`<label class="tk ${r.regularizado?"done":""}"><input type="checkbox" data-reg="${r.id}" ${r.regularizado?"checked":""} ${VIEW?"disabled":""}><div><b>${a}</b><span>${b}</span></div></label>`}).join("")}</div>`;
 const hist=!HIST.length?"":`<h2>Historial de ${esc(clubName())}</h2><div class="hl">${HIST.map(h=>`<button class="hi ${REC&&h.recuento_id===REC.id?"on":""}" data-hist="${h.recuento_id}"><div><b>${new Date(h.fecha+"T12:00").toLocaleDateString("es-ES",{weekday:"short",day:"numeric",month:"short",year:"2-digit"})}</b><span class="mu">${h.cuenta_nombre?"Contó "+esc(h.cuenta_nombre):"—"}</span></div>${stPill({rc:h,pe:h.pendientes})}<div class="hn"><span><b class="${h.dif?"down":""}">${h.dif}</b> dif.</span><span><b class="${h.sin_justificar?"down":""}">${h.sin_justificar}</b> sin just.</span>${h.arrastradas?`<span><b class="warn">${h.arrastradas}</b> arrastr.</span>`:""}${canTeo()?`<span><b class="${h.uds_reales?"down":""}">${h.uds_reales}</b> uds reales</span>`:""}${h.eur_reales!=null?`<span><b class="${+h.eur_reales?"down":""}">${money(+h.eur_reales)}</b></span>`:""}${canTeo()&&h.estado!=="contando"&&h.regularizar?`<span class="down">${h.regularizar} sin regularizar</span>`:""}</div></button>`).join("")}</div>`;
 const est={contando:st.pe?`Faltan ${st.pe} productos por contar`:st.o?`Todo contado · faltan ${st.o} justificaciones`:"Todo contado y justificado: ya puedes validar y cerrar",enviado:"Cerrado por el club · falta la revisión del manager",validado:"Revisado por el manager"};
 $("s-rev").innerHTML=`${VIEW?`<div class="card vb"><b>Estás viendo el recuento del ${new Date(REC.fecha+"T12:00").toLocaleDateString("es-ES",{weekday:"long",day:"numeric",month:"long"})}</b><span class="mu">Solo lectura</span><button class="btn sm y" data-hist="">Volver al actual</button></div>`:""}<h1>Revisar · ${esc(clubName())}</h1><p class="sub">${REC?est[e]:"Sin recuento"}</p>
 <div class="kpis"><div class="kpi"><div class="v">${st.done}/${st.n}</div><div class="l">Contados</div></div><div class="kpi"><div class="v down">${st.k}</div><div class="l">No cuadran</div></div><div class="kpi"><div class="v ${st.o?"down":""}">${st.o}</div><div class="l">Sin justificar</div></div>${st.ar?`<div class="kpi"><div class="v warn">${st.ar}</div><div class="l">Arrastradas · no restan</div></div>`:""}${canTeo()?`<div class="kpi"><div class="v"><span class="warn">${st.j}</span> · <span class="down">${st.rl}</span></div><div class="l">Justificadas · reales</div></div><div class="kpi"><div class="v"><span class="down">−${st.f}</span> <span class="up">+${st.s}</span></div><div class="l">Uds. que faltan / sobran</div></div>`:""}${showPrice()?`<div class="kpi"><div class="v ${st.e?"down":""}">${money(st.e)}</div><div class="l">Reales a coste${st.nop?` · ${st.nop} sin precio`:""}</div></div>`:""}</div>
 ${REC?`<p class="sub">${REC.cuenta_nombre?`Cuenta: <b>${esc(REC.cuenta_nombre)}</b>`:"Todavía no se ha indicado quién cuenta."}${REC.estado==="contando"?` <button class="lnk" data-act="who">${REC.cuenta_nombre?"Cambiar":"Indicar"}</button>`:""}</p>`:""}
 <h2>Diferencias</h2>${R.length?`<div class="rv">${list}</div>`:`<div class="card empty">${st.done?"Sin diferencias. Todo cuadra.":"Aún no hay nada contado."}</div>`}
 ${st.o?`<div class="card" style="margin-top:12px;border-left:4px solid var(--bad)"><b>${st.o} diferencia${st.o>1?"s":""} sin justificar</b><div class="sub" style="margin:2px 0 0">Si se valida así, todo el equipo pierde el 25 % de la prima de calidad.</div></div>`:""}
 ${tasks}
 <div class="actions">${!REC||VIEW?"":e==="contando"?`<button class="btn y" data-act="send">${CONF?"Cerrar igualmente (−25 % de prima)":"Validar y cerrar el recuento"}</button>${CONF?'<button class="btn" data-act="noconf">Volver a justificar</button>':""}`:e==="enviado"?(canVal()?`<button class="btn y" data-act="val">Dar el visto bueno · revisado</button>`:`<button class="btn" disabled>${canTeo()?"Lo revisa el manager":"Cerrado · lo revisa el manager"}</button>`):`<button class="btn" disabled>Revisado por el manager</button>`}${isOwner()&&REC&&e!=="contando"?'<button class="btn" data-act="reopen">Reabrir</button>':""}</div>
 <div class="msg" id="rmsg"></div>${hist}`}

/* catalogue */
function cat(){const q=NORM($("cq").value);const ch=[["all","Todo",CAT.length],["VAD","VAD",CAT.filter(c=>c.f==="VAD").length],["NUTRI","Nutrición",CAT.filter(c=>c.f==="NUTRI").length]];
 $("cchips").innerHTML=ch.map(([k,l,n])=>`<button class="chip" data-ccf="${k}" aria-pressed="${ccf===k}">${l}<i>${n}</i></button>`).join("");
 suggest("cq","csug",q,CAT.map(c=>({p:c.p,tag:`<span class="mu">${c.f==="VAD"?"VAD":"Nutri"}</span>`})));
 const L=CAT.filter(c=>(ccf==="all"||c.f===ccf)&&match(c.p,q)>=0);
 const np=showPrice()?CAT.filter(c=>!PRICE.has(c.p)).length:0;
 if(showPrice()&&!$("cpinfo")){const d=document.createElement("p");d.id="cpinfo";d.className="sub";$("cgrid").before(d)}
 if(showPrice()&&!$("npbtn")){const d=document.createElement("button");d.id="npbtn";d.className="btn y";d.dataset.act="newp";d.textContent="+ Añadir producto nuevo";d.style.margin="0 0 10px";$("cgrid").before(d)}
 if($("cpinfo")){$("cpinfo").hidden=!showPrice();$("cpinfo").innerHTML=`Toca un producto para poner su coste, IVA y PVP. Solo lo ves tú. ${np?`<b>${np} sin precio.</b>`:"Todos tienen precio."}`}
 $("cgrid").innerHTML=L.map(c=>{const v=PINFO.get(c.p),mg=margin(v);const tag=!showPrice()?"":PRICE.has(c.p)?`<div class="prc"><span>Coste ${money(PRICE.get(c.p))}</span>${mg?`<span class="${mg.m<0?"down":"okc"}">Margen ${Math.round(mg.pct*100)} %</span>`:""}</div>`:`<div class="prc"><span class="down">Sin precio</span></div>`;
  return`<${showPrice()?`button data-pricep="${esc(c.p)}"`:"div"} class="pc" id="cp-${CAT.indexOf(c)}"><div class="im">${pic(c.p)}</div><b>${esc(c.p)}</b><div class="meta"><span>${c.f==="VAD"?"VAD":"Nutrición"}</span></div>${tag}</${showPrice()?"button":"div"}>`}).join("")||`<div class="empty" style="grid-column:1/-1">Ningún producto con ese nombre.</div>`}
/* producto nuevo (solo propietario): entra en el catálogo y se cuenta en todos los clubs */
let NPS=null;
function newProdSheet(){cur=null;NPS={f:"NUTRI"};
 $("shc").innerHTML=`<h3 style="font:700 22px var(--cond);margin:0 0 4px">Añadir producto nuevo</h3><p class="sub">Entra en el catálogo de todos los clubs. Si marcas «Contar en todos los clubs», saldrá en el recuento de todos aunque no venga en su extracción.</p>
 <div class="pfrm"><label>Nombre<input id="npN" placeholder="Tal como sale en la tienda"></label>
 <label>Familia<span class="ivas"><button class="chip" data-fam="NUTRI" aria-pressed="true">Nutrición</button><button class="chip" data-fam="VAD" aria-pressed="false">VAD</button></span></label>
 <label>Nombre en Resamania <small>opcional, para casar la extracción</small><input id="npA" placeholder="Ej.: IO.GENIX ..."></label>
 <label>Foto <small>opcional: dirección de la imagen</small><input id="npI" placeholder="https://..."></label>
 <label class="ck"><input type="checkbox" id="npO" checked> Contar en todos los clubs a partir del próximo recuento</label></div>
 <div class="sh-nav"><button class="btn" data-sh="close">Cancelar</button><button class="btn y" data-act="savenp">Añadir</button></div>`;
 $("scrim").classList.add("on");$("sheet").classList.add("on");setTimeout(()=>$("npN").focus(),200)}
async function saveNewProd(){const n=$("npN").value.trim().replace(/\s+/g," ");if(n.length<3)return toast("Pon el nombre del producto",true);
 if(CAT.some(c=>NORM(c.p)===NORM(n)))return toast("Ese producto ya está en el catálogo",true);
 const al=$("npA").value.trim();const row={nombre:n,familia:NPS.f,img:$("npI").value.trim()||null,alias:al?[al]:[],activo:true,obligatorio:$("npO").checked};
 const {error}=await sb.from("productos").insert(row);if(error)return fail(error);
 setCat([...CAT,{p:n,f:row.familia,img:row.img,al:row.alias,ob:row.obligatorio}]);NPS=null;$("scrim").classList.remove("on");$("sheet").classList.remove("on");celebrate();toast(`«${n}» añadido a todos los clubs`);render()}
/* ficha de precio y margen (solo propietario) */
function priceSheet(p){cur=null;const v=PINFO.get(p)||{coste:null,iva:FAM.get(p)==="VAD"?21:21,pvp:null};
 $("shc").innerHTML=`<div class="sh-top"><div class="im">${pic(p)}</div><div><h3>${esc(p)}</h3><div class="mu">Precio y margen · solo lo ves tú</div></div></div>
 <div class="pfrm"><label>Coste de compra <small>sin IVA</small><span class="pin"><input id="pfC" inputmode="decimal" value="${fmt2(v.coste)}" placeholder="0,00"><i>€</i></span></label>
 <label>IVA<span class="ivas">${[21,10,4].map(x=>`<button class="chip" data-iva="${x}" aria-pressed="${v.iva===x}">${x} %</button>`).join("")}</span></label>
 <label>PVP <small>con IVA</small><span class="pin"><input id="pfP" inputmode="decimal" value="${fmt2(v.pvp)}" placeholder="0,00"><i>€</i></span></label></div>
 <div class="pcalc" id="pcalc"></div>
 <div class="sh-nav"><button class="btn" data-sh="close">Cerrar</button><button class="btn y" data-savep="${esc(p)}">Guardar</button></div>`;
 PS={p,iva:v.iva};calcP();$("scrim").classList.add("on");$("sheet").classList.add("on")}
let PS=null;
function calcP(){if(!PS)return;const v={coste:num($("pfC").value),iva:PS.iva,pvp:num($("pfP").value)};const mg=margin(v);
 $("pcalc").innerHTML=`<div><span>Coste con IVA</span><b>${v.coste==null?"—":money(v.coste*(1+v.iva/100))}</b><small>Con esto se valoran las diferencias</small></div>
 <div><span>PVP sin IVA</span><b>${mg?money(mg.pvpSin):"—"}</b></div><div><span>6 % central</span><b>${mg?"−"+money(mg.rt):"—"}</b><small>Sobre la venta sin IVA</small></div>
 <div class="big"><span>Margen por unidad</span><b class="${mg&&mg.m<0?"down":"okc"}">${mg?money(mg.m)+" · "+Math.round(mg.pct*100)+" %":"—"}</b><small>PVP sin IVA − coste − 6 %</small></div>`}

/* network + team */
async function loadNet(silent){const r=await sb.from("recuentos").select("id,club_id,fecha,estado,cuenta_nombre,enviado_at").order("fecha",{ascending:false});if(r.error)return fail(r.error);
 const last=new Map();for(const x of r.data)if(!last.has(x.club_id))last.set(x.club_id,x);const ids=[...last.values()].map(x=>x.id);
 let L=[],AR=new Set();if(ids.length){try{L=await fetchAll(()=>sb.from("lineas").select("id,recuento_id,producto,familia,contado,cuadra,motivo,just_tipo,just_uds,regularizado,nota_manager,teoricos(teorico)").in("recuento_id",ids).order("id"))}catch(e){fail(e)}
  L.forEach(x=>{const t=Array.isArray(x.teoricos)?x.teoricos[0]:x.teoricos;x.t=t?.teorico??0});const a=await sb.rpc("arrastradas",{p_recuentos:ids});if(!a.error)AR=new Set(a.data.map(x=>x.linea_id))}
 let acc=[];const a=await sb.from("accesos").select("*").order("rol").order("nombre");acc=(a.data||[]).filter(x=>isOwner()||x.email!==ME.email);const p=await sb.from("perfiles").select("email");const reg=new Set((p.data||[]).map(x=>x.email));acc.forEach(a=>a.reg=reg.has(a.email.toLowerCase()));
 const pc=await sb.from("personas_club").select("club_id,nombre").eq("activo",true);NET={last,L,acc,AR,pc:pc.data||[]};if(!silent)net()}
/* vista conjunta: todos, AFE u Open Gym */
const stPill=c=>!c.rc?'<span class="st ne">Sin recuento</span>':c.rc.estado==="validado"?'<span class="st ok">Revisado</span>':c.rc.estado==="enviado"?'<span class="st wa">Cerrado · por revisar</span>':`<span class="st ne">Contando${c.pe?" · faltan "+c.pe:""}</span>`;
function groupHome(){if(!NET){$("s-home").innerHTML='<div class="empty">Cargando…</div>';loadNet(true).then(render);return}
 const rows=netRows(groupClubs());const T=rows.reduce((a,c)=>({k:a.k+c.k,rl:a.rl+c.rl,o:a.o+c.o,e:a.e+c.e,cl:a.cl+(c.rc&&c.rc.estado!=="contando"?1:0),rv:a.rv+(c.rc?.estado==="validado"?1:0),pen:a.pen+(c.o?1:0)}),{k:0,rl:0,o:0,e:0,cl:0,rv:0,pen:0});
 const name=CLUB==="*ALL"?"Todos los clubs":CLUB.slice(1);const pct=rows.length?Math.round(T.cl/rows.length*100):0;
 const order=[...rows].sort((a,b)=>(b.e-a.e)||(b.rl-a.rl)||(b.o-a.o)||a.nombre.localeCompare(b.nombre,"es"));
 $("s-home").innerHTML=`<div class="me" style="justify-content:space-between;margin-bottom:10px"><span>${esc(ME.nombre||ME.email)} · ${ROL[ME.rol]}</span><button id="logout">Salir</button></div>
 <div class="hero"><div class="ring" style="--p:${pct}"><div><b>${T.cl}</b><span>de ${rows.length}<br>cerrados</span></div></div><div><h1>${esc(name)}</h1><p>${T.rv} revisados por el manager · ${rows.length-T.cl} sin cerrar</p></div></div>
 <div class="kpis"><div class="kpi"><div class="v down">${T.k}</div><div class="l">Diferencias</div></div><div class="kpi"><div class="v down">${T.rl}</div><div class="l">Uds. reales sin explicar</div></div><div class="kpi"><div class="v ${T.o?"down":""}">${T.o}</div><div class="l">Sin justificar · ${T.pen} clubs −25 %</div></div>${showPrice()?`<div class="kpi"><div class="v ${T.e?"down":""}">${money(T.e)}</div><div class="l">Reales a coste</div></div>`:""}</div>
 <h2>Clubs</h2><p class="sub">Primero los que más pierden. Toca uno para entrar.</p><div class="gclubs">${order.map(c=>`<button class="gc ${c.entidad==="Open Gym"?"og":"afe"}" data-sw="${c.id}"><div class="gt"><b>${esc(c.nombre)}</b><small>${esc(c.entidad||"")}</small></div>${stPill(c)}<div class="gn"><span><b class="${c.k?"down":""}">${c.k}</b> dif.</span><span><b class="${c.rl?"down":""}">${c.rl}</b> reales</span><span><b class="${c.o?"down":""}">${c.o}</b> sin just.</span>${c.ar?`<span><b class="warn">${c.ar}</b> arrastr. · manager</span>`:""}${showPrice()?`<span><b class="${c.e?"down":""}">${c.e?money(c.e):"0 €"}</b></span>`:""}</div>${c.rc?.cuenta_nombre?`<small class="mu">Contó ${esc(c.rc.cuenta_nombre)}</small>`:""}</button>`).join("")}</div>`}
function groupRev(){if(!NET){$("s-rev").innerHTML='<div class="empty">Cargando…</div>';loadNet(true).then(render);return}
 const ids=new Set(groupClubs().map(c=>c.id));const recs=[...NET.last.values()].filter(r=>ids.has(r.club_id));
 const by=recs.map(r=>({c:CLUBS.find(x=>x.id===r.club_id),r,ls:NET.L.filter(x=>x.recuento_id===r.id&&x.contado!=null&&x.cuadra===false)})).filter(x=>x.ls.length).sort((a,b)=>b.ls.length-a.ls.length);
 const just=x=>(x.just_tipo&&x.just_tipo!=="otro")||(x.motivo||"").trim();
 $("s-rev").innerHTML=`<h1>Diferencias · ${esc(CLUB==="*ALL"?"Todos los clubs":CLUB.slice(1))}</h1><p class="sub">Último recuento de cada club. Toca un club para entrar.</p>
 ${by.length?by.map(({c,r,ls})=>`<div class="gr"><button class="grh" data-sw="${c.id}" data-gorev="1"><b>${esc(c.nombre)}</b>${stPill({rc:r,pe:0})}<span class="mu">${ls.length} dif.</span></button>${ls.map(x=>{const d=x.contado-x.t;const re=Math.max(0,Math.abs(d)-(x.just_tipo?(x.just_uds||0):0));return`<div class="gri"><div class="im">${pic(x.producto)}</div><div><b>${esc(x.producto)}</b><span class="mu">Resamania ${x.t} · contado ${x.contado}</span><span class="${just(x)?"mu":"down"}">${just(x)?esc([x.just_tipo?JT[x.just_tipo]:"",(x.motivo||"").trim()].filter(Boolean).join(" · ")):"Sin justificar"}</span>${re?`<span class="down">Real: ${re} ud${re>1?"s":""}${showPrice()&&PRICE.has(x.producto)?" · "+money(re*PRICE.get(x.producto)):""}</span>`:""}</div><div class="d ${d<0?"down":"up"}">${d>0?"+":""}${d}</div></div>`}).join("")}</div>`).join(""):'<div class="card empty">Ninguna diferencia en estos clubs.</div>'}`}
function netRows(clubs){const {last,L}=NET;return clubs.map(c=>{const rc=last.get(c.id);const ls=rc?L.filter(x=>x.recuento_id===rc.id):[];let k=0,f=0,s=0,o=0,pe=0,rl=0,e=0,ar=0;for(const x of ls){if(x.contado==null){pe++;continue}if(x.cuadra===false){k++;const d=x.contado-x.t;d<0?f-=d:s+=d;if(NET.AR?.has(x.id)){ar++;continue}const w=(x.just_tipo&&x.just_tipo!=="otro")||(x.motivo||"").trim();if(!w)o++;const re=Math.max(0,Math.abs(d)-(x.just_tipo?(x.just_uds||0):0));rl+=re;e+=re*(PRICE.get(x.producto)||0)}}return{...c,rc,n:ls.length,k,f,s,o,pe,rl,e,ar,tot:f+s}})}
let NV="mapa",STK=null,SSC="";
/* stock de VAD de todos los clubs juntos: solo para verlo, sin cálculos de pedido */
const city=n=>n.split(" - ")[0];
const shortName=c=>{const a=c.nombre.split(" - ");return a.length>1&&CLUBS.filter(x=>city(x.nombre)===a[0]).length>1?a[1]:a[0]};
async function loadStock(){const r=await sb.from("stock_actual").select("club_id,producto,familia,stock,fuente,fecha");STK=r.error?[]:r.data;if(tab==="net"&&NV==="stock")net()}
function stockView(){if(!STK){loadStock();return'<div class="empty">Cargando…</div>'}
 if(SSC===""&&isGroup())SSC=CLUB==="*ALL"?"":CLUB.slice(1);
 const ents=[...new Set(CLUBS.map(c=>c.entidad).filter(Boolean))];
 const cl=CLUBS.filter(c=>!SSC||c.entidad===SSC);const ids=new Set(cl.map(c=>c.id));
 const M=new Map();const last=new Map();
 for(const x of STK){if(!ids.has(x.club_id)||x.familia!=="VAD")continue;M.set(x.producto+"|"+x.club_id,x.stock);const l=last.get(x.club_id);if(!l||x.fecha>l.fecha)last.set(x.club_id,{fecha:x.fecha,fuente:x.fuente})}
 const prods=[...new Set([...CAT.filter(c=>c.f==="VAD").map(c=>c.p),...STK.filter(x=>x.familia==="VAD"&&ids.has(x.club_id)).map(x=>x.producto)])];
 const rows=prods.map(p=>{const v=cl.map(c=>M.get(p+"|"+c.id));const tot=v.reduce((a,b)=>a+(b||0),0);return{p,v,tot,has:v.some(x=>x!=null)}}).filter(r=>r.has||STK.length===0).sort((a,b)=>a.p.localeCompare(b.p,"es"));
 const ago=f=>{const d=Math.floor((Date.now()-new Date(f))/864e5);return d<=0?"hoy":d===1?"ayer":`hace ${d} d`};
 const chips=`<div class="chips" style="margin-bottom:10px"><button class="chip" data-ssc="" aria-pressed="${!SSC}">Todos<i>${CLUBS.length}</i></button>${ents.map(x=>`<button class="chip" data-ssc="${esc(x)}" aria-pressed="${SSC===x}">${esc(x)}<i>${CLUBS.filter(c=>c.entidad===x).length}</i></button>`).join("")}</div>`;
 const head=`<p class="sub">Stock de VAD de cada club, todo junto. Se actualiza solo cuando un club carga su extracción de Resamania o cierra su recuento (entonces vale lo contado). También puedes subir aquí las extracciones que tengas.</p>
  <div class="actions" style="margin:0 0 10px"><button class="btn y" data-act="upstk">Subir extracciones de Resamania</button></div>${chips}`;
 if(!STK.length)return head+'<div class="card empty">Todavía no hay datos de stock. Sube las extracciones de Resamania de los clubs, o espera a que los clubs carguen la suya el domingo.</div>';
 const tot=rows.reduce((a,r)=>a+r.tot,0);const val=showPrice()?rows.reduce((a,r)=>a+r.tot*(PRICE.get(r.p)||0),0):null;
 return head+`<div class="kpis"><div class="kpi"><div class="v">${tot.toLocaleString("es-ES")}</div><div class="l">Unidades de VAD</div></div><div class="kpi"><div class="v">${last.size}/${cl.length}</div><div class="l">Clubs con datos</div></div>${val!=null?`<div class="kpi"><div class="v">${money(val)}</div><div class="l">Valor a coste con IVA</div></div>`:""}</div>
 <div class="tw stk"><table><thead><tr><th class="sp">Producto</th><th>Total</th>${cl.map(c=>{const l=last.get(c.id);return`<th title="${esc(c.nombre)}">${esc(shortName(c))}<small>${l?(l.fuente==="recuento"?"contado ":"Resamania ")+ago(l.fecha):"sin datos"}</small></th>`}).join("")}</tr></thead>
 <tbody>${rows.map(r=>{const c=CAT.find(x=>x.p===r.p);return`<tr><td class="sp"><div class="spn"><div class="im">${pic(r.p)}</div><div><b>${esc(r.p)}</b>${c?.pk?`<small>Caja de ${c.pk}</small>`:""}</div></div></td><td class="tt">${r.tot}</td>${r.v.map(x=>`<td class="${x==null?"mu":x===0?"z":""}">${x==null?"·":x}</td>`).join("")}</tr>`}).join("")}</tbody></table></div>`}
async function uploadStock(files){let ok=[],ko=[];
 for(const f of files){try{const txt=await f.text();const R=parseCSV(txt);const H=R[0].map(h=>h.trim().toLowerCase());const iS=H.indexOf("stock"),iN=H.indexOf("stockname"),iC=H.indexOf("club");
  if(iS<0||iN<0)throw new Error("no es una extracción de stock");const fc=iC>=0?((R[1]||[])[iC]||""):"";const club=CLUBS.find(c=>NORM(fc).includes(c.clave_resamania));if(!club)throw new Error(`club «${fc||"?"}» no reconocido`);
  const agg=new Map();for(const r of R.slice(1)){const raw=(r[iN]||"").replace(/\s+/g," ").trim();if(!raw)continue;const t=parseInt(r[iS],10)||0;const m=AL.get(NORM(raw))||CAT.find(c=>NORM(c.p)===NORM(raw));const key=m?m.p:raw;if(!agg.has(key))agg.set(key,{p:key,f:m?m.f:(/genix/i.test(raw)?"NUTRI":"VAD"),t:0});agg.get(key).t+=t}
  const {error}=await sb.rpc("cargar_snapshot",{p_club:club.id,p_items:[...agg.values()]});if(error)throw error;ok.push(shortName(club))}catch(e){ko.push(`${f.name}: ${tr(e.message)}`)}}
 STK=null;await loadStock();if(ok.length)toast(`Stock actualizado: ${ok.join(", ")}`);if(ko.length)toast(ko.join(" · "),true)}
function net(){if(!NET){$("s-net").innerHTML='<div class="empty">Cargando…</div>';loadNet();return}
 const {acc}=NET;const rows=netRows(CLUBS);
 const T=rows.reduce((a,c)=>({f:a.f+c.f,s:a.s+c.s,o:a.o+c.o,e:a.e+c.e,pen:a.pen+(c.o?1:0),cl:a.cl+(c.rc&&c.rc.estado!=="contando"?1:0)}),{f:0,s:0,o:0,e:0,pen:0,cl:0});
 const reg=acc.filter(a=>a.reg).length;
 const seg=`<div class="seg" role="tablist">${[["mapa","Mapa"],["stock","Stock VAD"],["equipo",`Miembros · ${acc.length}`],["invitar",`Invitar${acc.length-reg?" · "+(acc.length-reg):""}`]].map(([k,l])=>`<button role="tab" data-nv="${k}" aria-selected="${NV===k}">${l}</button>`).join("")}</div>`;
 let body="";
 if(NV==="mapa"){body=`<div class="globe-wrap"><div id="globe" class="globe" aria-label="Mapa de clubs"></div><div class="glg"><span><i class="afe"></i>AFE · ${CLUBS.filter(c=>c.entidad==="AFE").length}</span><span><i class="og"></i>Open Gym · ${CLUBS.filter(c=>c.entidad==="Open Gym").length}</span><span>${acc.length} miembros</span></div><div class="gtip" id="gtip" hidden></div></div>
  <div class="kpis"><div class="kpi"><div class="v">${T.cl}/${CLUBS.length}</div><div class="l">Cerrados</div></div><div class="kpi"><div class="v down">${T.f}</div><div class="l">Uds. que faltan</div></div><div class="kpi"><div class="v up">${T.s}</div><div class="l">Uds. que sobran</div></div><div class="kpi"><div class="v ${T.o?"down":""}">${T.o}</div><div class="l">Sin justificar · ${T.pen} clubs −25 %</div></div>${showPrice()?`<div class="kpi"><div class="v ${T.e?"down":""}">${money(T.e)}</div><div class="l">Reales a coste</div></div>`:""}</div>
  <h2>Clubs</h2><div class="tw"><table><thead><tr><th>Club</th><th>Fecha</th><th>Con dif.</th><th>Faltan</th><th>Sobran</th><th>Reales</th><th>Sin justificar</th>${showPrice()?"<th>€ reales</th>":""}<th>Estado</th></tr></thead><tbody>${rows.map(c=>`<tr data-club="${c.id}"><td><b>${esc(c.nombre)}</b> <small class="mu">${esc(c.entidad||"")}</small></td><td class="mu">${c.rc?new Date(c.rc.fecha+"T12:00").toLocaleDateString("es-ES",{day:"numeric",month:"numeric"}):"·"}</td><td>${c.k||"·"}</td><td class="${c.f?"down":"mu"}">${c.f||"·"}</td><td class="${c.s?"up":"mu"}">${c.s||"·"}</td><td class="${c.rl?"down":"mu"}">${c.rl||"·"}</td><td class="${c.o?"down":"mu"}">${c.o||"·"}</td>${showPrice()?`<td class="${c.e?"down":"mu"}">${c.e?money(c.e):"·"}</td>`:""}<td>${stPill(c)}</td></tr>`).join("")}</tbody></table></div>`}
 if(NV==="stock")body=stockView();
 if(NV==="equipo"){const ORD=["direccion","district","manager","asistente","club","comercial"];
  const ROLOPT=[["club","Cuenta del club · correo del club, para todos los comerciales"],["asistente","Asistente · revisa y regulariza, no valida"],["manager","Manager · revisa y da el visto bueno"],...(isOwner()?[["district","Dirección · sus clubs, sin precios"],["direccion","Propietario · todo, con precios"]]:[])];
  const ents=[...new Set(CLUBS.map(c=>c.entidad).filter(Boolean))];
  const accS=[...acc].sort((a,b)=>ORD.indexOf(a.rol)-ORD.indexOf(b.rol)||(a.nombre||a.email).localeCompare(b.nombre||b.email,"es"));
  body=`<h2>Equipo por club</h2><p class="sub">Cada puesto va con el correo del club, así que no cambia aunque cambie la persona. Al entrar con ese correo, la app le da los permisos de su puesto. Los comerciales ponen su nombre al empezar a contar.</p>
   ${ents.map(en=>`<div class="sgh" style="margin:14px 0 6px">${esc(en)}</div><div class="tclubs">${CLUBS.filter(c=>c.entidad===en).map(c=>{const slot=r=>acc.filter(a=>a.rol===r&&a.clubs.includes(c.id));const row=(r,l)=>{const L=slot(r);return`<div class="tr"><span class="tl">${l}</span>${L.length?L.map(a=>`<span class="te"><span class="tm">${esc(a.email)}</span>${a.reg?'<span class="st ok">Dentro</span>':`<button class="btn sm" data-inv="${esc(a.email)}" data-via="mail">Invitar</button>`}</span>`).join(""):'<span class="mu">Sin asignar</span>'}</div>`};const com=(NET.pc||[]).filter(p=>p.club_id===c.id).map(p=>p.nombre);return`<div class="tc"><b>${esc(c.nombre)}</b>${row("manager","Manager")}${row("asistente","Asistente")}${row("club","Cuenta del club")}<div class="tr"><span class="tl">Comerciales</span>${com.length?`<span>${com.map(esc).join(", ")}</span>`:'<span class="mu">Ponen su nombre al contar</span>'}</div></div>`}).join("")}</div>`).join("")}
<details class="card addacc"><summary><b>Añadir o cambiar un acceso</b></summary><div class="frm"><input id="aNom" placeholder="Nombre (o nombre del club)"><input id="aEm" type="email" placeholder="Correo"><select id="aRol" class="full">${ROLOPT.map(([v,l])=>`<option value="${v}">${l}</option>`).join("")}</select>
   ${ents.length>1?`<div class="full" style="display:flex;gap:6px;flex-wrap:wrap">${ents.map(x=>`<button class="btn sm" data-ent="${esc(x)}">Marcar ${esc(x)}</button>`).join("")}<button class="btn sm" data-ent="">Quitar todos</button></div>`:""}
   <div class="cks full" id="aClubs">${CLUBS.map(c=>`<label><input type="checkbox" value="${c.id}">${esc(c.nombre)}</label>`).join("")}</div><button class="btn y full" data-act="addacc">Guardar acceso</button></div></details>
   <h2>Todos los accesos</h2>
   <div class="mem">${accS.map(a=>`<div class="mm"><div class="av r-${a.rol}">${esc(ini(a.nombre||a.email))}</div><div class="mi"><b>${esc(a.nombre||a.email)}</b><span>${ROL[a.rol]} · ${a.rol==="direccion"?"todos los clubs":a.clubs.map(id=>CLUBS.find(c=>c.id===id)?.nombre||id).join(", ")||"sin club"}</span><span class="mu">${esc(a.email)}</span></div><div class="ma">${a.reg?'<span class="st ok">Dentro</span>':'<span class="st ne">Pendiente</span>'}${a.email!==ME.email?`<button class="btn sm" data-edacc="${esc(a.email)}">Editar</button><button class="btn sm" data-delacc="${esc(a.email)}">Quitar</button>`:""}</div></div>`).join("")}</div>`}
 if(NV==="invitar"){const pend=acc.filter(a=>!a.reg);
  body=`<p class="sub">Cada persona tiene que estar dada de alta en <b>Miembros</b>. Su enlace le abre la app con el correo ya puesto, lista para crear su contraseña.</p>
  <div class="card inv"><b>Enlace general de la app</b><code>${esc(APPURL)}</code><div class="ia"><button class="btn sm" data-copy="${esc(APPURL)}">Copiar</button></div></div>
  ${pend.length?`<div class="actions" style="margin:10px 0"><button class="btn y" data-invall="1">Invitar a los ${pend.length} pendientes por correo</button></div>`:'<div class="card empty">Todo el equipo ya ha entrado.</div>'}
  <div class="mem">${pend.map(a=>`<div class="mm"><div class="av r-${a.rol}">${esc(ini(a.nombre||a.email))}</div><div class="mi"><b>${esc(a.nombre||a.email)}</b><span>${ROL[a.rol]} · ${a.clubs.map(id=>CLUBS.find(c=>c.id===id)?.nombre||id).join(", ")||"todos"}</span></div><div class="ma"><button class="btn sm" data-inv="${esc(a.email)}" data-via="wa">WhatsApp</button><button class="btn sm" data-inv="${esc(a.email)}" data-via="mail">Correo</button><button class="btn sm" data-inv="${esc(a.email)}" data-via="copy">Copiar</button></div></div>`).join("")}</div>`}
 $("s-net").innerHTML=`<h1>Red y equipo</h1><p class="sub">${CLUBS.length} clubs · ${acc.length} miembros · ${reg} ya han entrado</p>${seg}${body}`;
 if(NV==="mapa")drawGlobe(rows)}
const APPURL=location.origin+location.pathname;
const invLink=em=>APPURL+"?invitado="+encodeURIComponent(em);
function invText(a){const h=new Date().getHours();const n=(a.nombre||"").split(" ")[0];
 return`${h<14?"Buenos días":"Buenas tardes"}${n?" "+n:""}:\n\nYa tienes acceso a la app de inventario de VAD y Nutri. Entra desde el móvil en este enlace:\n${invLink(a.email)}\n\nPulsa «Primera vez: crear mi contraseña» con tu correo ${a.email} y elige una contraseña. Después añade la app a la pantalla de inicio del móvil.\n\nUn saludo\n${ME.nombre||""}`}
/* globo: bola del mundo que gira hasta España y enseña los clubs */
let GLB=null;
function loadScript(src){return new Promise((ok,ko)=>{if(document.querySelector(`script[src="${src}"]`))return ok();const s=document.createElement("script");s.src=src;s.onload=ok;s.onerror=ko;document.head.appendChild(s)})}
async function drawGlobe(rows){const box=$("globe");if(!box)return;
 try{await loadScript("https://cdn.jsdelivr.net/npm/d3@7.9.0/dist/d3.min.js");await loadScript("https://cdn.jsdelivr.net/npm/topojson-client@3.1.0/dist/topojson-client.min.js");
  if(!GLB)GLB=await fetch("https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-110m.json").then(r=>r.json())}catch(e){box.innerHTML='<div class="empty">No se ha podido cargar el mapa.</div>';return}
 if(!$("globe"))return;const W=box.clientWidth||340,H=Math.min(W,420);box.innerHTML="";
 const land=topojson.feature(GLB,GLB.objects.countries);const esp=land.features.find(f=>f.id==="724");
 const svg=d3.select(box).append("svg").attr("viewBox",`0 0 ${W} ${H}`).attr("width","100%");
 const proj=d3.geoOrthographic().translate([W/2,H/2]).scale(H*0.46).clipAngle(90).rotate([60,-20]);const path=d3.geoPath(proj);
 const defs=svg.append("defs");const g=defs.append("radialGradient").attr("id","sea").attr("cx","38%").attr("cy","32%");g.append("stop").attr("offset","0%").attr("stop-color","#1d4a63");g.append("stop").attr("offset","100%").attr("stop-color","#05121b");
 const glow=defs.append("filter").attr("id","glow");glow.append("feGaussianBlur").attr("stdDeviation","3").attr("result","b");const mg=glow.append("feMerge");mg.append("feMergeNode").attr("in","b");mg.append("feMergeNode").attr("in","SourceGraphic");
 svg.append("circle").attr("class","halo").attr("cx",W/2).attr("cy",H/2).attr("r",H*0.46+6);
 const sea=svg.append("path").datum({type:"Sphere"}).attr("fill","url(#sea)");
 const grat=svg.append("path").datum(d3.geoGraticule10()).attr("class","grat");
 const cs=svg.append("g").selectAll("path").data(land.features).join("path").attr("class",d=>d.id==="724"?"land es":"land");
 const pts=rows.filter(c=>c.lat!=null);
 const dots=svg.append("g").selectAll("g").data(pts).join("g").attr("class",c=>"pin "+(c.entidad==="Open Gym"?"og":"afe")).style("cursor","pointer")
  .on("click",(ev,c)=>{CLUB=c.id;loadClub().then(()=>go("home"))})
  .on("mouseenter",(ev,c)=>{const t=$("gtip");t.hidden=false;t.innerHTML=`<b>${esc(c.nombre)}</b> ${stPill(c)}`}).on("mouseleave",()=>{$("gtip").hidden=true});
 dots.append("circle").attr("class","pulse").attr("r",4);dots.append("circle").attr("class","dot").attr("r",4).attr("filter","url(#glow)");
 function draw(){sea.attr("d",path);grat.attr("d",path);cs.attr("d",path);dots.attr("transform",c=>{const p=proj([c.lng,c.lat]);return p?`translate(${p[0]},${p[1]})`:"translate(-99,-99)"}).attr("opacity",c=>d3.geoDistance([c.lng,c.lat],[-proj.rotate()[0],-proj.rotate()[1]])<1.5?1:0)}
 draw();const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
 const r0=[60,-20],r1=[1.2,-42.2],s0=H*0.46,s1=H*0.46*(W<500?9:11);
 const tw=t=>{const e=d3.easeCubicInOut(t);proj.rotate([r0[0]+(r1[0]-r0[0])*e,r0[1]+(r1[1]-r0[1])*e]);proj.scale(s0+(s1-s0)*Math.max(0,(e-.45)/.55)**2);svg.select(".halo").attr("opacity",1-e);draw()};
 if(reduce)tw(1);else d3.transition().duration(2600).tween("spin",()=>tw);
 svg.on("dblclick",()=>{d3.transition().duration(1400).tween("spin",()=>t=>tw(1-t))})}

/* events */
document.addEventListener("click",async e=>{const t=e.target;
 if(t.id==="logout"){logout();return}
 const tr=t.closest("tr[data-club]");if(tr){CLUB=tr.dataset.club;await loadClub();go("home");return}
 if(t.id==="scrim"){closeSheet();return}
 const b=t.closest("button");if(!b)return;
 if(b.dataset.go){if(b.dataset.go==="net")NET=null;if(b.dataset.go==="count"&&needWho()){whoSheet(()=>go("count"));return}go(b.dataset.go);return}
 if(b.dataset.sw){CLUB=b.dataset.sw;VIEW=null;await loadClub();if(b.dataset.gorev)go("rev");else render();return}
 if(b.dataset.whoc){setWho(b.dataset.whoc==="__input"?$("whoN").value:b.dataset.whoc);return}
 if(b.dataset.nv){NV=b.dataset.nv;net();return}
 if(b.dataset.hist!=null){VIEW=b.dataset.hist||null;await loadClub();go("rev");return}
 if(b.dataset.ssc!=null){SSC=b.dataset.ssc;net();return}
 if(b.dataset.copy){try{await navigator.clipboard.writeText(b.dataset.copy);toast("Copiado")}catch{toast("No se ha podido copiar",true)}return}
 if(b.dataset.inv){const a=NET.acc.find(x=>x.email===b.dataset.inv);const txt=invText(a);
  if(b.dataset.via==="wa"){open("https://wa.me/?text="+encodeURIComponent(txt),"_blank");return}
  if(b.dataset.via==="mail"){location.href=`mailto:${a.email}?subject=${encodeURIComponent("Acceso a la app de inventario")}&body=${encodeURIComponent(txt)}`;return}
  try{if(navigator.share&&matchMedia("(pointer:coarse)").matches){await navigator.share({text:txt});return}await navigator.clipboard.writeText(txt);toast("Invitación copiada")}catch{}return}
 if(b.dataset.invall){const pend=NET.acc.filter(x=>!x.reg);const h=new Date().getHours();
  const txt=`${h<14?"Buenos días a todos":"Buenas tardes a todos"}:\n\nYa tenéis acceso a la app de inventario de VAD y Nutri. Entrad desde el móvil en este enlace:\n${APPURL}\n\nPulsad «Primera vez: crear mi contraseña», poned vuestro correo (al que os llega este mensaje) y elegid una contraseña. Después añadid la app a la pantalla de inicio del móvil.\n\nUn saludo\n${ME.nombre||""}`;
  location.href=`mailto:?bcc=${pend.map(x=>x.email).join(",")}&subject=${encodeURIComponent("Acceso a la app de inventario")}&body=${encodeURIComponent(txt)}`;return}
 if(b.dataset.act==="newp"){newProdSheet();return}
 if(b.dataset.fam&&NPS){NPS.f=b.dataset.fam;document.querySelectorAll("[data-fam]").forEach(x=>x.setAttribute("aria-pressed",x===b));return}
 if(b.dataset.act==="savenp"){await saveNewProd();return}
 if(b.dataset.pricep){priceSheet(b.dataset.pricep);return}
 if(b.dataset.iva&&PS){PS.iva=+b.dataset.iva;document.querySelectorAll("[data-iva]").forEach(x=>x.setAttribute("aria-pressed",x===b));calcP();return}
 if(b.dataset.savep){const p=b.dataset.savep;const row={producto:p,coste:num($("pfC").value),iva:PS.iva,pvp:num($("pfP").value),updated_at:new Date().toISOString()};
  const {error}=row.coste==null&&row.pvp==null?await sb.from("precios").delete().eq("producto",p):await sb.from("precios").upsert(row);if(error)return fail(error);
  if(row.coste==null&&row.pvp==null)PINFO.delete(p);else PINFO.set(p,{coste:row.coste,iva:row.iva,pvp:row.pvp});setPrices([...PINFO].map(([producto,v])=>({producto,...v})));
  PS=null;$("scrim").classList.remove("on");$("sheet").classList.remove("on");toast("Precio guardado");render();return}
 if(b.dataset.catp&&showPrice()){$("csug").hidden=true;priceSheet(b.dataset.catp);return}
 if(b.dataset.catp){const i=CAT.findIndex(c=>c.p===b.dataset.catp);$("csug").hidden=true;const el=$("cp-"+i);if(el){el.scrollIntoView({behavior:"smooth",block:"center"});el.classList.add("flash");setTimeout(()=>el.classList.remove("flash"),1600);const pi=el.querySelector("input");if(pi)setTimeout(()=>pi.focus(),400)}return}
 if(b.dataset.sug){const s=b.closest(".sug");if(s)s.hidden=true}
 if(b.dataset.cinfo){toast(isGroup()?"Elige arriba un club para contar":"Primero carga en Inicio la extracción de stock de hoy");return}
 if(b.dataset.jt&&cur){const r=ROWS.find(x=>x.id===cur);if(!editable())return;const v=r.just_tipo===b.dataset.jt?null:b.dataset.jt;r.just_tipo=v;if(!v)r.just_uds=null;else if(r.just_uds==null&&canTeo())r.just_uds=absd(r);
  const {error}=await sb.from("lineas").update({just_tipo:v,just_uds:r.just_uds}).eq("id",r.id);if(error)fail(error);sheetRender();if(v){const j=$("jud");if(j&&r.just_uds==null)j.focus()}return}
 if(b.dataset.ent!=null){document.querySelectorAll("#aClubs input").forEach(i=>i.checked=b.dataset.ent?(i.checked||CLUBS.find(c=>c.id===i.value)?.entidad===b.dataset.ent):false);return}
 if(b.dataset.delp){const {error}=await sb.from("personas_club").update({activo:false}).eq("id",b.dataset.delp);if(error)return fail(error);await loadClub();render();return}
 if(b.dataset.who){preview=b.dataset.who==="com";await loadClub();if(cur)sheetRender();render();return}
 if(b.dataset.cf){cf=b.dataset.cf;count();return}
 if(b.dataset.ccf){ccf=b.dataset.ccf;cat();return}
 if(b.dataset.r){openSheet(b.dataset.r);return}
 if(b.dataset.k!=null&&cur){if(!canEditCount(ROWS.find(x=>x.id===cur)))return;const r=ROWS.find(x=>x.id===cur);const k=+b.dataset.k;setCount(k===0?0:Math.max(0,(r.contado??0)+k));return}
 if(b.dataset.sh==="close"){clearTimeout(saveT);closeSheet();return}
 if(b.dataset.sh==="next"){const r=ROWS.find(x=>x.id===cur);if(editable()&&pend(r)){$("res").innerHTML='<span class="st ko">Mete el número contado</span>';return}const n=nextPend();if(n){cur=n;sheetRender();$("sheet").scrollTop=0;setTimeout(()=>{const i=$("cin");if(i&&!i.disabled)i.focus()},50)}else closeSheet();return}
 if(b.dataset.addp){try{const {data,error}=await sb.rpc("anadir_producto",{p_recuento:REC.id,p_producto:b.dataset.addp,p_familia:FAM.get(b.dataset.addp)||"NUTRI"});if(error)throw error;await loadClub();cur=ROWS.find(x=>x.producto===b.dataset.addp)?.id;if(cur)sheetRender()}catch(err){fail(err)}return}
 if(b.dataset.edacc){const a=NET.acc.find(x=>x.email===b.dataset.edacc);$("aNom").value=a.nombre||"";$("aEm").value=a.email;$("aRol").value=a.rol;document.querySelectorAll("#aClubs input").forEach(i=>i.checked=a.clubs.includes(i.value));document.querySelector(".addacc").open=true;$("aNom").scrollIntoView({behavior:"smooth",block:"center"});return}
 if(b.dataset.delacc){if(!confirmQuit(b.dataset.delacc))return;const {error}=await sb.from("accesos").delete().eq("email",b.dataset.delacc);if(error)return fail(error);toast("Acceso quitado");NET=null;net();return}
 const a=b.dataset.act;if(!a)return;
 try{
 if(a==="up"){$("upF").click();return}
  if(a==="sumar"){const r=ROWS.find(x=>x.id===cur);const n=parseInt($("addn").value,10);if(!r||!(n>0))return toast("Pon cuántas unidades más has encontrado",true);clearTimeout(saveT);if(needWho()){closeSheet();whoSheet(()=>go("count"));return}const {data,error}=await sb.rpc("sumar_conteo",{p_linea:r.id,p_n:n});if(error)return fail(error);if(WHO){await sb.from("lineas").update({contado_nombre:WHO}).eq("id",r.id);r.contado_nombre=WHO}const d=Array.isArray(data)?data[0]:data;r.contado=d.contado;r.cuadra=d.cuadra;r._sv=d.contado;pop($("cin"),10);toast(`Sumadas ${n}: ahora ${d.contado}`);sheetRender();render();return}
 if(a==="add"){addSheet();return}
 if(a==="who"){whoSheet(null);return}
 if(a==="upstk"){let i=$("upS");if(!i){i=document.createElement("input");i.type="file";i.id="upS";i.multiple=true;i.accept=".csv,text/csv";i.hidden=true;document.body.appendChild(i);i.addEventListener("change",async e=>{const fs=[...e.target.files];e.target.value="";if(fs.length)await uploadStock(fs)})}i.click();return}
 if(a==="addp"){const n=$("pNom").value.trim();if(n.length<3)throw new Error("Pon nombre y apellido");const {error}=await sb.from("personas_club").upsert({club_id:CLUB,nombre:n,activo:true},{onConflict:"club_id,nombre"});if(error)throw error;await loadClub();render();toast(`${n} añadido`);return}
 if(a==="noconf"){CONF=false;render();return}
 if(a==="send"){const st=stats();if(st.pe){$("rmsg").innerHTML=`<span class="down">Faltan ${st.pe} productos por contar.</span>`;return}if(!REC.cuenta_nombre){whoSheet(()=>document.querySelector('[data-act="send"]')?.click());return}
  if(st.o&&!CONF){CONF=true;render();$("rmsg").innerHTML=`<span class="down">Hay ${st.o} diferencia${st.o>1?"s":""} sin justificar. Si cierras así, todo el equipo pierde el 25 % de la prima de calidad.</span>`;return}
  CONF=false;const {error}=await sb.from("recuentos").update({estado:"enviado"}).eq("id",REC.id);if(error)throw error;await loadClub();go("home");celebrate();toast(st.k?"Recuento cerrado. El lunes el manager lo revisa.":"Recuento cerrado a cero. ¡Enhorabuena al equipo!")}
 if(a==="val"){const st=stats();const pend=st.tk;const {error}=await sb.from("recuentos").update({estado:"validado"}).eq("id",REC.id);if(error)throw error;await loadClub();render();toast(pend?`Revisado. Quedan ${pend} tareas de Resamania por marcar.`:"Revisado. Todo en orden.")}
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
 if(t.id==="pfC"||t.id==="pfP"){calcP();return}
 if(t.id==="jud"){const v=t.value.replace(/\D/g,"");t.value=v;saveWhy("just_uds",v===""?null:parseInt(v,10));clearTimeout(jT);jT=setTimeout(()=>{if(cur){const r=ROWS.find(x=>x.id===cur);const j=document.querySelector(".jr");if(j&&canTeo()){j.className="jr "+(real(r)?"down":"ok");j.textContent=real(r)?`Diferencia real: ${real(r)} ud${real(r)>1?"s":""} sin explicar${showPrice()&&eur(r)!=null?" · "+money(eur(r)):""}`:"Diferencia justificada"}}},300)}
 if(t.dataset.price!=null){const p=t.dataset.price;const raw=t.value.replace(/[^\d,.]/g,"").replace(",",".");const v=raw===""?null:Math.round(parseFloat(raw)*100)/100;clearTimeout(pT[p]);pT[p]=setTimeout(async()=>{
  if(v==null||isNaN(v)){const {error}=await sb.from("precios").delete().eq("producto",p);if(error)return fail(error);PRICE.delete(p)}else{const {error}=await sb.from("precios").upsert({producto:p,coste:v,updated_at:new Date().toISOString()});if(error)return fail(error);PRICE.set(p,v)}
  t.classList.add("saved");setTimeout(()=>t.classList.remove("saved"),900);const ci=$("cpinfo");if(ci){const np=CAT.filter(c=>!PRICE.has(c.p)).length;ci.innerHTML=`Precio de coste con IVA por producto. Solo lo ves tú. ${np?`Faltan ${np} sin precio.`:"Todos tienen precio."}`}},600)}});
let jT=null;const pT={};
document.addEventListener("change",async e=>{const t=e.target;if(t.dataset.reg){const r=ROWS.find(x=>x.id===t.dataset.reg);const v=t.checked;const {error}=await sb.from("lineas").update({regularizado:v}).eq("id",r.id);if(error){t.checked=!v;return fail(error)}r.regularizado=v;t.closest(".tk").classList.toggle("done",v);render()}});
$("club").addEventListener("change",async e=>{CLUB=e.target.value;VIEW=null;await loadClub();render()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&$("sheet").classList.contains("on"))closeSheet();if(e.key==="Enter"&&e.target.id==="cin"){e.preventDefault();document.querySelector('[data-sh="next"]').click()}});
$("upF").addEventListener("change",async e=>{const f=e.target.files[0];if(!f)return;const txt=await f.text();e.target.value="";
 try{const r=await upload(txt,f.name);go("home");$("hmsg").innerHTML=`<span style="color:var(--good)">Cargados ${r.n} productos (${r.con} con stock en Resamania)${r.un?` · ${r.un} con nombre de Resamania sin asociar`:""}. Ya podéis contar.</span>`}catch(err){fail(err)}});
{const iv=new URLSearchParams(location.search).get("invitado");if(iv){$("em").value=iv;firstTime=false;$("lgm").click();$("lge").innerHTML='<span style="color:var(--good)">Bienvenido. Elige tu contraseña (mínimo 8 caracteres) y pulsa «Crear contraseña y entrar».</span>';history.replaceState(null,"",location.pathname)}}
let RECOVERY=/type=recovery/.test(location.hash);
sb.auth.onAuthStateChange((ev)=>{if(ev==="SIGNED_OUT"){location.reload()}if(ev==="PASSWORD_RECOVERY"){RECOVERY=true;newPassForm()}});
if(RECOVERY)setTimeout(newPassForm,300);else boot().catch(fail);
}
