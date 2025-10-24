export function splitProducersList(producers: string): string[] {
    return producers
        .replace(/\s+and\s+/g, ",")
        .split(",")
        .map(producer => producer.trim())
        .filter(producer => producer.length > 0);
}
