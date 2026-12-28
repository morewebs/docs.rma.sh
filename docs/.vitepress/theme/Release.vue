<script setup>
import { useData } from 'vitepress'
const { theme } = useData()
</script>

<template>
  <p class="release">These pages describe RMA {{ theme.release }}. <a :href="`https://github.com/morewebs/RMA/releases/tag/v${theme.release}`">See the release</a></p>
</template>
