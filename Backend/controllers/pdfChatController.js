const extractPdfText = require('../services/pdfExtractor');
const splitTextIntoChunks = require('../services/chunkService');
const generateEmbedding = require('../services/embeddingService');
const PdfDocument = require('../models/PdfDocument');

const uploadAndExtractPdf = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: 'Please upload a PDF file'
            });
        }

        if (req.file.buffer.subarray(0, 5).toString() !== '%PDF-') {
            return res.status(400).json({
                success: false,
                message: 'Invalid PDF file'
            });
        }

        // Extract PDF text
        const result = await extractPdfText(req.file.buffer);

        if (!result.text.trim()) {
            return res.status(400).json({
                success: false,
                message: 'No readable text found in PDF'
            });
        }

        // Split extracted text into chunks
        const chunks = splitTextIntoChunks(result.pages);

        const embeddedChunks = [];
        const batchSize = 3;

        console.log(`Total chunks to process: ${chunks.length}`);

        // Generate embeddings in batches of three
        for (let start = 0; start < chunks.length; start += batchSize) {
            const batch = chunks.slice(start, start + batchSize);

            console.log(
                `Processing embeddings: ${start + 1}-${start + batch.length} of ${chunks.length}`
            );

            const batchResults = await Promise.all(
                batch.map(async (chunk, batchIndex) => {
                    const embedding = await generateEmbedding(chunk.text);

                    if (!Array.isArray(embedding) || embedding.length !== 768) {
                        throw new Error(
                            `Invalid embedding dimensions for chunk ${start + batchIndex + 1}`
                        );
                    }

                    return {
                        chunkNumber: start + batchIndex + 1,
                        pageNumber: chunk.pageNumber,
                        text: chunk.text,
                        embedding
                    };
                })
            );

            embeddedChunks.push(...batchResults);

            console.log(
                `Completed: ${embeddedChunks.length}/${chunks.length}`
            );
        }

        // Save PDF and embeddings in MongoDB Atlas
        const savedDocument = await PdfDocument.create({
            filename: req.file.originalname,
            totalPages: result.totalPages,
            chunks: embeddedChunks
        });

        return res.status(201).json({
            success: true,
            message: 'PDF uploaded, processed, embedded and saved successfully',
            documentId: savedDocument._id,
            filename: savedDocument.filename,
            totalPages: savedDocument.totalPages,
            totalChunks: savedDocument.chunks.length,
            embeddedChunks: embeddedChunks.length
        });

    } catch (error) {
        console.error('PDF processing error:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to process PDF and generate embeddings',
            error: error.message
        });
    }
};

module.exports = { uploadAndExtractPdf };
