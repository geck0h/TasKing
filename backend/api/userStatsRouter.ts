import express from 'express';
import pool from '../src/db';

const router = express.Router();

router.get('/', async (_req, res) => {
  try {
    const data = await pool.query(
      `SELECT * FROM user_stats;`  
    );  
    
    res.json(data.rows[0]);
  } catch (error) {
    res.json({ error: error });
  }
});

export default router;