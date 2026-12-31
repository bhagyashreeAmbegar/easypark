import { app } from './app.js';
import { connectDB } from './config/db.js';
if (!process.env.JWT_SECRET) throw new Error('JWT_SECRET is missing in .env');
await connectDB(process.env.MONGO_URI);
const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`API on http://localhost:${port}`));
