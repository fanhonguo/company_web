const crypto = require('node:crypto');

function hashPassword(credential, salt = crypto.randomBytes(16).toString('hex')) {
  const derived = crypto.scryptSync(String(credential), salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

function verifyPassword(credential, stored) {
  if (!stored || !String(stored).includes(':')) return false;
  const [salt, expected] = String(stored).split(':');
  const actual = crypto.scryptSync(String(credential), salt, 64).toString('hex');
  const left = Buffer.from(actual, 'hex');
  const right = Buffer.from(expected, 'hex');
  return left.length === right.length && crypto.timingSafeEqual(left, right);
}

function createToken() {
  return crypto.randomBytes(32).toString('hex');
}

module.exports = { hashPassword, verifyPassword, createToken };
