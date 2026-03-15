export const parseArgs = (args) => {
  const getValue = (flag) => {
    const index = args.indexOf(flag);
    return index !== -1 ? args[index + 1] : undefined;
  };

  const getBooleanValue = (flag) => {
    const index = args.indexOf(flag);
    return index !== -1 ? true : false;
  };

  return {
    input: getValue('--input'),
    output: getValue('--output'),
    algorithm: getValue('--algorithm'),
    shouldSaveToFile: getBooleanValue('--save'),
    hashFile: getValue('--hash'),
    password: getValue('--password'),
  };
};
