
const findRelevantChunks = require('../services/pdfQuestionService');
const openrouter = require('../config/openrouter');

const askPdfQuestion = async (req, res) => {
    try {
        const { question } = req.body;

        if (!question || !question.trim()) {
            return res.status(400).json({
                success: false,
                message: 'Please enter a question'
            });
        }

        // Find relevant PDF content
        const relevantChunks = await findRelevantChunks(question);

        if (relevantChunks.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'No relevant information found in uploaded PDFs'
            });
        }

        const context = relevantChunks.map((chunk) =>
            `Page ${chunk.pageNumber}:\n${chunk.text}`
        ).join('\n\n');

        // Generate answer using OpenRouter
        const response = await openrouter.chat.completions.create({
            model: process.env.ROUTER_MODEL ||
                'nvidia/nemotron-3-ultra-550b-a55b:free',
            messages: [
                {
                    role: 'system',
                    content: `Answer questions using only the provided PDF context.
If the answer is not available in the context, say so.
Mention page numbers whenever possible.`
                },
                {
                    role: 'user',
                    content: `PDF CONTEXT:\n${context}\n\nQUESTION:\n${question}`
                }
            ]
        });

        return res.status(200).json({
            success: true,
            question,
            answer: response.choices[0].message.content,
            sources: relevantChunks.map(chunk => ({
                filename: chunk.filename,
                pageNumber: chunk.pageNumber
            }))
        });

    } catch (error) {
        console.error('PDF question error:', error.message);

        return res.status(500).json({
            success: false,
            message: 'Failed to answer PDF question'
        });
    }
};

module.exports = { askPdfQuestion };
