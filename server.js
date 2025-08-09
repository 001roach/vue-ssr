import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import express from 'express'
import { createServer as createViteServer } from 'vite'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const isProduction = process.env.NODE_ENV === 'production'
console.log(isProduction,"isProduction");

async function createServer() {
  const app = express()
let vite
  if (isProduction) {
    // 生产环境：使用静态文件中间件
    app.use(express.static(path.resolve(__dirname, 'dist/client')))
  }else{
 // 创建vite服务器
   vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'custom'
  })

  app.use(vite.middlewares)
  }
 

  app.use('*', async (req, res) => {
    try {
      const url = req.originalUrl
      let template, render
      if (!isProduction) {
        // 开发环境：读取并转换模板
        template = fs.readFileSync(
          path.resolve(__dirname, 'index.html'),
          'utf-8'
        )
        template = await vite.transformIndexHtml(url, template)
        
        // 加载服务器入口
        const { render: serverRender } = await vite.ssrLoadModule('/src/entry-server.js')
        render = serverRender
      }else {
        // 生产环境：读取打包后的文件
        template = fs.readFileSync(
          path.resolve(__dirname, 'dist/client/index.html'),
          'utf-8'
        )
        console.log();
        
        // 导入生产环境的服务器入口
        const { render: serverRender } = await import('./dist/server/entry-server.js')
        render = serverRender
      }
      

      // 渲染应用
      const { appHtml, preloadLinks } = await render(url)
     
      

      // 注入渲染结果到模板
      if(!isProduction){
      const html = template
        .replace(`<!--preload-links-->`, preloadLinks)
        .replace(`<!--app-html-->`, appHtml)

      res.status(200).set({ 'Content-Type': 'text/html' }).end(html)
    
      }else{
        const html = template
        .replace(`<!--preload-links-->`, preloadLinks)
        .replace(`<!--dist-html-->`, appHtml)

      res.status(200).set({ 'Content-Type': 'text/html' }).end(html)

      }
      
    } catch (e) {
    
      vite.ssrFixStacktrace(e)
      
      res.status(500).end(e.message)
    }
  })

  app.listen(3000, () => {
    console.log('Server running at http://localhost:3000')
  })
}

createServer()
    