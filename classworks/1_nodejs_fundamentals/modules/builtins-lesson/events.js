// import { EventEmitter } from 'node:events';
// // // const {EventEmitter} = require('node:events')

// const e = new EventEmitter();

// e.on('smth', (arg) => {
//   console.log(arg);
// });

// e.emit('smth');
// // function a() {
// //   console.log('first');
// // }

// // e.on('first_method', a);

// // e.on('first_method', () => {
// //   console.log('second');
// // });

// // e.prependListener('first_method', () => {
// //   console.log('first first one');
// // });
// // e.emit('first_method');
// // e.emit('first_method');

// // e.off('first_method', a);
// // console.log(e.listeners('first_method'));

// // console.log(e.eventNames())

// class Timer extends EventEmitter {
//   #seconds = 0;
//   #interval = null;

//   start() {
//     this.#interval = setInterval(() => {
//       this.#seconds++;
//       this.emit('tick', this.#seconds);

//       if (this.#seconds === 3) {
//         this.stop();
//       }
//     }, 100);
//     this.emit('start');
//   }

//   stop() {
//     clearInterval(this.#interval);
//     this.emit('stop', this.#seconds);
//   }
// }

// const timer = new Timer();

// timer.on('start', () => console.log('started'));

// timer.on('tick', (s) => console.log(`${s}s`));
// timer.on('stop', (s) => console.log(`stopped after ${s}s`));

// timer.start();
