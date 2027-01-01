/* MoneyCal service worker — web-push PREP only.
 *
 * Registered (guarded) from /mera-moneycal/ when a visitor taps
 * "Push ki taiyaari check karein". There is no push server yet and
 * nothing subscribes, so in practice no push arrives today.
 *
 * Deliberately NO fetch handler and NO caching: pages must always come
 * fresh from the network (rates/jobs change daily; a stale cache would
 * show purana bhav). If offline caching is ever added, version the
 * cache name and keep HTML network-first.
 */

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

// Future push payloads: JSON { title, body, url } or plain text.
self.addEventListener('push', (event) => {
  let title = 'MoneyCal';
  let body = 'Nayi jaankari aayi hai.';
  let url = '/mera-moneycal/';
  try {
    if (event.data) {
      const data = event.data.json();
      if (data.title) title = String(data.title);
      if (data.body) body = String(data.body);
      if (data.url) url = String(data.url);
    }
  } catch (e) {
    try {
      if (event.data) body = event.data.text() || body;
    } catch (e2) {
      /* keep defaults */
    }
  }
  // Only same-site paths — never open an arbitrary URL from a payload.
  if (!url.startsWith('/') || url.startsWith('//')) url = '/mera-moneycal/';
  event.waitUntil(
    self.registration.showNotification(title, {
      body,
      icon: '/logo.svg',
      badge: '/logo.svg',
      lang: 'hi',
      data: { url },
    }),
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const url = (event.notification.data && event.notification.data.url) || '/mera-moneycal/';
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clients) => {
      for (const client of clients) {
        if ('focus' in client) {
          if ('navigate' in client) client.navigate(url).catch(() => {});
          return client.focus();
        }
      }
      return self.clients.openWindow(url);
    }),
  );
});
