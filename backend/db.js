import mongoose from 'mongoose';

const DB_URI = 'mongodb+srv://Nandhini:Nandy12345@cluster0.k0rxfpt.mongodb.net/NMDatabase?retryWrites=true&w=majority&appName=Cluster0'
const connectToDb = async () => {
  try {
    await mongoose.connect(DB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('Connected to MongoDB Atlas');
  } catch (err) {
    console.error('Error connecting to MongoDB Atlas:', err);
  }
};

export default connectToDb;
