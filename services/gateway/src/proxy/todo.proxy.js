const httpProxyMiddleware = require('http-proxy-middleware')

module.exports = httpProxyMiddleware.createProxyMiddleware({
    target: process.env.TODO_SERVICE,
    changeOrigin: true,
    pathRewrite: { '^/api/v1/todos': '' },
    on: {
        proxyReq: (proxyReq, req) => {
            console.log('➡️ Forwarding:', req.method, req.originalUrl)
        },
        proxyRes: proxyRes => {
            console.log('⬅️ Response:', proxyRes.statusCode)
        },
        error: err => {
            console.error('❌ Proxy Error:', err.message)
        },
    },
})
