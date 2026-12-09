/**
 * Grammatik-Trainer → Google Sheet
 * รับผลการฝึกจากแอป แล้วบันทึกลงชีตนี้
 *
 * วิธีติดตั้ง (ทำครั้งเดียว):
 * 1. วางโค้ดนี้ใน Extensions → Apps Script แล้วกด Save
 * 2. เลือกฟังก์ชัน setup แล้วกด Run (อนุญาตสิทธิ์ครั้งแรก)
 * 3. Deploy → New deployment → Web app
 *    Execute as: Me · Who has access: Anyone → Deploy
 * 4. คัดลอก Web app URL (ลงท้ายด้วย /exec) ส่งให้ Claude
 */

const SHEET = 'ผลการฝึก';
const SUMMARY = 'สรุปรายนักเรียน';
const HEAD = ['เวลาที่บันทึก', 'ชื่อ', 'ห้อง', 'ระดับ', 'หัวข้อ', 'คะแนน %', 'ถูก', 'จำนวนข้อ',
              'ประเภท', 'วันที่ทำ (เครื่องนักเรียน)', 'หมายเหตุ', 'รหัสเครื่อง'];
const OLD = 'ข้อมูลเดิม';

/** สร้างแท็บและหัวตาราง (กด Run ครั้งเดียว ทำซ้ำได้ ข้อมูลไม่หาย) */
function setup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sh = ss.getSheetByName(SHEET) || ss.insertSheet(SHEET, 0);
  sh.getRange(1, 1, 1, HEAD.length).setValues([HEAD]).setFontWeight('bold').setBackground('#e3ebfb');
  sh.setFrozenRows(1);
  sh.getRange('A:A').setNumberFormat('yyyy-mm-dd hh:mm');
  sh.getRange('J:J').setNumberFormat('yyyy-mm-dd hh:mm');

  const sum = ss.getSheetByName(SUMMARY) || ss.insertSheet(SUMMARY, 1);
  sum.clear();
  sum.getRange('A1').setFormula(
    "=QUERY('" + SHEET + "'!A:L, \"select C, B, count(E), avg(F), max(A) " +
    "where B is not null and I <> '" + OLD + "' group by C, B order by C, B " +
    "label C 'ห้อง', B 'ชื่อ', count(E) 'จำนวนครั้งที่ฝึก', avg(F) 'คะแนนเฉลี่ย %', max(A) 'ฝึกล่าสุด'\", 1)");
  sum.getRange('E:E').setNumberFormat('yyyy-mm-dd hh:mm');
  sum.getRange('D:D').setNumberFormat('0');
  return 'ok';
}

/** แอปส่งผลมาที่นี่ */
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.tryLock(10000);
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const name = clean(data.name, 40);
    if (!name || !Array.isArray(data.rows)) return text('ignored');
    const now = new Date();
    const rows = data.rows.slice(0, 200).map(function (r) {
      return [now, name, clean(data.cls, 20), clean(r.level, 4), clean(r.topic, 80),
              num(r.pct), num(r.score), num(r.n), clean(r.type, 30), date(r.t),
              clean(r.note, 120), clean(data.device, 20)];
    });
    if (!rows.length) return text('empty');
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    if (!ss.getSheetByName(SHEET)) setup();
    const sh = ss.getSheetByName(SHEET);
    sh.getRange(sh.getLastRow() + 1, 1, rows.length, HEAD.length).setValues(rows);
    return text('ok ' + rows.length);
  } catch (err) {
    return text('error');
  } finally {
    lock.releaseLock();
  }
}

/** เปิด URL ในเบราว์เซอร์เพื่อทดสอบว่าใช้งานได้ */
function doGet() {
  return text('Grammatik-Trainer: การเชื่อมต่อใช้งานได้');
}

function text(s) { return ContentService.createTextOutput(s); }
/* ข้อความ: จำกัดความยาว และกันสูตร (= + - @) ไม่ให้ทำงานในชีต */
function clean(v, max) {
  const s = String(v == null ? '' : v).replace(/[\r\n\t]+/g, ' ').trim().slice(0, max);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}
function num(v) {
  const n = Number(v);
  return v === '' || v == null || !isFinite(n) ? '' : Math.max(0, Math.min(1000, Math.round(n)));
}
function date(v) {
  const n = Number(v);
  if (!v || !isFinite(n) || n < 1.6e12 || n > 4e12) return '';
  return new Date(n);
}
