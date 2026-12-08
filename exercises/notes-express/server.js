import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';

import bodyParser from 'body-parser';
const app = express();

app.use();
/* 
  get, post, put/patch, delete
*/

// app.get();

// app.get(
//   '/health',
//   (req, res, next) => {
//     console.log('hello ');
//     next();
//     // res.send('hello world');
//   },
//   (req, res, next) => {
//     const bfHtml = fs.readFileSync('./index.html');
//     const image = fs.readFileSync('./images.jpeg');
//     const body = { status: 'ok', utpime: Math.round(process.uptime()) };
//     // res.setHeader('Content-type', 'text/html');
//     // res.setHeader('Content-length', Buffer.from(JSON.stringify(body)).length);
//     // res.statusCode = 301;

//     // res.end(JSON.stringify(body));
//     // res.status(200).json(body);
//     // res.send('<button> click me </button>');
//     // res.setHeader('Content-type', 'text/html');
//     res.sendFile(path.join(import.meta.dirname, './images.jpeg'));
//     // next();
//   },
// );

app.use(bodyParser.json());

function parser(req, res, next) {
  let body = '';

  req.on('data', (chunk) => {
    body += chunk.toString();
  });

  req.on('end', () => {
    const contentType = req.headers['content-type'];
    console.log(contentType);
    if (contentType === 'application/json') {
      req.body = JSON.parse(body);
    } else if (contentType === 'text/plain') {
      req.body = body;
    } else {
      req.body = undefined;
    }

    next();
  });
}
function logger(req, res, next) {
  console.log(req.socket.remoteAddress);
  next();
}
function auth(req, res, next) {
  const key = req.headers['qr'];
  if (!key || key !== 'chlp') {
    return res.status(401).send('You are not allowed to enter');
  }

  next();
}
app.get('/protected-event', logger, auth, (req, res) => {
  res.send('Welcome to our event');
});

app.get('/another-event', auth, (req, res) => {
  res.send('Welcome to another event');
});

app.post('/notes', (req, res) => {
  // req.on('data', (chunk) => {
  //   console.log(chunk.toString());
  // });

  const body = req.body;

  console.log(body);
  res.send({ status: 'created' });
});

app.post('/users', (req, res) => {
  const body = req.body;

  console.log(body);
  res.send({ status: 'created' });
});

app.listen(3001, () => {
  // http.createServer(app).listen(3001)
  console.log('server is runing at http://localhost:3001');
});

// http.createServer(app).listen(3001, () => {
//   console.log('server is runing');
// });
