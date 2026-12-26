// Registro del viaje Brasil 2027. Guarda cada elección en esta hoja y avisa por correo al dueño.
const OPC = {
  vie: {A: '1. Pedra da Gávea y Barra', B: '2. Garganta do Céu y Barra', C: '3. Jet ski y playa en Barra', D: '4. Praia Vermelha y Pão de Açúcar'},
  marina: {volver: '1. Volver a cambiarnos', directo: '2. Seguir directo'}
};
const COL = ['Código', 'Nombre', 'Último día', 'Antes del yate', 'Paddleboard', 'Dron en Rocinha', 'Actualizado', 'Helicóptero'];
const MIN_HELI = 4;

function doPost(e) {
  const candado = LockService.getScriptLock();
  try {
    candado.waitLock(20000);
    const d = JSON.parse(e.postData.contents);
    const id = String(d.id || ''), nombre = String(d.nombre || '').replace(/\s+/g, ' ').trim().slice(0, 60);
    if (!/^[0-9a-f-]{36}$/.test(id) || !nombre) return resp({ok: false});
    const h = hoja('Respuestas');
    if (h.getLastRow() === 0) { h.appendRow(COL); h.setFrozenRows(1); }
    if (h.getRange(1, 8).getValue() !== COL[7]) h.getRange(1, 8).setValue(COL[7]);
    const filas = h.getDataRange().getValues();
    const i = filas.findIndex((f, n) => n && f[0] === id);
    if (i < 0 && filas.length > 150) return resp({ok: false});
    // El apóstrofo evita que un nombre se lea como fórmula.
    const nueva = [id, /^[=+\-@]/.test(nombre) ? "'" + nombre : nombre, OPC.vie[d.vie] || '', OPC.marina[d.marina] || '', d.sup === true ? 'Sí' : '', d.dron === true ? 'Sí' : ''];
    // Una página abierta desde antes no manda el helicóptero: se respeta lo guardado.
    const heli = d.heli === undefined ? (i > 0 ? filas[i][7] : '') : d.heli === true ? 'Sí' : '';
    const igual = i > 0 && nueva.slice(2).every((v, n) => v === filas[i][n + 2]) && filas[i][1] === nombre && filas[i][7] === heli;
    if (!igual) {
      h.getRange(i < 0 ? filas.length + 1 : i + 1, 1, 1, 8).setValues([nueva.concat([new Date(), heli])]);
      SpreadsheetApp.flush();
      const texto = resumen(h);
      // Si falla el correo, la respuesta ya quedó guardada.
      try { MailApp.sendEmail(Session.getEffectiveUser().getEmail(), 'Brasil 2027: elecciones del grupo', nombre + ' actualizó sus elecciones:\n' + [3, 4, 5, 6].map(n => '• ' + COL[n - 1] + ': ' + (nueva[n - 1] || '—')).join('\n') + '\n• Helicóptero: ' + (heli || '—') + '\n\nASÍ VAN\n' + texto + '\n\nHoja: ' + SpreadsheetApp.getActiveSpreadsheet().getUrl()); } catch (err) { console.error(err); }
    }
    return resp({ok: true, heli: vuelan()});
  } catch (err) { console.error(err); return resp({ok: false}); }
  finally { candado.releaseLock(); }
}
// Público: solo el número de personas del helicóptero, sin nombres.
function doGet() { return resp({ok: true, heli: vuelan()}); }
function vuelan() { return hoja('Respuestas').getDataRange().getValues().slice(1).filter(f => f[7] === 'Sí').length; }

function resumen(h) {
  const f = h.getDataRange().getValues().slice(1), salida = [['Actividad', 'Personas', 'Quiénes']];
  const suma = (t, c, v) => { const q = f.filter(r => r[c] === v).map(r => r[1]); salida.push([t, q.length, q.join(', ')]); };
  Object.values(OPC.vie).forEach(v => suma('Último día · ' + v, 2, v));
  Object.values(OPC.marina).forEach(v => suma('Antes del yate · ' + v, 3, v));
  suma('Paddleboard al amanecer', 4, 'Sí'); suma('Video con dron en Rocinha', 5, 'Sí');
  const v = f.filter(r => r[7] === 'Sí').length;
  suma('Helicóptero (mínimo ' + MIN_HELI + ', ' + (v < MIN_HELI ? 'faltan ' + (MIN_HELI - v) : 'completo') + ')', 7, 'Sí');
  salida.push(['Total de personas registradas', f.length, f.map(r => r[1]).join(', ')]);
  const s = hoja('Resumen'); s.clearContents();
  s.getRange(1, 1, salida.length, 3).setNumberFormat('@').setValues(salida.map(r => r.map(String)));
  return salida.slice(1).map(r => r[0] + ': ' + r[1] + (r[2] ? ' (' + r[2] + ')' : '')).join('\n');
}
function hoja(n) { const l = SpreadsheetApp.getActiveSpreadsheet(); return l.getSheetByName(n) || l.insertSheet(n); }
function resp(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
