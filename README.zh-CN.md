<div align="center">

# Research Skyline · 科研天际线

**如果把你的研究生涯建成一座城市，它会是什么模样？**

每篇论文是一栋楼。引用越多，楼就越高。

**[生成我的天际线](https://researchskyline.fun/)** · [探索 Geoffrey Hinton 的城市](https://researchskyline.fun/?person=A5108093963&light=sunset&format=1500) · [嵌入个人主页](#嵌入个人主页) · [English](./README.md)

[![Geoffrey Hinton 从 1976 年到 2026 年的科研天际线回放](./docs/hinton.gif)](https://researchskyline.fun/?person=A5108093963&light=sunset&format=1500)

</div>

留意 2015 年拔地而起的最高楼：它代表论文 *Deep learning*。回放按发表年份逐年展示论文，楼高反映的是当前引用次数，而非当年的引用次数。[查看静态图](./docs/hinton-card.png)

## 生成你的天际线

1. 在 [Research Skyline](https://researchskyline.fun/) 输入姓名、ORCID 或 OpenAlex 作者 ID。核对机构和论文，避免选中同名作者。也可以用 **Import CSV** 导入本地数据，文件不会上传。
2. 选择日出或日落，尝试不同的建筑风格，再选出最多三篇想在海报上标注的论文。
3. 分享链接、下载 PNG 海报，或在支持的浏览器中将回放保存为 MP4 或 WebM 视频。无需注册。

## 六位 AI 研究者的天际线

点击海报查看对应论文。每座城市单独计算楼高比例，不宜跨城市比较楼高。

| Geoffrey Hinton | Fei-Fei Li | Yann LeCun |
|:---:|:---:|:---:|
| [![日落·经典](./docs/hinton.jpg)](https://researchskyline.fun/?person=A5108093963&light=sunset&format=562.5) | [![日出·玻璃](./docs/li.jpg)](https://researchskyline.fun/?person=A5100450462&style=glass&light=sunrise&format=562.5) | [![日出·装饰艺术](./docs/lecun.jpg)](https://researchskyline.fun/?person=A5001226970&style=deco&light=sunrise&format=562.5) |
| **Demis Hassabis** | **Yoshua Bengio** | **Andrew Ng** |
| [![日落·曲线](./docs/hassabis.jpg)](https://researchskyline.fun/?person=A5005349213&style=curves&light=sunset&format=562.5) | [![日落·玻璃](./docs/bengio.jpg)](https://researchskyline.fun/?person=A5086198262&style=glass&light=sunset&format=562.5) | [![日出·经典](./docs/ng.jpg)](https://researchskyline.fun/?person=A5102617494&light=sunrise&format=562.5) |

数据来自 [OpenAlex](https://openalex.org/)，可能存在遗漏或归属错误。以上示例为独立制作，不代表研究者本人推荐本项目。

## 嵌入个人主页

打开单个作者的完整档案，选择 **Embed card → Copy Markdown**，将代码粘贴到 GitHub 个人主页的 README 中。卡片会根据 OpenAlex 的数据更新，无需配置 GitHub Actions。

```markdown
[![科研天际线](https://researchskyline.fun/card/A5108093963.png?style=glass&light=sunrise)](https://researchskyline.fun/?person=A5108093963&style=glass&light=sunrise)
```

将两处 `A5108093963` 替换为你的 OpenAlex 作者 ID。若使用本地 CSV、合并档案或排除了部分论文，请下载 PNG 以保留当前选择。[样式和缓存说明](./docs/guide.md#live-cards)

## 本地运行

使用 Node.js 22 或更高版本：

```sh
npm ci
npm start
```

打开 [localhost:4173](http://127.0.0.1:4173)。无需构建前端。提交前请运行 `npm test`。

[配置与数据说明](./docs/guide.md) · [参与贡献](./CONTRIBUTING.md) · [反馈问题](https://github.com/citesky/researchskyline/issues) · [支持项目](https://ko-fi.com/researchskyline) · [MIT 许可证](./LICENSE)
