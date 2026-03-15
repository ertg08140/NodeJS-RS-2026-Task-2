import fs from 'fs';
import { Transform } from 'node:stream';
import { pipeline } from 'stream/promises';
import { parseArgs } from '../utils/argParser.js';
import { resolvePath } from '../utils/pathResolver.js';

const transformCsvToJson = async (csvFile, jsonFile) => {
  const result = [];
  const headers = null;
  const csvTransform = new Transform({
    transform(chunk, enc, cb) {
      const lines = chunk.toString().split('\n');
      if (!headers) {
        headers = lines[0].split(',');
      }

      for (let i = 1; i < lines.length; i++) {
        const rows = lines[i].split(',');

        const obj = {};
        for (let j = 0; j < headers.length; j++) {
          obj[headers[j]] = rows[j];
        }
        result.push(obj);
      }
      console.log('result', result);
      cb(null, JSON.stringify(result));
    },
  });

  await pipeline(
    fs.createReadStream(csvFile),
    csvTransform,
    fs.createWriteStream(jsonFile),
  );
};

export const convertCsvToJson = async (args) => {
  const { input, output } = parseArgs(args);

  const inputFile = resolvePath(input);
  const outputFile = resolvePath(output);

  await transformCsvToJson(inputFile, outputFile);
};
