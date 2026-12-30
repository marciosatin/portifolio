<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { X, ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-vue-next'
import type { PortfolioProject } from '../data/content'
import { projects } from '../data/content'
import { useLocale } from '../composables/useLocale'
const props = defineProps<{ project: PortfolioProject | null }>()
const emit = defineEmits<{ close: [], navigate: [id: string] }>()
const { t, locale } = useLocale()
const next = computed(() => props.project ? projects[(projects.findIndex(p => p.id === props.project?.id) + 1) % projects.length] : null)
const closeRef = ref<HTMLButtonElement | null>(null)
function onKeydown(event: KeyboardEvent) { if (event.key === 'Escape' && props.project) emit('close') }
watch(() => props.project, (project) => {
  if (typeof document === 'undefined') return
  document.body.style.overflow = project ? 'hidden' : ''
  if (project) requestAnimationFrame(() => closeRef.value?.focus())
})
onMounted(() => document.addEventListener('keydown', onKeydown))
onUnmounted(() => { document.removeEventListener('keydown', onKeydown); document.body.style.overflow = '' })
</script>

<template>
  <Teleport to="body">
    <div v-if="project" class="fixed inset-0 z-[90] flex items-center justify-center p-3 sm:p-6" role="presentation" @mousedown.self="emit('close')">
      <div class="absolute inset-0 bg-[#03070d]/85 backdrop-blur-md" aria-hidden="true" @mousedown="emit('close')"></div>
      <section class="relative z-10 max-h-[93vh] w-full max-w-[750px] overflow-y-auto rounded-2xl border border-slate-600/40 bg-[#101925] shadow-[0_35px_140px_rgba(0,0,0,.8)]" role="dialog" aria-modal="true" :aria-label="project.title[locale]">
        <div class="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-slate-700/50 bg-[#131d2a] px-6 py-4 sm:px-8">
          <span class="font-mono text-[10px] tracking-[.16em] text-emerald-300">CASE STUDY / {{ project.number }}</span>
          <button ref="closeRef" class="flex h-9 items-center gap-2 rounded-md border border-slate-700 px-3 font-mono text-[11px] text-slate-300 hover:border-emerald-300/40" type="button" @click="emit('close')">{{ t.close }} <X :size="15"/></button>
        </div>
        <div class="p-6 sm:p-9">
          <p class="mb-3 font-mono text-xs text-emerald-300">{{ project.category[locale] }}</p>
          <h3 class="font-display text-4xl font-semibold tracking-[-.06em] text-slate-50 sm:text-5xl">{{ project.title[locale] }}</h3>
          <p class="mt-5 max-w-[620px] text-[15px] leading-[1.9] text-slate-400">{{ project.description[locale] }}</p>
          <div class="my-8 h-px bg-slate-700/70"></div>
          <h4 class="mb-4 font-mono text-xs tracking-[.1em] text-emerald-300">01 / {{ t.caseChallenge }}</h4>
          <p class="text-[14px] leading-[1.9] text-slate-300">{{ project.challenge[locale] }}</p>
          <h4 class="mb-5 mt-9 font-mono text-xs tracking-[.1em] text-emerald-300">02 / {{ t.caseContribution }}</h4>
          <ul class="space-y-4"><li v-for="item in project.contributions[locale]" :key="item" class="flex items-start gap-3 text-[14px] leading-[1.65] text-slate-300"><CheckCircle2 :size="18" class="mt-0.5 shrink-0 text-emerald-300" />{{ item }}</li></ul>
          <h4 class="mb-5 mt-9 font-mono text-xs tracking-[.1em] text-emerald-300">03 / {{ t.caseStack }}</h4>
          <div class="flex flex-wrap gap-2"><span v-for="tech in project.stack" :key="tech" class="rounded-md border border-slate-600/60 bg-white/[.04] px-3 py-2 font-mono text-[11px] text-slate-300">{{ tech }}</span></div>
          <div class="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-slate-700/60 pt-6">
            <a href="mailto:marcio.satin@gmail.com" class="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-emerald-300">marcio.satin@gmail.com <ArrowUpRight :size="15"/></a>
            <button v-if="next" type="button" class="inline-flex items-center gap-2 text-sm font-semibold text-emerald-300 hover:text-emerald-200" @click="emit('navigate', next.id)">{{ t.nextProject }} <ArrowRight :size="17" /></button>
          </div>
        </div>
      </section>
    </div>
  </Teleport>
</template>
