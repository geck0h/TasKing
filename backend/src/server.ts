import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import tasksRouter from '../api/tasksRouter';
import usersRouter from '../api/userStatsRouter';

const app = express();
const port = 8080;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const frontendPath = path.resolve(__dirname, '../frontend');

app.use(express.json());
app.use('/api/tasks', tasksRouter);
app.use('/api/users', usersRouter);
app.use(express.static(frontendPath));

app.get('/{*splat}', (_, res) => {
  res.sendFile(path.join(frontendPath, 'index.html'));
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});