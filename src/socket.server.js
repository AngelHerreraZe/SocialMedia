const express = require('express');
const http = require('http');
const socketIo = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

io.on('connection', (socket) => {
  console.log('Nuevo cliente conectado');

  socket.on('likePost', (postId) => {
    // Aquí puedes manejar la lógica para actualizar la tabla de likes y emitir un evento para notificar a otros clientes
    console.log(`Se dio like a la publicación ${postId}`);
    io.emit('likeCountUpdated', postId);
    // También podrías enviar la información del like actualizado solo al cliente que dio like
    // socket.emit('likeStatusUpdated', updatedLikeStatus);
  });

  socket.on('disconnect', () => {
    console.log('Cliente desconectado');
  });
});