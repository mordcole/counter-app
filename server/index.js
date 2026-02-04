const express = require('express');
const cors = require('cors');
const { Client } = require('pg');

const app = express();
app.use(cors()); // Allow the Frontend to talk to us
app.use(express.json());

// 1. Database Connection
// NOTE: This connects to your LOCAL Mac database.
// If you haven't created this user/db locally yet, this will fail.
const client = new Client({
  connectionString: 'postgres://counter_user:secret123@localhost:5432/counter_db'
});

client.connect();

// 2. The Routes
app.get('/count', async (req, res) => {
  try {
    const result = await client.query('SELECT value FROM counts WHERE id=1');
    if (result.rows.length === 0) {
      res.json({ value: 0 }); // Default if empty
    } else {
      res.json(result.rows[0]);
    }
  } catch (err) {
    console.error(err);
    res.status(500).send('Database Error');
  }
});

app.post('/increment', async (req, res) => {
  try {
    const result = await client.query(
      'UPDATE counts SET value = value + 1 WHERE id=1 RETURNING value'
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send('Database Error');
  }
});

app.listen(3001, () => {
  console.log('Server running on port 3001');
});
