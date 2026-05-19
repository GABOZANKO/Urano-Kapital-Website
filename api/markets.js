const instruments = [
  { name: 'Nasdaq 100', symbol: '^NDX', status: 'Technology beta' },
  { name: 'Gold', symbol: 'GC=F', status: 'Reserve asset' },
  { name: 'Copper', symbol: 'HG=F', status: 'Industrial input' },
  { name: 'Brent Crude', symbol: 'BZ=F', status: 'Energy benchmark' },
  { name: 'Uranium ETF', symbol: 'URA', status: 'Advanced energy' },
  { name: 'Bitcoin', symbol: 'BTC-USD', status: 'Digital rails' }
];

export default async function handler(_request, response) {
  try {
    const markets = await Promise.all(instruments.map(loadInstrument));

    response.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate=300');
    response.status(200).json({
      updatedAt: new Date().toISOString(),
      markets
    });
  } catch (error) {
    response.status(502).json({
      error: 'Market feed unavailable',
      detail: error instanceof Error ? error.message : 'Unknown error'
    });
  }
}

async function loadInstrument(instrument) {
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(
    instrument.symbol
  )}?range=5d&interval=1d`;

  const upstream = await fetch(url, {
    headers: {
      Accept: 'application/json',
      'User-Agent': 'UranoKapitalMarketPulse/1.0'
    }
  });

  if (!upstream.ok) {
    throw new Error(`Yahoo Finance returned ${upstream.status} for ${instrument.symbol}`);
  }

  const payload = await upstream.json();
  const result = payload?.chart?.result?.[0];
  const meta = result?.meta;
  const close = result?.indicators?.quote?.[0]?.close?.filter((value) => typeof value === 'number') || [];
  const price = meta?.regularMarketPrice ?? close.at(-1);
  const previous = meta?.chartPreviousClose ?? close.at(-2);
  const changePercent =
    typeof price === 'number' && typeof previous === 'number' && previous !== 0
      ? ((price - previous) / previous) * 100
      : null;

  return {
    ...instrument,
    price: formatPrice(price),
    changePercent
  };
}

function formatPrice(value) {
  if (typeof value !== 'number' || Number.isNaN(value)) return 'n/a';

  return new Intl.NumberFormat('en-US', {
    maximumFractionDigits: value >= 100 ? 2 : 4
  }).format(value);
}
