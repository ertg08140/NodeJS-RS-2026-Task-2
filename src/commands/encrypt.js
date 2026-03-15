import crypto from 'node:crypto';
import fs from 'node:fs';
import { pipeline } from 'node:stream/promises';
import { parseArgs } from '../utils/argParser.js';
import { resolvePath } from '../utils/pathResolver.js';

export const encrypt = async (args) => {
  return new Promise(async (resolve, reject) => {
    try {
      const { input, output, password } = parseArgs(args);

      if (!input || !output || !password) {
        throw new Error();
      }

      const inputFile = resolvePath(input);
      const outputFile = resolvePath(output);

      const salt = crypto.randomBytes(16);
      const key = crypto.scryptSync(password, salt, 32);

      const iv = crypto.randomBytes(12);
      const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);

      const inputStream = fs.createReadStream(inputFile);
      const outputStream = fs.createWriteStream(outputFile);

      outputStream.write(salt);
      outputStream.write(iv);

      await pipeline(inputStream, cipher, outputStream);

      const authTag = cipher.getAuthTag();
      await fs.promises.appendFile(outputFile, authTag);
      resolve();
    } catch (error) {
      reject(error);
    }
  });
};
