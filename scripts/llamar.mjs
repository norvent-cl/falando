// Envía la notificación de llamada al teléfono registrado.
import webpush from 'web-push';
const { VAPID_PUBLIC, VAPID_PRIVATE, PUSH_SUBSCRIPTION } = process.env;
if (!VAPID_PUBLIC || !VAPID_PRIVATE || !PUSH_SUBSCRIPTION) {
  console.error('Faltan secretos: VAPID_PUBLIC, VAPID_PRIVATE o PUSH_SUBSCRIPTION. Revisa la guía.');
  process.exit(1);
}
webpush.setVapidDetails('mailto:falando-app@users.noreply.github.com', VAPID_PUBLIC, VAPID_PRIVATE);
const payload = JSON.stringify({ title: 'Tu tutora te está llamando', body: 'Toca para contestar y practicar · Charlix' });
try {
  await webpush.sendNotification(JSON.parse(PUSH_SUBSCRIPTION), payload, { TTL: 900, urgency: 'high' });
  console.log('Llamada enviada.');
} catch (e) {
  console.error('No se pudo enviar:', e.statusCode, e.body || e.message);
  if (e.statusCode === 404 || e.statusCode === 410) console.error('El teléfono ya no está registrado: abre Charlix > Ajustes > Activar llamadas y actualiza el secreto PUSH_SUBSCRIPTION.');
  process.exit(1);
}
