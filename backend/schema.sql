# Database Schema

This document describes the database schema for the Competitive Programming Academy.

## Users Table
```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    current_rating INTEGER DEFAULT 800,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Problems Table
```sql
CREATE TABLE problems (
    id SERIAL PRIMARY KEY,
    codeforces_id VARCHAR(20) UNIQUE,
    title VARCHAR(200) NOT NULL,
    rating INTEGER NOT NULL,
    category VARCHAR(50),
    difficulty_level VARCHAR(20),
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Videos Table
```sql
CREATE TABLE videos (
    id SERIAL PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    url VARCHAR(500) NOT NULL,
    topic VARCHAR(50),
    difficulty_level VARCHAR(20),
    duration INTEGER, -- in seconds
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## User Progress Table
```sql
CREATE TABLE user_progress (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id),
    problem_id INTEGER REFERENCES problems(id),
    status VARCHAR(20), -- 'solved', 'attempted', 'unsolved'
    attempts INTEGER DEFAULT 0,
    solved_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Video Progress Table
```sql
CREATE TABLE video_progress (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id),
    video_id INTEGER REFERENCES videos(id),
    watched BOOLEAN DEFAULT FALSE,
    watch_time INTEGER, -- seconds watched
    completed BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Categories Table
```sql
CREATE TABLE categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) UNIQUE NOT NULL,
    description TEXT
);
```

## Problem Categories Junction Table
```sql
CREATE TABLE problem_categories (
    problem_id INTEGER REFERENCES problems(id),
    category_id INTEGER REFERENCES categories(id),
    PRIMARY KEY (problem_id, category_id)
);
```

## Video Categories Junction Table
```sql
CREATE TABLE video_categories (
    video_id INTEGER REFERENCES videos(id),
    category_id INTEGER REFERENCES categories(id),
    PRIMARY KEY (video_id, category_id)
);
```