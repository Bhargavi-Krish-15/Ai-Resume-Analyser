const router = require('express').Router();
const { uploadResume, getUserResumes, deleteResume } = require('../controllers/resumeController');
const { authenticate } = require('../middleware/auth');
const { upload } = require('../middleware/upload');

router.use(authenticate);

router.post('/upload', upload.single('resume'), uploadResume);
router.get('/', getUserResumes);
router.delete('/:id', deleteResume);

module.exports = router;
