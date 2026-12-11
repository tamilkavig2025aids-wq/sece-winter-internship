require('dotenv').config({ quiet: true });

const connectDB = require('./config/db');
const mongoose = require('mongoose');
const PdfDocument = require('./models/PdfDocument');

(async () => {
    try {
        await connectDB();

        const docs = await PdfDocument.find({
            filename: 'SECE_Winter_Internship_Master_Plan_2026-27.pdf'
        }).select('filename chunks').lean();

        const pages = new Map();

        for (const doc of docs) {
            for (const chunk of doc.chunks) {
                const page = chunk.pageNumber;

                if (!pages.has(page)) pages.set(page, new Set());

                pages.get(page).add(chunk.text.trim());
            }
        }

        for (const [page, texts] of [...pages.entries()].sort((a, b) => a[0] - b[0])) {
            console.log('\n========== PAGE', page, '==========');

            for (const text of texts) {
                console.log(text);
            }
        }

        console.log('\nTotal pages inspected:', pages.size);

    } catch (error) {
        console.error(error.message);
    } finally {
        await mongoose.disconnect();
    }
})();
