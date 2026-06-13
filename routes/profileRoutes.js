import express from 'express';
import { analyzeProfile, getAllProfiles, getProfileByUsername } from '../controllers/profileController.js';

const router = express.Router();

// Route to fetch and analyze a new profile
router.post('/:username', analyzeProfile);

// Route to get all analyzed profiles from DB
router.get('/', getAllProfiles);

// Route to get a specific profile from DB
router.get('/:username', getProfileByUsername);

export default router;
