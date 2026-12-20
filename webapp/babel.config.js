// Copyright (c) 2015-present Mattermost, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

const config = {
    presets: [
        ['@babel/preset-env', {
            targets: {
                chrome: 100,
                firefox: 100,
                edge: 100,
                safari: 15,
            },
            modules: false,
            debug: false,
        }],
        ['@babel/preset-react', {
            runtime: 'automatic',
        }],
        ['@babel/preset-typescript', {}],
    ],
    plugins: [],
};

// Jest needs module transformation
config.env = {
    test: {
        presets: config.presets,
        plugins: config.plugins,
    },
};
config.env.test.presets[0][1].modules = 'auto';

module.exports = config;
