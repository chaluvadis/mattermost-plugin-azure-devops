// Local test setup - replaces mattermost-webapp/tests/setup

import '@testing-library/jest-dom';

global.performance = {};
require('isomorphic-fetch');

global.window = Object.create(window);
Object.defineProperty(window, 'location', {
    value: {
        href: 'http://localhost:8065',
        origin: 'http://localhost:8065',
        port: '8065',
        protocol: 'http:',
        search: '',
    },
});

Object.defineProperty(document, 'queryCommandSupported', {
    value: (cmd: string) => ['copy'].includes(cmd),
});

Object.defineProperty(document, 'execCommand', {
    value: (cmd: string) => ['copy'].includes(cmd),
});

document.documentElement.style.fontSize = '12px';

jest.mock('@mui/styled-engine', () => {
    const styledEngineSc = require('@mui/styled-engine-sc');
    return styledEngineSc;
});
