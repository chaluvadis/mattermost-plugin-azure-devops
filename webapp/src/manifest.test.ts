/// <reference types="vitest/globals" />

import { id, version } from './manifest';

it('Plugin id and version are defined', () => {
    expect(id).toBeDefined();
    expect(version).toBeDefined();
});
