<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useData, useRoute, withBase } from 'vitepress'

const route = useRoute()
const { lang } = useData()

const uiMode = ref<'next' | 'legacy' | 'unknown'>('unknown')

onMounted(() => {
  const cookies = document.cookie.split(';').map((c) => c.trim())
  const isLegacy = cookies.some((c) => c === 'clab_ui=legacy')
  uiMode.value = isLegacy ? 'legacy' : 'next'
})

const isLegacyPage = computed(() => route.path.includes('/legacy'))
const isEnglish = computed(() => lang.value.startsWith('en'))

const correspondingNewPath = computed(() => {
  const stripped = route.path.replace(/^\/docs/, '').replace(/^\/legacy/, '')
  if (!stripped || stripped === '/' || stripped.startsWith('/courses')) {
    return withBase('/getting-started/introduction')
  }
  return withBase(stripped)
})

const legacyArchivePath = computed(() => withBase('/legacy/'))
</script>

<template>
  <div v-if="isLegacyPage" class="ui-version-banner ui-version-banner--warning">
    <p v-if="uiMode === 'next'">
      <strong>旧版控制台归档：</strong>检测到您当前正在使用新版控制台，建议查阅
      <a :href="correspondingNewPath">新版文档</a>。
    </p>
    <p v-else>
      <strong>旧版控制台归档：</strong
      >本页面对应旧版控制台界面，已停止更新。您可以在控制台顶栏点击“切换新版界面”，并查阅
      <a :href="correspondingNewPath">新版文档</a>。
    </p>
  </div>

  <div v-else-if="uiMode === 'legacy'" class="ui-version-banner ui-version-banner--info">
    <p v-if="isEnglish">
      <strong>New Console Docs:</strong> This documentation covers the new console UI. If you are
      using the legacy interface, click <em>Switch to New UI</em> in the console header or browse
      the <a :href="legacyArchivePath">Legacy Archive (ZH)</a>.
    </p>
    <p v-else>
      <strong>新版控制台文档：</strong
      >本页面对应新版控制台界面。如果您当前仍在使用旧版界面，可以在控制台顶栏点击“切换新版界面”，或查看
      <a :href="legacyArchivePath">旧版控制台归档</a>。
    </p>
  </div>
</template>
