const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Ensure cacheStores is defined
if (config && !config.cacheStores) {
  config.cacheStores = [];
}

module.exports = config;
