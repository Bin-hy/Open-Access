import { defineConfig } from 'vitepress'
import { bilingualPlugin } from './bilingual'

export default defineConfig({
  lang: 'zh-CN',
  title: '国际商务与金融文献精读',
  description: '两篇开放获取（CC BY 4.0）英文论文的原文 · 译文逐段对照精读',
  base: '/',
  cleanUrls: true,
  lastUpdated: false,
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#3b6cf6' }]
  ],
  markdown: {
    math: true,
    config(md) {
      md.use(bilingualPlugin)
    }
  },
  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '文献一 · 跨国并购', link: '/papers/paper1' },
      { text: '文献二 · 贸易融资', link: '/papers/paper2' },
      { text: '小结', link: '/summary' },
      { text: '检索说明', link: '/overview' }
    ],
    sidebar: [
      {
        text: '开始',
        items: [
          { text: '首页', link: '/' },
          { text: '检索与选文说明', link: '/overview' },
          { text: '小结（299 字）', link: '/summary' }
        ]
      },
      {
        text: '文献一',
        items: [
          { text: '跨国并购后收购方的并购后经营绩效', link: '/papers/paper1' }
        ]
      },
      {
        text: '文献二',
        items: [
          { text: '中小企业贸易融资：去中心化数据与 AI 编排', link: '/papers/paper2' }
        ]
      }
    ],
    outline: {
      level: [2, 3],
      label: '本页目录'
    },
    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: '搜索文档',
            buttonAriaLabel: '搜索文档'
          },
          modal: {
            noResultsText: '没有找到相关内容',
            resetButtonTitle: '清除查询条件',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭'
            }
          }
        }
      }
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/Bin-hy/Open-Access' }
    ],
    docFooter: {
      prev: '上一篇',
      next: '下一篇'
    },
    outlineTitle: '本页目录',
    footer: {
      message: '原文版权归原作者所有，以 CC BY 4.0 许可发表；中文译文以 CC BY 4.0 共享。',
      copyright: 'Built with VitePress · Deployed on Cloudflare Pages'
    }
  }
})
