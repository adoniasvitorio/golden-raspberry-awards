interface MovieProducerWinInterval {
  producer: string;
  interval: number;
  previousWin: number;
  followingWin: number;
}

interface Result {
  category: string;
  producer: string;
  interval: number;
  previousWin: number;
  followingWin: number;
}

interface FormattedResult {
  [category: string]: MovieProducerWinInterval[];
}

export function formatResult(result: Array<Record<string, any>>): FormattedResult {
  const mappedResults: Result[] = result.map((item) => ({
    category: String(item.category),
    producer: String(item.producer),
    interval: Number(item.interval),
    previousWin: Number(item.previousWin),
    followingWin: Number(item.followingWin),
  }));

  return mappedResults.reduce<FormattedResult>((acc, curr: Result) => {
    const { category, producer, interval, previousWin, followingWin } = curr;

    return {
      ...acc,
      [category]: [
        ...(acc[category] || []),
        { producer, interval, previousWin, followingWin }
      ]
    };
  }, {});
}