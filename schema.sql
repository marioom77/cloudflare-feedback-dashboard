CREATE TABLE IF NOT EXISTS feedback (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  text TEXT NOT NULL,
  source TEXT NOT NULL,
  theme TEXT NOT NULL,
  urgency TEXT NOT NULL,
  sentiment TEXT,
  sentiment_score REAL,
  created_at TEXT NOT NULL
);
