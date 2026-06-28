import { SCORE_THRESHOLDS, SCORE_LABELS } from './constants';

export function getScoreCategory(score) {
  if (score >= SCORE_THRESHOLDS.EXCELLENT) return SCORE_LABELS.EXCELLENT;
  if (score >= SCORE_THRESHOLDS.GOOD) return SCORE_LABELS.GOOD;
  if (score >= SCORE_THRESHOLDS.FAIR) return SCORE_LABELS.FAIR;
  return SCORE_LABELS.POOR;
}

export function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function validateFile(file, maxSizeMB = 10) {
  const allowed = ['application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
  if (!allowed.includes(file.type)) {
    return 'Only PDF and Word documents (.pdf, .doc, .docx) are accepted.';
  }
  if (file.size > maxSizeMB * 1024 * 1024) {
    return `File must be smaller than ${maxSizeMB}MB.`;
  }
  return null;
}
