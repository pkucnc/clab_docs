import { h } from 'vue'
import DefaultTheme from 'vitepress/theme-without-fonts'
import UiVersionBanner from './UiVersionBanner.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'doc-before': () => h(UiVersionBanner)
    })
  }
}
