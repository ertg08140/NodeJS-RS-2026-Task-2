import path from 'node:path';
import { state } from '../main.js';

export const resolvePath = (p) => {
  return path.resolve(state.currentDirectory, p);
};
