# 序物 · ATELIER — 双语商业展示站（中 / EN）

一个克制、有设计感的响应式双语（中文 / English）商业展示与询价网站模板，托管于 **Cloudflare Pages / Workers**（免费商用，静态流量不限额度）。

- Cloudflare 线上地址：`https://zxcvbnfdsa-store.my-commerce-site.workers.dev`
- GitHub Pages 线上地址（0 元免域名）：`https://bytephoton.github.io/atelier-store/`
- GitHub 仓库：`https://github.com/BytePhoton/atelier-store`

## 主要特性

- **完整中英文切换（`中 / EN`）**：导航、标题、目录、详情弹窗、意向清单、复制话术、FAQ、下载手册均支持实时双语切换，并记住访客选择。
- **画廊编辑风设计**：暖米色画布、衬线展示标题、低饱和墨绿与暖铜点缀、内置矢量艺术构图（无外链依赖，加载快）。
- **轻量简洁的结构**：通用占位商品与服务，不绑定具体行业，方便随时替换成你的真实业务。
- **意向清单**：支持加减数量、刷新保留、语言切换自动同步翻译，并可一键复制询价摘要。

## 如何修改内容并更新上线

1. 打开 `public/site-config.js`，编辑里面的中英文内容（`ui.zh` / `ui.en`、`offerings`、`contact`、`faqs` 等）。
2. 如需替换可下载手册，直接替换 `public/downloads/catalog-zh.txt` 和 `public/downloads/catalog-en.txt`（或改为你的 PDF 并在 `site-config.js` 的 `catalogDownload` 中更新路径）。
3. 保存后在项目目录运行：

```powershell
# 更新到 Cloudflare Workers / Pages
npm run deploy

# 更新到 GitHub Pages（先提交 git 修改）
npm run deploy:github
```

几秒钟后线上网站即自动更新。

## 本地预览

```powershell
npm run preview
```
