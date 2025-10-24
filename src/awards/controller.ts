import { Request, Response, NextFunction } from 'express';

import * as service from './services';

export async function getAwards(req: Request, res: Response, next: NextFunction) {
    try {
        const incomingMessage = await service.getAwardIntervals();
        res.status(200).json(incomingMessage);
    } catch (error) {
        next(error);
    }
}