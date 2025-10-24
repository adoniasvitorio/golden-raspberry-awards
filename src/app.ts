import express, { Request, Response, NextFunction } from 'express';

import { initDb } from './db/database';
import { seedDatabase } from './db/seeds';
import { notFoundMiddleware } from './middleware';

import routes from './routes';

const app = express();

(async () => {
    await initDb();
    await seedDatabase();
})();

app.use(express.json());
app.use('/api', routes);
app.use(notFoundMiddleware);
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    console.error(err.stack);
    res.status(500).json({ message: 'Internal Server Error' });
});

export default app;