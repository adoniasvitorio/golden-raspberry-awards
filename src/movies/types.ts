export interface Movie {
    id: number;
    year?: number | null;
    title?: string | null;
    studios?: string | null;
    producer: string | null;
    winner: number;
}