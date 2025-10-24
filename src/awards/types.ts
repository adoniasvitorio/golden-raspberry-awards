export interface AwardInterval {
    producer: string;
    interval: number;
    previousWin: number;
    followingWin: number;
}

export interface AwardIntervalDTO {
    min: AwardInterval[];
    max: AwardInterval[];
}