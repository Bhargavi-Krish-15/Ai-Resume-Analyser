const pdfParse = require('pdf-parse');
const mammoth = require('mammoth');
const fs = require('fs');
const { sanitizeText } = require('../utils/helpers');

async function parseResume(filePath, fileType) {
  const ext = fileType.toLowerCase();

  if (ext === '.pdf') {
    return parsePDF(filePath);
  } else if (ext === '.docx' || ext === '.doc') {
    return parseDOCX(filePath);
  }

  throw new Error(`Unsupported file type: ${fileType}`);
}

async function parsePDF(filePath) {
  const buffer = fs.readFileSync(filePath);
  const data = await pdfParse(buffer);
  return sanitizeText(data.text);
}

async function parseDOCX(filePath) {
  const result = await mammoth.extractRawText({ path: filePath });
  return sanitizeText(result.value);
}

module.exports = { parseResume };
