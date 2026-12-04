import handler from '../../api/enquiry.js';
import { adapt } from '../lib/adapt.js';

export default adapt(handler);

export const config = { path: '/api/enquiry' };
