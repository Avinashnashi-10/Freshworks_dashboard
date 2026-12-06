-- Normalized Company Intelligence Database Schema (PostgreSQL / MySQL / SQLite)
CREATE TABLE IF NOT EXISTS companies (
  cik VARCHAR(20) PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  ticker VARCHAR(16),
  exchange VARCHAR(32),
  founded_year INT,
  headquarters VARCHAR(150),
  industry VARCHAR(150),
  employees_approx INT,
  website VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS executives (
  id VARCHAR(64) PRIMARY KEY,
  company_cik VARCHAR(20) REFERENCES companies(cik),
  name VARCHAR(150) NOT NULL,
  designation VARCHAR(150) NOT NULL,
  role_category VARCHAR(64),
  tier INT,
  location VARCHAR(120),
  tenure_start VARCHAR(64),
  linkedin_url VARCHAR(255),
  official_bio_url VARCHAR(255),
  status VARCHAR(20)
);

CREATE TABLE IF NOT EXISTS locations (
  id VARCHAR(64) PRIMARY KEY,
  company_cik VARCHAR(20) REFERENCES companies(cik),
  city VARCHAR(100) NOT NULL,
  region VARCHAR(64) NOT NULL,
  office_type VARCHAR(100),
  address VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS network_entities (
  id SERIAL PRIMARY KEY,
  company_cik VARCHAR(20) REFERENCES companies(cik),
  name VARCHAR(150) NOT NULL,
  category VARCHAR(40) NOT NULL,
  region VARCHAR(64),
  detail TEXT
);
