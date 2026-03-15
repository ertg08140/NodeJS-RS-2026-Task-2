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

  return hash.digest('hex');
};

const getHashFromFile = async (filePath) => {
  return await fs.promises.readFile(filePath, 'utf-8');
};

export const compareHash = async (args) => {
  const { input, algorithm = 'sha256', hashFile } = parseArgs(args);

  if (!SUPPORTED_ALGORITHMS.includes(algorithm)) {
    throw new Error({ message: 'Algorithm is not supported' });
  }

  const inputFilePath = resolvePath(input);
  const hashFilePath = resolvePath(hashFile);

  const hash = (await calculateHash(inputFilePath, algorithm))
    .trim()
    .toLowerCase();

  //Hash file contains only hash itself, without algorithm, e.g. 5046f4e290f5ebf50e0740741d98ca54e2279a80baf2c232ed7971bed67d08cd
  const expectedHash = (await getHashFromFile(hashFilePath))
    .replace(/\n/g, '')
    .trim()
    .toLowerCase();

  if (hash === expectedHash) {
    console.log('OK');
  } else {
    console.log('MISMATCH');
  }
};
