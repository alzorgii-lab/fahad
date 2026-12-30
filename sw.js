self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("push", e => {
  const d = e.data ? e.data.json() : {};
  e.waitUntil(Promise.all([
    self.registration.showNotification(d.title || "تيم فهد", { body: d.body || "", icon: "icon-192.png", dir: "rtl", vibrate: d.kind === "chat" ? [200] : [600, 150, 600, 150, 600] }),
    clients.matchAll({ type: "window" }).then(w => w.forEach(c => c.postMessage({ kind: d.kind })))
  ]));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: "window" }).then(w => w[0] ? w[0].focus() : clients.openWindow("team.html")));
});
