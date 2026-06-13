import express from 'express';
import dotenv from 'dotenv';
import profileRoutes from './routes/profileRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());

// Routes
app.use('/api/profiles', profileRoutes);

// Root endpoint
app.get('/', (req, res) => {
    res.send('GitHub Profile Analyzer API is Running...');
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
