import * as repository from './repository';
import * as types from '../movies/types';

export const listAllMovies = async (): Promise<types.Movie[]> => {
    return await repository.findAll();
};

export const listWinnerMovies = async (): Promise<types.Movie[]> => {
    return await repository.findWinners();
};