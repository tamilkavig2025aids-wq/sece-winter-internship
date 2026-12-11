require('dotenv').config({ quiet: true });
const connectDB = require('./config/db');
const mongoose = require('mongoose');
const PdfDocument = require('./models/PdfDocument');
const generateEmbedding = require('./services/embeddingService');

const backfillEmbeddings = async () => {
    try {
        await connectDB();

        const documents = await PdfDocument.find({});
        let totalProcessed = 0;
        let totalMissing = 0;

        for (const document of documents) {
            console.log('\nPDF:', document.filename);

            let updated = false;

            for (let i = 0; i < document.chunks.length; i++) {
                const chunk = document.chunks[i];

                if (
                    Array.isArray(chunk.embedding) &&
                    chunk.embedding.length === 768
                ) {
                    continue;
                }

                totalMissing++;

                console.log(
                    `Generating embedding ${totalMissing} for ${document.filename}`
                );

                const embedding = await generateEmbedding(chunk.text);

                if (!Array.isArray(embedding) || embedding.length !== 768) {
                    throw new Error('Invalid embedding dimensions');
                }

                chunk.embedding = embedding;
                updated = true;
                totalProcessed++;
            }

            if (updated) {
                await document.save();
                console.log('PDF updated successfully');
            }
        }

        console.log('\n===== BACKFILL COMPLETE =====');
        console.log('New embeddings generated:', totalProcessed);

    } catch (error) {
        console.error('Backfill failed:', error.message);
    } finally {
        await mongoose.disconnect();
    }
};

backfillEmbeddings();
