import mongoose from 'mongoose';

const recommendationRequestSchema = new mongoose.Schema(
    {
        format: {
            type: String,
            enum: ['Película', 'Serie'],
            required: [true, 'El formato es obligatorio.'],
        },
        genre: {
            type: String,
            required: [true, 'El genero es obligatorio.'],
            trim: true,
        },
        mood: {
            type: String,
            required: [true, 'El mood es obligatorio.'],
            trim: true,
        },
        suggestedTitle: {
            type: String,
            trim: true,
            default: '',
        },
        notes: {
            type: String,
            trim: true,
            maxlength: 500,
            default: '',
        },
    },
    {
        timestamps: true,
        versionKey: false,
    },
);

const RecommendationRequest = mongoose.model('RecommendationRequest', recommendationRequestSchema);

export default RecommendationRequest;
