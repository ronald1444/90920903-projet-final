require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const connectDB = require('./config/database');
const errorHandler = require('./middlewares/errorHandler');
const rateLimit = require('./middlewares/rateLimit');
const lineRoutes = require('./routes/line.routes');
const incidentRoutes = require('./routes/incident.routes');
const alertRoutes = require('./routes/alert.routes');
const authRoutes = require('./routes/auth.routes');
const userRoutes = require('./routes/user.routes');
const postRoutes = require('./routes/post.routes');


const app = express();

// Connexion DB
connectDB();

// Middlewares globaux
app.use(helmet());
app.use(cors({ origin: '*' }));
app.use(express.json());
app.use(rateLimit);

// Routes
app.use('/api/posts', postRoutes);
app.use('/api/lines', lineRoutes);
app.use('/api/incidents', incidentRoutes);
app.use('/api/alerts', alertRoutes);
app.use('/api/users', userRoutes);
app.use('/api/auth', authRoutes);


// Gestion d’erreurs
app.use(errorHandler);

module.exports = app;




