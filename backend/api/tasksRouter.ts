import express from 'express';
import pool from '../src/db';

const router = express.Router();

router.get('/', async (_, res) => {
  try {
    const data = await pool.query('SELECT * FROM tasks');
    res.json(data.rows);
  } catch (error) {
      res.status(500).json({
        error: 'Could not fetch tasks'
      });
  }
});

export default router;