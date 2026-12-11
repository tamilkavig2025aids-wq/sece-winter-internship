const express = require('express');
const router = express.Router();

const pdfUpload = require('../middleware/pdfUploadMiddleware');

const {
    uploadAndExtractPdf
} = require('../controllers/pdfChatController');

const {
    askPdfQuestion
} = require('../controllers/pdfQuestionController');

// Upload PDF
router.post('/upload', pdfUpload.single('file'), uploadAndExtractPdf);

// Ask questions about uploaded PDFs
router.post('/ask', askPdfQuestion);

module.exports = router;