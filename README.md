# 国际商务与金融英文文献精读：原文 · 译文 · 小结

两篇开放获取（Open Access）英文论文的**全文段落对照翻译**（英文原文 + 中文译文），主题覆盖国际商务领域的两个金融切口：**跨国并购与收购方长期绩效**、**中小企业贸易融资与去中心化 AI 编排**。

- 检索来源：**必应国际版**（Bing 国际版，英文检索，限定 `open access`）
- 文献类型：2024 年发表的 MDPI 开放获取论文，均为 **CC BY 4.0** 许可，可合法复制、翻译与再分发（需署名）
- 交付格式：Markdown（GitHub 可直接渲染），附原文 PDF 备查

---

## 目录结构

```
finance-ib-papers/
├── README.md                                              # 本文件：项目说明 + 文献信息 + 小结
├── SUMMARY.md                                             # 小结（299 字，≤300 字）
├── 01-cross-border-MA-post-acquisition-performance.md     # 文献一：原文与译文对照（含图表、附录）
├── 02-sme-trade-finance-decentralized-ai.md               # 文献二：原文与译文对照（含 RDF 代码块）
├── sources/
│   ├── khan-kalisz-2024-economies-12-00172.pdf            # 文献一原文 PDF
│   └── alirezaie-etal-2024-jrfm-17-00038.pdf              # 文献二原文 PDF
└── site/                                                  # VitePress 在线阅读网站（Cloudflare Pages 部署）
    ├── package.json
    ├── index.md                                           # 首页
    ├── overview.md                                        # 检索与选文说明
    ├── summary.md                                         # 小结 + 两篇一句话对比
    ├── papers/paper1.md, papers/paper2.md                 # 两篇全文对照页
    ├── public/                                            # favicon、首页插图
    └── .vitepress/
        ├── config.mts                                     # 站点配置（导航、侧栏、搜索）
        ├── bilingual.ts                                   # 自定义 markdown-it 插件：把【原文】/【译文】段落渲染为左右双栏
        └── theme/                                         # 主题入口 + 双栏对照样式
```

---

## 文献信息

### 文献一：跨国并购后收购方的并购后经营绩效

| 项目 | 内容 |
|---|---|
| 英文标题 | Post-Acquisition Operating Performance of Acquiring Firms following Cross-Border Mergers and Acquisitions |
| 作者 | Aamir Khan（Université Côte d'Azur, GREDEG）；David Kalisz（Paris School of Business，通讯作者） |
| 期刊 | *Economies*, 2024, 12(7), 172 |
| DOI | [10.3390/economies12070172](https://doi.org/10.3390/economies12070172) |
| 许可 | CC BY 4.0（MDPI 开放获取） |
| 研究方法 | 两步系统 GMM 动态面板；2000—2022 年 287 笔法国企业跨国并购 |
| 核心结论 | 并购经验（连续收购）与行业相关性显著提升并购后 ROA；制度质量、文化相似性对二者关系具有正向调节作用 |
| 文件 | [01-cross-border-MA-post-acquisition-performance.md](./01-cross-border-MA-post-acquisition-performance.md) |

### 文献二：面向透明高效的中小企业贸易融资——去中心化数据与人工智能编排

| 项目 | 内容 |
|---|---|
| 英文标题 | Decentralized Data and Artificial Intelligence Orchestration for Transparent and Efficient Small and Medium-Sized Enterprises Trade Financing |
| 作者 | Marjan Alirezaie、William Hoffman（Flybits Labs）；Paria Zabihi（Toronto Metropolitan University）；Hossein Rahnama（MIT Media Lab / TMU）；Alex Pentland（MIT Media Lab） |
| 期刊 | *Journal of Risk and Financial Management*, 2024, 17(1), 38 |
| DOI | [10.3390/jrfm17010038](https://doi.org/10.3390/jrfm17010038) |
| 许可 | CC BY 4.0（MDPI 开放获取） |
| 研究方法 | 神经符号（neuro-symbolic）架构设计 + 概念验证（RDF 知识图谱、LLM 微调、形式化推理器） |
| 核心结论 | 以"去中心化数据 + 编排式 AI"打通中小企业装运前贸易融资：原始数据不出域、仅传递洞见，实现现金流预测、贷款定价与风险规则的联动校验 |
| 文件 | [02-sme-trade-finance-decentralized-ai.md](./02-sme-trade-finance-decentralized-ai.md) |

---

## 在线阅读网站（VitePress）

站点由 VitePress 构建，部署在 **Cloudflare Pages**，老师打开链接即可阅读；每段原文与译文以**左右双栏卡片**展示（手机端自动改为上下堆叠），支持深色模式、全文搜索与页面目录。

### 本地预览

```bash
cd site
npm install
npm run dev        # 本地开发：http://localhost:5173
npm run build      # 构建产物输出到 site/.vitepress/dist
npm run preview    # 本地预览构建结果：http://localhost:4173
```

### Cloudflare Pages 部署

1. 登录 Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**，选择本仓库 `Bin-hy/Open-Access`。
2. 构建设置填写：
   - **Framework preset**：VitePress（或 None）
   - **Root directory**：`site`
   - **Build command**：`npm run build`
   - **Build output directory**：`.vitepress/dist`
   - **环境变量**（可选）：`NODE_VERSION=20`
3. 点击 **Save and Deploy**，约 1—2 分钟后获得 `https://<project>.pages.dev` 链接；之后每次 `git push` 到 `main` 都会自动重新部署。

> 也可以不接 Git，直接在本地用 Wrangler 发布：`cd site && npm run build && npx wrangler pages deploy .vitepress/dist --project-name=open-access-papers`。

## 检索与选文说明

1. **检索入口**：必应国际版（Bing 国际版，`www.bing.com` 国际版检索），以英文关键词检索并限定开放获取来源。
2. **检索式（示例）**：
   - `open access journal article international business finance FDI cross-border M&A firm performance 2024 MDPI`
   - `open access "digital finance" OR "trade finance" SME export international business journal article 2023 2024`
3. **筛选标准**：
   - 主题归属国际商务（跨国并购 / 跨境供应链与贸易融资）；
   - 核心议题为金融、财务问题（绩效、融资、信用风险、定价）；
   - 全文开放获取（CC BY），便于完整对照翻译与合法分享；
   - 2024 年发表、篇幅适中（各 10 页左右）、方法与结论清晰，适合作为专业英语精读材料。
4. **翻译处理**：
   - 逐段对照：`【原文】` 为期刊英文原段，`【译文】` 为中文翻译；
   - 表格保留原始数据，表头与变量名译为中文（附英文原名）；公式保持原样；
   - RDF 三元组等代码块保持原样，仅翻译自然语言查询与模型回复；
   - 参考文献按学术惯例保留英文原貌，不作翻译；
   - 术语首次出现时附英文原词，如"广义矩估计（GMM）""制度基础观（institutional-based view）"。

---

## 小结（299 字）

两篇论文从跨国并购与贸易融资切入国际商务的金融议题。Khan与Kalisz（2024）以 287笔法国跨国并购为样本，用系统GMM检验长期绩效，发现并购经验与行业相关性显著提升并购后ROA，制度质量与文化相似性对二者关系均具正向调节作用，可见"干中学"与东道国制度环境共同决定跨境收购成败。Alirezaie等（2024）针对中小企业装运前融资难，提出"去中心化数据＋编排式AI"框架：以RDF知识图谱统一机器学习、推理器与大语言模型的输出，原始数据不出域、仅传递洞见，联动现金流预测、贷款定价与风险约束。两者共同表明：国际商务中的金融决策既依赖经验与制度等软条件，也需数据治理与技术架构的硬支撑。

> 另见 [SUMMARY.md](./SUMMARY.md)。

---

## 版权与引用

- 两篇原文版权归各自作者所有，均以 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 许可发表；本仓库的中文译文为学习研究用途的演绎作品，同样以 CC BY 4.0 共享，转载请保留作者、期刊、DOI 与本仓库出处。
- 引用原文请使用期刊官方引用格式（见各篇文首"出处"与文末参考文献）。

## 推送到 GitHub（参考命令）

```bash
cd finance-ib-papers
git init
git add .
git commit -m "docs: add bilingual translations of two open-access finance/IB papers"
git branch -M main
git remote add origin <你的仓库地址>
git push -u origin main
```
