/**
 * Google Apps Script Backend สำหรับรับข้อมูลจากฟอร์มลงทะเบียน Isuzu
 * และบันทึกลง Google Sheets อัตโนมัติในชีตชื่อ "Leads"
 */

const SHEET_NAME = 'Leads';
const TIMEZONE = 'Asia/Bangkok';
const HEADERS = [
  'วัน-เวลาที่ลงทะเบียน',
  'ชื่อ-นามสกุล',
  'เบอร์โทรศัพท์',
  'รุ่นรถที่สนใจ',
  'ช่วงเวลาที่สะดวกติดต่อ',
  'รายละเอียดเพิ่มเติม',
  'สถานะ',
  'ประเภทเอกสาร',
  'เลขบัตรประชาชน / เลขหนังสือเดินทาง',
];

/**
 * รับคำขอ POST จากหน้าเว็บ index.html
 */
function doPost(e) {
  const lock = LockService.getScriptLock();

  try {
    // ป้องกันการเขียนทับแถวเมื่อมีลูกค้ากดส่งพร้อมกันหลายคน
    lock.waitLock(15000);

    const data = parseRequestData_(e);

    // ตรวจสอบความถูกต้องของข้อมูลฝั่งเซิร์ฟเวอร์
    const fullName = String(data.fullName || '').trim();
    const rawPhone = String(data.phone || '').replace(/\D/g, '');
    const idType = String(data.idType || 'เลขบัตรประชาชน').trim();
    const rawIdNumber = idType === 'เลขบัตรประชาชน'
      ? String(data.idNumber || '').replace(/\D/g, '')
      : String(data.idNumber || '').replace(/[^A-Za-z0-9]/g, '').toUpperCase();
    const carModel = String(data.carModel || '').trim();
    const contactTime = String(data.contactTime || '').trim();
    const notes = String(data.notes || '').trim();

    const isIdValid = idType === 'เลขบัตรประชาชน'
      ? /^[0-9]{13}$/.test(rawIdNumber)
      : /^[A-Za-z0-9]{6,20}$/.test(rawIdNumber);

    if (!fullName || !/^0[0-9]{9}$/.test(rawPhone) || !isIdValid || !carModel || !contactTime) {
      return createJsonResponse_({
        status: 'error',
        message: 'ข้อมูลที่จำเป็นไม่ครบถ้วน หรือรูปแบบเบอร์โทรศัพท์ / เลขบัตรไม่ถูกต้อง',
      });
    }

    const sheet = getOrCreateLeadsSheet_();
    const timestamp = Utilities.formatDate(new Date(), TIMEZONE, 'dd/MM/yyyy HH:mm:ss');

    // เติม ' นำหน้าเบอร์โทรและเลขบัตร เพื่อบังคับให้ Google Sheets เก็บเป็นข้อความ (ไม่ตัดเลข 0 / ไม่เป็นรูปวิทยาศาสตร์)
    const phoneAsText = "'" + rawPhone;
    const idNumberAsText = "'" + rawIdNumber;

    sheet.appendRow([
      timestamp,
      fullName,
      phoneAsText,
      carModel,
      contactTime,
      notes,
      'รอติดต่อ',
      idType,
      idNumberAsText,
    ]);

    return createJsonResponse_({
      status: 'success',
      message: 'บันทึกข้อมูลเรียบร้อยแล้ว',
      timestamp: timestamp,
    });
  } catch (err) {
    return createJsonResponse_({
      status: 'error',
      message: 'เกิดข้อผิดพลาดฝั่งเซิร์ฟเวอร์: ' + err.message,
    });
  } finally {
    lock.releaseLock();
  }
}

/**
 * ทดสอบสถานะ Web App เมื่อเปิดผ่านเบราว์เซอร์ (GET)
 */
function doGet() {
  return createJsonResponse_({
    status: 'ok',
    message: 'Isuzu Lead Capture API is running.',
  });
}

/**
 * แปลงข้อมูลจาก POST body (รองรับทั้ง JSON และ Form Parameter)
 */
function parseRequestData_(e) {
  if (e && e.postData && e.postData.contents) {
    try {
      return JSON.parse(e.postData.contents);
    } catch (_) {
      // Fallback กรณีส่งมาแบบ form-urlencoded
    }
  }
  return (e && e.parameter) ? e.parameter : {};
}

/**
 * ดึงชีต "Leads" หากยังไม่มีให้สร้างใหม่พร้อมหัวตารางอัตโนมัติ
 */
function getOrCreateLeadsSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }

  // ตรวจสอบหัวตาราง (รองรับทั้งชีตใหม่ และชีตเดิมที่ยังไม่มีคอลัมน์ใหม่)
  const firstRowValues = sheet.getRange(1, 1, 1, HEADERS.length).getValues()[0];
  const colWidths = [165, 190, 130, 230, 190, 260, 110, 150, 220];
  const hasAnyHeader = firstRowValues.some(function (cell) {
    return String(cell).trim() !== '';
  });

  if (!hasAnyHeader) {
    const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange.setValues([HEADERS]);
    headerRange
      .setFontWeight('bold')
      .setBackground('#0B2545')
      .setFontColor('#FFFFFF')
      .setHorizontalAlignment('center');
    sheet.setFrozenRows(1);

    colWidths.forEach(function (width, idx) {
      sheet.setColumnWidth(idx + 1, width);
    });
  } else {
    // เติมหัวตารางคอลัมน์ใหม่ที่ยังว่าง (เช่น คอลัมน์ H, I) โดยไม่กระทบข้อมูลแถวเดิม
    HEADERS.forEach(function (title, idx) {
      if (String(firstRowValues[idx] || '').trim() === '') {
        const cell = sheet.getRange(1, idx + 1);
        cell
          .setValue(title)
          .setFontWeight('bold')
          .setBackground('#0B2545')
          .setFontColor('#FFFFFF')
          .setHorizontalAlignment('center');
        sheet.setColumnWidth(idx + 1, colWidths[idx]);
      }
    });
  }

  return sheet;
}

/**
 * สร้าง JSON Response
 */
function createJsonResponse_(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}
