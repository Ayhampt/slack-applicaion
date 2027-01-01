import { createRequire } from 'node:module';

import redisConfig from '../config/redisConfig.js';

const require = createRequire(import.meta.url);
const Queue = require('bull');

export default new Queue('mailQueue', {
  redis: redisConfig,
});
