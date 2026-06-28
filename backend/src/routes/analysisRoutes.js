const router = require('express').Router();
const { analyze, getHistory, getAnalysis, deleteAnalysis } = require('../controllers/analysisController');
const { authenticate } = require('../middleware/auth');
const { upload } = require('../middleware/upload');
const { analysisLimiter } = require('../middleware/rateLimiter');

router.use(authenticate);

router.post('/', analysisLimiter, upload.single('resume'), analyze);
router.get('/', getHistory);
router.get('/:id', getAnalysis);
router.delete('/:id', deleteAnalysis);

module.exports = router;
