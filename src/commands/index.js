const work = require('./work');
const workAliases = require('./workAliases');
const shop = require('./shop');
const buy = require('./buy');
const profile = require('./profile');
const cooldown = require('./cooldown');
const balance = require('./balance');
const richestCommands = require('./richest');

module.exports = [
  work,
  ...workAliases,
  shop,
  buy,
  balance,
  profile,
  cooldown,
  ...richestCommands,
];
