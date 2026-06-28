const path = require('path');
const fs = require('fs');

function sanitizeText(text) {
  return text.replace(/\s+/g, ' ').trim();
}

function truncateText(text, maxLength = 8000) {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
}

function deleteFile(filePath) {
  try {
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  } catch (err) {
    // Non-critical — log but don't throw
  }
}

function getFileExtension(filename) {
  return path.extname(filename).toLowerCase();
}

module.exports = { sanitizeText, truncateText, deleteFile, getFileExtension };
