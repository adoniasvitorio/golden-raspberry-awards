import { createReadStream } from "node:fs";
import { createInterface } from "node:readline";
import path from 'node:path';

import { getDb } from "./database";
import { splitProducersList } from "../utils/producers.split";

const database = getDb();

interface Movie {
    year: number | null;
    title: string | null;
    studios: string | null;
    producer: string | null;
    winner: number | null;
};

export async function seedDatabase(): Promise<void> {
    const csvPath = path.join(process.cwd(), "data/movielist.csv");
    const fileStream = createReadStream(csvPath, { encoding: "utf-8" });
    const readlines = createInterface({
        input: fileStream,
        crlfDelay: Infinity
    });

    try {
        const insertDocument = database.prepare(`
            INSERT INTO movies (year, title, studios, producers, winner) 
            VALUES (?, ?, ?, ?, ?)`
        );

        for await (const line of readlines) {
            if(line.startsWith("year")) continue;
            const [year, title, studios, producers, winner] = line.split(";");
            const producersInMovie = splitProducersList(producers);

            for (const producer of producersInMovie) {
                const movie: Movie = {
                    year: Number(year),
                    title,
                    studios,
                    producer,
                    winner: Number(winner === "yes" ? 1 : 0)
                };
                insertDocument.run(movie.year, movie.title, movie.studios, movie.producer, movie.winner);
            }
        }
        console.log("Database seeded successfully.");
    } catch (error) {
        console.error("Error seeding database:", error);
    }

};