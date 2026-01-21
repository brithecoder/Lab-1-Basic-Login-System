import { Router } from 'express';
import User from '../Models/User.js';
import jwt from 'jsonwebtoken';

const router = Router();

// TEST ROUTE - Put this at the VERY TOP of the file
router.get('/test-connection', (req, res) => {
    res.send("If you see this, the file is connected!");
});

// POST /api/users/register
router.post('/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // 1. Check if a user with the given email already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User with this email already exists.' });
    }

    // 2. Create the user document
    // The pre-save hook in models/User.js handles hashing the password automatically!
    const newUser = await User.create({
      username,
      email,
      password
    });

    // 3. Convert to object to remove password from the response
    const userResponse = newUser.toObject();
    delete userResponse.password;

    // 4. Respond with 201 Success
    res.status(201).json({
      message: 'User registered successfully!',
      user: userResponse
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});


router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
      console.log("Login attempt for:", email);
    // 1. Find user by email
    const user = await User.findOne({ email });
    
    // 2. If no user found, return 400 with generic message
    if (!user) {
      return res.status(400).json({ message: 'Incorrect email or password.' });
    }

    // 3. Compare passwords using the instance method from your User model
    const validPassword = await user.isCorrectPassword(password);
    
    // 4. If password doesn't match, return 400 with generic message
    if (!validPassword) {
      return res.status(400).json({ message: 'Incorrect email or password.' });
    }

    // 5. Create JWT (Payload: _id and username)
    // This token is signed using your secret key from the .env file
    const token = jwt.sign(
      { _id: user._id, username: user.username },
      process.env.JWT_SECRET || 'fallback_secret_for_testing',
      { expiresIn: '2h' }
    );

    // 6. Respond with token and user data (excluding password)
    res.status(200).json({
      token,
      user: {
        _id: user._id,
        username: user.username,
        email: user.email
      }
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});




export default router;