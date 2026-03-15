import crypto from 'node:crypto';
import fs from 'node:fs';
import { pipeline } from 'node:stream/promises';
import { parseArgs } from '../utils/argParser.js';
import { resolvePath } from '../utils/pathResolver.js';

const getSaltAndIv = async (inputFile) => {
  const file = await fs.promises.open(inputFile, 'r');
  const stat = await file.stat();

  const salt = Buffer.alloc(16);
  const iv = Buffer.alloc(12);
  const authTag = Buffer.alloc(16);

  await file.read(salt, 0, 16, 0);

  await file.read(iv, 0, 12, 16);

  await file.read(authTag, 0, 16, stat.size - 16);

  await file.close();

  return { salt, iv, authTag, stat };
};

export const decrypt = async (args) => {
  return new Promise(async (resolve, reject) => {
    try {
      const { input, output, password } = parseArgs(args);

      if (!input || !output || !password) {
        throw new Error();
      }

      const inputFile = resolvePath(input);
      const outputFile = resolvePath(output);

      const { salt, iv, authTag, stat } = await getSaltAndIv(inputFile);

      const key = crypto.scryptSync(password, salt, 32);

      const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
      decipher.setAuthTag(authTag);

      const inputStream = fs.createReadStream(inputFile, {
        start: 28,
        end: stat.size - 17,
      });

      const outputStream = fs.createWriteStream(outputFile);

      await pipeline(inputStream, decipher, outputStream);

      resolve();
    } catch (error) {
      reject(error);
    }
  });
};
