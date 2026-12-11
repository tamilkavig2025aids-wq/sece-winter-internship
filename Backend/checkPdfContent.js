require('dotenv').config({ quiet: true });

const connectDB = require('./config/db');
const mongoose = require('mongoose');
const PdfDocument = require('./models/PdfDocument');

(async () => {
    try {
        await connectDB();

        const docs = await PdfDocument.find({})
            .select('filename chunks')
            .lean();

        const seen = new Set();
        let count = 0;

        for (const doc of docs) {
            for (const chunk of doc.chunks) {
                if (/objective|objectives|goal|goals|aim|purpose|outcome|learning/i.test(chunk.text || '')) {
                    const key = doc.filename + '|' + chunk.pageNumber + '|' + chunk.text.trim();

                    if (!seen.has(key)) {
                        seen.add(key);

                        console.log('\nPDF:', doc.filename);
                        console.log('Page:', chunk.pageNumber);
                        console.log('Text:', chunk.text.substring(0, 700));

                        count++;

                        if (count >= 15) break;
                    }
                }
            }

            if (count >= 15) break;
        }

        console.log('\nMatching chunks:', count);

    } catch (error) {
        console.error(error.message);
    } finally {
        await mongoose.disconnect();
    }
})();
