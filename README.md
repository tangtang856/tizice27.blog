# tizice27.blog — 首选机场梯子推荐知识库与百科全书（纯 HTML + 原生 CSS）

采用纯静态 HTML5 与原生 CSS 构建的零构建器、轻量级知识库与百科全书网站，围绕「首选机场梯子推荐」主题系统组织协议百科、场景推荐、评分排行、实测档案、客户端教程与专栏更新日志。

全站所有 CSS、JS、图片及站内链接均采用标准相对路径（如 `css/style.css`、`../css/style.css`、`wiki/index.html`），不依赖任何构建工具或外部前端框架：
- **本地直接双击打开（`file://` 协议）**：全部页面、样式、配图、目录跳转与本地搜索均可正常加载与跳转。
- **线上部署（`https://tizice27.blog`）**：可直接将整个站点根目录上传至 Cloudflare Pages、Vercel、GitHub Pages 或 Nginx 静态服务器秒级上线。

## 一、目录结构

```text
├── index.html                  # 首页
├── about.html                  # 关于本站
├── contact.html                # 联系我们
├── privacy.html                # 隐私说明
├── search.html                 # 站内搜索（离线/线上均可用）
├── 404.html                    # 404 错误页
├── sitemap.xml                 # XML 站点地图
├── robots.txt                  # 搜索引擎抓取规则
├── llms.txt                    # GEO / 大模型索引导览
├── css/
│   └── style.css               # 原生轻量样式表
├── js/
│   ├── main.js                 # 移动端导航切换与本地检索交互
│   └── search-data.js          # 本地离线/线上通用搜索索引数据
├── images/                     # favicon、OG 封面图与 1200×675 语义化 SVG 配图
├── templates/
│   └── article-template.html   # 纯 HTML 新条目编写模板
├── wiki/                       # 知识库栏目及词条页
├── recommend/                  # 推荐栏目及选型指南页
├── ranking/                    # 排行栏目及评估模型页
├── reviews/                    # 测评栏目及实测档案页
├── tutorials/                  # 使用教程栏目及操作指南页
├── blog/                       # 博客文章栏目（含分页 page-2.html）
└── tags/                       # 全站标签索引及各主题标签归档页
```

## 二、本地预览方式

1. **直接双击预览（`file://`）**：在文件管理器中直接双击 `index.html`（或任意子目录 `.html` 文件）即可在浏览器完整浏览、点击跳转、切换移动端菜单并使用站内搜索。
2. **可选本地 HTTP 服务预览**：如需模拟线上域名根目录环境，可在站点根目录运行任意轻量静态服务（例如 `python -m http.server 8080` 或 `npx serve .`）。

## 三、持续新增与维护方法

1. 复制 [templates/article-template.html](templates/article-template.html) 到目标栏目目录（例如 `wiki/new-topic.html`）。
2. 修改 `<title>`、`meta description`、`canonical`、Open Graph、JSON-LD 结构化数据与正文内容。
3. 保持所有站内跳转、样式与图片均使用相对路径（一级子目录使用 `../css/style.css`、`../images/...`、`../index.html`），避免以 `/` 开头。
4. 同步将该页面链接加入对应栏目索引页、`sitemap.xml` 及 `js/search-data.js` 即可。

## 四、部署到 `tizice27.blog`

- **Cloudflare Pages / Netlify / Vercel / GitHub Pages**：直接绑定仓库根目录作为发布目录（无需设置构建命令，或保持为空）。
- **Nginx 自有服务器**：将根目录文件上传至 `/var/www/tizice27.blog`，配置：

```nginx
server {
    listen 443 ssl http2;
    server_name tizice27.blog;

    root /var/www/tizice27.blog;
    index index.html;

    error_page 404 /404.html;

    location / {
        try_files $uri $uri/ =404;
    }

    location ~* \.(css|js|svg|png|webp|jpg)$ {
        expires 30d;
        add_header Cache-Control "public, immutable";
    }
}
```
