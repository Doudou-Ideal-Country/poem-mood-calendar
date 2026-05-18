const WorkboxWebpackPlugin = require('workbox-webpack-plugin');

module.exports = {
  webpack: {
    configure: (webpackConfig) => {
      // 在生产环境中添加 Workbox 插件
      if (process.env.NODE_ENV === 'production') {
        webpackConfig.plugins.push(
          new WorkboxWebpackPlugin.GenerateSW({
            clientsClaim: true,
            skipWaiting: true,
            exclude: [/\.map$/, /asset-manifest\.json$/],
            swDest: 'sw.js', // 输出的 service worker 文件名
            maximumFileSizeToCacheInBytes: 10000000, // 10MB
            runtimeCaching: [
              {
                urlPattern: /^https:\/\/fonts\.googleapis\.com/,
                handler: 'StaleWhileRevalidate',
                options: {
                  cacheName: 'google-fonts-stylesheets',
                },
              },
              {
                urlPattern: /^https:\/\/fonts\.gstatic\.com/,
                handler: 'CacheFirst',
                options: {
                  cacheName: 'google-fonts-webfonts',
                  cacheableResponse: {
                    statuses: [0, 200],
                  },
                  expiration: {
                    maxAgeSeconds: 60 * 60 * 24 * 365, // 1 year
                    maxEntries: 30,
                  },
                },
              },
              {
                urlPattern: /\.(png|jpg|jpeg|svg|gif|webp)$/,
                handler: 'CacheFirst',
                options: {
                  cacheName: 'images-cache',
                  cacheableResponse: {
                    statuses: [0, 200],
                  },
                  expiration: {
                    maxAgeSeconds: 30 * 24 * 60 * 60, // 30 days
                    maxEntries: 100,
                  },
                },
              },
              {
                urlPattern: /^https:\/\/api\.openweathermap\.org/, // 如果你使用天气 API
                handler: 'NetworkFirst',
                options: {
                  cacheName: 'weather-api-cache',
                  expiration: {
                    maxAgeSeconds: 5 * 60, // 5 minutes
                  },
                },
              },
            ],
          })
        );
      }

      return webpackConfig;
    },
  },
};