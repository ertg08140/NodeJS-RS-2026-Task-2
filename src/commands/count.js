import fs from 'fs';
import { Transform } from 'node:stream';
import { pipeline } from 'stream/promises';
import { parseArgs } from '../utils/argParser.js';
import { resolvePath } from '../utils/pathResolver.js';

const countStream = async (textFilePath) => {
  const result = {
    lines: 0,
    words: 0,
    characters: 0,
  };
  const stream = fs.createReadStream(textFilePath, { encoding: 'utf8' });

  return new Promise((resolve, reject) => {
    stream.on('data', (chunk) => {
      const lines = chunk.split('\n').length;
      result.lines += lines;

      const words = chunk.split(' ').length;
      result.words += words;

      result.characters += chunk.length;
    });

    stream.on('end', () => {
      console.table(result);
      resolve();
    });

    stream.on('error', (err) => {
      reject(err);
    });
  });
};

export const count = async (args) => {
  const { input } = parseArgs(args);

  const inputFile = resolvePath(input);

  await countStream(inputFile);
};
