const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const session = require('express-session');
const passport = require('passport');
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./swagger.json');
require('dotenv').config();

require('./config/passport');

const gameRoutes = require('./routes/games');
const developerRoutes = require('./routes/developers');
const authRoutes = require('./routes/auth');

const app = express();
const port = process.env.PORT || 8080;

app.set('trust proxy', 1);

app.use(
  cors({
    origin: true,
    credentials: true
  })
);

app.use(express.json());

app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: process.env.NODE_ENV === 'production',
      httpOnly: true,
      sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
      maxAge: 24 * 60 * 60 * 1000
    }
  })
);

app.use(passport.initialize());
app.use(passport.session());

app.get('/', (req, res) => {
  res.send('Game Library API');
});

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use('/auth', authRoutes);
app.use('/games', gameRoutes);
app.use('/developers', developerRoutes);

app.use((req, res) => {
  res.status(404).json({
    message: 'Route not found'
  });
});

const startServer = async () => {
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error('MONGODB_URI is not configured');
    }

    if (!process.env.SESSION_SECRET) {
      throw new Error('SESSION_SECRET is not configured');
    }

    await mongoose.connect(process.env.MONGODB_URI, {
      dbName: 'game_library'
    });

    console.log('Connected to the game_library MongoDB database');

    app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  } catch (error) {
    console.error('Server startup failed:', error.message);
    process.exit(1);
  }
};

startServer();