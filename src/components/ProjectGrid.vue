<script setup lang="ts">
import type { ProjectItem } from '@/data/content'
import { useLocale } from '@/composables/useLocale'

const props = defineProps<{ items: ProjectItem[] }>()
const emit = defineEmits<{ open: [item: ProjectItem] }>()
const { locale, ui } = useLocale()
</script>

<template>
  <div class="grid gap-6 lg:grid-cols-2">
    <article v-for="item in props.items" :key="item.slug" class="group matrix-panel matrix-transition rounded-[24px] border border-white/10 bg-slate-900/60 p-6 hover:border-emerald-400/20">
      <div class="mb-5 flex flex-wrap items-center justify-between gap-4">
        <div class="min-w-[min(100%,12rem)] flex-1">
          <p class="font-mono text-xs uppercase tracking-[0.35em] text-emerald-300/70">{{ item.slug }}</p>
          <h3 class="mt-2 font-space text-2xl font-semibold text-white">{{ item.title[locale] }}</h3>
        </div>
        <button type="button" aria-haspopup="dialog" :aria-label="`${ui.projectOpen} — ${item.title[locale]}`" class="rounded-full border border-white/10 px-4 py-2 text-xs uppercase tracking-[0.12em] text-slate-300 transition group-hover:border-emerald-400/20 group-hover:text-emerald-200" @click="emit('open', item)">{{ ui.projectOpen }}</button>
      </div>
      <p class="text-base leading-7 text-slate-300">{{ item.subtitle[locale] }}</p>
      <p class="mt-4 border-l-2 border-emerald-400/40 pl-3 text-sm text-emerald-100">{{ item.contribution[locale] }}</p>
      <div class="mt-5 flex flex-wrap gap-2">
        <span v-for="stackItem in item.stack" :key="stackItem" class="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">{{ stackItem }}</span>
      </div>
    </article>
  </div>
</template>
