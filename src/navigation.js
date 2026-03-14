import fs from 'node:fs/promises';

export const handleChangeDirectory = (path, rl) => {
  try {
    process.chdir(path);
    console.log(`Current working directory: ${process.cwd()}`);
  } catch {
    console.log('Operation failed');
    rl.prompt();
  }
};

export const handleListDirectory = async () => {
  const folders = [];
  const files = [];
  const entries = await fs.readdir(process.cwd(), { withFileTypes: true });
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
