import { createVitePlugins } from './build/vite/plugins';
import { resolve } from 'path';
import { VITE_PORT } from './build/constant';
function pathResolve(dir) {
    return resolve(process.cwd(), '.', dir);
}
export default ({ command }) => {
    const isBuild = command === 'build';
    let base;
    if (command === 'build') {
        base = '/';
    }
    else {
        base = '/';
    }
    return {
        base,
        publicDir: "public",
        resolve: {
            alias: [
                {
                    find: 'vue-i18n',
                    replacement: 'vue-i18n/dist/vue-i18n.cjs.js',
                },
                {
                    find: '/@',
                    replacement: pathResolve('src') + '/',
                },
            ],
        },
        plugins: createVitePlugins(isBuild),
        css: {},
        server: {
            hmr: { overlay: false },
            port: VITE_PORT,
            open: false,
            cors: true,
            host: '0.0.0.0',
            https: false,
        },
    };
};
//# sourceMappingURL=vite.config.js.map