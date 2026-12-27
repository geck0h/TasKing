import express from 'express';
import pool from '../src/db';
import cron from 'node-cron';

const router = express.Router();

router.use(express.json());

cron.schedule('0 0 * * 0', async () => {
  await pool.query(
    `UPDATE user_stats
     SET lifetime_tasks_completed = lifetime_tasks_completed + (
      SELECT COUNT(is_checked) FROM tasks
      WHERE is_checked = TRUE
      AND user_id = 1
    );`
  );

  await pool.query(
    `UPDATE tasks
     SET is_checked = FALSE
     WHERE user_id = 1;`
  );  
});

router.get('/', async (_, res) => {
  try {
    const data = await pool.query('SELECT * FROM tasks');
    res.json(data.rows);
  } catch (error) {
    res.status(500).json({
      error: 'Database error'
    });
  }
});

router.patch('/', async (req, res) => {
  const { name, is_checked, day } = req.body;

  try {
    const result = await pool.query(
      `UPDATE tasks
       SET is_checked = $1
       WHERE name = $2 AND day = $3
       RETURNING *`,
      [is_checked, name, day]
    );

    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({
     error: 'Database error' 
    });
  }
});

router.put('/', async (req, res) => {
  const { name, is_checked, day } = req.body;
  
  try {
    const result = await pool.query(
      `INSERT INTO tasks(name, is_checked, day)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [name, is_checked, day]
    );

    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({
      error: 'Database error'
    });
  }
});

router.delete('/', async (req, res) => {
  const { name, is_checked, day } = req.body;

  try {
    await pool.query(
      `DELETE FROM tasks
       WHERE name = $1
       AND is_checked = $2
       AND day = $3`,
      [name, is_checked, day]
    );

    res.status(200).json({
      message: 'Task deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      error: 'Database error'
    });
  }
});

export default router;