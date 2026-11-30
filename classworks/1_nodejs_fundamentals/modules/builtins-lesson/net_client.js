import net from 'node:net';

const client = net.connect(
  { port: process.env.PORT, host: '127.0.0.1' },
  () => {
    client.write('Hello from client 1');
  },
);

// client.setEncoding('utf8');
client.on('data', (data) => process.stdout.write(data));

client.on('end', () => console.log('server closed the connection'));

client.on('error', (err) => console.log('client error', err));
