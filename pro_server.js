import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import express from 'express'
// import { createServer as createViteServer } from 'vite'

const __dirname = path.dirname(fileURLToPath(import.meta.url))


async function createServer() {
  console.log(1111);
  
  const app = express()

  console.log(111);
  
    // 生产环境：使用静态文件中间件
    app.use(express.static(path.resolve(__dirname, './dist/client/assets')))
  app.use('*', async (req, res) => {
    console.log(222);
    
    try {
      const url = req.originalUrl
      console.log(url,"url");
      
      let template, render
      
        // 生产环境：读取打包后的文件
        template = fs.readFileSync(
          path.resolve(__dirname, './dist/client/index.html'),
          'utf-8'
        )
        console.log(template,"template");
        
        // 导入生产环境的服务器入口
        const { render: serverRender } = await import('./dist/server/entry-server.js')
        render = serverRender
      
      

      // 渲染应用
      const { appHtml, preloadLinks } = await render(url)
     
      

      // 注入渲染结果到模板
      
        const html = template
        .replace(`<!--preload-links-->`, preloadLinks)
        .replace(`<!--dist-html-->`, appHtml)

      res.status(200).set({ 'Content-Type': 'text/html' }).end(html)

      
      
    } catch (e) {
    
    
      
      res.status(500).end(e.message)
    }
  })

  app.listen(3000, () => {
    console.log('Server running at http://localhost:3000')
  })
}

createServer()
    