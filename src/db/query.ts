export const GET_ALL_MOVIES_QUERY = `
    SELECT 
        id,
        year,
        title,
        studios,
        producers,
        CASE WHEN winner = 1 THEN 'true' ELSE 'false' END AS winner
    FROM movies
    ORDER BY year
`;

export const GET_WINNER_MOVIES_QUERY = `
    SELECT 
        id,
        year,
        title,
        studios,
        producers
    FROM movies
    WHERE winner = 1
    ORDER BY year
`;

export const AWARD_INTERVALS_QUERY = `
    WITH ConsecutiveWins AS (
        SELECT 
            producers AS producer,
            year AS previousWin,
            LEAD(year) OVER (PARTITION BY producers ORDER BY year) AS followingWin,
            LEAD(year) OVER (PARTITION BY producers ORDER BY year) - year AS interval
        FROM movies
        WHERE winner = 1
    ),
    MinMaxIntervals AS (
        SELECT 
            producer,
            interval,
            previousWin,
            followingWin,
            MIN(interval) OVER () AS min_interval,
            MAX(interval) OVER () AS max_interval
        FROM ConsecutiveWins
        WHERE interval IS NOT NULL
    )
    SELECT 
        'min' AS category,
        producer,
        interval,
        previousWin,
        followingWin
    FROM MinMaxIntervals
    WHERE interval = min_interval
    UNION ALL
    SELECT 
        'max' AS category,
        producer,
        interval,
        previousWin,
        followingWin
    FROM MinMaxIntervals
    WHERE interval = max_interval
`;