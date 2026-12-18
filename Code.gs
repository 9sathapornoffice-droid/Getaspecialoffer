/**
 * Google Apps Script Backend สำหรับรับข้อมูลจากฟอร์มลงทะเบียน Isuzu
 * และบันทึกลง Google Sheets อัตโนมัติในชีตชื่อ "Leads"
 */

const SHEET_NAME = 'Leads';
const SALES_SHEET_NAME = 'Sales';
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
  'เซลล์ผู้ดูแล',
  'ผลการติดตาม',
];

const STATUS_OPTIONS = [
  'รอติดต่อ',
  'ติดต่อกลับแล้ว',
  'ไม่รับสาย / ติดต่อไม่ได้',
  'นัดทดลองขับ',
  'ปิดการขาย',
];

const FOLLOWUP_OPTIONS = [
  'รอติดตามผล',
  'สนใจมาก (นัดโชว์รูม/ทดลองขับ)',
  'สนใจ / ขอตัดสินใจ',
  'ขอเปรียบเทียบ / ดูเงื่อนไข',
  'ยังไม่สนใจ',
  'จองแล้ว',
];

/**
 * รับคำขอ POST จากหน้าเว็บ index.html
 */
function doPost(e) {
  try {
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

    const timestamp = Utilities.formatDate(new Date(), TIMEZONE, 'dd/MM/yyyy HH:mm:ss');

    // เติม ' นำหน้าเบอร์โทรและเลขบัตร เพื่อบังคับให้ Google Sheets เก็บเป็นข้อความ (ไม่ตัดเลข 0 / ไม่เป็นรูปวิทยาศาสตร์)
    const phoneAsText = "'" + rawPhone;
    const idNumberAsText = "'" + rawIdNumber;

    const lock = LockService.getScriptLock();
    // ป้องกันการเขียนทับแถวเมื่อมีลูกค้ากดส่งพร้อมกันหลายคน
    lock.waitLock(15000);
    try {
      // Fast-path: ดึงชีต Leads โดยตรงเพื่อลดการอ่านหัวตารางและตั้งค่า Drop-down ซ้ำทุกครั้งที่ส่งฟอร์ม
      const ss = SpreadsheetApp.getActiveSpreadsheet();
      const sheet = ss.getSheetByName(SHEET_NAME) || getOrCreateLeadsSheet_();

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
        '',
        'รอติดตามผล',
      ]);
    } finally {
      lock.releaseLock();
    }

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
  const colWidths = [165, 190, 130, 230, 190, 260, 145, 150, 220, 170, 220];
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

    // ใส่ Drop-down ให้ทุกแถวตั้งแต่แถวที่ 2
    const rowCount = Math.max(sheet.getMaxRows() - 1, 1);
    applyDropdowns_(sheet, 2, rowCount);
  } else {
    // เติมหัวตารางคอลัมน์ใหม่ที่ยังว่าง (เช่น คอลัมน์ H, I, J, K) โดยไม่กระทบข้อมูลแถวเดิม
    let addedNewHeader = false;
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
        addedNewHeader = true;
      }
    });

    if (addedNewHeader) {
      const rowCount = Math.max(sheet.getMaxRows() - 1, 1);
      applyDropdowns_(sheet, 2, rowCount);
    }
  }

  return sheet;
}

/**
 * ดึงชีต "Sales" สำหรับเก็บรายชื่อเซลล์ (แก้ไขชื่อเซลล์ในคอลัมน์ A ได้ตลอดเวลา)
 */
function getOrCreateSalesSheet_(ss) {
  let salesSheet = ss.getSheetByName(SALES_SHEET_NAME);
  if (!salesSheet) {
    salesSheet = ss.insertSheet(SALES_SHEET_NAME);
    const header = salesSheet.getRange(1, 1);
    header
      .setValue('รายชื่อเซลล์')
      .setFontWeight('bold')
      .setBackground('#0B2545')
      .setFontColor('#FFFFFF')
      .setHorizontalAlignment('center');
    salesSheet.setFrozenRows(1);
    salesSheet.setColumnWidth(1, 200);
    salesSheet.getRange(2, 1, 3, 1).setValues([
      ['เซลล์ 1 (แก้ไขชื่อที่นี่)'],
      ['เซลล์ 2 (แก้ไขชื่อที่นี่)'],
      ['เซลล์ 3 (แก้ไขชื่อที่นี่)'],
    ]);
  }
  return salesSheet;
}

/**
 * ใส่ Drop-down ให้คอลัมน์ สถานะ (G), เซลล์ผู้ดูแล (J), และ ผลการติดตาม (K)
 */
function applyDropdowns_(sheet, startRow, numRows) {
  if (numRows < 1) return;

  const ss = sheet.getParent();
  const salesSheet = getOrCreateSalesSheet_(ss);

  const statusRule = SpreadsheetApp.newDataValidation()
    .requireValueInList(STATUS_OPTIONS, true)
    .setAllowInvalid(true)
    .build();

  const salesRule = SpreadsheetApp.newDataValidation()
    .requireValueInRange(salesSheet.getRange('A2:A100'), true)
    .setAllowInvalid(true)
    .build();

  const followupRule = SpreadsheetApp.newDataValidation()
    .requireValueInList(FOLLOWUP_OPTIONS, true)
    .setAllowInvalid(true)
    .build();

  sheet.getRange(startRow, 7, numRows, 1).setDataValidation(statusRule);   // G: สถานะ
  sheet.getRange(startRow, 10, numRows, 1).setDataValidation(salesRule);   // J: เซลล์ผู้ดูแล
  sheet.getRange(startRow, 11, numRows, 1).setDataValidation(followupRule); // K: ผลการติดตาม
}

/**
 * กดรันฟังก์ชันนี้ 1 ครั้งใน Apps Script เพื่อสร้างชีต Sales และใส่ Drop-down ให้แถวเดิมทั้งหมดทันที
 */
function setupDropdowns() {
  const sheet = getOrCreateLeadsSheet_();
  const rowCount = Math.max(sheet.getMaxRows() - 1, 1);
  applyDropdowns_(sheet, 2, rowCount);
}

/**
 * สร้าง JSON Response
 */
function createJsonResponse_(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}
