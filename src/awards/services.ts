import * as repository from './repository';
import * as types from '../awards/types';

export const getAwardIntervals = async (): Promise<types.AwardIntervalDTO[]> => {
    return await repository.getAwardIntervals();
};