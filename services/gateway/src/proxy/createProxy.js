const { createProxyMiddleware,fixRequestBody } = require('http-proxy-middleware')
module.exports = ({ target, pathRewrite }) => {
    return createProxyMiddleware({
        target: target,
        pathRewrite: pathRewrite,
        changeOrigin: true,
        on: {
            proxyReq: (proxyReq, req) => {
                console.log('➡️ Forwarding:', req.method, req.originalUrl)
                fixRequestBody(proxyReq,req)
            },
            proxyRes: proxyRes => {
                console.log('⬅️ Response:', proxyRes.statusCode)
            },
            error: err => {
                console.error('❌ Proxy Error:', err.message)
            },
        },
    })
}
