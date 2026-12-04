import handler from '../../api/newsletter.js';
import { adapt } from '../lib/adapt.js';

export default adapt(handler);

export const config = { path: '/api/newsletter' };
