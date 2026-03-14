import os from 'os';
import { repl } from './repl.js';

const main = () => {
  console.log('Welcome to Data Processing CLI!');
  process.chdir(os.homedir());
  console.log(`You are currently in ${process.cwd()}`);
  repl();
};

main();
