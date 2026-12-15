const fs = require('node:fs');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
assert.equal(process.env.CODEBUILD_BUILD_SUCCEEDING, '1');
const revision = process.env.CODEBUILD_RESOLVED_SOURCE_VERSION;
assert.match(revision || '', /^[a-f0-9]{40}$/i);
const directory = 'dist/NewWeb/browser';
const indexSha256 = crypto.createHash('sha256').update(fs.readFileSync(directory + '/index.html')).digest('hex');
fs.writeFileSync(directory + '/build-info.json', JSON.stringify({ revision, environment:'stage', hostname:'stage.gogiveanywhere.com', indexSha256, builtAt:new Date().toISOString() }, null, 2));
