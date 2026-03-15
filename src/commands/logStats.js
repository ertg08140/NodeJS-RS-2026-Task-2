import os from 'node:os';
import fs from 'fs';
import path from 'path';
import { Worker } from 'worker_threads';
import { parseArgs } from '../utils/argParser.js';
import { resolvePath } from '../utils/pathResolver.js';

const splitArrayIntoChunks = (array, chunkCount = 1) => {
  const chunksArray = [];
  for (let i = 0; i < array.length; i += chunkCount) {
    const chunk = array.slice(i, i + chunkCount);
    chunksArray.push(chunk);
  }
  return chunksArray;
};

const runWorker = async (workerData) => {
  return new Promise((resolve, reject) => {
    const worker = new Worker(new URL('./worker.js', import.meta.url));
    worker.on('message', (result) => {
      worker.terminate();
      resolve(result);
    });

    worker.on('error', reject);

    worker.on('exit', (code) => {
      if (code !== 0) {
        reject(new Error(`Worker stopped with exit code ${code}`));
      }
    });

    worker.postMessage(workerData);
  });
};

const mergeSortedArrays = (arrays) => {
  return arrays.flatMap((array) => array).sort((a, b) => a - b);
};

export const generateLogStats = async () => {
  const { input, output } = parseArgs(args);

  const inputFile = resolvePath(input);
  const outputFile = resolvePath(output);

  const dataJson = await fs.promises.readFile(dataFilePath, 'utf-8');
  const dataArray = JSON.parse(dataJson);

  const cpuCount = os.cpus().length;

  const chunksArray = splitArrayIntoChunks(dataArray, cpuCount);

  const sortedChunks = [];

  for (const chunk of chunksArray) {
    const result = await runWorker(chunk);
    sortedChunks.push(result);
  }

  const sortedFinalArray = mergeSortedArrays(sortedChunks);
  console.log(sortedFinalArray);
};
