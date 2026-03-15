import { parseArgs } from '../utils/argParser.js';
import { resolvePath } from '../utils/pathResolver.js';
import fs from 'fs';

const transformJsonToCsv = async (jsonFilePath, csvFilePath) => {
  console.log('jsonFile', jsonFilePath);
  const jsonFile = await fs.promises.readFile(jsonFilePath, 'utf-8');
  const data = JSON.parse(jsonFile);

  console.log('data', data);

  const headers = Object.keys(data[0]);
  const rows = data.map((obj) =>
    headers
      .map((header) => {
        const value = obj[header] ?? '';

        const stringValue = String(value).replace(/"/g, '');
        return `${stringValue}`;
      })
      .join(','),
  );
  const csvContent = [headers.join(','), ...rows].join('\n');
  await fs.promises.writeFile(csvFilePath, csvContent, 'utf-8');
};

export const convertJsonToCsv = async (args) => {
  const { input, output } = parseArgs(args);

  const inputFile = resolvePath(input);
  const outputFile = resolvePath(output);

  await transformJsonToCsv(inputFile, outputFile);
};
