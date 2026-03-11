const CACHE_NAME = 'sirr-v2';
const STATIC_ASSETS = [
  '/',
  '/home.html',
  '/messages.html',
  '/chat.html',
  '/profile.html',
  '/explore.html',
  '/settings.html',
  '/notifications.html',
  '/channel.html',
  '/index.html',
  '/app.js',
  '/style.css',
  '/manifest.json'
];

// Install - Cache static assets
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(STATIC_ASSETS);
    })
  );
  self.skipWaiting();
});

// Activate - Clean old caches
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
      );
    })
  );
  self.clients.claim();
});

// Fetch - Network first, fallback to cache
self.addEventListener('fetch', event => {
  // Skip non-GET requests
  if (event.request.method !== 'GET') return;

  // Skip API requests (always network)
  if (event.request.url.includes('/api/')) return;

  // Skip websocket
  if (event.request.url.includes('ws://') || event.request.url.includes('wss://')) return;

  event.respondWith(
    fetch(event.request)
      .then(response => {
        // Clone and cache the response
        if (response.status === 200) {
          const responseClone = response.clone();
          caches.open(CACHE_NAME).then(cache => {
            cache.put(event.request, responseClone);
          });
        }
        return response;
      })
      .catch(() => {
        // Fallback to cache
        return caches.match(event.request).then(cached => {
          if (cached) return cached;
          // Return offline page for HTML requests
          if (event.request.headers.get('accept')?.includes('text/html')) {
            return caches.match('/home.html');
          }
          return new Response('Offline', { status: 503 });
        });
      })
  );
});

// Push notifications
self.addEventListener('push', event => {
  if (!event.data) return;

  try {
    const data = event.data.json();
    const options = {
      body: data.body || '',
      icon: data.icon || '/icons/icon-192x192.png',
      badge: '/icons/icon-72x72.png',
      vibrate: [100, 50, 100],
      tag: data.tag || 'sirr-notification',
      renotify: true,
      requireInteraction: false,
      data: data.data || {},
      actions: data.actions || []
    };

    event.waitUntil(
      self.registration.showNotification(data.title || 'Sirr', options)
    );
  } catch (e) {
    console.error('Push notification error:', e);
  }
});

// Notification click - open the relevant page
self.addEventListener('notificationclick', event => {
  event.notification.close();

  const data = event.notification.data || {};
  let url = '/home.html';

  // Determine the URL based on notification type
  if (data.type === 'message' && data.room_id) {
    url = `/chat.html?room=${data.room_id}`;
  } else if (data.type === 'channel' && data.channel_id) {
    url = `/channel.html?id=${data.channel_id}`;
  } else if (data.url) {
    url = data.url;
  }

  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(clientList => {
      // Try to focus an existing window
      for (const client of clientList) {
        if (client.url.includes(url) && 'focus' in client) {
          return client.focus();
        }
      }
      // Open a new window if none found
      if (clients.openWindow) {
        return clients.openWindow(url);
      }
    })
  );
});

// Handle messages from the main thread
self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SHOW_NOTIFICATION') {
    const { title, body, icon, tag, data } = event.data;
    self.registration.showNotification(title, {
      body,
      icon: icon || '/icons/icon-192x192.png',
      badge: '/icons/icon-72x72.png',
      vibrate: [100, 50, 100],
      tag: tag || 'sirr-message',
      renotify: true,
      data: data || {}
    });
  }
});
