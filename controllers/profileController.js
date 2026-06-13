import axios from 'axios';
import { db } from '../config/db.js';

// Function to fetch from GitHub and store in DB
export const analyzeProfile = async (req, res) => {
    const { username } = req.params;

    try {
        // 1. Fetch data from GitHub API
        const headers = { 'User-Agent': 'node.js-app' };
        if (process.env.GITHUB_TOKEN) {
            headers['Authorization'] = `token ${process.env.GITHUB_TOKEN}`;
        }

        const githubResponse = await axios.get(`https://api.github.com/users/${username}`, { headers });

        const data = githubResponse.data;

        // 2. Extract useful insights
        const profileData = {
            username: data.login,
            name: data.name || 'N/A',
            bio: data.bio || 'No bio provided',
            public_repos: data.public_repositories || data.public_repos, // Handle different keys if any
            followers: data.followers,
            following: data.following,
            location: data.location || 'Unknown',
            blog: data.blog || 'N/A'
        };

        // Standardize key name if axios/github uses public_repos
        if (data.public_repos !== undefined) profileData.public_repos = data.public_repos;

        // 3. Save or update in MySQL
        const query = `
            INSERT INTO github_profiles (username, name, bio, public_repos, followers, following, location, blog)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            ON DUPLICATE KEY UPDATE 
            name = VALUES(name),
            bio = VALUES(bio),
            public_repos = VALUES(public_repos),
            followers = VALUES(followers),
            following = VALUES(following),
            location = VALUES(location),
            blog = VALUES(blog)
        `;

        const values = [
            profileData.username,
            profileData.name,
            profileData.bio,
            profileData.public_repos,
            profileData.followers,
            profileData.following,
            profileData.location,
            profileData.blog
        ];

        await db.execute(query, values);

        res.status(200).json({
            message: 'Profile analyzed and stored successfully',
            data: profileData
        });

    } catch (error) {
        console.error(error.message);
        if (error.response && error.response.status === 404) {
            return res.status(404).json({ message: 'GitHub user not found' });
        }
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// Function to get all analyzed profiles
export const getAllProfiles = async (req, res) => {
    try {
        const [rows] = await db.execute('SELECT * FROM github_profiles ORDER BY stored_at DESC');
        res.status(200).json(rows);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching profiles', error: error.message });
    }
};

// Function to get a single profile from DB
export const getProfileByUsername = async (req, res) => {
    const { username } = req.params;
    try {
        const [rows] = await db.execute('SELECT * FROM github_profiles WHERE username = ?', [username]);
        
        if (rows.length === 0) {
            return res.status(404).json({ message: 'Profile not found in database' });
        }

        res.status(200).json(rows[0]);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching profile', error: error.message });
    }
};
