const { pool } = require('../config/database');
const { analyzeResume } = require('./claudeService');
const { parseResume } = require('./parserService');
const { deleteFile, getFileExtension } = require('../utils/helpers');
const logger = require('../utils/logger');

async function runAnalysis(userId, resumeId, filePath, fileName, jobDescription) {
  const fileExt = getFileExtension(fileName);
  let extractedText;

  try {
    extractedText = await parseResume(filePath, fileExt);
  } catch (err) {
    deleteFile(filePath);
    throw new Error('Failed to parse resume file. Please ensure it is a valid PDF or Word document.');
  }

  await pool.query(
    'UPDATE resumes SET extracted_text = $1 WHERE id = $2',
    [extractedText, resumeId]
  );

  const analysis = await analyzeResume(extractedText, jobDescription);

  const result = await pool.query(
    `INSERT INTO analyses
      (user_id, resume_id, job_description, ats_score, score_breakdown, matched_skills, missing_skills, suggestions, improved_bullet_points, summary)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
     RETURNING *`,
    [
      userId,
      resumeId,
      jobDescription,
      analysis.ats_score,
      JSON.stringify(analysis.score_breakdown),
      JSON.stringify(analysis.matched_skills),
      JSON.stringify(analysis.missing_skills),
      JSON.stringify(analysis.suggestions),
      JSON.stringify(analysis.improved_bullet_points),
      analysis.summary,
    ]
  );

  logger.info(`Analysis completed for user ${userId}, score: ${analysis.ats_score}`);
  return result.rows[0];
}

async function getAnalysisById(analysisId, userId) {
  const result = await pool.query(
    `SELECT a.*, r.file_name FROM analyses a
     LEFT JOIN resumes r ON a.resume_id = r.id
     WHERE a.id = $1 AND a.user_id = $2`,
    [analysisId, userId]
  );
  return result.rows[0] || null;
}

async function getAnalysisHistory(userId, page = 1, limit = 10) {
  const offset = (page - 1) * limit;
  const [rows, count] = await Promise.all([
    pool.query(
      `SELECT a.id, a.ats_score, a.summary, a.created_at, r.file_name
       FROM analyses a
       LEFT JOIN resumes r ON a.resume_id = r.id
       WHERE a.user_id = $1
       ORDER BY a.created_at DESC LIMIT $2 OFFSET $3`,
      [userId, limit, offset]
    ),
    pool.query('SELECT COUNT(*) FROM analyses WHERE user_id = $1', [userId]),
  ]);
  return { analyses: rows.rows, total: parseInt(count.rows[0].count) };
}

module.exports = { runAnalysis, getAnalysisById, getAnalysisHistory };
