import net from 'node:net';

const server = net.createServer((socket) => {
  socket.setEncoding('utf8');
  let body = '';
  socket.on('data', (chunk) => {
    body += chunk;
    console.log(body);
  });

  socket.write('Hello from server');

  socket.on('close', () => console.log('client left the chat'));
  socket.on('error', (err) => console.log(err.code));
  socket.end('data send to client');
});

server.listen(3001, '127.0.0.1', () => {
  console.log('Server is runing on port:3001');
});
