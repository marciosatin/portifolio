<script setup lang="ts">
import { ArrowUpRight, BarChart3, ShoppingCart, ShoppingBag, UtensilsCrossed } from 'lucide-vue-next'
import type { PortfolioProject } from '../data/content'
import { useLocale } from '../composables/useLocale'
defineProps<{ project: PortfolioProject }>()
const emit = defineEmits<{ open: [id: string] }>()
const { locale, t } = useLocale()
const icons = { analytics: BarChart3, sales: ShoppingBag, commerce: ShoppingCart, delivery: UtensilsCrossed }
</script>

<template>
  <button type="button" class="project-card group relative flex h-full min-h-[365px] w-full flex-col overflow-hidden rounded-2xl border border-slate-700/45 bg-[#111925] p-6 text-left transition duration-300 hover:-translate-y-1 hover:border-emerald-300/35 hover:bg-[#14202d] sm:p-7" @click="emit('open', project.id)">
    <div class="project-card-pattern pointer-events-none absolute right-[-20px] top-[-35px] h-56 w-60 opacity-[.42] transition duration-500 group-hover:opacity-75"></div>
    <div class="relative flex items-start justify-between"><span class="font-mono text-[11px] tracking-[.14em] text-emerald-300">// {{ project.number }}</span><span class="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700/70 bg-white/[.035] text-slate-400 transition group-hover:border-emerald-300/40 group-hover:text-emerald-300"><ArrowUpRight :size="18" /></span></div>
    <div class="relative mb-6 mt-4 flex h-[94px] items-center">
      <div class="absolute left-0 top-1/2 h-px w-[80%] border-t border-dashed border-emerald-300/20"></div>
      <div class="relative z-10 flex h-[78px] w-[78px] items-center justify-center rounded-2xl border border-emerald-300/20 bg-emerald-300/[.06] text-emerald-300 shadow-[0_10px_40px_rgba(0,0,0,.15)]"><component :is="icons[project.diagram]" :size="31" :stroke-width="1.35" /></div>
      <div class="relative ml-[-3px] mt-[-43px] h-3 w-3 rounded-full border border-emerald-300/60 bg-[#111925]"></div>
      <div class="relative ml-[72px] mt-[30px] h-2 w-2 rounded-full bg-emerald-300/50"></div>
    </div>
    <div class="relative mt-auto">
      <p class="mb-2.5 font-mono text-[10px] tracking-[.055em] text-emerald-300/80">{{ project.category[locale] }}</p>
      <h3 class="font-display mb-3 text-[26px] font-semibold tracking-[-.045em] text-slate-50">{{ project.title[locale] }}</h3>
      <p class="min-h-[65px] text-[13px] leading-[1.85] text-slate-400">{{ project.description[locale] }}</p>
      <div class="mt-6 flex flex-wrap gap-2 border-t border-slate-700/55 pt-5"><span v-for="item in project.stack.slice(0, 3)" :key="item" class="rounded-md border border-slate-700/65 bg-white/[.025] px-2.5 py-1.5 font-mono text-[10px] text-slate-400">{{ item }}</span></div>
      <div class="mt-5 flex items-center gap-2 text-[12px] font-medium text-emerald-300 opacity-90"><span>{{ t.viewCase }}</span><ArrowUpRight :size="15" class="transition group-hover:translate-x-1 group-hover:-translate-y-1" /></div>
    </div>
  </button>
</template>
