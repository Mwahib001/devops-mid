import 'dotenv/config';
import express from 'express';
import bodyParser from 'body-parser';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import sql from './db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = 3001;

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Initialize database
let dbAvailable = false;
async function initDB() {
  try {
    await sql`
      CREATE TABLE IF NOT EXISTS calculations (
        id SERIAL PRIMARY KEY,
        operation TEXT NOT NULL,
        result NUMERIC NOT NULL,
        timestamp TIMESTAMP DEFAULT NOW()
      )
    `;
    dbAvailable = true;
    console.log('Database connected and table created.');
  } catch (error) {
    console.error('Database connection failed:', error.message);
    console.log('Server will start with in-memory storage. Calculations will not be persisted.');
  }
}
initDB();

// In-memory fallback
let calculationHistory = [];
let nextId = 1;

// Routes for serving HTML pages
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/calculator', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'calculator.html'));
});

app.get('/history', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'history.html'));
});

app.get('/about', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'about.html'));
});

// API Routes - CRUD Operations

// CREATE - Add new calculation to history
app.post('/api/calculations', async (req, res) => {
  const { operation, result } = req.body;
  
  if (!operation || result === undefined) {
    return res.status(400).json({ error: 'Operation and result are required' });
  }

  if (dbAvailable) {
    try {
      const [newCalculation] = await sql`
        INSERT INTO calculations (operation, result) VALUES (${operation}, ${result}) RETURNING *
      `;
      res.status(201).json(newCalculation);
    } catch (error) {
      console.error('Error saving calculation:', error);
      res.status(500).json({ error: 'Failed to save calculation' });
    }
  } else {
    const newCalculation = {
      id: nextId++,
      operation,
      result: parseFloat(result),
      timestamp: new Date().toISOString()
    };
    calculationHistory.push(newCalculation);
    res.status(201).json(newCalculation);
  }
});

// READ - Get all calculations
app.get('/api/calculations', async (req, res) => {
  if (dbAvailable) {
    try {
      const calculations = await sql`SELECT * FROM calculations ORDER BY timestamp DESC`;
      res.json(calculations);
    } catch (error) {
      console.error('Error fetching calculations:', error);
      res.status(500).json({ error: 'Failed to fetch calculations' });
    }
  } else {
    res.json(calculationHistory);
  }
});

// READ - Get single calculation by ID
app.get('/api/calculations/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  
  if (dbAvailable) {
    try {
      const [calculation] = await sql`SELECT * FROM calculations WHERE id = ${id}`;
      
      if (!calculation) {
        return res.status(404).json({ error: 'Calculation not found' });
      }
      
      res.json(calculation);
    } catch (error) {
      console.error('Error fetching calculation:', error);
      res.status(500).json({ error: 'Failed to fetch calculation' });
    }
  } else {
    const calculation = calculationHistory.find(calc => calc.id === id);
    
    if (!calculation) {
      return res.status(404).json({ error: 'Calculation not found' });
    }
    
    res.json(calculation);
  }
});

// UPDATE - Update a calculation
app.put('/api/calculations/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  const { operation, result } = req.body;
  
  if (dbAvailable) {
    try {
      const [updated] = await sql`
        UPDATE calculations SET operation = ${operation}, result = ${result}, timestamp = NOW() WHERE id = ${id} RETURNING *
      `;
      
      if (!updated) {
        return res.status(404).json({ error: 'Calculation not found' });
      }

      res.json(updated);
    } catch (error) {
      console.error('Error updating calculation:', error);
      res.status(500).json({ error: 'Failed to update calculation' });
    }
  } else {
    const index = calculationHistory.findIndex(calc => calc.id === id);
    
    if (index === -1) {
      return res.status(404).json({ error: 'Calculation not found' });
    }

    calculationHistory[index] = {
      ...calculationHistory[index],
      operation: operation || calculationHistory[index].operation,
      result: result !== undefined ? parseFloat(result) : calculationHistory[index].result,
      timestamp: new Date().toISOString()
    };

    res.json(calculationHistory[index]);
  }
});

// DELETE - Delete a calculation
app.delete('/api/calculations/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  
  if (dbAvailable) {
    try {
      const [deleted] = await sql`DELETE FROM calculations WHERE id = ${id} RETURNING *`;
      
      if (!deleted) {
        return res.status(404).json({ error: 'Calculation not found' });
      }

      res.json({ message: 'Calculation deleted', calculation: deleted });
    } catch (error) {
      console.error('Error deleting calculation:', error);
      res.status(500).json({ error: 'Failed to delete calculation' });
    }
  } else {
    const index = calculationHistory.findIndex(calc => calc.id === id);
    
    if (index === -1) {
      return res.status(404).json({ error: 'Calculation not found' });
    }

    const deleted = calculationHistory.splice(index, 1);
    res.json({ message: 'Calculation deleted', calculation: deleted[0] });
  }
});

// DELETE - Clear all history
app.delete('/api/calculations', async (req, res) => {
  if (dbAvailable) {
    try {
      await sql`DELETE FROM calculations`;
      res.json({ message: 'All calculations cleared' });
    } catch (error) {
      console.error('Error clearing calculations:', error);
      res.status(500).json({ error: 'Failed to clear calculations' });
    }
  } else {
    calculationHistory = [];
    nextId = 1;
    res.json({ message: 'All calculations cleared' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`Calculator App available at http://localhost:${PORT}/calculator`);
  console.log(`History Page available at http://localhost:${PORT}/history`);
  console.log(`About Page available at http://localhost:${PORT}/about`);
});
