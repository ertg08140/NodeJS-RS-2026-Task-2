import readline from 'node:readline/promises';
import { stdin, stdout } from 'node:process';
import {
  handleChangeDirectory,
  handleListDirectory,
  handleExit,
} from './navigation.js';

export const repl = () => {
  const rl = readline.createInterface({ input: stdin, output: stdout });
  rl.prompt();

  rl.on('line', async (line) => {
    const [command, args] = line.split(' ');
    switch (command) {
      case 'up':
        handleChangeDirectory('..', rl);
        rl.prompt();
        break;
      case 'cd':
        handleChangeDirectory(args, rl);
        rl.prompt();
        break;
      case 'ls':
        await handleListDirectory();
        rl.prompt();
        break;
      case 'exit':
        handleExit(rl);
        break;
      default:
        console.log('Invalid input');
        rl.prompt();
    }
  });

  rl.on('SIGINT', () => {
    handleExit(rl);
  });
};
