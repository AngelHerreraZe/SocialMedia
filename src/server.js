require('dotenv').config();
const app = require('./app');
const http = require('http');
const socketIo = require('socket.io');

const port = process.env.PORT || 3000;
const server = http.createServer(app);
const io = socketIo(server);

io.on('conection', (socket) => {
  console.log('Nuevo cliente conectado');

  socket.on('disconect', () => {
    console.log('Cliente desconectado');
  });
});

app.listen(port, () => {
  console.log(`App Running On port ${port}`);
});
