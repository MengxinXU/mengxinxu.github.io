# 个人学术主页

基于 [al-folio v1.0](https://github.com/alshedivat/al-folio/tree/v1.0) 和 Jekyll 的单页学术主页。About、Publications 和 Service 都在首页，顶部导航可跳到对应区块。

## 更新内容

| 内容                       | 文件                                                                       |
| -------------------------- | -------------------------------------------------------------------------- |
| 姓名、站点描述             | `_config.yml`                                                              |
| 单位、简介、头像和个人链接 | `_pages/about.md`。头像存放在 `assets/img/`，用 `profile.image` 指定文件名 |
| 论文与预览媒体             | `_bibliography/papers.bib`，预览素材存放在 `assets/research/`              |
| 学术服务                   | `_data/service.yml`，用 `role`、`venue` 和 `year` 填写每条记录             |

论文按年份倒序排列。期刊写在 `journal`，会议写在 `booktitle`。左侧预览可用 `preview_video` 指定 MP4，或用 `preview` 指定 GIF、WebP 或静态图。`preview_poster` 是视频封面或动图的静态版本，`preview_alt` 简短描述画面。站内素材用 `/assets/` 开头的路径，外部素材用完整的 HTTPS 链接。al-folio 旧条目里只写文件名的 `preview` 仍从 `assets/img/publication_preview/` 读取。

```bibtex
@article{your-paper,
  title          = {Your Paper Title},
  author         = {Last, First},
  journal        = {Your Journal},
  year           = {2026},
  preview_video  = {/assets/research/your-demo.mp4},
  preview_poster = {/assets/research/your-cover.webp},
  preview_alt    = {A short description of the demo},
  pdf            = {/assets/pdf/your-paper.pdf},
  code           = {https://github.com/your-name/your-project}
}
```

每篇论文左侧都有预览位置，缺少素材时留白。填写 `doi` 后，右侧的 Paper 链接会打开对应的出版页面。

## 本地预览

在装有 Ruby 3.3 和 Node.js 的环境运行。Windows 可以使用 WSL。

```bash
bundle install
bundle exec jekyll serve
```

## GitHub Pages

将源码推到你自己的 `<用户名>.github.io` 仓库的 `main` 分支。在仓库 **Settings → Pages → Source** 选择 **GitHub Actions**，再从 **Actions** 运行 **Deploy academic homepage**。部署流程会读取 Pages 的站点域名和路径，也支持部署到普通项目仓库。
