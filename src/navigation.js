import fs from 'node:fs/promises';
import { state } from './main.js';
import { resolvePath } from './utils/pathResolver.js';

export const handleChangeDirectory = (path, rl) => {
  try {
    state.currentDirectory = resolvePath(path);
    console.log(`Current working directory: ${state.currentDirectory}`);
  } catch (error) {
    console.log('Operation failed', error.message);
    rl.prompt();
  }
};

export const handleListDirectory = async () => {
  const folders = [];
  const files = [];
  const entries = await fs.readdir(state.currentDirectory, {
    withFileTypes: true,
  });
  for (const entry of entries) {
    if (entry.isDirectory()) {
      folders.push(entry);
    } else {
      files.push(entry);
    }
  }
  folders
    .sort((a, b) => a.name - b.name)
    .forEach((folder) => console.log(folder.name, '[folder]'));

  files
    .sort((a, b) => a.name - b.name)
    .forEach((file) => console.log(file.name, '[file]'));
};

export const handleExit = (rl) => {
  console.log('Thank you for using Data Processing CLI!');
  rl.close();
  process.exit(0);
};
