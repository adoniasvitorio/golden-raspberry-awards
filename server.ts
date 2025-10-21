import express, { Request, Response, NextFunction } from 'express';

// import routes from './routes';
// import { errorHandler } from './middlewares/errorHandler';

const app = express();
const PORT = process.env.PORT ? Number(process.env.PORT) : 3000;

app.use(express.json());
// app.use('/api', routes);
// app.use(errorHandler);

// basic error handling middleware
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    console.error(err.stack);
    res.status(500).json({ message: 'Internal Server Error' });
});

(async function startServer() {
    try {
        app.listen(PORT, () => {
            console.log(`Server listening at http://localhost:${PORT}/api`);
        });
    } catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
})();
