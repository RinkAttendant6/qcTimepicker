export default {
    plugins: [
        {
            name: 'jquery-default-export',
            transform(context) {
                if (
                    context.path.endsWith('/node_modules/jquery/dist/jquery.js')
                ) {
                    return `${context.body}\nexport default window.jQuery;`;
                }
            },
        },
    ],
    testFramework: {
        path: './node_modules/web-test-runner-qunit/dist/autorun.js',
        config: {},
    },
    coverageConfig: {
        report: true,
        reportDir: 'coverage',
        reporters: ['lcov', 'cobertura'],
    },
};
