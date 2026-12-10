import '@testing-library/jest-dom';
import { configure } from '@testing-library/react';

// Shared CI machines are slower than a laptop, so screens get longer to appear.
configure({ asyncUtilTimeout: 5000 });
