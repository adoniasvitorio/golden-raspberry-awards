import { Request, Response, NextFunction } from 'express';

import * as service from './services';

export async function getMovies(req: Request, res: Response, next: NextFunction) {
    try {
        const incomingMessage = await service.listAllMovies();
        res.status(200).json(incomingMessage);
    } catch (error) {
        next(error);
    }
}

export async function getWinners(req: Request, res: Response, next: NextFunction) {
    try {
        const incomingMessage = await service.listWinnerMovies();
        res.status(200).json(incomingMessage);
    } catch (error) {
        next(error);
    }
}