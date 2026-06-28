const { runAnalysis, getAnalysisById, getAnalysisHistory } = require('../services/analysisService');
const { pool } = require('../config/database');
const { success, error, paginated } = require('../utils/responseFormatter');
const path = require('path');

async function analyze(req, res, next) {
  try {
    const { jobDescription } = req.body;
    if (!req.file) {
      return res.status(400).json(error('Resume file is required'));
    }
    if (!jobDescription || jobDescription.trim().length < 50) {
      return res.status(400).json(error('Please provide a job description (minimum 50 characters)'));
    }

    const { originalname, filename } = req.file;
    const fileExt = path.extname(originalname);
    const filePath = path.join(__dirname, '../../uploads', filename);

    const resumeResult = await pool.query(
      'INSERT INTO resumes (user_id, file_name, file_path, file_type) VALUES ($1, $2, $3, $4) RETURNING id',
      [req.user.id, originalname, path.join('uploads', filename), fileExt]
    );
    const resumeId = resumeResult.rows[0].id;

    const analysis = await runAnalysis(req.user.id, resumeId, filePath, originalname, jobDescription);

    res.status(201).json(success({ analysis }, 'Analysis complete'));
  } catch (err) {
    next(err);
  }
}

async function getHistory(req, res, next) {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    const { analyses, total } = await getAnalysisHistory(req.user.id, page, limit);
    res.json(paginated(analyses, total, page, limit));
  } catch (err) {
    next(err);
  }
}

async function getAnalysis(req, res, next) {
  try {
    const analysis = await getAnalysisById(req.params.id, req.user.id);
    if (!analysis) {
      return res.status(404).json(error('Analysis not found'));
    }
    res.json(success({ analysis }));
  } catch (err) {
    next(err);
  }
}

async function deleteAnalysis(req, res, next) {
  try {
    const result = await pool.query(
      'DELETE FROM analyses WHERE id = $1 AND user_id = $2 RETURNING id',
      [req.params.id, req.user.id]
    );
    if (!result.rows[0]) {
      return res.status(404).json(error('Analysis not found'));
    }
    res.json(success(null, 'Analysis deleted'));
  } catch (err) {
    next(err);
  }
}

module.exports = { analyze, getHistory, getAnalysis, deleteAnalysis };
