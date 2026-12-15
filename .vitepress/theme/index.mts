import { h } from 'vue'
import DefaultTheme from 'vitepress/theme-without-fonts'
import type { EnhanceAppContext } from 'vitepress'
import UiVersionBanner from './UiVersionBanner.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'doc-before': () => h(UiVersionBanner)
    })
  },
  enhanceApp({ router }: EnhanceAppContext) {
    if (typeof window === 'undefined') return
    const reloadOnce = (href: string) => {
      const key = `clab-docs-reload:${href}`
      if (!sessionStorage.getItem(key)) {
        sessionStorage.setItem(key, '1')
        window.location.replace(href)
      }
    }
    // Recover open tabs when a newer deployment replaces hashed JS chunks
    window.addEventListener('vite:preloadError', () => reloadOnce(window.location.href))
    router.onAfterRouteChange = () => {
      if (router.route.data?.isNotFound) {
        reloadOnce(window.location.href)
      }
    }
  }
}
