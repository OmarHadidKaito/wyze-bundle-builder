import { createRoot } from 'react-dom/client';
import '@fontsource-variable/outfit/index.css';
import './styles.css';
import { BundleBuilder } from '../features/bundle-builder/BundleBuilder';

const root = document.getElementById('root');
if (!root) throw new Error('Missing application root');
createRoot(root).render(<BundleBuilder />);
