/* App «Mi discurso» · plan de práctica de Jeisy · ComunicArte con Carlos Kossik */
{
const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
const KEY = "pj_estado_v1";
const P = window.PLAN, D = window.DIAS;
const N_DIAS = 17;

/* ---------- estado ---------- */
let S = { v:1, tareas:{}, notas:{}, diario:[], grabs:[], hechos:{}, ajustes:{ tel:"", fs:20, marcas:true, hora:"19:00" }, tiempos:{}, nota:"" };
try { const raw = localStorage.getItem(KEY); if (raw) S = Object.assign(S, JSON.parse(raw)); } catch (e) {}
S.ajustes = Object.assign({ tel:"", fs:20, marcas:true, hora:"19:00" }, S.ajustes || {});
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast("No se pudo guardar en este teléfono"); } };
const toast = m => { const t = $("toast"); t.textContent = m; t.style.display = "block"; clearTimeout(toast.h); toast.h = setTimeout(() => t.style.display = "none", 2600); };

/* ---------- fechas ---------- */
const ymd = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
const parse = s => { const [y,m,d] = s.split("-").map(Number); return new Date(y, m-1, d); };
const hoy = () => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); };
const diaDe = fecha => Math.round((fecha - parse(P.inicio)) / 864e5) + 1;
const fechaDe = n => { const d = parse(P.inicio); d.setDate(d.getDate() + n - 1); return d; };
const fmt = d => d.toLocaleDateString("es-CL", { weekday:"long", day:"numeric", month:"long" });
const diaHoy = () => Math.min(Math.max(diaDe(hoy()), 1), N_DIAS);
let diaSel = diaHoy();

/* ---------- encabezado ---------- */
function header() {
  const faltan = Math.round((parse(P.acto) - hoy()) / 864e5);
  $("cdNum").textContent = faltan > 0 ? faltan : faltan === 0 ? "¡Hoy!" : "✓";
  $("cdTxt").textContent = faltan > 1 ? "días para el acto" : faltan === 1 ? "día para el acto" : faltan === 0 ? "es tu ceremonia" : "acto realizado";
}

/* ---------- tareas ---------- */
function tareas(n) {
  if (!S.tareas[n]) return (D[n]?.tareas || []).map((t, i) => ({ id:`d${n}_${i}`, txt:t[0], ex:t[1] || null, ok:false }));
  return S.tareas[n];
}
const fija = n => { if (!S.tareas[n]) S.tareas[n] = tareas(n); return S.tareas[n]; };
const fase = n => window.FASES.find(f => n >= f.dias[0] && n <= f.dias[1]);

function renderHoy() {
  const n = diaSel, d = D[n] || {}, f = fase(n), dh = diaDe(hoy());
  $("dayTitle").textContent = `Día ${n} · ${d.titulo || ""}`;
  $("dayMeta").textContent = fmt(fechaDe(n)) + (n === dh ? " · hoy" : dh < 1 && n === 1 ? " · empieza mañana" : "");
  $("phaseTag").textContent = d.liviano ? "Día liviano" : (f ? f.nombre : "");
  $("phaseTag").className = "phase" + (d.liviano ? " liv" : "");
  const ts = tareas(n), ok = ts.filter(t => t.ok).length, pc = ts.length ? Math.round(ok / ts.length * 100) : 0;
  $("pct").textContent = `${ok} de ${ts.length} · ${pc}%`;
  $("pctBar").style.width = pc + "%";
  $("taskList").innerHTML = ts.map((t, i) => `
    <div class="task ${t.ok ? "done" : ""}" data-i="${i}">
      <button class="chk ${t.ok ? "on" : ""}" data-a="tog" aria-label="Marcar tarea">${t.ok ? "✓" : ""}</button>
      <div><div class="tx" data-a="edit" tabindex="0">${esc(t.txt)}</div>${t.ex ? `<button class="btn sm alt" data-a="go" style="margin-top:6px">${t.ex === "rec" ? "Ir a grabar" : "Abrir ejercicio"}</button>` : ""}</div>
      <button class="ico" data-a="del" aria-label="Borrar tarea">✕</button>
    </div>`).join("") || `<p class="muted">Sin tareas. Agrega una abajo.</p>`;
  const G = window.DIAGNOSTICO; if (G) { $("diagBox").classList.remove("hide"); $("diagBody").innerHTML = `<p class="muted">${esc(G.fecha)} · ${esc(G.datos)}</p><b>Lo que ya haces bien</b><ul>${G.fuertes.map(x => `<li>${esc(x)}</li>`).join("")}</ul><b>Tus 3 prioridades</b><ol>${G.prioridades.map(x => `<li>${esc(x)}</li>`).join("")}</ol><p style="background:var(--bg);border-radius:10px;padding:8px 10px"><b>Cuida tu voz:</b> ${esc(G.cuidado)}</p>`; if (n <= 3 && !S.diagVisto) { $("diagBox").open = true; S.diagVisto = 1; save(); } }
  $("affTxt").textContent = window.AFIRMACIONES[(n - 1) % window.AFIRMACIONES.length];
  $("diaD").classList.toggle("hide", n < 16);
  $("diaDList").innerHTML = window.DIA_D.map(x => `<li>${esc(x[0])} <span class="muted">(${esc(x[1])})</span></li>`).join("");
  $("noteCoach").value = S.nota || "";
  header();
}

$("taskList").addEventListener("click", e => {
  const b = e.target.closest("[data-a]"); if (!b) return;
  const i = +b.closest(".task").dataset.i, ts = fija(diaSel), t = ts[i];
  if (b.dataset.a === "tog") { t.ok = !t.ok; save(); renderHoy(); }
  if (b.dataset.a === "del") { ts.splice(i, 1); save(); renderHoy(); }
  if (b.dataset.a === "go") { t.ex === "rec" ? show("rec") : (show("ej"), abrirEj(t.ex)); }
  if (b.dataset.a === "edit") {
    const box = document.createElement("input"); box.type = "text"; box.value = t.txt; box.setAttribute("aria-label", "Editar tarea");
    b.replaceWith(box); box.focus();
    const fin = () => { const v = box.value.trim(); if (v) t.txt = v; save(); renderHoy(); };
    box.addEventListener("blur", fin); box.addEventListener("keydown", k => { if (k.key === "Enter") box.blur(); });
  }
});
$("taskList").addEventListener("keydown", e => { if (e.key === "Enter" && e.target.dataset.a === "edit") e.target.click(); });
$("addTask").onclick = () => { const v = $("newTask").value.trim(); if (!v) return; fija(diaSel).push({ id:"u" + Date.now(), txt:v, ex:null, ok:false }); $("newTask").value = ""; save(); renderHoy(); };
$("newTask").addEventListener("keydown", e => { if (e.key === "Enter") $("addTask").click(); });
$("resetDay").onclick = () => { if (!S.tareas[diaSel]) return toast("Este día ya tiene las tareas del plan"); delete S.tareas[diaSel]; save(); renderHoy(); toast("Tareas del plan restauradas"); };
$("prevDay").onclick = () => { if (diaSel > 1) { diaSel--; renderHoy(); } };
$("nextDay").onclick = () => { if (diaSel < N_DIAS) { diaSel++; renderHoy(); } };
$("saveDiary").onclick = () => { const v = $("diaryTxt").value.trim(); if (!v) return; S.diario.push({ dia:diaSel, txt:v, ts:Date.now() }); $("diaryTxt").value = ""; save(); toast("Evidencia guardada"); };
$("noteCoach").addEventListener("input", e => { S.nota = e.target.value; save(); });

/* marca el ejercicio de hoy y la tarea vinculada */
function marcarHecho(exId) {
  const k = ymd(hoy()); S.hechos[k] = S.hechos[k] || {}; S.hechos[k][exId] = (S.hechos[k][exId] || 0) + 1;
  const n = diaHoy(); if (diaDe(hoy()) >= 1) { const t = fija(n).find(t => t.ex === exId && !t.ok); if (t) t.ok = true; }
  save();
}

/* ---------- reporte ---------- */
function mmss(s) { s = Math.round(s); return `${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`; }
function reporte() {
  const n = diaSel, ts = tareas(n), ok = ts.filter(t => t.ok).length;
  const k = ymd(fechaDe(n)), h = S.hechos[k] || {};
  const ex = Object.keys(h).map(id => window.EJERCICIOS.find(e => e.id === id)?.titulo).filter(Boolean);
  const gs = S.grabs.filter(g => g.dia === n), g = gs[gs.length - 1];
  const ev = S.diario.filter(x => x.dia === n).map(x => x.txt);
  let r = `*Reporte de práctica · ${P.nombre}*\nDía ${n} de ${N_DIAS} · ${D[n]?.titulo || ""}\n${fmt(fechaDe(n))}\n\n*Tareas: ${ok} de ${ts.length}*\n`;
  r += ts.map(t => `${t.ok ? "✅" : "⬜"} ${t.txt}`).join("\n");
  if (ex.length) r += `\n\n*Ejercicios con contador:* ${ex.join(", ")}`;
  if (g) r += `\n\n*Grabación (${g.alcance}):*\n• Duración: ${mmss(g.dur)}\n` + (g.ppm ? `• Ritmo: ${g.ppm} palabras por minuto (meta 120-130)\n` : "") + `• Pausas: ${g.pausas} (largas: ${g.largas})\n• Variación de volumen: ${g.din} dB`;
  if (ev.length) r += `\n\n*Evidencia del día:* ${ev.join(" · ")}`;
  if (S.nota) r += `\n\n*Nota:* ${S.nota}`;
  return r;
}
$("sendReport").onclick = () => {
  const tel = (S.ajustes.tel || P.whatsapp || "").replace(/\D/g, "");
  const url = `https://wa.me/${tel}?text=${encodeURIComponent(reporte())}`;
  window.open(url, "_blank") || (location.href = url);
};
$("copyReport").onclick = async () => { try { await navigator.clipboard.writeText(reporte()); toast("Reporte copiado"); } catch (e) { toast("No se pudo copiar"); } };

/* ---------- ejercicios ---------- */
const CATS = ["Todos", ...new Set(window.EJERCICIOS.map(e => e.cat))];
let catSel = "Todos";
function cicloDe(e) { return S.tiempos[e.id]?.ciclo || e.ciclo.map(x => x.slice()); }
function repDe(e) { return S.tiempos[e.id]?.rep || e.rep; }
function totalSeg(e) { return cicloDe(e).reduce((a, x) => a + (+x[1]), 0) * repDe(e); }
function renderEj() {
  $("catChips").innerHTML = CATS.map(c => `<button class="${c === catSel ? "on" : ""}" data-c="${esc(c)}">${esc(c)}</button>`).join("");
  const h = S.hechos[ymd(hoy())] || {};
  $("exList").innerHTML = window.EJERCICIOS.filter(e => catSel === "Todos" || e.cat === catSel).map(e => `
    <article class="ex" id="ex-${e.id}">
      <span class="tag">${esc(e.cat)} · ${mmss(totalSeg(e))} min</span>
      <h3>${esc(e.titulo)}</h3>
      <p style="margin:0">${esc(e.para)}</p>
      <ol>${e.pasos.map(p => `<li>${esc(p)}</li>`).join("")}</ol>
      ${e.lista ? `<ul class="lst">${e.lista.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
      ${e.id === "m1" ? `<ul class="lst">${window.AFIRMACIONES.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
      <p class="src">Fuente: ${esc(e.fuente)}</p>
      ${e.video ? `<div class="vids"><a href="${esc(e.video.u)}" target="_blank" rel="noopener">▶ ${esc(e.video.t)}</a>${e.video2 ? `<a href="${esc(e.video2.u)}" target="_blank" rel="noopener">▶ ${esc(e.video2.t)}</a>` : ""}</div>` : ""}
      <div class="row" style="margin-top:10px"><button class="btn" data-x="${e.id}">Empezar con contador</button>${h[e.id] ? `<span class="done-today">✓ Hecho hoy (${h[e.id]})</span>` : ""}</div>
    </article>`).join("");
}
$("catChips").onclick = e => { const b = e.target.closest("button"); if (!b) return; catSel = b.dataset.c; renderEj(); };
$("exList").onclick = e => { const b = e.target.closest("[data-x]"); if (b) abrirTimer(b.dataset.x); };
function abrirEj(id) { catSel = "Todos"; renderEj(); setTimeout(() => $("ex-" + id)?.scrollIntoView({ behavior:"smooth", block:"start" }), 50); }

/* ---------- contador ---------- */
let T = null, ctx = null, lock = null;
function beep(f = 880, ms = 160) {
  try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); const o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.value = f; o.connect(g); g.connect(ctx.destination); g.gain.setValueAtTime(.25, ctx.currentTime); g.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + ms/1000); o.start(); o.stop(ctx.currentTime + ms/1000); } catch (e) {}
  try { navigator.vibrate?.(80); } catch (e) {}
}
function abrirTimer(id) {
  const e = window.EJERCICIOS.find(x => x.id === id); if (!e) return;
  T = { e, ciclo:cicloDe(e), rep:repDe(e), r:0, s:0, left:0, run:false, h:null, end:0 };
  T.left = +T.ciclo[0][1];
  $("tTitle").textContent = e.titulo; $("tAdj").classList.add("hide");
  $("timer").classList.remove("hide"); document.body.style.overflow = "hidden";
  pintaTimer();
}
function itemActual() {
  const l = T.e.id === "m1" ? window.AFIRMACIONES : T.e.lista;
  if (!l) return "";
  return T.e.id === "m1" ? l.join(" · ") : l[T.r % l.length];
}
function pintaTimer() {
  const [txt, seg] = T.ciclo[T.s];
  $("tStep").textContent = T.fin ? "¡Terminaste!" : txt;
  $("tNum").textContent = T.fin ? "✓" : Math.ceil(T.left);
  $("tArc").style.strokeDashoffset = T.fin ? 0 : 326.7 * (1 - T.left / seg);
  $("tInfo").textContent = T.fin ? "Ejercicio guardado en tu avance de hoy." : `Paso ${T.s + 1} de ${T.ciclo.length}` + (T.rep > 1 ? ` · Repetición ${T.r + 1} de ${T.rep}` : "");
  const it = itemActual(); $("tItem").classList.toggle("hide", !it || T.fin); $("tItem").textContent = it;
  $("tGo").textContent = T.fin ? "Otra vez" : T.run ? "Pausar" : (T.s || T.r || T.left < seg) ? "Seguir" : "Empezar";
}
function avanza() {
  T.s++;
  if (T.s >= T.ciclo.length) { T.s = 0; T.r++; }
  if (T.r >= T.rep) { termina(); return; }
  T.left = +T.ciclo[T.s][1]; T.end = Date.now() + T.left * 1000; beep(T.s ? 660 : 880);
}
function termina() { para(); T.fin = true; beep(990, 400); setTimeout(() => beep(1320, 300), 450); marcarHecho(T.e.id); pintaTimer(); renderEj(); }
function tick() { T.left = Math.max(0, (T.end - Date.now()) / 1000); if (T.left <= 0) avanza(); if (T) pintaTimer(); }
async function corre() { T.run = true; T.end = Date.now() + T.left * 1000; T.h = setInterval(tick, 200); beep(); try { lock = await navigator.wakeLock?.request("screen"); } catch (e) {} pintaTimer(); }
function para() { if (!T) return; T.run = false; clearInterval(T.h); try { lock?.release(); } catch (e) {} lock = null; }
$("tGo").onclick = () => { if (T.fin) { T.fin = false; T.r = 0; T.s = 0; T.left = +T.ciclo[0][1]; return corre(); } T.run ? (para(), pintaTimer()) : corre(); };
$("tSkip").onclick = () => { if (T.fin) return; const was = T.run; avanza(); if (!was && T && !T.fin) T.end = 0; pintaTimer(); };
$("tReset").onclick = () => { para(); T.fin = false; T.r = 0; T.s = 0; T.left = +T.ciclo[0][1]; pintaTimer(); };
$("tClose").onclick = () => { para(); T = null; $("timer").classList.add("hide"); document.body.style.overflow = ""; };
$("tAdjBtn").onclick = () => {
  const a = $("tAdj"); if (!a.classList.contains("hide")) { a.classList.add("hide"); return; }
  para(); pintaTimer();
  a.innerHTML = T.ciclo.map((x, i) => `<div class="ar"><label for="aj${i}">${esc(x[0])} (seg)</label><input id="aj${i}" type="number" min="1" max="900" value="${x[1]}"></div>`).join("") +
    `<div class="ar"><label for="ajr">Repeticiones</label><input id="ajr" type="number" min="1" max="60" value="${T.rep}"></div>
     <div class="row"><button class="btn sm acc" id="ajOk">Guardar tiempos</button><button class="btn sm alt" id="ajDef">Volver a los del plan</button></div>`;
  a.classList.remove("hide");
  $("ajOk").onclick = () => {
    T.ciclo = T.ciclo.map((x, i) => [x[0], Math.max(1, +$("aj" + i).value || x[1])]); T.rep = Math.max(1, +$("ajr").value || 1);
    S.tiempos[T.e.id] = { ciclo:T.ciclo, rep:T.rep }; save(); T.s = 0; T.r = 0; T.left = T.ciclo[0][1]; a.classList.add("hide"); pintaTimer(); renderEj(); toast("Tiempos guardados");
  };
  $("ajDef").onclick = () => { delete S.tiempos[T.e.id]; save(); abrirTimer(T.e.id); renderEj(); toast("Tiempos del plan"); };
};

/* ---------- discurso ---------- */
const limpio = t => t.replace(/\[R\]/g, "").replace(/\*/g, "").replace(/\s*\/+\s*/g, " ").replace(/\s+/g, " ").trim();
const palabras = t => limpio(t).split(" ").filter(Boolean).length;
const PAL_BLOQUE = {}; window.DISCURSO.forEach(l => PAL_BLOQUE[l.b] = (PAL_BLOQUE[l.b] || 0) + palabras(l.t));
const PAL_TOTAL = Object.values(PAL_BLOQUE).reduce((a, b) => a + b, 0);
function marcar(t) {
  return esc(t).replace(/\s*\/\/\/\s*/g, " \u0003 ").replace(/\s*\/\/\s*/g, " \u0002 ").replace(/\s*\/\s*/g, " \u0001 ")
    .replace(/\u0003/g, '<span class="p3">///</span>').replace(/\u0002/g, '<span class="p2">//</span>').replace(/\u0001/g, '<span class="p1">/</span>')
    .replace(/\[R\]/g, '<span class="br">respira</span>').replace(/\*([^*]+)\*/g, "<strong>$1</strong>");
}
function renderDisc() {
  const body = $("discBody"); body.style.setProperty("--fs", S.ajustes.fs + "px");
  body.classList.toggle("nomarks", !S.ajustes.marcas); $("toggleMarks").textContent = S.ajustes.marcas ? "Ocultar marcas" : "Mostrar marcas";
  $("discInfo").textContent = `${PAL_TOTAL} palabras · unos ${Math.round(PAL_TOTAL / 125)} min de lectura`;
  let html = "", b = "";
  window.DISCURSO.forEach((l, i) => {
    if (l.b !== b) { b = l.b; const B = window.BLOQUES.find(x => x.id === b); const s = PAL_BLOQUE[b] / 125 * 60;
      html += `<div class="blk"><b>${esc(B.nombre)}</b><div>${esc(B.voz)} · ${PAL_BLOQUE[b]} palabras · ≈ ${mmss(s)}</div></div>`; }
    const nota = S.notas[i];
    html += `<div class="ln ${l.clave ? "key" : ""}" data-i="${i}"><p>${marcar(l.t)}</p>
      <div class="vz"><em>Voz:</em> ${esc(l.v)} <em>Tono:</em> ${esc(l.tono)} · <em>Volumen:</em> ${esc(l.vol)}${l.aplauso ? " · <em>Espera el aplauso</em>" : ""}</div>
      ${nota ? `<div class="mynote">Mi nota: ${esc(nota)}</div>` : ""}<button class="nb" data-n="${i}">${nota ? "Editar mi nota" : "+ Agregar mi nota"}</button></div>`;
  });
  body.innerHTML = html;
}
$("discBody").onclick = e => {
  const b = e.target.closest("[data-n]"); if (!b) return; const i = +b.dataset.n;
  const ta = document.createElement("textarea"); ta.value = S.notas[i] || ""; ta.placeholder = "Tu nota para esta frase"; ta.setAttribute("aria-label", "Nota de la frase");
  const ok = document.createElement("button"); ok.className = "btn sm"; ok.textContent = "Guardar nota";
  b.replaceWith(ta); ta.after(ok); ta.focus();
  ok.onclick = () => { const v = ta.value.trim(); v ? S.notas[i] = v : delete S.notas[i]; save(); renderDisc(); };
};
$("fsMinus").onclick = () => { S.ajustes.fs = Math.max(15, S.ajustes.fs - 2); save(); renderDisc(); };
$("fsPlus").onclick = () => { S.ajustes.fs = Math.min(34, S.ajustes.fs + 2); save(); renderDisc(); };
$("toggleMarks").onclick = () => { S.ajustes.marcas = !S.ajustes.marcas; save(); renderDisc(); };
$("printDisc").onclick = () => { try { window.print(); } catch (e) { toast("Tu navegador no permite imprimir desde aquí"); } };

/* ---------- audio: IndexedDB ---------- */
const idb = (() => { let p; const open = () => p = p || new Promise((ok, ko) => { const r = indexedDB.open("pj_audio", 1); r.onupgradeneeded = () => r.result.createObjectStore("a"); r.onsuccess = () => ok(r.result); r.onerror = () => ko(r.error); });
  const tx = async (m, f) => { const db = await open(); return new Promise((ok, ko) => { const t = db.transaction("a", m); const q = f(t.objectStore("a")); t.oncomplete = () => ok(q?.result); t.onerror = () => ko(t.error); }); };
  return { put:(k, v) => tx("readwrite", s => s.put(v, k)), get:k => tx("readonly", s => s.get(k)), del:k => tx("readwrite", s => s.delete(k)) }; })();

const leeAudio = async id => { const v = await idb.get(id); if (!v) return null; if (v instanceof Blob) return v; return new Blob([v.buf], { type:v.type || "audio/mp4" }); };
/* ---------- grabadora y análisis ---------- */
const ALC = [["completo", `Discurso completo (${PAL_TOTAL} palabras)`], ...window.BLOQUES.map(b => [b.id, `${b.nombre} (${PAL_BLOQUE[b.id]} palabras)`]), ["libre", "Práctica libre (sin medir ritmo)"]];
$("recScope").innerHTML = ALC.map(a => `<option value="${a[0]}">${esc(a[1])}</option>`).join("");
let MR = null, chunks = [], t0 = 0, recH = null, an = null, stream = null;
const puedeGrabar = !!(navigator.mediaDevices?.getUserMedia && window.MediaRecorder);
if (!puedeGrabar) $("recUnsupported").textContent = "Este navegador no permite grabar. Abre la app instalada desde Safari (iPhone) o Chrome (Android).";

$("recBtn").onclick = async () => {
  if (MR && MR.state === "recording") { MR.stop(); return; }
  if (!puedeGrabar) return toast("Este navegador no permite grabar");
  try { stream = await navigator.mediaDevices.getUserMedia({ audio:{ echoCancellation:false, noiseSuppression:false, autoGainControl:false } }); }
  catch (e) { return toast("Permite el micrófono para grabar"); }
  const apple = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  const tipos = apple ? ["audio/mp4", "audio/webm;codecs=opus", "audio/webm"] : ["audio/webm;codecs=opus", "audio/webm", "audio/ogg;codecs=opus", "audio/mp4"];
  const mime = tipos.find(t => MediaRecorder.isTypeSupported?.(t)) || "";
  MR = new MediaRecorder(stream, mime ? { mimeType:mime } : undefined); chunks = [];
  MR.ondataavailable = e => e.data.size && chunks.push(e.data);
  MR.onstop = fin; MR.start(1000); t0 = Date.now();
  try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); const src = ctx.createMediaStreamSource(stream); an = ctx.createAnalyser(); an.fftSize = 1024; src.connect(an); } catch (e) { an = null; }
  const buf = new Float32Array(1024);
  recH = setInterval(() => { $("recTime").textContent = mmss((Date.now() - t0) / 1000);
    if (an) { an.getFloatTimeDomainData(buf); let s = 0; for (const v of buf) s += v*v; $("recMeter").style.width = Math.min(100, Math.sqrt(s/buf.length) * 400) + "%"; } }, 200);
  $("recBtn").classList.add("on"); $("recState").textContent = "Grabando… toca para terminar";
  try { lock = await navigator.wakeLock?.request("screen"); } catch (e) {}
};
async function fin() {
  clearInterval(recH); $("recBtn").classList.remove("on"); $("recMeter").style.width = "0";
  stream?.getTracks().forEach(t => t.stop()); try { lock?.release(); } catch (e) {}
  $("recState").textContent = "Analizando tu grabación…";
  const blob = new Blob(chunks, { type:MR.mimeType || "audio/mp4" });
  const alc = $("recScope").value, pal = alc === "completo" ? PAL_TOTAL : PAL_BLOQUE[alc] || 0;
  let m = { dur:(Date.now() - t0) / 1000, activo:0, pausas:0, largas:0, din:0, ppm:0 };
  try { m = await analiza(blob, pal); } catch (e) { m.err = true; }
  const id = "g" + Date.now();
  const n = diaDe(hoy()) >= 1 ? diaHoy() : 1;
  const g = Object.assign({ id, ts:Date.now(), dia:n, alc, alcance:ALC.find(a => a[0] === alc)[1].replace(/ \(.*/, ""), mime:blob.type }, m);
  try { await idb.put(id, { buf:await blob.arrayBuffer(), type:blob.type }); } catch (e) { g.sinAudio = true; }
  S.grabs.push(g);
  const t = fija(n).find(t => t.ex === "rec" && !t.ok); if (t) t.ok = true;
  save(); $("recState").textContent = "Grabación guardada. Revísala abajo."; $("recTime").textContent = "00:00";
  renderRec(); toast("Grabación guardada");
}
async function analiza(blob, pal) {
  const ab = await blob.arrayBuffer();
  ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
  const au = await new Promise((ok, ko) => { const p = ctx.decodeAudioData(ab, ok, ko); p?.then?.(ok, ko); });
  const x = au.getChannelData(0), sr = au.sampleRate, fr = Math.round(sr * 0.05), db = [];
  for (let i = 0; i + fr <= x.length; i += fr) { let s = 0; for (let j = i; j < i + fr; j++) s += x[j]*x[j]; db.push(10 * Math.log10(s / fr + 1e-12)); }
  const ord = [...db].sort((a, b) => a - b), q = p => ord[Math.floor(p * (ord.length - 1))];
  const piso = q(0.10), alto = q(0.95), umbral = piso + Math.max(6, 0.3 * (alto - piso));
  const voz = db.map(v => v > umbral);
  const a = voz.indexOf(true), z = voz.lastIndexOf(true);
  if (a < 0) return { dur:au.duration, activo:0, pausas:0, largas:0, din:0, ppm:0 };
  let pausas = 0, largas = 0, run = 0;
  for (let i = a; i <= z; i++) { if (!voz[i]) run++; else { if (run >= 8) { pausas++; if (run >= 20) largas++; } run = 0; } }
  const vv = db.filter((v, i) => voz[i]).sort((a, b) => a - b), qq = p => vv[Math.floor(p * (vv.length - 1))];
  const activo = (z - a + 1) * 0.05;
  return { dur:au.duration, activo, pausas, largas, din:Math.round(qq(0.9) - qq(0.1)), ppm:pal ? Math.round(pal / (activo / 60)) : 0, pal };
}
function lectura(g) {
  const v = [];
  if (g.ppm) v.push(g.ppm > 140 ? "Ritmo rápido: agrega pausas en las barras." : g.ppm < 110 ? "Ritmo lento: cuida que no se apague la energía." : "Ritmo dentro de la meta.");
  if (g.alc === "completo") v.push(g.activo / 60 > 10 ? "Pasas de 10 minutos: revisa dónde te alargas." : g.activo / 60 < 6.5 ? "Menos de 6,5 minutos: probablemente vas de corrido." : "Duración dentro de lo esperado.");
  if (g.pal && g.pausas < g.pal / 25) v.push("Pocas pausas para este texto: respeta las barras de la partitura.");
  return v;
}
/* archivo listo para compartir: m4a en iPhone; WAV (universal) en los demás */
const LISTOS = {};
function wav(au) {
  const sr = 16000, src = au.getChannelData(0), ratio = au.sampleRate / sr, n = Math.floor(src.length / ratio);
  const buf = new ArrayBuffer(44 + n * 2), v = new DataView(buf), w = (o, t) => [...t].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
  w(0, "RIFF"); v.setUint32(4, 36 + n * 2, true); w(8, "WAVE"); w(12, "fmt "); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
  v.setUint32(24, sr, true); v.setUint32(28, sr * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, "data"); v.setUint32(40, n * 2, true);
  for (let i = 0; i < n; i++) { const x = Math.max(-1, Math.min(1, src[Math.floor(i * ratio)])); v.setInt16(44 + i * 2, x < 0 ? x * 0x8000 : x * 0x7fff, true); }
  return new Blob([buf], { type:"audio/wav" });
}
async function prepara(id, g) {
  if (LISTOS[id] || prepara[id]) return; prepara[id] = 1;
  try {
    const blob = await leeAudio(id); if (!blob) return;
    const base = `Jeisy-dia${g.dia}-${g.alc}`;
    if (/mp4|aac|m4a/.test(blob.type)) LISTOS[id] = new File([blob], base + ".m4a", { type:"audio/mp4" });
    else {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      const ab = await blob.arrayBuffer();
      const au = await new Promise((ok, ko) => { const p = ctx.decodeAudioData(ab, ok, ko); p?.then?.(ok, ko); });
      LISTOS[id] = new File([wav(au)], base + ".wav", { type:"audio/wav" });
    }
  } catch (e) { const blob = await leeAudio(id).catch(() => null); if (blob) LISTOS[id] = new File([blob], `Jeisy-dia${g.dia}-${g.alc}.webm`, { type:"video/webm" }); }
  finally { delete prepara[id]; marcaListo(id); }
}
function marcaListo(id) { const b = document.querySelector(`.rec[data-g="${id}"] [data-a="share"]`); if (b && LISTOS[id]) { b.disabled = false; b.textContent = "Enviar audio a Carlos"; } }
async function renderRec() {
  const gs = [...S.grabs].reverse();
  $("recList").innerHTML = gs.map(g => `
    <div class="rec" data-g="${g.id}">
      <b>${esc(g.alcance)}</b> <span class="muted">· Día ${g.dia} · ${new Date(g.ts).toLocaleString("es-CL", { day:"numeric", month:"short", hour:"2-digit", minute:"2-digit" })}</span>
      <audio controls preload="metadata" playsinline data-src="${g.id}"></audio>
      ${g.err ? `<p class="muted">No se pudo analizar este audio en el teléfono; Carlos igual puede escucharlo.</p>` : `
      <div class="metrics">
        <div><b>${mmss(g.activo || g.dur)}</b><span>Duración hablando</span></div>
        <div><b>${g.ppm || "–"}</b><span>Palabras por minuto</span></div>
        <div><b>${g.pausas} <small>(${g.largas} largas)</small></b><span>Pausas</span></div>
        <div><b>${g.din} dB</b><span>Variación de volumen</span></div>
      </div><ul class="verdict">${lectura(g).map(x => `<li>${esc(x)}</li>`).join("")}</ul>`}
      <div class="row" style="margin-top:8px"><button class="btn sm acc" data-a="share">${LISTOS[g.id] ? "Enviar audio a Carlos" : "Preparando audio…"}</button><button class="btn sm alt" data-a="save">Guardar en mi teléfono</button><button class="btn sm alt" data-a="del">Borrar</button></div>
    </div>`).join("") || `<p class="muted">Aún no tienes grabaciones.</p>`;
  for (const el of document.querySelectorAll("#recList audio")) {
    const gg = S.grabs.find(x => x.id === el.dataset.src); if (gg) prepara(gg.id, gg);
    try { const b = await leeAudio(el.dataset.src); if (b) { el.onloadedmetadata = () => { if (el.duration === Infinity) { el.currentTime = 1e101; el.ontimeupdate = () => { el.ontimeupdate = null; el.currentTime = 0; }; } }; el.src = URL.createObjectURL(b); el.load(); } else el.replaceWith(Object.assign(document.createElement("p"), { className:"muted", textContent:"Audio no disponible en este teléfono." })); } catch (e) {}
  }
}
$("recList").onclick = async e => {
  const b = e.target.closest("[data-a]"); if (!b) return; const id = b.closest(".rec").dataset.g, g = S.grabs.find(x => x.id === id);
  if (b.dataset.a === "del") { if (b.dataset.ok !== "1") { b.dataset.ok = "1"; b.textContent = "Toca otra vez para borrar"; return; } S.grabs = S.grabs.filter(x => x !== g); try { await idb.del(id); } catch (e) {} save(); renderRec(); }
  if (b.dataset.a === "share" || b.dataset.a === "save") {
    const file = LISTOS[id];
    if (!file) { toast("Preparando el audio… vuelve a tocar en un segundo"); prepara(id, g); return; }
    const baja = () => { const a = Object.assign(document.createElement("a"), { href:URL.createObjectURL(file), download:file.name }); document.body.append(a); a.click(); a.remove(); };
    if (b.dataset.a === "save") { baja(); toast("Audio guardado en Descargas / Archivos"); return; }
    let ok = false; try { ok = !!navigator.canShare?.({ files:[file] }); } catch (e) {}
    if (!ok) { baja(); toast("Tu navegador no abre el menú de compartir: el audio se descargó. Adjúntalo en WhatsApp como documento."); return; }
    navigator.share({ files:[file], title:file.name }).then(() => toast("Listo")).catch(e => {
      if (e && e.name === "AbortError") return;
      baja(); toast("No se abrió el menú de compartir: el audio se descargó. Adjúntalo en WhatsApp como documento.");
    });
  }
};

/* ---------- avance ---------- */
function renderAv() {
  const dh = diaDe(hoy());
  $("grid17").innerHTML = Array.from({ length:N_DIAS }, (_, i) => { const n = i + 1, ts = tareas(n), ok = ts.filter(t => t.ok).length;
    const c = ok && ok === ts.length ? "g2" : ok ? "g1" : "";
    return `<button class="${c} ${n === dh ? "today" : ""}" data-d="${n}">${n}<small>${fechaDe(n).toLocaleDateString("es-CL", { day:"numeric", month:"short" })}</small></button>`; }).join("");
  const comp = S.grabs.filter(g => g.alc === "completo" && !g.err);
  const fila = (lab, val, max, txt) => `<div class="tr"><span>${esc(lab)}</span><div class="tb"><i style="width:${Math.min(100, val / max * 100)}%"></i></div><span>${esc(txt)}</span></div>`;
  $("trends").innerHTML = comp.length ? [["Ritmo (ppm)", g => g.ppm, 180, g => g.ppm], ["Duración", g => g.activo, 660, g => mmss(g.activo)], ["Pausas", g => g.pausas, Math.max(...comp.map(g => g.pausas), 1), g => g.pausas], ["Variación vol.", g => g.din, Math.max(...comp.map(g => g.din), 1), g => g.din + " dB"]]
    .map(([t, f, mx, l]) => `<div class="trend"><b>${t}</b>${comp.map(g => fila("Día " + g.dia, f(g), mx, l(g))).join("")}</div>`).join("") : `<p class="muted">Graba el discurso completo para ver tu evolución.</p>`;
  $("diaryList").innerHTML = [...S.diario].reverse().map(x => `<li><b>Día ${x.dia}:</b> ${esc(x.txt)}</li>`).join("") || `<li class="muted">Todavía no hay evidencias.</li>`;
}
$("grid17").onclick = e => { const b = e.target.closest("[data-d]"); if (b) { diaSel = +b.dataset.d; show("hoy"); } };
$("exportBtn").onclick = async () => {
  const data = JSON.stringify({ app:"plan-jeisy", version:P.version, exportado:new Date().toISOString(), estado:S }, null, 1);
  const file = new File([data], `avance-jeisy-${ymd(hoy())}.json`, { type:"application/json" });
  if (navigator.canShare?.({ files:[file] })) { try { await navigator.share({ files:[file], text:"Mi avance del plan de discurso" }); return; } catch (e) { if (e.name === "AbortError") return; } }
  const a = Object.assign(document.createElement("a"), { href:URL.createObjectURL(file), download:file.name }); document.body.append(a); a.click(); a.remove(); toast("Avance descargado");
};
$("importFile").onchange = async e => {
  const f = e.target.files[0]; if (!f) return;
  try { const j = JSON.parse(await f.text()); if (j.app !== "plan-jeisy" || !j.estado) throw 0; S = Object.assign(S, j.estado); save(); renderTodo(); toast("Respaldo importado"); }
  catch (x) { toast("Ese archivo no es un respaldo de esta app"); }
  e.target.value = "";
};

/* ---------- calendario (.ics) ---------- */
function ics(hora) {
  const [hh, mm] = hora.split(":"), pad = n => String(n).padStart(2, "0");
  const st = d => `${d.getFullYear()}${pad(d.getMonth()+1)}${pad(d.getDate())}`;
  const escI = s => s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
  const url = location.href.split("#")[0];
  let out = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//ComunicArte//Plan Jeisy//ES", "CALSCALE:GREGORIAN", "METHOD:PUBLISH", "X-WR-CALNAME:Mi discurso"];
  for (let n = 1; n <= N_DIAS; n++) {
    const d = fechaDe(n), desc = (D[n].tareas || []).map(t => "• " + t[0]).join("\n") + "\n\nAbre tu app: " + url;
    out.push("BEGIN:VEVENT", `UID:plan-jeisy-dia${n}@comunicarte`, `DTSTAMP:${st(new Date())}T000000Z`, `DTSTART:${st(d)}T${hh}${mm}00`, "DURATION:PT35M",
      `SUMMARY:${escI(`Práctica día ${n}: ${D[n].titulo}`)}`, `DESCRIPTION:${escI(desc)}`,
      "BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:Hora de practicar tu discurso", "TRIGGER:PT0M", "END:VALARM", "END:VEVENT");
  }
  const a = parse(P.acto), a2 = new Date(a); a2.setDate(a2.getDate() + 1);
  out.push("BEGIN:VEVENT", "UID:plan-jeisy-acto@comunicarte", `DTSTAMP:${st(new Date())}T000000Z`, `DTSTART;VALUE=DATE:${st(a)}`, `DTEND;VALUE=DATE:${st(a2)}`,
    "SUMMARY:Ceremonia de titulación: ¡tu discurso!", `DESCRIPTION:${escI("Revisa el protocolo del Día D en tu app: " + url)}`,
    "BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:Mañana es tu discurso", "TRIGGER:-PT4H", "END:VALARM", "END:VEVENT", "END:VCALENDAR");
  return out.map(l => l.length > 60 ? l.match(/.{1,60}/gu).join("\r\n ") : l).join("\r\n");
}
$("calHour").value = S.ajustes.hora || "19:00";
$("calHour").onchange = e => { S.ajustes.hora = e.target.value; save(); };
$("calGen").onclick = () => {
  const blob = new Blob([ics($("calHour").value || "19:00")], { type:"text/calendar" });
  const a = Object.assign(document.createElement("a"), { href:URL.createObjectURL(blob), download:"mi-discurso.ics" }); document.body.append(a); a.click(); a.remove();
  const t = fija(1).find(t => /calendario/i.test(t.txt) && !t.ok); if (t) { t.ok = true; save(); }
  toast("Abre el archivo y elige «Agregar todo»");
};
$("coachTel").value = S.ajustes.tel || P.whatsapp || "";
$("coachTel").oninput = e => { S.ajustes.tel = e.target.value; save(); };

/* ---------- navegación ---------- */
const VIEWS = { hoy:renderHoy, ej:renderEj, disc:renderDisc, rec:renderRec, av:renderAv, guia:() => {} };
function show(v) {
  document.querySelectorAll(".view").forEach(s => s.classList.toggle("hide", s.id !== "v-" + v));
  document.querySelectorAll(".tabs button").forEach(b => b.classList.toggle("on", b.dataset.v === v));
  VIEWS[v](); header(); scrollTo(0, 0);
  if (location.hash !== "#" + v) history.replaceState(null, "", "#" + v);
}
document.querySelector(".tabs").onclick = e => { const b = e.target.closest("button"); if (b) show(b.dataset.v); };
function renderTodo() { const v = (location.hash || "#hoy").slice(1); show(VIEWS[v] ? v : "hoy"); }
window.ics = ics;
renderTodo();

/* ---------- versión y actualización ---------- */
$("verTxt").textContent = `Versión ${P.version} del plan. Si Carlos te avisa de una actualización, toca el botón.`;
$("updBtn").onclick = async () => {
  toast("Actualizando…");
  try { const rs = await navigator.serviceWorker?.getRegistrations(); for (const r of rs || []) await r.unregister(); const ks = await caches?.keys(); for (const k of ks || []) await caches.delete(k); } catch (e) {}
  location.reload();
};
/* ---------- instalación offline ---------- */
if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
}
