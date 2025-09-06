import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import bodyParser from 'body-parser';

const DB_URI = 'mongodb+srv://Nandhini:Nandy12345@cluster0.k0rxfpt.mongodb.net/NMDatabase?retryWrites=true&w=majority&appName=Cluster0';

mongoose.connect(DB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => console.log('✅ Connected to MongoDB Atlas'))
  .catch(err => console.error(' MongoDB connection error:', err));

// Schema & model
const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  name: String,
  password: String,
  cart: [
    {
      name: String,
      price: Number,
      quantity: Number,
    }
  ]
});

const User = mongoose.model('User', userSchema);

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

// Routes
app.get('/', (req, res) => {
  res.send('Welcome to the MongoDB backend server!');
});

// Signup
// Signup route
app.post('/signup', async (req, res) => {
  console.log(req.body);  // Log the incoming data to check if cart is passed
  const { email, name, password, cart = [] } = req.body;

  if (!email || !name || !password) {
    return res.status(400).json({ message: 'Please fill out all fields' });
  }

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: 'User already exists' });
    }

    const user = new User({ email, name, password, cart });
    await user.save();

    res.status(200).json({ message: 'Sign up successful!' });
  } catch (err) {
    console.error('Signup error:', err);
    res.status(500).json({ message: 'Signup failed' });
  }
});







app.post('/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Please fill out both email and password' });
  }

  try {
    // Check if user exists by email
    const user = await User.findOne({ email });
    
    if (!user) {
      // If the user does not exist, create a new user with an empty cart
      const newUser = new User({ email, password, cart: [] });
      await newUser.save();
      
      // Respond with success and new user
      return res.status(200).json({ message: 'Login successful, new user created!', user: newUser });
    }

    // If user exists, verify the password
    //if (user.password !== password) {
      //return res.status(401).json({ message: 'Incorrect password' });
    //}

    // If login successful and user has no cart, create a new cart
    if (!user.cart) {
      user.cart = [];
      await user.save();
    }

    // Respond with success and user data (including cart)
    res.status(200).json({ message: 'Login successful!', user });

  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ message: 'Login failed due to a server error' });
  }
});



// Cart update
app.post('/cart', async (req, res) => {
  const { email, cart } = req.body;
  console.log('Received cart:', cart);  // Log cart to verify

  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: 'User not found' });

    // Update user's cart
    user.cart = cart;
    await user.save();

    res.status(200).json({ message: 'Cart updated successfully' });
  } catch (err) {
    console.error('Cart error:', err);
    res.status(500).json({ message: 'Cart update failed' });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
