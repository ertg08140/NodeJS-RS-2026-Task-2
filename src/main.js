import os from 'os';
import { repl } from './repl.js';

export const state = {
  currentDirectory: os.homedir(),
};

const main = () => {
  console.log('Welcome to Data Processing CLI!');
  //   process.chdir(os.homedir());
  //   console.log(`You are currently in ${process.cwd()}`);
  console.log(`You are currently in ${state.currentDirectory}`);
  repl();
};

main();
