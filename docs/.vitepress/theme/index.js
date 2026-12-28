import { h } from 'vue'
import DefaultTheme from 'vitepress/theme-without-fonts'
import Release from './Release.vue'
import NotFound from './NotFound.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  Layout: () => h(DefaultTheme.Layout, null, {
    'doc-footer-before': () => h(Release),
    'not-found': () => h(NotFound),
  }),
}
