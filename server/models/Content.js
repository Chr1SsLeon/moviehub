import mongoose from 'mongoose';

const contentSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'El titulo es obligatorio.'],
            trim: true,
            maxlength: 120,
        },
        type: {
            type: String,
            enum: ['Película', 'Serie'],
            required: [true, 'El tipo es obligatorio.'],
        },
        genre: {
            type: String,
            required: [true, 'El genero es obligatorio.'],
            trim: true,
        },
        year: {
            type: String,
            required: [true, 'El anio es obligatorio.'],
            trim: true,
        },
        rating: {
            type: Number,
            required: [true, 'La calificacion es obligatoria.'],
            min: 0,
            max: 10,
        },
        synopsis: {
            type: String,
            required: [true, 'La sinopsis es obligatoria.'],
            trim: true,
            maxlength: 700,
        },
        imageUrl: {
            type: String,
            required: [true, 'La URL de imagen es obligatoria.'],
            trim: true,
        },
        isTop10: {
            type: Boolean,
            default: false,
        },
        rank: {
            type: Number,
            min: 1,
            max: 10,
            default: null,
        },
    },
    {
        timestamps: true,
        versionKey: false,
    },
);

const Content = mongoose.model('Content', contentSchema);

export default Content;
