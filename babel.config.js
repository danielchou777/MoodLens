module.exports = function (api) {
    api.cache(true);

    // Use @babel/preset-env for Jest test environment
    if (process.env.NODE_ENV === 'test') {
        return {
            presets: [
                ['@babel/preset-env', { targets: { node: 'current' } }],
            ],
        };
    }

    // Use babel-preset-expo for Expo runtime
    return {
        presets: ['babel-preset-expo'],
    };
};
