import { readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { calcDiscountRate } from './discount.ts';
import { shippingCents } from './shipping.ts';

const form = readFileSync(new URL('./quote.html', import.meta.url));
const port = Number(process.env.LAB10_PORT ?? 4173);

function quote(input: unknown) {
  if (typeof input !== 'object' || input === null) return;
  const { subtotalCents, region, tier, expedited } = input as Record<
    string,
    unknown
  >;
  if (
    typeof subtotalCents !== 'number' ||
    !Number.isSafeInteger(subtotalCents) ||
    subtotalCents < 0 ||
    subtotalCents > 100_000_000 ||
    (region !== 'UA' && region !== 'EU') ||
    (tier !== 'basic' && tier !== 'silver' && tier !== 'gold') ||
    typeof expedited !== 'boolean'
  ) {
    return;
  }

  const shipping = shippingCents(subtotalCents, region, expedited);
  const discount = Math.round(
    subtotalCents * calcDiscountRate(tier, subtotalCents / 100),
  );
  return {
    currency: 'UAH',
    shippingCents: shipping,
    discountCents: discount,
    totalCents: subtotalCents - discount + shipping,
    generatedAt: new Date().toISOString(),
  };
}

const server = createServer(async (request, response) => {
  if (request.method === 'GET' && request.url === '/') {
    response
      .writeHead(200, { 'content-type': 'text/html; charset=utf-8' })
      .end(form);
    return;
  }

  response.setHeader('content-type', 'application/json; charset=utf-8');
  if (request.method !== 'POST' || request.url !== '/api/quotes') {
    response.writeHead(404).end('{"error":"NOT_FOUND"}');
    return;
  }

  let body = '';
  for await (const chunk of request) {
    body += String(chunk);
    if (body.length > 2048) {
      response.writeHead(413).end('{"error":"PAYLOAD_TOO_LARGE"}');
      return;
    }
  }

  let result;
  try {
    result = quote(JSON.parse(body));
  } catch (error) {
    if (!(error instanceof SyntaxError)) throw error;
  }
  if (!result) {
    response.writeHead(400).end('{"error":"INVALID_QUOTE"}');
    return;
  }
  response.writeHead(200).end(JSON.stringify(result));
});

server.listen(port, '127.0.0.1', () =>
  console.log(`Quote service at http://127.0.0.1:${port}`),
);
