const PdfDocument = require('../models/PdfDocument');
const generateEmbedding = require('./embeddingService');

// Calculate cosine similarity
const cosineSimilarity = (vectorA, vectorB) => {
    if (
        !Array.isArray(vectorA) ||
        !Array.isArray(vectorB) ||
        vectorA.length !== vectorB.length ||
        vectorA.length === 0
    ) {
        return -1;
    }

    let dotProduct = 0;
    let magnitudeA = 0;
    let magnitudeB = 0;

    for (let i = 0; i < vectorA.length; i++) {
        dotProduct += vectorA[i] * vectorB[i];
        magnitudeA += vectorA[i] * vectorA[i];
        magnitudeB += vectorB[i] * vectorB[i];
    }

    const denominator = Math.sqrt(magnitudeA) * Math.sqrt(magnitudeB);

    if (denominator === 0) return -1;

    return dotProduct / denominator;
};

const findRelevantChunks = async (question) => {
    try {
        const questionEmbedding = await generateEmbedding(question);

        if (
            !Array.isArray(questionEmbedding) ||
            questionEmbedding.length !== 768
        ) {
            throw new Error('Question embedding must contain 768 dimensions');
        }

        const documents = await PdfDocument.find({})
            .select('filename chunks')
            .lean();

        const uniqueResults = new Map();

        documents.forEach(document => {
            document.chunks.forEach(chunk => {
                const text = (chunk.text || '').trim();

                // Skip invalid or very short chunks
                if (text.length < 80) return;

                // Skip page-footer-only content
                if (
                    /^(?:[-–—\s]*\d{4}\s+)?Sri Eshwar College of Engineering\s*\|.*Page\s+\d+\s+of\s+\d+$/i.test(
                        text
                    )
                ) {
                    return;
                }

                // Skip chunks without valid embeddings
                if (
                    !Array.isArray(chunk.embedding) ||
                    chunk.embedding.length !== 768
                ) {
                    return;
                }

                const score = cosineSimilarity(
                    questionEmbedding,
                    chunk.embedding
                );

                if (score < 0) return;

                const normalizedText = text
                    .replace(/\s+/g, ' ')
                    .toLowerCase();

                const uniqueKey = [
                    document.filename,
                    chunk.pageNumber,
                    normalizedText
                ].join('|');

                const result = {
                    filename: document.filename,
                    pageNumber: chunk.pageNumber,
                    text,
                    score
                };

                if (
                    !uniqueResults.has(uniqueKey) ||
                    score > uniqueResults.get(uniqueKey).score
                ) {
                    uniqueResults.set(uniqueKey, result);
                }
            });
        });

        // Sort by similarity score
        const sortedResults = Array.from(uniqueResults.values())
            .sort((a, b) => b.score - a.score);

        // Maximum two chunks from the same PDF page
        const pageCounts = new Map();
        const finalResults = [];

        for (const result of sortedResults) {
            const pageKey = `${result.filename}|${result.pageNumber}`;
            const count = pageCounts.get(pageKey) || 0;

            if (count >= 2) continue;

            finalResults.push(result);
            pageCounts.set(pageKey, count + 1);

            if (finalResults.length >= 5) break;
        }

        return finalResults;

    } catch (error) {
        console.error('PDF vector search error:', error.message);
        throw error;
    }
};

module.exports = findRelevantChunks;
