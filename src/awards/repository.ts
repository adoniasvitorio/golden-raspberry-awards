import { getDb } from "../db/database";

import { AWARD_INTERVALS_QUERY } from "../db/query";
import { formatResult } from "../utils/format.result";

const database = getDb();

export const getAwardIntervals = async (): Promise<any> => {
    try {
        const queryResult = database.prepare(AWARD_INTERVALS_QUERY);
        const result = queryResult.all();
        const formattedResult = formatResult(result);
        return formattedResult;
    } catch (error) {
        console.error("Database error in getAwardIntervals:", error);
        return Promise.resolve([]);
    }
}