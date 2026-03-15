import fs from 'fs';
import { createHash } from 'crypto';
import { pipeline } from 'stream/promises';
import { parseArgs } from '../utils/argParser.js';
import { resolvePath } from '../utils/pathResolver.js';

const SUPPORTED_ALGORITHMS = ['sha256', 'md5', 'sha512'];

const calculateHash = async (filePath, algorithm) => {
  const hash = createHash(algorithm);
  const stream = fs.createReadStream(filePath);

  await pipeline(stream, hash);

  return { [algorithm]: hash.digest('hex') };
};

export const hash = async (args) => {
  const { input, algorithm = 'sha256', shouldSaveToFile } = parseArgs(args);

  if (!SUPPORTED_ALGORITHMS.includes(algorithm)) {
    throw new Error({ message: 'Algorithm is not supported' });
  }

  const inputFile = resolvePath(input);

  const hash = await calculateHash(inputFile, algorithm);

  const output = `${algorithm}: ${hash[algorithm]}`;
  if (shouldSaveToFile) {
    await fs.promises.writeFile(`${inputFile}.${algorithm}`, output);
  } else {
    console.log(output);
  }
};
