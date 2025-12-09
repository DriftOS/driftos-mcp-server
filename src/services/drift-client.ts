import { createDriftClient } from '@driftos/client';
import { DRIFTOS_API_URL } from '../constants.js';

export const driftClient = createDriftClient(DRIFTOS_API_URL);
