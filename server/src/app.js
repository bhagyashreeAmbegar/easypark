import express from 'express';
import { router } from './routes/index.js';
import { errorHandler } from './middleware/error.js';
export const app = express();
app.use(express.json({ limit: '10kb' }));
app.use('/api', router);
app.use((req, res) => res.status(404).json({ message: 'Not found' }));
app.use(errorHandler);
