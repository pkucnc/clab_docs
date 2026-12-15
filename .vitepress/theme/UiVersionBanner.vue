<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useData, useRoute, withBase } from 'vitepress'

const route = useRoute()
const { lang } = useData()

const uiMode = ref<'next' | 'legacy' | 'unknown'>('unknown')

onMounted(() => {
  const cookies = document.cookie.split(';').map((c) => c.trim())
  const hasNext = cookies.some((c) => c === 'clab_ui=next')
  uiMode.value = hasNext ? 'next' : 'legacy'
})

const isLegacyPage = computed(() => route.path.includes('/legacy'))
const isEnglish = computed(() => lang.value.startsWith('en'))

const correspondingNewPath = computed(() => {
  const stripped = route.path.replace(/^\/docs/, '').replace(/^\/legacy/, '')
  if (!stripped || stripped === '/') {
    return withBase('/getting-started/introduction')
  }
  return withBase(stripped)
})

const legacyArchivePath = computed(() => withBase('/legacy/'))
</script>

<template>
  <div v-if="isLegacyPage" class="ui-version-banner ui-version-banner--warning">
    <p v-if="uiMode === 'next'">
      <strong>旧版控制台归档文档：</strong>检测到您当前正在使用新版控制台（CLab
      Console），建议直接阅读
      <a :href="correspondingNewPath">对应的新版文档 →</a>
    </p>
    <p v-else>
      <strong>旧版控制台归档文档：</strong>本页面对应旧版 Skyline
      界面，已停止更新。推荐在控制台顶栏点击「切换新版」体验新版界面并查看
      <a :href="correspondingNewPath">新版文档 →</a>
    </p>
  </div>

  <div v-else-if="uiMode === 'legacy'" class="ui-version-banner ui-version-banner--info">
    <p v-if="isEnglish">
      <strong>New Console Docs:</strong> This guide covers the new CLab Console UI. If you are still
      on the legacy Skyline interface, click <em>Switch to New UI</em> in the console header or view
      the <a :href="legacyArchivePath">Legacy UI Archive (ZH) →</a>
    </p>
    <p v-else>
      <strong>新版控制台文档：</strong>本指南适用于新版 CLab 控制台。如果您当前仍在使用旧版 Skyline
      界面，可在控制台顶栏点击「切换新版界面」，或查阅
      <a :href="legacyArchivePath">旧版控制台归档文档 →</a>
    </p>
  </div>
</template>
