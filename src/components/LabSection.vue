<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowUpRight, Network, GitBranch, Sparkles, Workflow } from 'lucide-vue-next'
import { labItems } from '../data/content'
import { useLocale } from '../composables/useLocale'
const { t, locale } = useLocale()
const selected = ref(labItems[0].id)
const active = computed(() => labItems.find(item => item.id === selected.value) ?? labItems[0])
const icons = { rag: Network, agents: Workflow, architecture: GitBranch }
</script>

<template>
  <section id="lab" class="section-space relative overflow-hidden border-t border-white/[.07] bg-[#0c141f]">
    <div class="pointer-events-none absolute bottom-[-280px] left-[15%] h-[500px] w-[500px] rounded-full bg-blue-500/[.045] blur-[100px]"></div>
    <div class="container-frame relative">
      <div class="mb-5 flex items-center gap-3 font-mono text-[10px] font-medium tracking-[.18em] text-emerald-300"><span class="h-px w-7 bg-emerald-300/65"></span>{{ t.labEyebrow }}</div>
      <div class="mb-11 grid items-end gap-4 lg:grid-cols-[1fr_.75fr] lg:gap-12">
        <h2 class="font-display text-[clamp(2.1rem,4.6vw,3.9rem)] font-semibold leading-[1.14] tracking-[-.065em] text-slate-50">{{ t.labTitleA }} <span class="gradient-text">{{ t.labTitleB }}</span></h2>
        <p class="max-w-[480px] text-sm leading-[1.9] text-slate-400">{{ t.labDesc }}</p>
      </div>
      <div class="grid gap-5 lg:grid-cols-[.88fr_1.12fr] lg:gap-6">
        <div class="space-y-3">
          <button v-for="item in labItems" :key="item.id" type="button" class="group flex w-full items-center gap-4 rounded-xl border p-5 text-left transition sm:p-6" :class="selected === item.id ? 'border-emerald-300/40 bg-emerald-300/[.055]' : 'border-slate-700/45 bg-[#101a27] hover:border-slate-500'" :aria-pressed="selected === item.id" @click="selected = item.id">
            <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border" :class="selected === item.id ? 'border-emerald-300/25 bg-emerald-300/[.09] text-emerald-300' : 'border-slate-700 bg-slate-800/40 text-slate-400'"><component :is="icons[item.id]" :size="20" /></span>
            <span class="min-w-0 flex-1"><span class="mb-1 block font-mono text-[10px] tracking-[.1em] text-slate-500">EXPERIMENT / {{ item.number }}</span><span class="block text-[15px] font-semibold text-slate-100">{{ item.title[locale] }}</span><span class="mt-1 block text-[11px] text-slate-500">{{ item.short[locale] }}</span></span>
            <ArrowUpRight :size="18" class="shrink-0" :class="selected === item.id ? 'text-emerald-300' : 'text-slate-600'" />
          </button>
          <div class="px-2 pt-3 font-mono text-[10px] tracking-[.08em] text-slate-600">// SELECT AN EXPERIMENT TO INSPECT THE FLOW</div>
        </div>
        <div class="relative flex min-h-[445px] flex-col overflow-hidden rounded-2xl border border-slate-600/40 bg-[#0e1826]">
          <div class="flex h-12 items-center justify-between border-b border-slate-700/60 bg-[#132034] px-5"><div class="flex items-center gap-2"><span class="h-2.5 w-2.5 rounded-full bg-rose-400/75"></span><span class="h-2.5 w-2.5 rounded-full bg-amber-300/75"></span><span class="h-2.5 w-2.5 rounded-full bg-emerald-300/75"></span></div><span class="font-mono text-[10px] text-slate-500">lab/{{ active.id }}.flow</span><Sparkles :size="14" class="text-slate-600" /></div>
          <div class="grid-underlay flex flex-1 flex-col p-5 sm:p-7">
            <div class="flex items-center justify-between gap-3"><p class="font-mono text-[10px] tracking-[.13em] text-emerald-300">{{ t.labFlow }}</p><span class="rounded-full border border-amber-300/20 bg-amber-300/[.06] px-2.5 py-1 font-mono text-[9px] text-amber-200">{{ t.labPrototype }}</span></div>
            <Transition name="fade" mode="out-in">
              <div :key="active.id" class="my-8 flex flex-1 flex-col items-center justify-center gap-3 sm:my-6">
                <template v-for="(step, index) in active.steps[locale]" :key="`${active.id}-${index}`">
                  <div class="flex w-[min(100%,330px)] items-center gap-3 rounded-lg border px-5 py-3.5 shadow-[0_7px_24px_rgba(0,0,0,.15)]" :class="index === 0 || index === 3 ? 'border-emerald-300/30 bg-emerald-300/[.065]' : 'border-slate-500/40 bg-[#18273b]'">
                    <span class="font-mono text-xs text-emerald-300/75">0{{ index + 1 }}</span>
                    <span class="h-px w-5 bg-slate-600"></span>
                    <span class="flex-1 font-mono text-[12px] text-slate-200">{{ step }}</span>
                    <span class="h-1.5 w-1.5 rounded-full" :class="index === 3 ? 'bg-emerald-300' : 'bg-blue-300/70'"></span>
                  </div>
                  <div v-if="index < active.steps[locale].length - 1" class="h-4 w-px border-l border-dashed border-emerald-300/60"></div>
                </template>
              </div>
            </Transition>
            <div class="border-t border-slate-700/60 pt-5"><p class="mb-2 font-mono text-[10px] tracking-[.1em] text-slate-500">{{ t.labNotes }}</p><p class="text-[12px] leading-[1.8] text-slate-300">{{ active.details[locale] }}</p><div class="mt-4 flex flex-wrap gap-2"><span v-for="tech in active.stack" :key="tech" class="rounded-md border border-slate-700/60 px-2.5 py-1 font-mono text-[10px] text-slate-400">{{ tech }}</span></div></div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
