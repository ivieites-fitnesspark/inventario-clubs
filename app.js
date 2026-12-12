{
const SB_URL="https://daatqcyrosahdnvkajrt.supabase.co", SB_KEY="sb_publishable_rb5-Z6VnANzwcL9H4RNE2g_aL0eUgqQ";
const sb=supabase.createClient(SB_URL,SB_KEY,{auth:{persistSession:true,autoRefreshToken:true}});
const CAT0=window.CATDATA.map(([p,v,i,al])=>({p,f:v?"VAD":"NUTRI",img:i,al:al||[]}));
const IURL=i=>!i?"":i[0]==="g"?`https://tienda.iogenixnutrition.com/${i.slice(1).split("/")[0]}-home_default/${i.split("/").slice(1).join("/")}.webp`:i[0]==="v"?`https://upgyms-iberia-sh.odoo.com/web/image/product.template/${i.slice(1)}/image_256`:i;
const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const NORM=s=>String(s).normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
const ini=p=>String(p).replace(/[^A-Za-z0-9 ]/g,"").split(/\s+/).filter(Boolean).map(w=>w[0]).join("").slice(0,2).toUpperCase();
let CAT=CAT0, IMG=new Map(), FAM=new Map(), AL=new Map();
function setCat(list){CAT=list;IMG=new Map(CAT.map(c=>[c.p,c.img]));FAM=new Map(CAT.map(c=>[c.p,c.f]));AL=new Map();for(const c of CAT)for(const a of c.al||[])AL.set(NORM(a),c)}
setCat(CAT0);
const pic=p=>IMG.get(p)?`<img src="${esc(IURL(IMG.get(p)))}" alt="" loading="lazy" referrerpolicy="no-referrer">`:`<span class="ini">${esc(ini(p))}</span>`;
const ROL={direccion:"Dirección",district:"District",manager:"Manager",comercial:"Comercial"};
function toast(m,err){const t=document.createElement("div");t.className="toast"+(err?" err":"");t.textContent=m;document.body.appendChild(t);setTimeout(()=>t.remove(),3800)}
const fail=e=>{toast(e?.message||String(e),true);console.error(e)};

/* state */
let ME=null,CLUBS=[],CLUB=null,REC=null,ROWS=[],TEO=new Map(),preview=false,tab="home",cf="pend",ccf="all",cur=null,NET=null;
const canTeo=()=>ME&&["direccion","district","manager"].includes(ME.rol)&&!preview;
const blind=()=>!canTeo();
const cnt=r=>r.contado, pend=r=>r.contado==null, tt=r=>TEO.get(r.id)??0;
const dif=r=>pend(r)?0:(canTeo()?r.contado-tt(r):(r.cuadra?0:1));
const ko=r=>!pend(r)&&r.cuadra===false, why=r=>(r.motivo||"").trim();
function stats(){let k=0,f=0,s=0,o=0,pe=0,ok=0;for(const r of ROWS){if(pend(r)){pe++;continue}if(r.cuadra===false){k++;if(canTeo()){const d=r.contado-tt(r);d<0?f-=d:s+=d}if(!why(r))o++}else ok++}return{n:ROWS.length,k,f,s,o,pe,ok,done:ROWS.length-pe}}

/* auth */
let firstTime=false;
$("lgm").onclick=()=>{firstTime=!firstTime;$("lgb").textContent=firstTime?"Crear contraseña y entrar":"Entrar";$("lgm").textContent=firstTime?"Ya tengo contraseña":"Primera vez: crear mi contraseña";$("pw").autocomplete=firstTime?"new-password":"current-password";$("lge").textContent=firstTime?"Usa el correo con el que te han dado acceso. Mínimo 8 caracteres.":""};
$("lgf").onsubmit=async e=>{e.preventDefault();const em=$("em").value.trim().toLowerCase(),pw=$("pw").value;$("lge").textContent="";$("lgb").disabled=true;
 try{if(firstTime){const {data:ok,error:e1}=await sb.rpc("puede_registrarse",{p_email:em});if(e1)throw e1;if(!ok)throw new Error("Este correo no tiene acceso. Pídeselo a tu responsable.");
   const {error}=await sb.auth.signUp({email:em,password:pw});if(error)throw error;const r=await sb.auth.signInWithPassword({email:em,password:pw});if(r.error)throw r.error}
  else{const {error}=await sb.auth.signInWithPassword({email:em,password:pw});if(error)throw new Error(/invalid/i.test(error.message)?"Correo o contraseña incorrectos.":error.message)}
  await boot()}catch(err){$("lge").textContent=err.message}finally{$("lgb").disabled=false}};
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
 $("whoBox").hidden=ME.rol==="comercial";$("tabNetL").textContent=ME.rol==="direccion"?"Red y equipo":"Red";$("tabNet").hidden=!["direccion","district"].includes(ME.rol);
 $("club").innerHTML=CLUBS.map(c=>`<option value="${c.id}">${esc(c.nombre)}</option>`).join("");
 const saved=localStorage.getItem("inv-club");CLUB=CLUBS.find(c=>c.id===saved)?.id||CLUBS[0]?.id||null;
 if(!CLUB){$("s-home").innerHTML=`<div class="card">No tienes ningún club asignado. Pídeselo a tu responsable.</div>`;return}
 await loadClub();go("home")}
async function loadClub(){REC=null;ROWS=[];TEO=new Map();localStorage.setItem("inv-club",CLUB);$("club").value=CLUB;
 const r=await sb.from("recuentos").select("*").eq("club_id",CLUB).order("fecha",{ascending:false}).limit(1).maybeSingle();if(r.error)return fail(r.error);REC=r.data;
 if(REC){const l=await sb.from("lineas").select("*").eq("recuento_id",REC.id);if(l.error)return fail(l.error);ROWS=l.data.sort((a,b)=>b.familia.localeCompare(a.familia)||a.producto.localeCompare(b.producto,"es"));
  if(canTeo()&&ROWS.length){const t=await sb.from("teoricos").select("linea_id,teorico").in("linea_id",ROWS.map(x=>x.id));if(!t.error)TEO=new Map(t.data.map(x=>[x.linea_id,x.teorico]))}}}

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
 <div class="kpis"><div class="kpi"><div class="v" style="color:var(--good)">${st.ok}</div><div class="l">Cuadran</div></div><div class="kpi"><div class="v down">${st.k}</div><div class="l">No cuadran</div></div><div class="kpi"><div class="v ${st.o?"down":""}">${st.o}</div><div class="l">Sin motivo${st.o?" · −25 %":""}</div></div></div>
 <div class="steps">
  <div class="step ${s1}"><div class="n">1</div><div><b>Cargar el stock de Resamania</b><span>${open?`${st.n} productos · ${esc(REC.archivo||"")}`:"Antes de contar: descarga la extracción del club y súbela"}</span></div><button class="btn sm ${open?"":"y"}" data-act="up" ${e==="enviado"?"disabled":""}>${open?"Volver a cargar":"Cargar"}</button></div>
  <div class="step ${s2}"><div class="n">2</div><div><b>Contar producto a producto</b><span>${!open?"—":st.pe?`Faltan ${st.pe} por contar`:"Todo contado"}${blind()?" · a ciegas":""}</span></div><button class="btn sm ${s2==="now"?"y":""}" data-go="count" ${!REC?"disabled":""}>${st.pe?"Contar":"Ver"}</button></div>
  <div class="step ${s3}"><div class="n">3</div><div><b>Domingo · enviar el recuento</b><span>Lo envía el comercial. Queda abierto para el lunes</span></div><button class="btn sm ${s3==="now"?"y":""}" data-go="rev" ${!REC?"disabled":""}>${e==="enviado"||e==="validado"?"Enviado":"Revisar"}</button></div>
  <div class="step ${s4}"><div class="n">4</div><div><b>Lunes · validar</b><span>El manager revisa las diferencias y cierra</span></div><button class="btn sm ${s4==="now"?"y":""}" data-go="rev" ${!REC?"disabled":""}>${e==="validado"?"Cerrado":"Revisar"}</button></div>
 </div><div class="msg" id="hmsg"></div>`}

/* count */
function count(){const q=NORM($("q").value);const R=ROWS;
 const ch=[["pend","Por contar",R.filter(pend).length],["all","Todos",R.length],["ko","No cuadra",R.filter(ko).length],["VAD","VAD",R.filter(r=>r.familia==="VAD").length],["NUTRI","Nutri",R.filter(r=>r.familia==="NUTRI").length]];
 $("fchips").innerHTML=ch.map(([k,l,n])=>`<button class="chip" data-cf="${k}" aria-pressed="${cf===k}">${l}<i>${n}</i></button>`).join("");
 const L=R.filter(r=>(cf==="all"||cf==="pend"&&pend(r)||cf==="ko"&&ko(r)||cf===r.familia)&&(!q||NORM(r.producto).includes(q)));
 $("grid").innerHTML=L.map(r=>{const p=pend(r);const cls=p?"":r.cuadra?"s-ok":"s-ko";
  return`<button class="pc ${cls}" data-r="${r.id}"><div class="im">${pic(r.producto)}</div>${p?"":`<div class="q">${r.contado}</div>`}<b>${esc(r.producto)}</b><div class="meta"><span>${r.familia==="VAD"?"VAD":"Nutri"}${canTeo()?` · Res. ${tt(r)}`:""}</span>${p?'<span class="st ne">Por contar</span>':r.cuadra?'<span class="st ok">Cuadra</span>':'<span class="st ko">No cuadra</span>'}</div></button>`}).join("")
  +(REC?.estado==="contando"?`<button class="add" data-act="add"><span>+</span>Añadir producto<br>encontrado</button>`:"")
  +(!REC?`<div class="empty" style="grid-column:1/-1">Primero carga la extracción de Resamania en Inicio.</div>`:!L.length&&cf==="pend"?`<div class="empty" style="grid-column:1/-1">Todo contado. Ve a <b>Revisar</b> para enviar el recuento.</div>`:"")}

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
 <div class="why" ${ko(r)?"":"hidden"}><textarea id="wtx" class="${why(r)?"done":""}" placeholder="Motivo de la diferencia (obligatorio)" ${ed?"":"disabled"}>${esc(r.motivo||"")}</textarea>${why(r)?"":"<small>Sin motivo = −25 % de prima de calidad para todo el equipo</small>"}</div>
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
 const list=R.map(r=>{const d=canTeo()?r.contado-tt(r):0;return`<button class="rvi ${why(r)?"":"pen"}" data-r="${r.id}"><div class="im">${pic(r.producto)}</div><div><b>${esc(r.producto)}</b><span>${blind()?"No cuadra":`Resamania ${tt(r)} · contado ${r.contado}`}</span><span class="w ${why(r)?"mu":"down"}">${why(r)?"Motivo: "+esc(why(r)):"Falta el motivo"}</span>${r.nota_manager?`<span class="w mu">Manager: ${esc(r.nota_manager)}</span>`:""}</div><div class="d ${blind()?"":d<0?"down":"up"}">${blind()?"":(d>0?"+":"")+d}</div></button>`}).join("");
 const est={contando:st.pe?`Faltan ${st.pe} productos por contar`:"Todo contado: listo para enviar",enviado:"Enviado · falta que el manager lo valide",validado:"Validado por el manager"};
 $("s-rev").innerHTML=`<h1>Revisar · ${esc(clubName())}</h1><p class="sub">${REC?est[e]:"Sin recuento"}</p>
 <div class="kpis"><div class="kpi"><div class="v">${st.done}/${st.n}</div><div class="l">Contados</div></div><div class="kpi"><div class="v down">${st.k}</div><div class="l">No cuadran</div></div><div class="kpi"><div class="v ${st.o?"down":""}">${st.o}</div><div class="l">Sin motivo</div></div>${canTeo()?`<div class="kpi"><div class="v"><span class="down">−${st.f}</span> <span class="up">+${st.s}</span></div><div class="l">Uds. que faltan / sobran</div></div>`:""}</div>
 <h2>Diferencias</h2>${R.length?`<div class="rv">${list}</div>`:`<div class="card empty">${st.done?"Sin diferencias. Todo cuadra.":"Aún no hay nada contado."}</div>`}
 ${st.o?`<div class="card" style="margin-top:12px;border-left:4px solid var(--bad)"><b>${st.o} diferencia${st.o>1?"s":""} sin motivo</b><div class="sub" style="margin:2px 0 0">Si se valida así, todo el equipo pierde el 25 % de la prima de calidad.</div></div>`:""}
 <div class="actions">${!REC?"":e==="contando"?`<button class="btn y" data-act="send">Enviar recuento del domingo</button>`:e==="enviado"?(canTeo()?`<button class="btn y" data-act="val">Validar recuento (lunes)</button>`:`<button class="btn" disabled>Enviado al manager</button>`):`<button class="btn" disabled>Recuento validado</button>`}${ME.rol==="direccion"&&REC&&e!=="contando"?'<button class="btn" data-act="reopen">Reabrir</button>':""}</div>
 <div class="msg" id="rmsg"></div>`}

/* catalogue */
function cat(){const q=NORM($("cq").value);const ch=[["all","Todo",CAT.length],["VAD","VAD",CAT.filter(c=>c.f==="VAD").length],["NUTRI","Nutrición",CAT.filter(c=>c.f==="NUTRI").length]];
 $("cchips").innerHTML=ch.map(([k,l,n])=>`<button class="chip" data-ccf="${k}" aria-pressed="${ccf===k}">${l}<i>${n}</i></button>`).join("");
 const L=CAT.filter(c=>(ccf==="all"||c.f===ccf)&&(!q||NORM(c.p).includes(q)));
 $("cgrid").innerHTML=L.map(c=>`<div class="pc"><div class="im">${pic(c.p)}</div><b>${esc(c.p)}</b><div class="meta"><span>${c.f==="VAD"?"VAD":"Nutrición"}</span></div></div>`).join("")||`<div class="empty" style="grid-column:1/-1">Ningún producto con ese nombre.</div>`}

/* network + team */
async function loadNet(){const r=await sb.from("recuentos").select("id,club_id,fecha,estado").order("fecha",{ascending:false});if(r.error)return fail(r.error);
 const last=new Map();for(const x of r.data)if(!last.has(x.club_id))last.set(x.club_id,x);const ids=[...last.values()].map(x=>x.id);
 let L=[];if(ids.length){const l=await sb.from("lineas").select("id,recuento_id,contado,cuadra,motivo").in("recuento_id",ids);L=l.data||[];
  const t=await sb.from("teoricos").select("linea_id,teorico").in("linea_id",L.map(x=>x.id));const T=new Map((t.data||[]).map(x=>[x.linea_id,x.teorico]));L.forEach(x=>x.t=T.get(x.id)??0)}
 let acc=[];if(ME.rol==="direccion"){const a=await sb.from("accesos").select("*").order("rol").order("nombre");acc=a.data||[];const p=await sb.from("perfiles").select("email");const reg=new Set((p.data||[]).map(x=>x.email));acc.forEach(a=>a.reg=reg.has(a.email.toLowerCase()))}
 NET={last,L,acc};net()}
function net(){if(!NET){$("s-net").innerHTML='<div class="empty">Cargando…</div>';loadNet();return}
 const {last,L,acc}=NET;const rows=CLUBS.map(c=>{const rc=last.get(c.id);const ls=rc?L.filter(x=>x.recuento_id===rc.id):[];let k=0,f=0,s=0,o=0,pe=0;for(const x of ls){if(x.contado==null){pe++;continue}if(x.cuadra===false){k++;const d=x.contado-x.t;d<0?f-=d:s+=d;if(!(x.motivo||"").trim())o++}}return{...c,rc,n:ls.length,k,f,s,o,pe,tot:f+s}});
 const T=rows.reduce((a,c)=>({f:a.f+c.f,s:a.s+c.s,o:a.o+c.o,pen:a.pen+(c.o?1:0),val:a.val+(c.rc?.estado==="validado"?1:0)}),{f:0,s:0,o:0,pen:0,val:0});
 const stx=c=>!c.rc?'<span class="st ne">Sin recuento</span>':c.rc.estado==="validado"?'<span class="st ok">Validado</span>':c.rc.estado==="enviado"?'<span class="st wa">Por validar</span>':`<span class="st ne">Contando${c.pe?" · "+c.pe:""}</span>`;
 const team=ME.rol!=="direccion"?"":`<h2>Equipo y accesos</h2><p class="sub">Añade el correo de cada persona con su rol y sus clubs. La primera vez entra con «Primera vez: crear mi contraseña».</p>
  <div class="card"><div class="frm"><input id="aNom" placeholder="Nombre y apellido"><input id="aEm" type="email" placeholder="Correo"><select id="aRol" class="full"><option value="comercial">Comercial · cuenta y envía</option><option value="manager">Manager · valida sus clubs</option><option value="district">District · ve y valida sus clubs</option><option value="direccion">Dirección · todo</option></select>
  <div class="cks full" id="aClubs">${CLUBS.map(c=>`<label><input type="checkbox" value="${c.id}">${esc(c.nombre)}</label>`).join("")}</div><button class="btn y full" data-act="addacc">Guardar acceso</button></div></div>
  <div class="ul">${acc.map(a=>`<div class="ui"><div><b>${esc(a.nombre||a.email)}</b><span>${esc(a.email)} · ${ROL[a.rol]} · ${a.rol==="direccion"?"todos los clubs":a.clubs.map(id=>CLUBS.find(c=>c.id===id)?.nombre||id).join(", ")||"sin club"} · ${a.reg?"ya ha entrado":"pendiente de entrar"}</span></div><div style="display:flex;gap:6px"><button class="btn sm" data-edacc="${esc(a.email)}">Editar</button>${a.email!==ME.email?`<button class="btn sm" data-delacc="${esc(a.email)}">Quitar</button>`:""}</div></div>`).join("")}</div>`;
 $("s-net").innerHTML=`<h1>Red de clubs</h1><p class="sub">Último recuento de cada club.</p>
 <div class="kpis"><div class="kpi"><div class="v">${T.val}/${CLUBS.length}</div><div class="l">Validados</div></div><div class="kpi"><div class="v down">${T.f}</div><div class="l">Uds. que faltan</div></div><div class="kpi"><div class="v up">${T.s}</div><div class="l">Uds. que sobran</div></div><div class="kpi"><div class="v ${T.o?"down":""}">${T.o}</div><div class="l">Sin motivo · ${T.pen} clubs −25 %</div></div></div>
 <h2>Clubs</h2><div class="tw"><table><thead><tr><th>Club</th><th>Fecha</th><th>Con dif.</th><th>Faltan</th><th>Sobran</th><th>Sin motivo</th><th>Estado</th></tr></thead><tbody>${rows.map(c=>`<tr data-club="${c.id}"><td><b>${esc(c.nombre)}</b></td><td class="mu">${c.rc?new Date(c.rc.fecha+"T12:00").toLocaleDateString("es-ES",{day:"numeric",month:"numeric"}):"·"}</td><td>${c.k||"·"}</td><td class="${c.f?"down":"mu"}">${c.f||"·"}</td><td class="${c.s?"up":"mu"}">${c.s||"·"}</td><td class="${c.o?"down":"mu"}">${c.o||"·"}</td><td>${stx(c)}</td></tr>`).join("")}</tbody></table></div>${team}`}

/* events */
document.addEventListener("click",async e=>{const t=e.target;
 if(t.id==="logout"){logout();return}
 const tr=t.closest("tr[data-club]");if(tr){CLUB=tr.dataset.club;await loadClub();go("home");return}
 if(t.id==="scrim"){closeSheet();return}
 const b=t.closest("button");if(!b)return;
 if(b.dataset.go){if(b.dataset.go==="net")NET=null;go(b.dataset.go);return}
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
 if(a==="send"){const st=stats();if(st.pe){$("rmsg").innerHTML=`<span class="down">Faltan ${st.pe} productos por contar.</span>`;return}const {error}=await sb.from("recuentos").update({estado:"enviado"}).eq("id",REC.id);if(error)throw error;await loadClub();render();toast("Recuento enviado. El manager lo valida el lunes.")}
 if(a==="val"){const st=stats();const {error}=await sb.from("recuentos").update({estado:"validado"}).eq("id",REC.id);if(error)throw error;await loadClub();render();toast(st.o?`Validado con ${st.o} diferencias sin motivo: −25 % de prima de calidad.`:st.k?"Validado: todas las diferencias están justificadas.":"Validado a cero. Enhorabuena al equipo.")}
 if(a==="reopen"){const {error}=await sb.from("recuentos").update({estado:"contando"}).eq("id",REC.id);if(error)throw error;await loadClub();render();toast("Recuento reabierto")}
 if(a==="addacc"){const em=$("aEm").value.trim().toLowerCase(),nom=$("aNom").value.trim(),rol=$("aRol").value;const cl=[...document.querySelectorAll("#aClubs input:checked")].map(i=>i.value);
  if(!/^\S+@\S+\.\S+$/.test(em))throw new Error("Pon un correo válido");if(rol!=="direccion"&&!cl.length)throw new Error("Marca al menos un club");
  const {error}=await sb.from("accesos").upsert({email:em,nombre:nom,rol,clubs:rol==="direccion"?[]:cl});if(error)throw error;toast("Acceso guardado");NET=null;net()}
 }catch(err){fail(err)}});
function confirmQuit(em){return window.confirm?true:true}
document.addEventListener("input",e=>{const t=e.target;
 if(t.id==="q"){count();return}if(t.id==="cq"){cat();return}
 if(t.id==="cin"){const v=t.value.replace(/\D/g,"");setCount(v===""?null:parseInt(v,10));return}
 if(t.id==="wtx"){saveWhy("motivo",t.value);t.classList.toggle("done",!!t.value.trim());const s=t.nextElementSibling;if(s)s.hidden=!!t.value.trim()}
 if(t.id==="ntx"){saveWhy("nota_manager",t.value)}});
$("club").addEventListener("change",async e=>{CLUB=e.target.value;await loadClub();render()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&$("sheet").classList.contains("on"))closeSheet();if(e.key==="Enter"&&e.target.id==="cin"){e.preventDefault();document.querySelector('[data-sh="next"]').click()}});
$("upF").addEventListener("change",async e=>{const f=e.target.files[0];if(!f)return;const txt=await f.text();e.target.value="";
 try{const r=await upload(txt,f.name);go("home");$("hmsg").innerHTML=`<span style="color:var(--good)">Cargados ${r.n} productos (${r.con} con stock en Resamania)${r.un?` · ${r.un} con nombre de Resamania sin asociar`:""}. Ya podéis contar.</span>`}catch(err){fail(err)}});
sb.auth.onAuthStateChange((ev)=>{if(ev==="SIGNED_OUT"){location.reload()}});
boot().catch(fail);
}
