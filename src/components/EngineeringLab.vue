<script setup lang="ts">
import { computed, ref } from 'vue'
import { aiExamples } from '@/data/aiExamples'
import type { ProjectItem } from '@/data/content'
import { useLocale } from '@/composables/useLocale'

const emit = defineEmits<{ open: [item: ProjectItem] }>()
const { locale, ui } = useLocale()
const selected = ref(aiExamples[0])
const example = computed(() => selected.value[locale.value])
</script>

<template>
  <div class="matrix-panel rounded-[24px] border border-white/10 bg-slate-900/70">
    <div class="grid grid-cols-2 gap-1 border-b border-white/10 bg-slate-950/50 p-2 md:grid-cols-4" role="group" :aria-label="ui.sectionLab">
      <button
        v-for="item in aiExamples"
        :key="item.id"
        type="button"
        :aria-pressed="selected.id === item.id"
        aria-controls="ai-example"
        class="rounded-2xl border border-transparent px-2 py-3 text-sm font-medium text-slate-300 hover:bg-white/5 aria-pressed:border-emerald-400/20 aria-pressed:bg-emerald-400/10 aria-pressed:text-emerald-200 sm:text-base"
        @click="selected = item"
      >{{ item[locale].label }}</button>
    </div>
    <div id="ai-example" aria-live="polite" aria-atomic="true" class="grid lg:grid-cols-[0.95fr_1.05fr]">
      <div class="flex flex-col items-start gap-5 border-b border-white/10 bg-slate-950/35 p-5 sm:p-8 lg:border-r lg:border-b-0 lg:p-10">
        <h3 class="font-space text-2xl font-semibold text-white">{{ selected.project.title[locale] }}</h3>
        <p class="ml-5 self-end rounded-2xl rounded-br-sm border border-sky-400/15 bg-sky-400/10 px-5 py-3 leading-7 text-sky-100">
          <span class="sr-only">{{ ui.question }}</span>{{ example.question }}
        </p>
        <p class="mr-5 rounded-2xl rounded-bl-sm border border-emerald-400/15 bg-emerald-400/8 px-5 py-3 leading-7 text-emerald-50">
          <span class="sr-only">{{ ui.answer }}</span>{{ example.answer }}
        </p>
        <button type="button" class="mt-auto pt-2 text-sm font-medium text-emerald-300 hover:underline" aria-haspopup="dialog" @click="emit('open', selected.project)">
          {{ ui.projectDetails }} <span aria-hidden="true">↗</span>
        </button>
      </div>
      <div class="p-5 sm:p-8 lg:p-10">
        <h4 class="mb-6 font-space text-xl font-semibold text-white">{{ ui.howItWorks }}</h4>
        <ol>
          <li v-for="(step, index) in example.steps" :key="index" class="relative flex gap-4 pb-5 leading-7 text-slate-300 last:pb-0">
            <span v-if="index < example.steps.length - 1" class="absolute top-8 bottom-0 left-4 border-l border-dashed border-emerald-300/35" aria-hidden="true"></span>
            <span class="grid size-8 shrink-0 place-items-center rounded-full border border-emerald-400/25 bg-emerald-400/10 font-mono text-xs text-emerald-200" aria-hidden="true">{{ index + 1 }}</span>
            {{ step }}
          </li>
        </ol>
      </div>
    </div>
  </div>
</template>
