# GitHub Profile Analyzer API

A Node.js backend service that fetches GitHub user profile data and stores insights in a MySQL database.

## Prerequisites
- Node.js installed
- MySQL Server running

## Setup Instructions

1. **Database Setup**
   - Open your MySQL terminal or workbench.
   - Run the contents of `schema.sql` to create the database and table.
   - Or run: `mysql -u root -p < schema.sql`

2. **Environment Configuration**
   - Open the `.env` file.
   - Update `DB_USER` and `DB_PASSWORD` with your MySQL credentials.
   - (Optional) Add a `GITHUB_TOKEN` if you hit rate limits.

3. **Install Dependencies**
   ```bash
   npm install
   ```

4. **Run the Application**
   - For production: `npm start`
   - For development: `npm run dev`

## API Endpoints

### 1. Analyze and Store Profile
- **Endpoint:** `POST /api/profiles/:username`
- **Description:** Fetches data from GitHub and saves/updates it in MySQL.
- **Example:** `http://localhost:5000/api/profiles/octocat`

### 2. Get All Profiles
- **Endpoint:** `GET /api/profiles`
- **Description:** Returns a list of all analyzed profiles stored in the database.

### 3. Get Single Profile
- **Endpoint:** `GET /api/profiles/:username`
- **Description:** Fetches a specific profile's stored data from the database.

## Tech Stack
- Node.js
- Express.js
- MySQL
- Axios (for GitHub API)
