import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Client } from 'pg';

const app = express();
const port = 8080;

const client = new Client({
  user: 'postgres',
  password: 'secretybippidy',
  host: 'localhost',
  port: 5432,
  database: 'tasking-users',
})

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const frontendPath = path.resolve(__dirname, '../frontend');

await client.connect();

app.use(express.static(frontendPath));

app.put('/api/users', (req, res) => {
  
});

app.get('/{*splat}', (_, res) => {
  res.sendFile(path.join(frontendPath, 'index.html'));
});

app.listen(port, () => {
  console.log('Server running on port 8080');
});