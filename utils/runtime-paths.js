const path = require('path');

const appRoot = path.resolve(__dirname, '..');

function getRuntimePath(...segments) {
  return path.join(process.env.APP_DATA_ROOT || appRoot, ...segments);
}

function getDataPath(...segments) {
  return path.join(process.env.DATA_DIR || getRuntimePath('data'), ...segments);
}

module.exports = { getDataPath, getRuntimePath };
