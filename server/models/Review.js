import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema(
    {
        content: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Content',
            required: [true, 'El contenido relacionado es obligatorio.'],
        },
        author: {
            type: String,
            required: [true, 'El autor es obligatorio.'],
            trim: true,
            maxlength: 80,
        },
        score: {
            type: Number,
            required: [true, 'La puntuacion es obligatoria.'],
            min: 0,
            max: 10,
        },
        comment: {
            type: String,
            required: [true, 'El comentario es obligatorio.'],
            trim: true,
            maxlength: 600,
        },
    },
    {
        timestamps: true,
        versionKey: false,
    },
);

const Review = mongoose.model('Review', reviewSchema);

export default Review;
