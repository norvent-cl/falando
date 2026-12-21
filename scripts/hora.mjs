// Decide si toca llamar ahora, según la hora de Chile (cambia sola con el horario de verano).
import { appendFileSync } from 'node:fs';
const hours = (process.env.CALL_HOURS || '11,16').split(',').map(h => parseInt(h, 10)).filter(h => h >= 0 && h < 24);
const tz = process.env.TZ_NAME || 'America/Santiago';
const now = process.env.NOW_ISO ? new Date(process.env.NOW_ISO) : new Date();
const part = t => parseInt(new Intl.DateTimeFormat('en-US', { timeZone: tz, [t]: 'numeric', hourCycle: 'h23' }).format(now), 10);
const h = part('hour'), m = part('minute'), s = now.getUTCSeconds();
let espera = null;
if (process.env.FORCE === '1') espera = 0;
else if (hours.includes((h + 1) % 24) && m >= 30) espera = Math.max(0, (60 - m) * 60 - s); // corrió antes: espera hasta la hora en punto
else if (hours.includes(h) && m < 50) espera = 0; // GitHub se atrasó: llama de inmediato (hasta 50 min tarde)
console.log(`Hora local ${h}:${String(m).padStart(2, '0')} (${tz}). Horas de llamada: ${hours.join(', ')}. ${espera === null ? 'No toca llamar.' : 'Llamando en ' + espera + ' s.'}`);
const out = process.env.GITHUB_OUTPUT;
if (out) appendFileSync(out, `llamar=${espera !== null}\nespera=${espera ?? 0}\n`);
