const webpack = require('webpack')

module.exports = {
    publicPath: '/',
    assetsDir: 'static',
    productionSourceMap: false,
    configureWebpack: {
        plugins: [
            new webpack.ProvidePlugin({
                $: "jquery",
                jQuery: "jquery",
                "windows.jQuery": "jquery"
            })
        ]
    },
    devServer: {
        port: 8080,
        proxy: {
            "/image": {
                target: "http://127.0.0.1:8081",
                changeOrigin: true
            },
            "/api": {
                target: "http://127.0.0.1:8081",
                changeOrigin: true
            }
        }
    }
};