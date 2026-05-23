const express = require('express');
const mongoose = require('mongoose');
const authRoutes = require('./routes/authRoutes');
const cookieParser = require('cookie-parser');
const { requireAuth, checkUser } = require('./middleware/authMiddleware');

const app = express();

// Middleware
app.use(express.static('public'));
app.use(express.json());
app.use(cookieParser());

// View engine
app.set('view engine', 'ejs');

// Database connection
const dbURI = 'mongodb://leo:LeanderA@ac-6azch4m-shard-00-00.fszvyvm.mongodb.net:27017,ac-6azch4m-shard-00-01.fszvyvm.mongodb.net:27017,ac-6azch4m-shard-00-02.fszvyvm.mongodb.net:27017/?ssl=true&replicaSet=atlas-kizt5n-shard-0&authSource=admin&appName=Cluster0';

mongoose.connect(dbURI)
  .then(() => {
    app.listen(3000);
  })
  .catch((err) => console.error('MongoDB connection error:', err));

// Routes
app.get('*', checkUser);
app.get('/', (req, res) => res.render('home'));
app.get('/smoothies', requireAuth, (req, res) => res.render('smoothies'));
app.use(authRoutes);

