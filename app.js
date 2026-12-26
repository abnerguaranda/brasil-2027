{
const $ = (s, r = document) => r.querySelector(s), app = $('#app');
const IC = {
 inicio:'<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/>', dias:'<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M9 3v4M15 3v4"/>', ok:'<path d="m5 13 4 4L19 7"/>', costos:'<rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10h18M15 15h2"/>', guia:'<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
 mapa:'<path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>', video:'<path d="M8 5v14l11-7z"/>', web:'<path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/>', reserva:'<path d="M4 7h16v3.5a1.5 1.5 0 0 0 0 3V17H4v-3.5a1.5 1.5 0 0 0 0-3zM14 7v10"/>', chat:'<path d="M4 20l1.5-4.5A8 8 0 1 1 8.5 18.5z"/>', ruta:'<circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 18h6a3 3 0 0 0 0-6h-4a3 3 0 0 1 0-6h6"/>',
 avion:'<path d="m3 13 18-8-6 16-3-7z"/>', auto:'<path d="M4 16v-4l2-5h12l2 5v4zM4 12h16"/><circle cx="8" cy="17" r="2"/><circle cx="16" cy="17" r="2"/>', paseo:'<path d="M3 17c3 0 3-2 6-2s3 2 6 2 3-2 6-2M7 11a5 5 0 0 1 10 0"/>', cena:'<path d="M7 3v18M4 3v5a3 3 0 0 0 6 0V3M17 21V3c-3 2-3 8 0 10"/>', cafe:'<path d="M5 9h11v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM16 11h2a2 2 0 0 1 0 5h-2M8 3v3M12 3v3"/>', bolsa:'<path d="M5 8h14l1 12H4zM9 8a3 3 0 0 1 6 0"/>', casa:'<path d="M3 18v-6h18v6M3 15h18M6 12V8h6v4"/>', musica:'<path d="M9 18V6l10-2v12"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="16" r="2"/>', estrella:'<path d="m12 4 2.5 5 5.5.8-4 3.900 1 5.5-5-2.600-5 2.600 1-5.5-4-3.900 5.5-.8z"/>', planes:'<path d="m4 6 1.500 1.500L8 5M4 12l1.500 1.500L8 11M4 18l1.500 1.500L8 17M12 6h8M12 12h8M12 18h8"/>', pausa:'<path d="M9 6v12M15 6v12"/>', izq:'<path d="m15 5-7 7 7 7"/>', der:'<path d="m9 5 7 7-7 7"/>'};
const ic = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;
const num = (v, d) => { const [e, f] = v.toFixed(d).split('.'); return e.replace(/\B(?=(\d{3})+$)/g, '.') + (f ? ',' + f : ''); };
const usd = v => 'US$ ' + num(v / TASA, 2), brl = v => 'R$ ' + num(v, 0);
const foto = (f, alt = '', lazy = 1) => `<img src="img/${f}.jpg" alt="${alt}"${lazy ? ' loading="lazy"' : ''}>`;
const ext = (t, u, c = '') => `<a href="${u}" target="_blank" rel="noopener"${c}>${t}</a>`;
const re = t => t.replace(/\*(.+?)\*/g, '<em class="k">$1</em>');
const links = (l, de) => l && l.length ? `<div class="links">${l.map(([k, t, u]) => ext(ic(k) + t, u, `${/reserva|chat/.test(k) ? ' class="r"' : ''} aria-label="${t}: ${de}"`)).join('')}</div>` : '';
const precio = (v, por) => `<div class="precio"><b>${usd(v)}</b><span>${brl(v)} · ${por}</span></div>`;

// Lo que cada persona elige queda guardado en su propio teléfono.
const K = 'brasil2027', S = {ver: 3, v: {}, inc: Object.fromEntries(COSTOS.filter(c => c.id).map(c => [c.id, c.tipo === 'plan'])), yate: 'm'};
try { const g = JSON.parse(localStorage.getItem(K)); if (g) { Object.assign(S.v, g.v); Object.assign(S.inc, g.inc); S.id = g.id; S.nombre = g.nombre; S.falta = g.falta; if (!(g.ver >= 2)) S.inc.dois = true; if (!(g.ver >= 3)) S.inc.heli = false; S.yate = g.yate || 'm'; } } catch {}
const LUGAR = Object.fromEntries(GUIA.flatMap(g => g[2]).map(l => [l[0], l]));
const guarda = () => { try { localStorage.setItem(K, JSON.stringify(S)); } catch {} };
const valor = c => c.brl2 && S.yate === 'h' ? c.brl2 : c.brl;
const total = () => COSTOS.reduce((a, c) => a + (c.id && S.inc[c.id] ? valor(c) : 0), 0);
const grupo = id => DIAS.flatMap(d => d.plan).find(p => p.op === id);

function vota(id, val) {
  const antes = S.v[id]; S.v[id] = val;
  if (id === 'vie') { S.inc.gavea = val === 'A'; S.inc.jet = val === 'C'; if (val === 'D') S.inc.pao = true; else if (antes === 'D') S.inc.pao = false; }
  guarda(); pinta();
}
const mensaje = () => { const r = ['Río 2027, esto elijo:']; [['vie', 'Último día'], ['marina', 'Antes del yate']].forEach(([id, t]) => { const n = grupo(id).o.findIndex(o => o[0] === S.v[id]); if (n >= 0) r.push(`• ${t}: opción ${n + 1}, ${grupo(id).o[n][1]}`); }); if (S.inc.sup) r.push('• Me apunto al paddleboard del lunes'); return r.join('\n'); };
const enviar = c => REGISTRO ? `<p class="reg" data-si="${c}" role="status"></p>` : `<a class="btn wa" data-si="${c}" target="_blank" rel="noopener" hidden>${ic('chat')} Enviar por WhatsApp</a>`;

const galeria = a => `<div class="gal"><div tabindex="0" role="group" aria-label="Fotos de ${a.t}">${a.fotos.map((f, i) => foto(f, `${a.t}, foto ${i + 1}`)).join('')}</div>${a.fotos.length > 1 ? `<span class="cuenta">1 / ${a.fotos.length}</span><button class="pv" aria-label="Foto anterior">${ic('izq')}</button><button class="nx" aria-label="Foto siguiente">${ic('der')}</button>` : ''}</div>`;

const grande = a => `<li class="g"${a.apunta || a.extra ? ` id="p-${a.apunta || 'dron'}"` : ''}><time>${a.h}${a.apunta ? '<span class="tag">Opcional</span>' : ''}</time><article class="act">${galeria(a)}<div class="cu"><h2>${a.t}</h2><p>${re(a.x)}</p>
${a.brl ? precio(a.brl, a.por) : a.doble ? `<div class="doble">${a.doble.map(([q, v]) => `<div><span>${q}</span><b>${usd(v)}</b><span>${brl(v)}</span></div>`).join('')}</div>` : `<div class="precio"><b>${a.precio}</b></div>`}
${a.incluye ? `<p class="nota">Incluye: ${a.incluye.join(', ').toLowerCase()}.</p>` : ''}${a.extra ? `<div class="extra"><span class="tag">Opcional</span><span>${a.extra[0]}</span><b>${usd(a.extra[1])}</b><small>${brl(a.extra[1])}</small>${REGISTRO ? '<button class="btn elige" data-ap="dron"></button>' : ''}</div>${REGISTRO ? enviar('dron') : ''}` : ''}
${links(a.l, a.t)}${a.min ? '<p class="cupo" data-cupo role="status"></p>' : ''}${a.apunta ? `<button class="btn elige" data-ap="${a.apunta}"></button>${enviar(a.apunta)}` : ''}${a.nota ? `<p class="nota">${a.nota}</p>` : ''}${a.falta ? `<p class="falta"><b>Por confirmar:</b> ${a.falta}</p>` : ''}</div></article></li>`;

const lugar = ([a, f, x, p, u]) => ext(`${foto(f)}<span><b>${a}</b>${x}${p ? `<strong>${usd(p)} <small>${brl(p)}</small></strong>` : ''}</span>`, u);
const comer = r => r ? `<details class="comer"><summary>${ic('cena')}${r.length > 1 ? `Ver ${r.length} opciones para comer` : 'Ver opción para comer'}</summary><div>${r.map(n => lugar(LUGAR[n])).join('')}</div></details>` : '';
const chico = a => `<li class="p${a.clave ? ' clave' : ''}"><time>${a.h}</time><div>${ic(a.i)}<div><b>${a.t}</b>${a.x ? `<p>${re(a.x)}</p>` : ''}${(a.l || []).map(([t, u]) => ext(t, u)).join('')}${comer(a.r)}</div></div></li>`;

const opciones = a => `<li class="g"${a.vota ? ` id="p-${a.op}"` : ''}><time>${a.h}</time><h2>${a.t}</h2><p class="sub">${re(a.x)}</p><div class="ops">${a.o.map(([k, t, x, f, l, v, por, si], n) => `<article class="act op" data-op="${a.op}:${k}">${Array.isArray(f) ? galeria({t, fotos: f}) : f ? `<div class="gal">${foto(f, t)}</div>` : ''}<div class="cu"><div class="tags"><span class="tag">Opción ${n + 1}</span>${si ? `<span class="tag si">${si}</span>` : ''}</div><h3>${t}</h3><p>${re(x)}</p>${v ? precio(v, por) : por ? `<div class="precio"><b>${por}</b></div>` : ''}${k === 'C' ? `<p class="nota">Compartida: ${usd(200)} cada persona. Una hora: ${usd(750)} por moto.</p>` : ''}${links(l, t)}${a.vota ? `<button class="btn elige" data-v="${a.op}:${k}"></button>` : ''}</div></article>`).join('')}</div>${a.pie ? `<p class="nota">${a.pie}</p>` : ''}${a.vota ? enviar(a.op) : ''}</li>`;

const dj = a => `<li class="g"><aside class="dj">${foto('bondinho2')}<div><h3>Pão de Açúcar con DJ Sunset</h3><p>No tiene fecha fija: depende de cuándo toque el DJ. ${re(a.dj)}</p><p><b>${usd(205)}</b> · ${brl(205)}, el teleférico</p>${ext('Ver entradas', BONDINHO)}</div></aside></li>`;

const V = {
 inicio: () => `<header class="hero"><div class="slides" aria-hidden="true">${PORTADA.map((f, i) => `<img alt="" ${i ? 'data-src' : 'class="on" src'}="img/${f}.jpg">`).join('')}</div><button class="pausa" data-pausa></button><div class="wrap"><h1>Río de Janeiro, Brasil</h1><p>21 al 29 de mayo de 2027</p><div class="cuentareg" id="cr" role="timer" aria-label="Cuenta regresiva para el viaje"></div><a class="btn" href="#dia-1">Ver itinerario ${ic('der')}</a></div></header>
<div class="wrap"><section><h2>Empieza por aquí</h2><ol class="pasos">${[['#dia-1', 'dias', 'Mira el itinerario', 'Qué hacemos cada día, con fotos y horarios'], ['#planes', 'planes', 'Elige tus planes', '<span data-van></span>'], ['#costos', 'costos', 'Revisa los precios', '<span data-tot></span>']].map(([u, i, t, x]) => `<li><a href="${u}">${ic(i)}<span><b>${t}</b>${x}</span>${ic('der')}</a></li>`).join('')}</ol></section>
<section><h2>Qué hacemos cada día</h2><ol class="resumen">${DIAS.map(d => `<li><a href="#dia-${d.n}"><span class="chip">${d.corto}<b>${d.num}</b></span><span><b>${d.titulo}</b>${d.mini}</span>${ic('der')}</a></li>`).join('')}</ol></section></div>`,

 dia: n => { const d = DIAS[n - 1]; return `<header class="hero dia">${foto(d.foto, '', 0)}<div class="wrap"><p>Día ${n} · ${d.d} de mayo</p><h1>${d.titulo}</h1></div></header>
<div class="tira"><div>${DIAS.map(x => `<a href="#dia-${x.n}"${x.n === n ? ' aria-current="page"' : ''}>${x.corto}<b>${x.num}</b></a>`).join('')}</div></div>
<div class="wrap"><p class="lead">${re(d.lead)}</p><ol class="linea">${d.plan.map(a => a.fotos ? grande(a) : a.op ? opciones(a) : a.dj ? dj(a) : chico(a)).join('')}</ol>
<div class="pasa">${n > 1 ? `<a class="btn neg" href="#dia-${n - 1}">Día ${n - 1}</a>` : ''}${n < 8 ? `<a class="btn" href="#dia-${n + 1}">Día ${n + 1} ${ic('der')}</a>` : `<a class="btn" href="#planes">Elegir mis planes ${ic('der')}</a>`}</div></div>`; },

 planes: () => `<div class="wrap planes"><section><h1>Mis planes</h1><p class="sub">Esto es lo que cada persona decide. Toca uno para ver fotos y precio, y elegir.</p><ol class="resumen">${DECIDE.map(([k, t, n]) => `<li><a href="#dia-${n}-${k}"><span class="chip">${DIAS[n - 1].corto}<b>${DIAS[n - 1].num}</b></span><span><b>${t}</b><span data-plan="${k}"></span></span>${ic('der')}</a></li>`).join('')}</ol><p class="cupo" data-cupo="Helicóptero: " role="status"></p><a class="btn" href="#costos">Ver mi precio ${ic('der')}</a></section></div>`,

 costos: () => `<div class="total"><div class="wrap"><b id="tu"></b><p id="tb"></p></div></div><div class="wrap costos"><section style="padding-top:22px"><h1 style="font-size:34px">Precios por persona</h1><p class="sub" style="margin-top:8px">Todas las actividades, día por día. Lo opcional no está sumado: márcalo si te interesa.</p>
${DIAS.map(d => `<h2 class="cd">${d.d}</h2>` + COSTOS.filter(c => c.dia === d.n).map(c => c.id ? `<div class="fila"><label><input type="checkbox" id="c-${c.id}" data-c="${c.id}"><span>${c.t}${c.tipo === 'opc' && d.n < 8 ? ' <i class="tag">Opcional</i>' : ''}${c.d ? `<small>${c.d}</small>` : ''}</span><em data-p="${c.id}"></em></label>${c.brl2 ? `<div class="entrada"><p>La entrada de mujer cuesta menos. ¿Cuál es la tuya?</p><button data-y="m">Mujer · ${usd(c.brl)}</button><button data-y="h">Hombre · ${usd(c.brl2)}</button></div>` : ''}</div>` : `<div class="fila"><label class="sin"><span>${c.t}</span><em>${c.tipo}</em></label></div>`).join('')).join('')}
<section><h2>Qué no está incluido</h2><p class="sub">Vuelos, alojamiento, comidas no indicadas, bebidas, Ubers locales, compras, propinas y tasas adicionales.</p><p class="nota">1 US$ = R$ 5,543 (27/11/2026). Precios orientativos, por reconfirmar para mayo de 2027.</p></section></section></div>`,

 guia: () => `<div class="wrap guia"><section><h1 style="font-size:40px">Guía de Río</h1><p class="sub" style="margin-top:8px">Lugares para tener a mano. Toca una foto para abrirla.</p></section>${GUIA.map(([t, s, l]) => `<section><h2>${t}</h2>${s ? `<p class="nota">${s}</p>` : ''}<div class="fotos" tabindex="0" role="group" aria-label="${t}">${l.map(lugar).join('')}</div></section>`).join('')}
<section><h2>Moverse y pagar</h2><div class="prac">${PRACTICO.map(([i, t, x, b, u]) => `<article>${ic(i)}<h3>${t}</h3><p>${x}</p>${u ? ext(b, u) : ''}</article>`).join('')}</div></section>
<section><details><summary>Créditos de las fotos</summary><div class="cred">${Object.entries(CREDITOS).map(([k, [a, l, u]]) => ext(`${k}.jpg: ${a}, ${l}`, u)).join('')}<p>Las demás fotos las compartió el grupo y son de sus autores. Escalera de Pontal do Atalaia: Wander Miranda.</p><p>Las fotos se redujeron de tamaño.</p></div></details></section></div>`
};

// Registro: manda el estado completo; si algo cambia mientras viaja, se manda otra vez.
let envio = S.falta ? 'error' : '', otra = false, luego = null;
// Cuántas personas van al helicóptero; el servidor solo da el número, sin nombres.
let van = null;
const cupo = j => { if (Number.isInteger(j.heli)) { van = j.heli; pinta(); } };
async function registra() {
  if (!REGISTRO || !S.nombre) return;
  if (envio === 'va') { otra = true; return; }
  envio = 'va'; S.falta = true; guarda(); pinta();
  const corta = new AbortController(), reloj = setTimeout(() => corta.abort(), 25000);
  try {
    // text/plain evita la consulta previa que Google no responde.
    const r = await fetch(REGISTRO, {method: 'POST', signal: corta.signal, headers: {'Content-Type': 'text/plain;charset=utf-8'}, body: JSON.stringify({id: S.id, nombre: S.nombre, vie: S.v.vie || '', marina: S.v.marina || '', sup: !!S.inc.sup, dron: !!S.inc.dron, heli: !!S.inc.heli})});
    const j = await r.json(); if (!j.ok) throw 0; cupo(j);
    envio = 'ok'; S.falta = false;
  } catch { envio = 'error'; }
  clearTimeout(reloj); guarda(); pinta();
  if (otra) { otra = false; registra(); }
}
function pideNombre(f) { luego = f || null; const d = $('#quien', document); $('input', d).value = S.nombre || ''; $('[data-mirar]', d).textContent = S.nombre ? 'Cancelar' : 'Solo quiero mirar'; if (!d.open) d.showModal(); }
const elige = f => { const g = () => { f(); registra(); }; REGISTRO && !S.nombre ? pideNombre(g) : g(); };
if (REGISTRO) {
  document.body.insertAdjacentHTML('beforeend', `<dialog id="quien" aria-labelledby="quien-t"><form method="dialog"><h2 id="quien-t">¿Cómo te llamas?</h2><p>Así sabemos quién se apunta a cada plan. Tu nombre y lo que elijas le llegan a quien organiza el viaje.</p><label for="quien-n">Tu nombre y apellido</label><input id="quien-n" maxlength="60" autocomplete="name" required><button class="btn">Entrar</button><button type="button" class="btn neg" data-mirar></button></form></dialog>`);
  const d = $('#quien', document);
  $('form', d).addEventListener('submit', e => { const n = $('input', d).value.trim().replace(/\s+/g, ' '); if (!n) { e.preventDefault(); $('input', d).value = ''; $('input', d).reportValidity(); return; }
    const antes = S.nombre; S.nombre = n; S.id = S.id || crypto.randomUUID(); guarda(); const f = luego; luego = null; if (f) f(); else if (antes !== n) registra(); });
  $('[data-mirar]', d).addEventListener('click', () => d.close());
  d.addEventListener('close', () => { luego = null; });
}

// Portada: una foto cada 5 segundos. Cada foto se descarga poco antes de mostrarse.
let quieta = matchMedia('(prefers-reduced-motion:reduce)').matches;
const carga = i => { if (i && i.dataset.src) { i.src = i.dataset.src; delete i.dataset.src; } };
function gira() {
  const s = $('.slides'); if (!s || quieta || document.hidden) return;
  const f = [...s.children], n = f.findIndex(i => i.classList.contains('on')), sig = f[(n + 1) % f.length];
  carga(sig); if (!sig.complete || !sig.naturalWidth) return;
  f[n].classList.remove('on'); sig.classList.add('on'); carga(f[(n + 2) % f.length]);
}
const botonPausa = () => { const b = $('[data-pausa]'); if (b) { b.innerHTML = ic(quieta ? 'video' : 'pausa'); b.setAttribute('aria-label', quieta ? 'Reanudar las fotos' : 'Pausar las fotos'); } };

// Refresca solo valores; no reconstruye la vista, así no se pierde el foco ni el scroll.
function pinta() {
  document.querySelectorAll('[data-c]').forEach(e => e.checked = !!S.inc[e.dataset.c]);
  document.querySelectorAll('[data-p]').forEach(e => { const v = valor(COSTOS.find(c => c.id === e.dataset.p)); e.innerHTML = `${usd(v)}<small>${brl(v)}</small>`; });
  document.querySelectorAll('[data-y]').forEach(e => e.setAttribute('aria-pressed', e.dataset.y === S.yate));
  document.querySelectorAll('[data-v]').forEach(e => { const [id, k] = e.dataset.v.split(':'), si = S.v[id] === k; e.setAttribute('aria-pressed', si); e.innerHTML = si ? ic('ok') + ' Tu elección' : 'Elegir esta opción'; e.closest('.op').classList.toggle('si', si); });
  document.querySelectorAll('[data-ap]').forEach(e => { const si = !!S.inc[e.dataset.ap]; e.setAttribute('aria-pressed', si); e.innerHTML = si ? ic('ok') + ' Te apuntaste' : 'Me apunto'; });
  document.querySelectorAll('.wa').forEach(e => { e.hidden = !(S.inc[e.dataset.si] || S.v[e.dataset.si]); e.href = 'https://wa.me/?text=' + encodeURIComponent(mensaje()); });
  document.querySelectorAll('.reg').forEach(e => { const c = e.dataset.si, algo = S.inc[c] || S.v[c];
    e.hidden = !S.nombre || (!algo && envio !== 'error'); if (e.hidden) return;
    e.textContent = envio === 'error' ? 'No se pudo guardar. ' : envio === 'va' ? 'Guardando…' : `Guardado a nombre de ${S.nombre}. `;
    if (envio !== 'va') e.insertAdjacentHTML('beforeend', envio === 'error' ? '<button data-otra>Reintentar</button>' : '<button data-nombre>Cambiar nombre</button>'); });
  document.querySelectorAll('[data-cupo]').forEach(e => { e.innerHTML = `<b>${e.dataset.cupo ? e.dataset.cupo + 'mínimo' : 'Mínimo'} 4 personas</b> para volar a este precio.${van === null ? '' : van >= 4 ? ` Ya van ${van}, se alcanzó el mínimo.` : ` ${van === 1 ? 'Va 1' : 'Van ' + van}, ${4 - van === 1 ? 'falta 1' : 'faltan ' + (4 - van)}.`}`; });
  document.querySelectorAll('[data-plan]').forEach(e => { const k = e.dataset.plan, g = grupo(k), n = g ? g.o.findIndex(o => o[0] === S.v[k]) : -1, si = g ? n >= 0 : S.inc[k]; e.className = si ? 'hecho' : ''; e.textContent = g ? (si ? `Opción ${n + 1}: ${g.o[n][1]}` : 'Falta elegir') : si ? 'Te apuntaste' : 'Opcional, no te has apuntado'; });
  const t = total();
  if ($('[data-van]')) { const f = DECIDE.filter(([k]) => grupo(k) && !S.v[k]).length; $('[data-van]').textContent = f ? `Te ${f === 1 ? 'falta 1 decisión' : `faltan ${f} decisiones`}, más los opcionales` : 'Ya elegiste. Puedes cambiarlo cuando quieras'; $('[data-tot]').textContent = `Llevas ${usd(t)} por persona en actividades`; }
  if ($('#tu')) { $('#tu').textContent = usd(t); $('#tb').textContent = brl(t) + ' por persona, solo actividades'; }
}
function cuenta() {
  const c = $('#cr'); if (!c) return;
  const f = Math.floor((Date.parse(LLEGADA) - Date.now()) / 1000);
  if (f <= 0) { c.textContent = '¡Ya llegó el viaje!'; return; }
  const v = [[Math.floor(f / 86400), 'días'], [Math.floor(f / 3600) % 24, 'horas'], [Math.floor(f / 60) % 60, 'min'], [f % 60, 'seg']];
  if (c.children.length !== 4) c.innerHTML = v.map(() => '<div><b></b><span></span></div>').join('');
  v.forEach(([n, t], i) => { const p = c.children[i]; p.children[0].textContent = n; p.children[1].textContent = t; });
}
let ultimoDia = 1;
function ir() {
  const h = location.hash.slice(1), m = h.match(/^dia-([1-8])(?:-([a-z]+))?$/), v = m ? 'dias' : V[h] && h !== 'dia' ? h : 'inicio';
  if (m) ultimoDia = +m[1];
  app.innerHTML = m ? V.dia(+m[1]) : V[v]();
  $('#pie').innerHTML = [['inicio', 'Inicio'], ['dias', 'Itinerario'], ['planes', 'Mis planes'], ['costos', 'Precios'], ['guia', 'Guía']].map(([k, t]) => `<a href="#${k === 'dias' ? 'dia-' + ultimoDia : k}" ${k === v ? ' aria-current="page"' : ''}>${ic(k)}<span>${t}</span></a>`).join('');
  app.querySelectorAll('.gal>div').forEach(g => g.addEventListener('scroll', () => { const c = $('.cuenta', g.parentNode); if (c) c.textContent = Math.round(g.scrollLeft / g.clientWidth) + 1 + ' / ' + g.children.length; }, {passive: true}));
  const a = $('.tira [aria-current]'); if (a) a.parentNode.scrollLeft = a.offsetLeft - 120;
  pinta(); cuenta(); botonPausa(); carga($('.slides [data-src]')); scrollTo(0, 0);
  const p = m && m[2] && document.getElementById('p-' + m[2]); if (p) p.scrollIntoView();
}
app.addEventListener('change', e => { const t = e.target; const c = t.dataset.c; if (!c) return; const f = () => { S.inc[c] = !S.inc[c]; guarda(); pinta(); }; if (REGISTRO && /^(sup|dron|heli)$/.test(c)) { t.checked = !!S.inc[c]; elige(f); } else f(); });
app.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.y) { S.yate = b.dataset.y; guarda(); pinta(); }
  if (b.dataset.v) elige(() => vota(...b.dataset.v.split(':')));
  if (b.dataset.ap) elige(() => { S.inc[b.dataset.ap] = !S.inc[b.dataset.ap]; guarda(); pinta(); });
  if ('otra' in b.dataset) registra();
  if ('nombre' in b.dataset) pideNombre();
  if ('pausa' in b.dataset) { quieta = !quieta; botonPausa(); }
  if (b.matches('.pv,.nx')) { const g = $('div', b.parentNode); g.scrollBy({left: (b.matches('.nx') ? 1 : -1) * g.clientWidth, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth'}); } });
addEventListener('hashchange', ir);
setInterval(cuenta, 1000);
setInterval(gira, 5000);
ir();
if (REGISTRO) { fetch(REGISTRO).then(r => r.json()).then(cupo).catch(() => {}); if (!S.nombre) pideNombre(); else if (S.falta) registra(); }
}
