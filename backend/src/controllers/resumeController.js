const { pool } = require('../config/database');
const { success, error } = require('../utils/responseFormatter');
const path = require('path');

async function uploadResume(req, res, next) {
  try {
    if (!req.file) {
      return res.status(400).json(error('No file uploaded'));
    }

    const { originalname, filename, mimetype } = req.file;
    const filePath = path.join('uploads', filename);
    const fileExt = path.extname(originalname);

    const result = await pool.query(
      'INSERT INTO resumes (user_id, file_name, file_path, file_type) VALUES ($1, $2, $3, $4) RETURNING id, file_name, created_at',
      [req.user.id, originalname, filePath, fileExt]
    );

    res.status(201).json(success({ resume: result.rows[0] }, 'Resume uploaded successfully'));
  } catch (err) {
    next(err);
  }
}

async function getUserResumes(req, res, next) {
  try {
    const result = await pool.query(
      'SELECT id, file_name, file_type, created_at FROM resumes WHERE user_id = $1 ORDER BY created_at DESC',
      [req.user.id]
    );
    res.json(success({ resumes: result.rows }));
  } catch (err) {
    next(err);
  }
}

async function deleteResume(req, res, next) {
  try {
    const { id } = req.params;
    const result = await pool.query(
      'DELETE FROM resumes WHERE id = $1 AND user_id = $2 RETURNING id',
      [id, req.user.id]
    );

    if (!result.rows[0]) {
      return res.status(404).json(error('Resume not found'));
    }

    res.json(success(null, 'Resume deleted'));
  } catch (err) {
    next(err);
  }
}

module.exports = { uploadResume, getUserResumes, deleteResume };
