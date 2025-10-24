import { getDb } from "../db/database";
import { GET_ALL_MOVIES_QUERY, GET_WINNER_MOVIES_QUERY } from "../db/query";

const database = getDb();

export const findAll = async (): Promise<any[]> => {
   return database.prepare(GET_ALL_MOVIES_QUERY).all();
};

export const findWinners = async (): Promise<any[]> => {
    return database.prepare(GET_WINNER_MOVIES_QUERY).all();
};