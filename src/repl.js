import readline from 'node:readline/promises';
import { stdin, stdout } from 'node:process';
import {
  handleChangeDirectory,
  handleListDirectory,
  handleExit,
} from './navigation.js';
import { convertCsvToJson } from './commands/csvToJson.js';
import { convertJsonToCsv } from './commands/jsonToCsv.js';
import { count } from './commands/count.js';
import { hash } from './commands/hash.js';
import { compareHash } from './commands/hashCompare.js';
import { encrypt } from './commands/encrypt.js';
import { decrypt } from './commands/decrypt.js';

export const repl = () => {
  const rl = readline.createInterface({ input: stdin, output: stdout });

  rl.prompt();

  rl.on('line', async (line) => {
    try {
      const commandWithArgs = line.split(' ');
      const command = commandWithArgs[0].trim();
      const args = commandWithArgs.slice(1);

      switch (command) {
        case 'up':
          handleChangeDirectory('..', rl);
          rl.prompt();
          break;
        case 'cd':
          handleChangeDirectory(args[0], rl);
          rl.prompt();
          break;
        case 'ls':
          await handleListDirectory();
          rl.prompt();
          break;
        case 'exit':
          handleExit(rl);
          break;
        case 'csv-to-json':
          await convertCsvToJson(args);
          rl.prompt();
          break;
        case 'json-to-csv':
          await convertJsonToCsv(args);
          rl.prompt();
          break;
        case 'count':
          await count(args);
          rl.prompt();
          break;
        case 'hash':
          await hash(args);
          rl.prompt();
          break;
        case 'hash-compare':
          await compareHash(args);
          rl.prompt();
          break;
        case 'encrypt':
          await encrypt(args);
          rl.prompt();
          break;
        case 'decrypt':
          await decrypt(args);
          rl.prompt();
          break;
        default:
          console.log('Invalid input');
          rl.prompt();
      }
    } catch {
      console.log('Operation failed');
      rl.prompt();
    }
  });

  rl.on('SIGINT', () => {
    handleExit(rl);
  });
};
