import { Pool } from 'pg';

const pool = new Pool({
  user: 'postgres',
  host: 'database',
  database: process.env.POSTGRES_DB,
  password: process.env.POSTGRES_PASSWORD,
  port: 5432,
});

export default pool;

