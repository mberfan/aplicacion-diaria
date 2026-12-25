// Genera las hojas del garaje en blanco y negro (A4) con Playwright
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const fs = require('fs');
const path = require('path');

const OUT = process.argv[2];

const css = `
@page { size: A4; margin: 0; }
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: "DejaVu Sans", Arial, sans-serif; color: #000; background: #fff; }
.page { width: 210mm; height: 297mm; padding: 12mm 13mm; page-break-after: always; position: relative; overflow: hidden; }
.page:last-child { page-break-after: auto; }
h1 { font-size: 26pt; letter-spacing: 1px; text-transform: uppercase; }
h2 { font-size: 15pt; text-transform: uppercase; border-bottom: 3px solid #000; padding-bottom: 2mm; margin: 5mm 0 3mm; }
.sub { font-size: 11pt; margin-top: 1.5mm; }
.head { border: 3px solid #000; padding: 4mm 5mm; margin-bottom: 4mm; }
.datos { display: flex; flex-wrap: wrap; gap: 3mm 6mm; margin-bottom: 4mm; font-size: 10.5pt; }
.datos div { flex: 1 1 40%; border-bottom: 1.5px solid #000; padding-bottom: 1mm; min-height: 7mm; }
table { width: 100%; border-collapse: collapse; }
th, td { border: 1.5px solid #000; padding: 2mm; font-size: 10pt; text-align: left; vertical-align: top; }
th { background: #000; color: #fff; font-size: 9.5pt; text-transform: uppercase; }
td.fila { height: 12.5mm; }
ul.check { list-style: none; }
ul.check li { font-size: 12pt; padding: 2.2mm 0; border-bottom: 1px dashed #000; display: flex; align-items: flex-start; gap: 4mm; }
ul.check li::before { content: ""; flex: 0 0 6.5mm; height: 6.5mm; border: 2.5px solid #000; margin-top: 0.5mm; }
ul.check li small { display: block; font-size: 9pt; }
.pie { position: absolute; bottom: 8mm; left: 13mm; right: 13mm; font-size: 8.5pt; border-top: 1.5px solid #000; padding-top: 1.5mm; display: flex; justify-content: space-between; }
.cartel { display: flex; flex-direction: column; justify-content: space-between; border: 8px solid #000; height: 100%; padding: 14mm 12mm; text-align: center; }
.cartel .gigante { font-size: 92pt; font-weight: 900; letter-spacing: 6px; line-height: 1; }
.cartel .linea { font-size: 13pt; letter-spacing: 6px; text-transform: uppercase; }
.cartel .coche { border: 5px solid #000; padding: 8mm 4mm; margin: 4mm 0; }
.cartel .coche .n { font-size: 34pt; font-weight: 900; text-transform: uppercase; }
.cartel .coche .d { font-size: 16pt; margin-top: 2mm; text-transform: uppercase; letter-spacing: 2px; }
.cartel .lema { font-size: 20pt; font-weight: 700; text-transform: uppercase; letter-spacing: 3px; }
.cartel .banda { height: 14mm; background: repeating-linear-gradient(45deg, #000 0 10mm, #fff 10mm 20mm); border: 3px solid #000; }
.reglas { list-style: none; counter-reset: r; }
.reglas li { counter-increment: r; display: flex; gap: 5mm; align-items: flex-start; font-size: 13pt; padding: 3.2mm 0; border-bottom: 1.5px solid #000; line-height: 1.25; }
.reglas li::before { content: counter(r); flex: 0 0 11mm; height: 11mm; background: #000; color: #fff; font-weight: 800; font-size: 14pt; display: flex; align-items: center; justify-content: center; border-radius: 50%; }
.reglas b { text-transform: uppercase; }
.aviso { border: 4px solid #000; padding: 4mm 5mm; font-size: 12.5pt; font-weight: 700; margin-top: 4mm; }
.dos { display: flex; gap: 6mm; }
.dos > div { flex: 1; }
`;

const pie = (t) => `<div class="pie"><span>${t}</span><span>Garaje · Hoja para imprimir en blanco y negro</span></div>`;

function mantenimiento(coche, detalle, filas = 14) {
  const rows = Array.from({ length: filas }, () => '<tr><td class="fila"></td><td></td><td></td><td></td><td></td></tr>').join('');
  return `<div class="page">
    <div class="head"><h1>Libro de mantenimiento</h1><div class="sub"><b>${coche}</b> · ${detalle}</div></div>
    <div class="datos">
      <div>Matrícula: </div><div>Motor / código: </div>
      <div>Nº de bastidor (VIN): </div><div>Año: </div>
      <div>Aceite motor usado: </div><div>Cambio de aceite cada: </div>
    </div>
    <table>
      <tr><th style="width:20mm">Fecha</th><th style="width:24mm">Kilómetros</th><th>Trabajo realizado</th><th style="width:45mm">Piezas / marca</th><th style="width:20mm">Coste</th></tr>
      ${rows}
    </table>
    ${pie('Libro de mantenimiento · ' + coche)}
  </div>`;
}

const drift0 = `<div class="page">
  <div class="head"><h1>Revisión de drift · BMW E36</h1><div class="sub">Marca cada casilla antes de salir a la pista. Si algo falla, no salgas.</div></div>
  <div class="datos"><div>Fecha: </div><div>Lugar / circuito: </div></div>
  <h2>Antes de la tanda</h2>
  <div class="dos">
  <ul class="check">
    <li>Tuercas de rueda apretadas<small>Al par: ______ Nm</small></li>
    <li>Presión de neumáticos<small>Del. ____ · Tras. ____ bar</small></li>
    <li>Neumáticos sin cortes ni bultos</li>
    <li>Nivel de líquido de frenos</li>
    <li>Pedal de freno firme</li>
    <li>Nivel de aceite del motor</li>
    <li>Refrigerante (con el motor frío)</li>
  </ul>
  <ul class="check">
    <li>Nivel y fugas del diferencial</li>
    <li>Dirección sin holguras</li>
    <li>Suspensión: sin fugas ni tornillos flojos</li>
    <li>Cardán y transmisión sin holguras</li>
    <li>Batería y asiento bien sujetos</li>
    <li>Cinturón o arnés y casco en orden</li>
    <li>Habitáculo vacío (nada suelto)</li>
  </ul>
  </div>
  <ul class="check" style="margin-top:2mm"><li>Combustible suficiente, extintor a mano y escape bien sujeto</li></ul>
  <h2>Después de la tanda</h2>
  <div class="dos">
  <ul class="check">
    <li>Dejar enfriar el motor y los frenos</li>
    <li>Volver a apretar tuercas de rueda</li>
    <li>Desgaste de neumáticos<small>Del. ____ · Tras. ____</small></li>
    <li>Estado de pastillas y discos</li>
  </ul>
  <ul class="check">
    <li>Mirar fugas bajo el coche</li>
    <li>Nivel de aceite y refrigerante</li>
    <li>Diferencial: fugas o ruidos</li>
    <li>Golpes en bajos o parachoques</li>
  </ul>
  </div>
  <h2>Anotaciones</h2>
  <div style="height:24mm;border:1.5px solid #000"></div>
  ${pie('Revisión de drift · BMW E36')}
</div>`;

const drift = drift0.replace(/<li>([^<]*)(<small>[^<]*<\/small>)?<\/li>/g, (m,a,b)=>`<li><span>${a}${b||''}</span></li>`);

function tandas() {
  const rows = Array.from({ length: 16 }, () => '<tr><td class="fila"></td><td></td><td></td><td></td><td></td><td></td></tr>').join('');
  return `<div class="page">
    <div class="head"><h1>Registro de tandas · E36</h1><div class="sub">Anota qué usaste y qué pasó. Con el tiempo verás qué ajustes funcionan.</div></div>
    <table>
      <tr><th style="width:20mm">Fecha</th><th style="width:30mm">Lugar</th><th style="width:34mm">Neumáticos</th><th style="width:30mm">Presión del. / tras.</th><th style="width:20mm">Tandas</th><th>Notas y ajustes</th></tr>
      ${rows}
    </table>
    ${pie('Registro de tandas · BMW E36')}
  </div>`;
}

const cartel = `<div class="page" style="padding:10mm"><div class="cartel">
  <div><div class="linea">Taller · Proyectos · Pasión</div></div>
  <div class="gigante">GARAJE</div>
  <div>
    <div class="coche"><div class="n">Honda Civic EG</div><div class="d">Swap K20</div></div>
    <div class="coche"><div class="n">BMW E36</div><div class="d">Drift</div></div>
  </div>
  <div class="lema">Herramienta a su sitio · Seguridad primero</div>
  <div class="banda"></div>
</div></div>`;

const seguridad = `<div class="page">
  <div class="head"><h1>Normas de seguridad del garaje</h1><div class="sub">Para colgar junto a la puerta o encima del banco de trabajo.</div></div>
  <ol class="reglas">
    <li><span><b>Nunca</b> te metas debajo de un coche sujeto solo con el gato. Usa siempre <b>soportes (borriquetas)</b> en suelo firme y nivelado.</span></li>
    <li><span><b>No arranques el motor con la puerta cerrada.</b> Los gases del escape, sobre todo el monóxido de carbono, no se ven ni huelen y son mortales. Abre la puerta o saca el coche.</span></li>
    <li><span><b>Extintor</b> a la vista, cerca de la salida y revisado. Aprende a usarlo antes de necesitarlo.</span></li>
    <li><span><b>Gasolina y disolventes</b> en recipientes homologados, lejos de chispas, de la amoladora y del calentador.</span></li>
    <li><span><b>Batería:</b> desconecta primero el borne negativo (−) antes de trabajar en el sistema eléctrico.</span></li>
    <li><span><b>Gafas de protección</b> al usar la amoladora, el taladro o al trabajar bajo el coche.</span></li>
    <li><span><b>Guantes y ropa adecuada.</b> Nada colgando que se pueda enganchar. Pelo largo recogido.</span></li>
    <li><span><b>Aceite y líquidos derramados:</b> límpialos al momento para no resbalar, y llévalos a un punto limpio. No los tires al desagüe.</span></li>
    <li><span><b>Motor y frenos calientes:</b> deja que se enfríen antes de tocar el escape, los discos o el refrigerante.</span></li>
    <li><span><b>Botiquín</b> con teléfono de emergencias (112) a la vista.</span></li>
  </ol>
  <div class="aviso">Si dudas, para y piensa. Un trabajo mal hecho se repite; un accidente no.</div>
  ${pie('Normas de seguridad del garaje')}
</div>`;

const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><style>${css}</style></head><body>
${cartel}
${seguridad}
${mantenimiento('Honda Civic EG', 'Swap K20')}
${mantenimiento('BMW E36', 'Uso en drift')}
${drift}
${tandas()}
</body></html>`;

(async () => {
  fs.writeFileSync(path.join(OUT, 'garaje.html'), html);
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.goto('file://' + path.join(OUT, 'garaje.html'));
  await p.pdf({ path: path.join(OUT, 'Garaje_Hojas_ByN.pdf'), format: 'A4', printBackground: true, preferCSSPageSize: true });
  await b.close();
})();
