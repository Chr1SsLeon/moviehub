import mongoose from 'mongoose';

const connectDatabase = async () => {
    const uri = process.env.MONGODB_URI;

    if (!uri) {
        console.warn('MONGODB_URI no esta definida. La API iniciara sin conexion a MongoDB.');
        return false;
    }

    const connection = await mongoose.connect(uri);
    console.log(`MongoDB conectado: ${connection.connection.host}`);
    return true;
};

export default connectDatabase;
