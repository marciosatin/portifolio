<script setup lang="ts">
import { ref, watch } from 'vue'
import type { ProjectItem } from '@/data/content'
import { useLocale } from '@/composables/useLocale'

const props = defineProps<{ item: ProjectItem | null }>()
const emit = defineEmits<{ close: [] }>()
const { locale, ui } = useLocale()
const dialog = ref<HTMLDialogElement>()

watch(() => props.item, item => {
  if (!dialog.value) return
  if (item) {
    dialog.value.showModal()
    dialog.value.scrollTop = 0
  } else {
    dialog.value.close()
  }
}, { flush: 'post' })
</script>

<template>
  <dialog
    ref="dialog"
    aria-labelledby="project-title"
    class="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto overscroll-contain rounded-[24px] border border-white/10 bg-slate-950 text-slate-100 shadow-2xl backdrop:bg-slate-950/80 backdrop:backdrop-blur-sm"
    @click.self="emit('close')"
    @cancel.prevent="emit('close')"
  >
    <article v-if="item">
      <header class="sticky top-0 flex items-center justify-between gap-3 border-b border-white/10 bg-slate-950 px-5 py-4 sm:px-8">
        <h3 id="project-title" class="font-space text-xl font-semibold text-white sm:text-2xl">{{ item.title[locale] }}</h3>
        <button type="button" autofocus class="shrink-0 rounded-full border border-white/15 px-3 py-2 text-sm text-slate-200 hover:border-emerald-300/50" @click="emit('close')">
          {{ ui.projectClose }} <span aria-hidden="true">×</span>
        </button>
      </header>
      <div class="p-5 leading-7 text-slate-300 sm:p-8">
        <p>{{ item.description[locale] }}</p>
        <p class="mt-4 border-l-2 border-emerald-400/40 pl-4 text-emerald-100">{{ item.contribution[locale] }}</p>
        <h4 class="mt-6 font-space text-lg font-semibold text-white">{{ ui.projectHighlights }}</h4>
        <ul class="mt-3 list-disc space-y-3 pl-5 marker:text-emerald-300">
          <li v-for="line in item.highlights[locale]" :key="line">{{ line }}</li>
        </ul>
        <div class="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
          <span v-for="tech in item.stack" :key="tech" class="rounded-full border border-emerald-400/15 bg-emerald-400/8 px-3 py-1 text-xs text-emerald-100">{{ tech }}</span>
        </div>
      </div>
    </article>
  </dialog>
</template>
