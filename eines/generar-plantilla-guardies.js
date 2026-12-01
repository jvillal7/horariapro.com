// Ús: npm i exceljs@4.4.0 (en una carpeta a part) i després: node eines/generar-plantilla-guardies.js plantilles
// Genera la plantilla de quadrant de guàrdies (ca / es / va) per a horariapro.com
const ExcelJS = require('exceljs');
const path = require('path');
const OUT = process.argv[2];

const GREEN = 'FF1A7A4E', GREEN_LT = 'FFEAF5EE', INK = 'FF1A1A1A', GREY = 'FFF7F7F7', BORDER = 'FFD9D9D9';

const L = {
  ca: {
    file: 'plantilla-quadrant-guardies.xlsx',
    sheets: ['Com fer-la servir', 'Docents', 'Criteris', 'Quadrant', 'Registre', 'Recompte'],
    title: 'Plantilla de quadrant de guàrdies',
    subtitle: 'Per a caps d\'estudis. Gratuïta, de HorariaPro (horariapro.com).',
    steps: [
      '1. Docents: escriu la llista de tot el professorat (una persona per fila) amb el seu rol i el màxim de guàrdies per setmana que hi vulgueu posar.',
      '2. Criteris: ordena, de dalt a baix, a qui es demana primer una guàrdia al vostre centre. Serveix de recordatori quan has de decidir de pressa.',
      '3. Quadrant: per a cada franja i dia, escriu qui està de guàrdia o disponible, per ordre de prioritat. No t\'oblides de la fila del pati.',
      '4. Registre: cada vegada que falta algú, afig una fila: data, qui falta, franja, grup i qui cobreix. Les llistes desplegables agafen els noms del full Docents.',
      '5. Recompte: es calcula sol. Mostra quantes guàrdies ha fet cada docent en total i en els últims 30 dies, perquè el repartiment siga equilibrat.',
    ],
    tip: 'Consell: abans de tancar el registre del dia, comprova que la tutora o el tutor del grup i qui cobreix estan avisats (columna "Avisat?").',
    more: 'Vols que això es faça sol? HorariaPro proposa qui cobreix cada franja amb el vostre horari real i avisa tothom: horariapro.com',
    docH: ['Docent', 'Rol', 'Cicle / departament', 'Màxim de guàrdies per setmana'],
    docEx: [['Docent A', 'Tutor/a', 'Cicle inicial', 3], ['Docent B', 'Especialista', 'Anglès', 2], ['Docent C', 'Suport / reforç', 'Cicle mitjà', 4], ['Docent D', 'Equip directiu', '—', 1]],
    critH: ['Ordre', 'A qui es demana', 'Observacions'],
    crit: [
      [1, 'Docent amb hora de guàrdia en aquesta franja', 'La primera opció sempre'],
      [2, 'Docent de suport o reforç del mateix cicle', 'Coneix el grup'],
      [3, 'Docent de suport o reforç d\'un altre cicle', ''],
      [4, 'Desdoblament o mig grup que es pot ajuntar', 'Només si no deixa alumnat amb necessitats sense atenció'],
      [5, 'Docent amb hora de coordinació', ''],
      [6, 'Equip directiu', 'Últim recurs'],
    ],
    critNote: 'Restriccions habituals: no retirar el suport a alumnat amb necessitats educatives, no deixar el pati amb menys adults dels previstos, i repartir les guàrdies de manera equilibrada (mira el full Recompte).',
    days: ['Dilluns', 'Dimarts', 'Dimecres', 'Dijous', 'Divendres'],
    franja: 'Franja', pati: 'Pati',
    quadNote: 'Escriu a cada casella qui està de guàrdia o disponible, per ordre de prioritat (per exemple: "Docent C, Docent B").',
    regH: ['Data', 'Dia', 'Docent absent', 'Franja', 'Grup', 'Qui cobreix', 'Tipus', 'Avisat?', 'Observacions'],
    tipus: ['Guàrdia', 'Suport', 'Desdoblament', 'Coordinació', 'Equip directiu', 'Pati'],
    yesno: ['Sí', 'No'],
    weekdays: ['dilluns', 'dimarts', 'dimecres', 'dijous', 'divendres', 'dissabte', 'diumenge'],
    recH: ['Docent', 'Guàrdies en total', 'Últims 30 dies', 'Màxim per setmana'],
  },
  es: {
    file: 'plantilla-cuadrante-guardias.xlsx',
    sheets: ['Cómo usarla', 'Docentes', 'Criterios', 'Cuadrante', 'Registro', 'Recuento'],
    title: 'Plantilla de cuadrante de guardias',
    subtitle: 'Para jefaturas de estudios. Gratuita, de HorariaPro (horariapro.com).',
    steps: [
      '1. Docentes: escribe la lista de todo el profesorado (una persona por fila) con su rol y el máximo de guardias por semana que queráis asignarle.',
      '2. Criterios: ordena, de arriba abajo, a quién se pide primero una guardia en vuestro centro. Sirve de recordatorio cuando hay que decidir deprisa.',
      '3. Cuadrante: para cada franja y día, escribe quién está de guardia o disponible, por orden de prioridad. No olvides la fila del patio.',
      '4. Registro: cada vez que falta alguien, añade una fila: fecha, quién falta, franja, grupo y quién cubre. Las listas desplegables toman los nombres de la hoja Docentes.',
      '5. Recuento: se calcula solo. Muestra cuántas guardias ha hecho cada docente en total y en los últimos 30 días, para que el reparto sea equilibrado.',
    ],
    tip: 'Consejo: antes de cerrar el registro del día, comprueba que el tutor o la tutora del grupo y quien cubre están avisados (columna "¿Avisado?").',
    more: '¿Quieres que esto se haga solo? HorariaPro propone quién cubre cada franja con vuestro horario real y avisa a todo el mundo: horariapro.com',
    docH: ['Docente', 'Rol', 'Ciclo / departamento', 'Máximo de guardias por semana'],
    docEx: [['Docente A', 'Tutor/a', 'Primer ciclo', 3], ['Docente B', 'Especialista', 'Inglés', 2], ['Docente C', 'Apoyo / refuerzo', 'Segundo ciclo', 4], ['Docente D', 'Equipo directivo', '—', 1]],
    critH: ['Orden', 'A quién se pide', 'Observaciones'],
    crit: [
      [1, 'Docente con hora de guardia en esa franja', 'Siempre la primera opción'],
      [2, 'Docente de apoyo o refuerzo del mismo ciclo', 'Conoce al grupo'],
      [3, 'Docente de apoyo o refuerzo de otro ciclo', ''],
      [4, 'Desdoble o medio grupo que se puede juntar', 'Solo si no deja sin atención a alumnado con necesidades'],
      [5, 'Docente con hora de coordinación', ''],
      [6, 'Equipo directivo', 'Último recurso'],
    ],
    critNote: 'Restricciones habituales: no retirar el apoyo al alumnado con necesidades educativas, no dejar el patio con menos adultos de los previstos y repartir las guardias de forma equilibrada (mira la hoja Recuento).',
    days: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'],
    franja: 'Franja', pati: 'Patio',
    quadNote: 'Escribe en cada casilla quién está de guardia o disponible, por orden de prioridad (por ejemplo: "Docente C, Docente B").',
    regH: ['Fecha', 'Día', 'Docente ausente', 'Franja', 'Grupo', 'Quién cubre', 'Tipo', '¿Avisado?', 'Observaciones'],
    tipus: ['Guardia', 'Apoyo', 'Desdoble', 'Coordinación', 'Equipo directivo', 'Patio'],
    yesno: ['Sí', 'No'],
    weekdays: ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo'],
    recH: ['Docente', 'Guardias en total', 'Últimos 30 días', 'Máximo por semana'],
  },
};
// Valencià: parteix del català i canvia el que cal
L.va = JSON.parse(JSON.stringify(L.ca));
Object.assign(L.va, {
  file: 'plantilla-quadrant-guardies-va.xlsx',
  sheets: ['Com usar-la', 'Docents', 'Criteris', 'Quadrant', 'Registre', 'Recompte'],
  subtitle: 'Per a caps d\'estudis. Gratuïta, d\'HorariaPro (horariapro.com).',
  steps: [
    '1. Docents: escriu la llista de tot el professorat (una persona per fila) amb el seu rol i el màxim de guàrdies per setmana que hi vulgau posar.',
    '2. Criteris: ordena, de dalt a baix, a qui es demana primer una guàrdia al vostre centre. Servix de recordatori quan has de decidir de pressa.',
    '3. Quadrant: per a cada franja i dia, escriu qui està de guàrdia o disponible, per orde de prioritat. No t\'oblides de la fila del pati.',
    '4. Registre: cada vegada que falta algú, afig una fila: data, qui falta, franja, grup i qui cobrix. Les llistes desplegables agafen els noms del full Docents.',
    '5. Recompte: es calcula a soles. Mostra quantes guàrdies ha fet cada docent en total i en els últims 30 dies, perquè el repartiment siga equilibrat.',
  ],
  more: 'Vols que açò es faça a soles? HorariaPro proposa qui cobrix cada franja amb el vostre horari real i avisa tothom: horariapro.com',
  critH: ['Orde', 'A qui es demana', 'Observacions'],
  crit: [
    [1, 'Docent amb hora de guàrdia en esta franja', 'La primera opció sempre'],
    [2, 'Docent de suport o reforç del mateix cicle', 'Coneix el grup'],
    [3, 'Docent de suport o reforç d\'un altre cicle', ''],
    [4, 'Desdoblament o mig grup que es pot ajuntar', 'Només si no deixa alumnat amb necessitats sense atenció'],
    [5, 'Docent amb hora de coordinació', ''],
    [6, 'Equip directiu', 'Últim recurs'],
  ],
  quadNote: 'Escriu en cada casella qui està de guàrdia o disponible, per orde de prioritat (per exemple: "Docent C, Docent B").',
  regH: ['Data', 'Dia', 'Docent absent', 'Franja', 'Grup', 'Qui cobrix', 'Tipus', 'Avisat?', 'Observacions'],
});

const FRANGES = ['09:00 – 10:00', '10:00 – 11:00', '11:00 – 11:30', '11:30 – 12:30', '12:30 – 13:30', '15:00 – 16:30'];
const ROWS = 300, DOCS = 80;

function header(ws, row) {
  row.eachCell(c => {
    c.font = { bold: true, color: { argb: 'FFFFFFFF' } };
    c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: GREEN } };
    c.alignment = { vertical: 'middle', wrapText: true };
    c.border = { bottom: { style: 'thin', color: { argb: GREEN } } };
  });
  row.height = 28;
}
function grid(cell) { cell.border = { top: { style: 'thin', color: { argb: BORDER } }, left: { style: 'thin', color: { argb: BORDER } }, bottom: { style: 'thin', color: { argb: BORDER } }, right: { style: 'thin', color: { argb: BORDER } } }; }

async function build(lang) {
  const t = L[lang];
  const wb = new ExcelJS.Workbook();
  wb.creator = 'HorariaPro'; wb.title = t.title; wb.company = 'HorariaPro';
  const [sHow, sDoc, sCrit, sQuad, sReg, sRec] = t.sheets;

  // 1. Instruccions
  const w1 = wb.addWorksheet(sHow, { properties: { tabColor: { argb: GREEN } }, views: [{ showGridLines: false }] });
  w1.getColumn(1).width = 4; w1.getColumn(2).width = 110;
  w1.getCell('B2').value = t.title; w1.getCell('B2').font = { size: 18, bold: true, color: { argb: GREEN } };
  w1.getCell('B3').value = t.subtitle; w1.getCell('B3').font = { color: { argb: 'FF777777' } };
  t.steps.forEach((s, i) => { const c = w1.getCell(5 + i, 2); c.value = s; c.alignment = { wrapText: true, vertical: 'top' }; w1.getRow(5 + i).height = 34; });
  const tip = w1.getCell(11, 2); tip.value = t.tip; tip.alignment = { wrapText: true }; tip.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: GREEN_LT } }; w1.getRow(11).height = 34;
  const more = w1.getCell(13, 2); more.value = { text: t.more, hyperlink: 'https://horariapro.com/?utm_source=plantilla&utm_medium=xlsx&utm_campaign=guardies' };
  more.font = { color: { argb: GREEN }, underline: true }; more.alignment = { wrapText: true }; w1.getRow(13).height = 30;

  // 2. Docents
  const w2 = wb.addWorksheet(sDoc, { views: [{ state: 'frozen', ySplit: 1 }] });
  w2.columns = [{ width: 28 }, { width: 22 }, { width: 24 }, { width: 18 }];
  header(w2, w2.addRow(t.docH));
  t.docEx.forEach(r => w2.addRow(r));
  for (let r = 2; r <= DOCS + 1; r++) { for (let c = 1; c <= 4; c++) grid(w2.getCell(r, c)); }

  // 3. Criteris
  const w3 = wb.addWorksheet(sCrit, { views: [{ showGridLines: false }] });
  w3.columns = [{ width: 8 }, { width: 52 }, { width: 52 }];
  header(w3, w3.addRow(t.critH));
  t.crit.forEach(r => { const row = w3.addRow(r); row.eachCell({ includeEmpty: true }, c => { grid(c); c.alignment = { wrapText: true, vertical: 'top' }; }); row.getCell(1).alignment = { horizontal: 'center', vertical: 'top' }; });
  const n = w3.getCell(t.crit.length + 3, 2); w3.mergeCells(t.crit.length + 3, 2, t.crit.length + 3, 3);
  n.value = t.critNote; n.alignment = { wrapText: true, vertical: 'top' }; n.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: GREEN_LT } }; w3.getRow(t.crit.length + 3).height = 48;

  // 4. Quadrant
  const w4 = wb.addWorksheet(sQuad, { views: [{ state: 'frozen', xSplit: 1, ySplit: 1 }] });
  w4.columns = [{ width: 18 }, ...t.days.map(() => ({ width: 26 }))];
  header(w4, w4.addRow([t.franja, ...t.days]));
  FRANGES.forEach((f, i) => {
    const label = i === 2 ? `${f} · ${t.pati}` : f;
    const row = w4.addRow([label]); row.height = 42;
    for (let c = 1; c <= 6; c++) { const cell = row.getCell(c); grid(cell); cell.alignment = { wrapText: true, vertical: 'top' }; if (i === 2) cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: GREEN_LT } }; }
    row.getCell(1).font = { bold: true };
  });
  const qn = w4.getCell(FRANGES.length + 3, 1); w4.mergeCells(FRANGES.length + 3, 1, FRANGES.length + 3, 6);
  qn.value = t.quadNote; qn.font = { italic: true, color: { argb: 'FF777777' } };

  // 5. Registre
  const w5 = wb.addWorksheet(sReg, { views: [{ state: 'frozen', ySplit: 1 }] });
  w5.columns = [{ width: 12 }, { width: 12 }, { width: 24 }, { width: 16 }, { width: 10 }, { width: 24 }, { width: 16 }, { width: 10 }, { width: 40 }];
  header(w5, w5.addRow(t.regH));
  w5.autoFilter = { from: 'A1', to: 'I1' };
  const docList = `'${sDoc}'!$A$2:$A$${DOCS + 1}`;
  const wd = t.weekdays.map(d => `"${d}"`).join(',');
  for (let r = 2; r <= ROWS + 1; r++) {
    const row = w5.getRow(r);
    row.getCell(1).numFmt = 'dd/mm/yyyy';
    row.getCell(1).dataValidation = { type: 'date', operator: 'greaterThan', allowBlank: true, formulae: [new Date(2000, 0, 1)] };
    row.getCell(2).value = { formula: `IF(A${r}="","",CHOOSE(WEEKDAY(A${r},2),${wd}))` };
    row.getCell(2).font = { color: { argb: 'FF777777' } };
    row.getCell(3).dataValidation = { type: 'list', allowBlank: true, formulae: [docList] };
    row.getCell(6).dataValidation = { type: 'list', allowBlank: true, formulae: [docList] };
    row.getCell(7).dataValidation = { type: 'list', allowBlank: true, formulae: [`"${t.tipus.join(',')}"`] };
    row.getCell(8).dataValidation = { type: 'list', allowBlank: true, formulae: [`"${t.yesno.join(',')}"`] };
    for (let c = 1; c <= 9; c++) grid(row.getCell(c));
  }
  // "Avisat? = No" en taronja
  w5.addConditionalFormatting({ ref: `H2:H${ROWS + 1}`, rules: [{ type: 'cellIs', operator: 'equal', formulae: [`"${t.yesno[1]}"`], style: { fill: { type: 'pattern', pattern: 'solid', bgColor: { argb: 'FFFCE4CC' } } } }] });

  // 6. Recompte
  const w6 = wb.addWorksheet(sRec, { views: [{ state: 'frozen', ySplit: 1 }] });
  w6.columns = [{ width: 28 }, { width: 18 }, { width: 16 }, { width: 18 }];
  header(w6, w6.addRow(t.recH));
  const R = `'${sReg}'!`;
  for (let r = 2; r <= DOCS + 1; r++) {
    const row = w6.getRow(r);
    row.getCell(1).value = { formula: `IF('${sDoc}'!A${r}="","",'${sDoc}'!A${r})` };
    row.getCell(2).value = { formula: `IF(A${r}="","",COUNTIF(${R}$F$2:$F$${ROWS + 1},A${r}))` };
    row.getCell(3).value = { formula: `IF(A${r}="","",COUNTIFS(${R}$F$2:$F$${ROWS + 1},A${r},${R}$A$2:$A$${ROWS + 1},">="&(TODAY()-30)))` };
    row.getCell(4).value = { formula: `IF(A${r}="","",'${sDoc}'!D${r})` };
    for (let c = 1; c <= 4; c++) grid(row.getCell(c));
  }
  // Barres de dades al total per veure d'un cop d'ull qui en porta més
  w6.addConditionalFormatting({ ref: `B2:B${DOCS + 1}`, rules: [{ type: 'dataBar', minLength: 0, maxLength: 100, cfvo: [{ type: 'min' }, { type: 'max' }], color: { argb: 'FF7FBF9B' } }] });

  wb.views = [{ activeTab: 0 }];
  await wb.xlsx.writeFile(path.join(OUT, t.file));
  console.log('OK', t.file);
}

(async () => { for (const l of ['ca', 'es', 'va']) await build(l); })();
