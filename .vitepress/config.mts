import { defineConfig } from 'vitepress'

const zhSidebar = [
  {
    text: '开始使用',
    items: [
      { text: '快速上手', link: '/getting-started/introduction' },
      { text: '镜像说明', link: '/getting-started/images' },
      { text: 'CLab Guest Tools', link: '/getting-started/guest-tools' },
      { text: '镜像站与时间同步', link: '/getting-started/lcpu-mirror' }
    ]
  },
  {
    text: '计算',
    items: [{ text: '实例管理与规格', link: '/compute/instance-operations' }]
  },
  {
    text: '网络',
    items: [
      { text: '校园网与 VPC', link: '/networking/private-network' },
      { text: '路由器与浮动 IP', link: '/networking/router-and-floating-ip' },
      { text: '安全组', link: '/networking/security-group' }
    ]
  },
  {
    text: '存储',
    items: [
      { text: '云硬盘与存储类型', link: '/storage/volume-type' },
      { text: '备份与恢复', link: '/storage/volume-snapshots-and-backups' },
      { text: '启动盘与数据盘', link: '/storage/advanced' }
    ]
  },
  {
    text: '参考',
    items: [
      { text: '常见问题', link: '/faq' },
      { text: '贡献者与致谢', link: '/contributors' }
    ]
  }
]

const legacySidebar = [
  {
    text: '旧版控制台归档',
    items: [
      { text: '归档说明', link: '/legacy/' },
      { text: '快速上手', link: '/legacy/getting-started/introduction' },
      { text: '更改实例配置', link: '/legacy/compute/instance-operations' },
      { text: '自组网与安全组', link: '/legacy/networking/private-network' }
    ]
  },
  {
    text: '课程专区归档',
    items: [
      { text: '计算机系统导论（ICS）', link: '/legacy/courses/ics' },
      { text: 'CLab for EDA', link: '/legacy/courses/eda' },
      { text: 'CLab for EDA 简明版', link: '/legacy/courses/eda-tldr' }
    ]
  },
  {
    text: '新版文档',
    items: [{ text: '查看新版控制台文档', link: '/getting-started/introduction' }]
  }
]

const enSidebar = [
  {
    text: 'Getting Started',
    items: [
      { text: 'Quick Start', link: '/en/getting-started/introduction' },
      { text: 'Images', link: '/en/getting-started/images' },
      { text: 'CLab Guest Tools', link: '/en/getting-started/guest-tools' },
      { text: 'Mirrors and NTP', link: '/en/getting-started/lcpu-mirror' }
    ]
  },
  {
    text: 'Compute',
    items: [{ text: 'Instances and Flavors', link: '/en/compute/instance-operations' }]
  },
  {
    text: 'Networking',
    items: [
      { text: 'Campus Network and VPC', link: '/en/networking/private-network' },
      { text: 'Routers and Floating IPs', link: '/en/networking/router-and-floating-ip' },
      { text: 'Security Groups', link: '/en/networking/security-group' }
    ]
  },
  {
    text: 'Storage',
    items: [
      { text: 'Volumes and Storage Classes', link: '/en/storage/volume-type' },
      { text: 'Backups and Restore', link: '/en/storage/volume-snapshots-and-backups' },
      { text: 'Boot and Data Disks', link: '/en/storage/advanced' }
    ]
  },
  {
    text: 'Reference',
    items: [
      { text: 'FAQ', link: '/en/faq' },
      { text: 'Contributors', link: '/en/contributors' }
    ]
  }
]

export default defineConfig({
  srcDir: 'docs',
  base: '/docs/',
  cleanUrls: true,
  lastUpdated: true,
  head: [['link', { rel: 'icon', href: '/favicon.ico' }]],

  locales: {
    root: {
      label: '简体中文',
      lang: 'zh-CN',
      title: 'PKU CLab 文档',
      description: '北京大学教学与科研云计算平台文档。',
      themeConfig: {
        logoLink: '/docs/getting-started/introduction',
        nav: [
          { text: 'PKU CLab', link: 'https://clab.pku.edu.cn', target: '_self' },
          {
            text: '文档',
            link: '/getting-started/introduction',
            activeMatch: '^/(?!legacy|en)'
          },
          {
            text: '界面版本',
            items: [
              { text: '新版控制台', link: '/getting-started/introduction' },
              { text: '旧版控制台归档', link: '/legacy/' }
            ]
          }
        ],
        sidebar: {
          '/legacy/': legacySidebar,
          '/': zhSidebar
        },
        footer: {
          message: '由北京大学学生 Linux 俱乐部维护',
          copyright: '© 2024–2026 LCPU Club, licensed under CC BY-SA 4.0'
        },
        docFooter: {
          prev: '上一节',
          next: '下一节'
        },
        lastUpdated: {
          text: '更新于',
          formatOptions: {
            dateStyle: 'full',
            timeStyle: 'medium',
            forceLocale: true
          }
        },
        editLink: {
          pattern: 'https://github.com/lcpu-club/clab_docs/edit/main/docs/:path',
          text: '在 GitHub 上编辑本页'
        },
        outline: {
          label: '本页目录'
        },
        langMenuLabel: '切换语言',
        darkModeSwitchLabel: '外观主题',
        lightModeSwitchTitle: '切换至亮色模式',
        darkModeSwitchTitle: '切换至暗色模式',
        sidebarMenuLabel: '目录',
        returnToTopLabel: '回到顶部'
      }
    },
    en: {
      label: 'English',
      lang: 'en-US',
      title: 'PKU CLab Docs',
      description: 'Documentation for the PKU CLab cloud platform.',
      themeConfig: {
        logoLink: '/docs/en/getting-started/introduction',
        nav: [
          { text: 'PKU CLab', link: 'https://clab.pku.edu.cn', target: '_self' },
          {
            text: 'Docs',
            link: '/en/getting-started/introduction',
            activeMatch: '^/en/'
          },
          {
            text: 'UI Version',
            items: [
              { text: 'New Console', link: '/en/getting-started/introduction' },
              { text: 'Legacy Console Archive (ZH)', link: '/legacy/' }
            ]
          }
        ],
        sidebar: {
          '/en/': enSidebar
        },
        footer: {
          message: 'Maintained by Peking University Linux Club (LCPU)',
          copyright: '© 2024–2026 LCPU Club, licensed under CC BY-SA 4.0'
        },
        docFooter: {
          prev: 'Previous',
          next: 'Next'
        },
        lastUpdated: {
          text: 'Last updated',
          formatOptions: {
            dateStyle: 'medium',
            timeStyle: 'short'
          }
        },
        editLink: {
          pattern: 'https://github.com/lcpu-club/clab_docs/edit/main/docs/:path',
          text: 'Edit this page on GitHub'
        },
        outline: {
          label: 'On this page'
        }
      }
    }
  },

  themeConfig: {
    logo: '/logo.svg',
    socialLinks: [{ icon: 'github', link: 'https://github.com/lcpu-club' }],
    externalLinkIcon: true,
    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: {
                buttonText: '搜索',
                buttonAriaLabel: '搜索'
              },
              modal: {
                displayDetails: '显示详细列表',
                resetButtonTitle: '重置搜索',
                backButtonTitle: '关闭搜索',
                noResultsText: '没有找到相关结果',
                footer: {
                  selectText: '选择',
                  selectKeyAriaLabel: '回车',
                  navigateText: '切换',
                  navigateUpKeyAriaLabel: '上箭头',
                  navigateDownKeyAriaLabel: '下箭头',
                  closeText: '关闭',
                  closeKeyAriaLabel: 'Esc'
                }
              }
            }
          }
        }
      }
    }
  }
})
