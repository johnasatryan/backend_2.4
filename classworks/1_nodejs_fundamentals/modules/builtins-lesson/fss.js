import {
  readFile,
  writeFile,
  appendFile,
  mkdir,
  readdir,
  stat,
  rename,
  rm,
  copyFile,
  cp,
  unlink,
  access,
  open,
} from 'node:fs/promises';

//readFile(path, 'utf8) \ readFileSync() \ readFile(path, encoding, (err, data) => {
//})

// async function start() {
//   const data = await readFile('file.txt', 'utf8');
//   console.log(data);
// }

// start();

import fs from 'node:fs';

// const data = fs.readFileSync('file.txt', 'ascii');

// fs.readFile('file.txt', 'ascii', (err, data) => {
//   console.log(data);
//   console.log(err.message);
// });
// console.log(data);

// fs.writeFileSync('file2.txt', 'hello from fs module');

import crypto from 'crypto';

const MAX_SIZE = 1100;
const start = Date.now();
// for (let i = 0; i < MAX_SIZE; ++i) {
//   crypto.pbkdf2('passwrod', 'salt', 1000000, 1000, 'sha512', () => {
//   });
// }

for (let i = 0; i < MAX_SIZE; ++i) {
  fetch('https://google.com', {
    method: 'GET',
  }).then((data) => {
    console.log(`${Date.now() - start}ms`);
  });
}
