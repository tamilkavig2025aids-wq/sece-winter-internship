
const generateEmbedding = async (text) => {
    try {
        if (!text || !text.trim()) {
            throw new Error('Text cannot be empty');
        }

        const response = await fetch(
            'http://localhost:11434/api/embeddings',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    model: 'nomic-embed-text',
                    prompt: text
                })
            }
        );

        if (!response.ok) {
            const errorData = await response.text();
            throw new Error(errorData);
        }

        const data = await response.json();

        if (!data.embedding || !Array.isArray(data.embedding)) {
            throw new Error('Invalid embedding response from Ollama');
        }

        return data.embedding;

    } catch (error) {
        console.error('Ollama embedding error:', error.message);
        throw error;
    }
};

module.exports = generateEmbedding;
