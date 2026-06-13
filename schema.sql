CREATE DATABASE IF NOT EXISTS github_analyzer_db;

USE github_analyzer_db;

CREATE TABLE IF NOT EXISTS github_profiles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) UNIQUE NOT NULL,
    name VARCHAR(100),
    bio TEXT,
    public_repos INT,
    followers INT,
    following INT,
    location VARCHAR(100),
    blog VARCHAR(255),
    stored_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
