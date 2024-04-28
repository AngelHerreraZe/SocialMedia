const cors = require('cors');
const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const helmet = require('helmet');
const hpp = require('hpp');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const xss = require('xss-clean');
const ApiRoutes = require('./routes');
const errorHandlerRouter = require('./routes/error.handler.routes');

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

io.on('conection', (socket) => {
  console.log('Nuevo cliente conectado');

  socket.on('disconect',() => {
    console.log('Cliente desconectado');
  })
})

const limiter = rateLimit({
  max: 100000,
  windowMs: 60 * 60 * 1000,
  message: 'Too many request from this IP, please try again in one hour!',
});

if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

app.use(helmet());
app.use(express.json());
app.use(cors());
app.use(xss());
app.use(hpp());

app.use('/api/v1', limiter);

ApiRoutes(app);

errorHandlerRouter(app);

module.exports = app;
