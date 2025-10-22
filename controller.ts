import { Request, Response, NextFunction } from 'express';

export function getHealth(req: Request, res: Response) {
    res.json({ status: 'OK' });
};

export async function getAwards(req: Request, res: Response, next: NextFunction) {
    try {
        const awardsData = {
            min: [
                {
                    producer: "Producer 1",
                    interval: 1,
                    previousWin: 2008,
                    followingWin: 2009
                },
                {
                    producer: "Producer 2",
                    interval: 1,
                    previousWin: 2018,
                    followingWin: 2019
                }
            ],
            max: [
                {
                    producer: "Producer 1",
                    interval: 99,
                    previousWin: 1900,
                    followingWin: 1999
                },
                {
                    producer: "Producer 2",
                    interval: 99,
                    previousWin: 2000,
                    followingWin: 2099
                }
            ]
        };

        res.json({ awards: awardsData });
    } catch (error) {
        next(error);
    }
}