import { playwrightLauncher } from '@web/test-runner-playwright';

export default {
    files: ['test/**/*.test.js'],
    nodeResolve: true,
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
    browserLogs: true,
    testFramework: {
        path: './node_modules/web-test-runner-qunit/dist/autorun.js',
        config: {},
    },
    browsers: [playwrightLauncher({ product: 'chromium' })],
};
