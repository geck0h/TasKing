import express from 'express';
import pool from '../src/db';

const router = express.Router();

router.get('/', async (_req, res) => {
  try {
    const data = await pool.query(
      `SELECT * FROM users;`  
    );  
    
    res.json(data.rows[0]);
  } catch (error) {
    console.log(error);
  }
});

export default router;