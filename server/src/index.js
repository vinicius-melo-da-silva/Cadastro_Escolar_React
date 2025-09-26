import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import routes from './routes.js';

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => res.json({ ok: true, service: 'escola-api' }));

app.use('/api', routes);

const PORT = Number(process.env.PORT || 4600);
app.listen(PORT, () => console.log(`API on http://localhost:${PORT}`));
