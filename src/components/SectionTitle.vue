<script setup lang="ts">
defineProps<{
  index: string
  title: string
  lead: string
}>()
</script>

<template>
  <div class="mb-10 matrix-reveal">
    <div class="mb-4 flex items-center gap-3 text-sm font-medium uppercase tracking-[0.35em] text-emerald-300/70">
      <span>{{ index }}</span>
      <div class="h-px flex-1 bg-emerald-400/20"></div>
    </div>
    <h2 class="font-space text-3xl font-semibold text-white md:text-4xl">{{ title }}</h2>
    <p class="mt-3 max-w-3xl text-base leading-7 text-slate-300">{{ lead }}</p>
  </div>
</template>
