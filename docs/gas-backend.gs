/**
 * ============================================================
 * DAFTAR NILAI RAPORT — Google Apps Script Backend
 * ============================================================
 * 
 * Spreadsheet Headers (auto-created if sheet is empty):
 * [Timestamp, Nama Siswa, Jenis Kelamin, Kelas, MTK, B. Indonesia, B. Inggris, IPA, IPS, Rata-rata]
 *
 * Deployment: Deploy > New deployment > Web app
 *   - Execute as: Me
 *   - Who has access: Anyone
 * 
 * ============================================================
 */

// --- Configuration ---
var SHEET_NAME = 'Nilai Raport'; // Name of the sheet tab

// --- Header Constants ---
var HEADERS = [
  'Timestamp',
  'Nama Siswa',
  'Jenis Kelamin',
  'Kelas',
  'MTK',
  'B. Indonesia',
  'B. Inggris',
  'IPA',
  'IPS',
  'Rata-rata'
];

/**
 * Ensures the target sheet exists and has headers.
 * Creates the sheet and headers if they don't exist.
 */
function getOrCreateSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }

  // Check if headers exist (first row, first cell)
  var firstCell = sheet.getRange(1, 1).getValue();
  if (!firstCell || firstCell === '') {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);

    // Style the header row
    var headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange.setFontWeight('bold');
    headerRange.setBackground('#4F46E5');
    headerRange.setFontColor('#FFFFFF');
    headerRange.setHorizontalAlignment('center');

    // Freeze header row
    sheet.setFrozenRows(1);

    // Auto-resize columns
    for (var i = 1; i <= HEADERS.length; i++) {
      sheet.autoResizeColumn(i);
    }
  }

  return sheet;
}

/**
 * Calculates the average of the 5 subject grades.
 */
function calculateAverage(mtk, bIndonesia, bInggris, ipa, ips) {
  var subjects = [mtk, bIndonesia, bInggris, ipa, ips];
  var sum = 0;
  var count = 0;

  for (var i = 0; i < subjects.length; i++) {
    var val = parseFloat(subjects[i]);
    if (!isNaN(val)) {
      sum += val;
      count++;
    }
  }

  return count > 0 ? Math.round((sum / count) * 100) / 100 : 0;
}

/**
 * doPost — Handles incoming POST requests from the Next.js frontend.
 * Expects a JSON body with student grade data.
 *
 * Payload example:
 * {
 *   "nama": "Ahmad Fauzi",
 *   "jenisKelamin": "L",
 *   "kelas": "XII-A",
 *   "matematika": 85,
 *   "bIndonesia": 78,
 *   "bInggris": 90,
 *   "ipa": 88,
 *   "ips": 75
 * }
 */
function doPost(e) {
  try {
    var sheet = getOrCreateSheet();
    var data = JSON.parse(e.postData.contents);

    // Validate required fields
    if (!data.nama || data.nama.trim() === '') {
      return buildResponse('error', 'Nama siswa wajib diisi.', null);
    }

    // Parse grade values (default to 0 if missing)
    var mtk = parseInt(data.matematika) || 0;
    var bIndonesia = parseInt(data.bIndonesia) || 0;
    var bInggris = parseInt(data.bInggris) || 0;
    var ipa = parseInt(data.ipa) || 0;
    var ips = parseInt(data.ips) || 0;
    var average = calculateAverage(mtk, bIndonesia, bInggris, ipa, ips);

    // Build row
    var timestamp = new Date().toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' });
    var row = [
      timestamp,
      data.nama.trim(),
      data.jenisKelamin || '-',
      data.kelas || '-',
      mtk,
      bIndonesia,
      bInggris,
      ipa,
      ips,
      average
    ];

    // Append to sheet
    sheet.appendRow(row);

    return buildResponse('success', 'Data nilai berhasil disimpan.', {
      nama: data.nama.trim(),
      rataRata: average
    });

  } catch (error) {
    return buildResponse('error', 'Gagal menyimpan data: ' + error.message, null);
  }
}

/**
 * doGet — Handles incoming GET requests from the Next.js frontend.
 * Returns all student grade data as a JSON array of objects.
 *
 * Response format:
 * {
 *   "status": "success",
 *   "message": "Data berhasil diambil.",
 *   "count": 6,
 *   "data": [
 *     {
 *       "timestamp": "18/05/2026, 10.30.00",
 *       "nama": "Ahmad Fauzi",
 *       "jenisKelamin": "L",
 *       "kelas": "XII-A",
 *       "matematika": 85,
 *       "bIndonesia": 78,
 *       "bInggris": 90,
 *       "ipa": 88,
 *       "ips": 75,
 *       "rataRata": 83.2
 *     },
 *     ...
 *   ]
 * }
 */
function doGet(e) {
  try {
    var sheet = getOrCreateSheet();
    var lastRow = sheet.getLastRow();

    // If only header row or empty, return empty array
    if (lastRow <= 1) {
      return buildResponse('success', 'Belum ada data.', [], 0);
    }

    // Get all data rows (exclude header)
    var dataRange = sheet.getRange(2, 1, lastRow - 1, HEADERS.length);
    var values = dataRange.getValues();
    var result = [];

    for (var i = 0; i < values.length; i++) {
      var row = values[i];
      result.push({
        timestamp: row[0] ? row[0].toString() : '',
        nama: row[1] ? row[1].toString() : '',
        jenisKelamin: row[2] ? row[2].toString() : '-',
        kelas: row[3] ? row[3].toString() : '-',
        matematika: parseInt(row[4]) || 0,
        bIndonesia: parseInt(row[5]) || 0,
        bInggris: parseInt(row[6]) || 0,
        ipa: parseInt(row[7]) || 0,
        ips: parseInt(row[8]) || 0,
        rataRata: parseFloat(row[9]) || 0
      });
    }

    return buildResponse('success', 'Data berhasil diambil.', result, result.length);

  } catch (error) {
    return buildResponse('error', 'Gagal mengambil data: ' + error.message, null);
  }
}

/**
 * Builds a standardized JSON response.
 */
function buildResponse(status, message, data, count) {
  var response = {
    status: status,
    message: message
  };

  if (count !== undefined && count !== null) {
    response.count = count;
  }

  if (data !== undefined && data !== null) {
    response.data = data;
  }

  return ContentService
    .createTextOutput(JSON.stringify(response))
    .setMimeType(ContentService.MimeType.JSON);
}
