import { makePage } from '@keystatic/next/ui/app';
import keystaticConfig from '../../../keystatic.config';

// Keystatic admin UI is only available in development.
// In production, content is managed via Git and deployed statically.

export default makePage(keystaticConfig);
