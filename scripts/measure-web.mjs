import { appendFile, mkdir } from 'node:fs/promises';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);
const apiBaseUrl = process.env.API_BASE_URL ?? 'https://api.sweetylust.com/api';
const endpoint = process.env.MEASURE_ENDPOINT ?? '/products';
const url = new URL(endpoint.replace(/^\/+/, ''), `${apiBaseUrl.replace(/\/+$/, '')}/`);
const samples = Number(process.env.MEASURE_SAMPLES ?? 10);
const pingHost = process.env.PING_HOST ?? url.hostname;

if (!Number.isInteger(samples) || samples < 10) {
  throw new Error('MEASURE_SAMPLES debe ser un entero mayor o igual a 10.');
}

async function ping() {
  try {
    const { stdout } = await execFileAsync('ping', ['-n', '20', pingHost]);
    const times = [...stdout.matchAll(/(?:time|tiempo)[=<]\s*(\d+)\s*ms/gi)]
      .map((match) => Number(match[1]));
    const lost = stdout.match(/(?:Lost|Perdidos)[^:]*:\s*\d+\s*\((\d+)%/i)?.[1] ?? 'N/D';
    return {
      host: pingHost,
      packets: 20,
      minMs: times.length ? Math.min(...times) : 'N/D',
      maxMs: times.length ? Math.max(...times) : 'N/D',
      averageMs: times.length ? times.reduce((sum, value) => sum + value, 0) / times.length : 'N/D',
      lossPercent: Number(lost),
    };
  } catch (error) {
    return { host: pingHost, error: error.message };
  }
}

const measurements = [];
for (let index = 0; index < samples; index += 1) {
  const start = performance.now();
  const response = await fetch(url);
  const bytes = Buffer.byteLength(await response.text());
  const elapsedMs = performance.now() - start;
  measurements.push({ request: index + 1, status: response.status, timeMs: Number(elapsedMs.toFixed(2)), bytes });
}

const times = measurements.map(({ timeMs }) => timeMs);
const totalBytes = measurements.reduce((sum, item) => sum + item.bytes, 0);
const totalSeconds = times.reduce((sum, value) => sum + value, 0) / 1000;
const sortedTimes = [...times].sort((a, b) => a - b);
const p95 = sortedTimes[Math.ceil(sortedTimes.length * 0.95) - 1];
const report = {
  generatedAt: new Date().toISOString(),
  endpoint: url.toString(),
  samples: measurements,
  summary: {
    averageMs: Number((times.reduce((sum, value) => sum + value, 0) / times.length).toFixed(2)),
    minMs: Math.min(...times),
    maxMs: Math.max(...times),
    p95Ms: p95,
    successful: measurements.filter(({ status }) => status >= 200 && status < 300).length,
    failed: measurements.filter(({ status }) => status < 200 || status >= 300).length,
    transferMbps: Number(((totalBytes * 8) / totalSeconds / 1_000_000).toFixed(4)),
  },
  ping: await ping(),
};

await mkdir('test-results', { recursive: true });
await appendFile('test-results/web-performance.json', `${JSON.stringify(report, null, 2)}\n`);
console.log(JSON.stringify(report, null, 2));
