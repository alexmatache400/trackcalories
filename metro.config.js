const { getDefaultConfig } = require('expo/metro-config');
const os = require('os');

// Polyfill for older Node versions
if (!os.availableParallelism) {
  os.availableParallelism = () => os.cpus().length;
}

const config = getDefaultConfig(__dirname);

module.exports = config;