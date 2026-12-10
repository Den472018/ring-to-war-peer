const { PeerServer } = require("peer");

// Render.com автоматически выдает порт через переменную окружения PORT.
// Если переменная не задана (например, при локальном запуске), используем 9000.
const port = process.env.PORT || 9000;

const peerServer = PeerServer({
  port: port,
  path: "/myapp",      // Этот путь должен совпадать с тем, что указан в твоем net.js
  proxied: true,       // ОБЯЗАТЕЛЬНО для Render.com, так как он использует обратный прокси
  allow_discovery: true // Полезно для отладки (клиенты могут видеть список ID)
});

// Логирование подключений (ты сможешь увидеть это в панели Render.com)
peerServer.on('connection', (client) => {
  console.log(`[PeerJS] Клиент подключился: ${client.getId()}`);
});

peerServer.on('disconnect', (client) => {
  console.log(`[PeerJS] Клиент отключился: ${client.getId()}`);
});

console.log(`[PeerJS] Сервер успешно запущен на порту ${port} (путь: /myapp)`);
