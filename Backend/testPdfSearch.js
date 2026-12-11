require('dotenv').config({ quiet: true });

const connectDB = require('./config/db');
const mongoose = require('mongoose');
const findRelevantChunks = require('./services/pdfQuestionService');

const testQuestions = [
    'What is the purpose of the SECE Winter Internship?',
    'Explain the Smart Bus Automation and Tracking System.'
];

const runTests = async () => {
    try {
        await connectDB();

        for (const question of testQuestions) {
            console.log('\n====================================');
            console.log('QUESTION:', question);
            console.log('====================================');

            const results = await findRelevantChunks(question);

            if (results.length === 0) {
                console.log('No relevant chunks found.');
                continue;
            }

            results.forEach((result, index) => {
                console.log(`\nResult ${index + 1}`);
                console.log('PDF:', result.filename);
                console.log('Page:', result.pageNumber);
                console.log('Score:', result.score.toFixed(4));
                console.log('Text:', result.text.substring(0, 250));
            });
        }
    } catch (error) {
        console.error('TEST FAILED:', error.message);
    } finally {
        await mongoose.disconnect();
    }
};

runTests();
