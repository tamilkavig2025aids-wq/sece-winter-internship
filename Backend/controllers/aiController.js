const openrouter = require('../config/openrouter')

const askAi = async (req, res) => {
    try {
        console.log(req.body);

        const { prompt } = req.body;

        if (typeof prompt !== 'string' || !prompt.trim()) {
            return res.status(400).json({ message: "prompt is required" });
        }

        if (prompt.length > 2000) {
            return res.status(400).json({ message: "prompt is too long" });
        }

        const response = await openrouter.chat.completions.create({
            model: 'nvidia/nemotron-3-ultra-550b-a55b:free',
            messages: [
                {
                    role: 'user',
                    content: prompt.trim()
                }
            ],
            max_tokens: 1000
        });

        const answer = response.choices[0].message.content;

        return res.status(200).json({ answer });

    } catch (error) {
        console.error("AI Error:", error);
        return res.status(500).json({
            message: error.message
        });
    }
};

module.exports = { askAi };