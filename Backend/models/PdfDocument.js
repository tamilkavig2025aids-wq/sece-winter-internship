const mongoose = require('mongoose');

const pdfChunkSchema = new mongoose.Schema({
    chunkNumber: {
        type: Number,
        required: true
    },
    pageNumber: {
        type: Number,
        required: true
    },
    text: {
        type: String,
        required: true
    },
    embedding: {
        type: [Number],
        default: undefined
    }
});

const pdfDocumentSchema = new mongoose.Schema(
    {
        filename: {
            type: String,
            required: true
        },
        uploadedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            default: null
        },
        totalPages: {
            type: Number,
            required: true
        },
        chunks: [pdfChunkSchema]
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model('PdfDocument', pdfDocumentSchema);
