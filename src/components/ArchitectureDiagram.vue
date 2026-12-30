<script setup lang="ts">
import { useLocale } from '../composables/useLocale'
import { GitBranch, Activity, CircleDot } from 'lucide-vue-next'
const { t } = useLocale()
</script>

<template>
  <div class="architecture-window relative overflow-hidden rounded-2xl border border-slate-600/30 bg-[#0e1623] shadow-[0_34px_110px_-32px_rgba(0,0,0,.8)]">
    <div class="flex h-12 items-center justify-between border-b border-slate-700/40 bg-[#111b29] px-5">
      <div class="flex items-center gap-2"><span class="h-2.5 w-2.5 rounded-full bg-[#ff7770]/70"></span><span class="h-2.5 w-2.5 rounded-full bg-[#ffcb68]/70"></span><span class="h-2.5 w-2.5 rounded-full bg-[#5bd19b]/70"></span></div>
      <span class="font-mono text-[10px] tracking-[.08em] text-slate-500">architecture.overview.ts</span>
      <GitBranch :size="15" class="text-slate-500" />
    </div>
    <div class="grid-underlay relative p-5 sm:p-7">
      <div class="mb-6 flex items-start justify-between gap-4">
        <div>
          <div class="mb-1 flex items-center gap-2 font-mono text-[10px] tracking-[.13em] text-emerald-300"><span class="h-1.5 w-1.5 rounded-full bg-emerald-300"></span> {{ t.diagramTop }}</div>
          <p class="text-[11px] leading-relaxed text-slate-500">{{ t.diagramDesc }}</p>
        </div>
        <span class="rounded-md border border-emerald-300/20 bg-emerald-300/[.06] px-2 py-1 font-mono text-[9px] text-emerald-200">v1.0.0</span>
      </div>
      <div class="relative mx-auto max-w-[410px]">
        <svg class="diagram-wires pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 400 280" preserveAspectRatio="none" aria-hidden="true">
          <defs><linearGradient id="flow" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#58e0b2"/><stop offset="1" stop-color="#7d99f4"/></linearGradient></defs>
          <path d="M200 47 V93" stroke="url(#flow)" stroke-width="1.7" stroke-dasharray="5 6" fill="none" />
          <path d="M200 141 V161 H100 V181 M200 161 H300 V181" stroke="url(#flow)" stroke-width="1.7" stroke-dasharray="5 6" fill="none"/>
          <path d="M100 221 V233 H200 V245 M300 221 V233 H200" stroke="url(#flow)" stroke-width="1.7" stroke-dasharray="5 6" fill="none"/>
          <circle class="flow-dot" r="3" fill="#60edb9"><animateMotion dur="3.8s" repeatCount="indefinite" path="M200 47 V93"/></circle>
          <circle class="flow-dot" r="3" fill="#8ea9ff"><animateMotion dur="5.5s" repeatCount="indefinite" path="M200 121 V145 H100 V170"/></circle>
          <circle class="flow-dot" r="3" fill="#8ea9ff"><animateMotion dur="5.5s" repeatCount="indefinite" path="M200 121 V145 H300 V170"/></circle>
        </svg>
        <div class="relative grid h-[280px] grid-cols-2 grid-rows-[48px_45px_48px_40px_40px_24px_35px] gap-y-0">
          <div class="diagram-node col-span-2 row-start-1 mx-auto w-[58%] border-emerald-300/30 bg-emerald-300/[.07]"><span class="h-2 w-2 rounded-full bg-emerald-300"></span><span>{{ t.diagramUser }}</span><span class="ml-auto font-mono text-[9px] text-emerald-300/70">Vue</span></div>
          <div class="diagram-node col-span-2 row-start-3 mx-auto w-[66%] border-blue-400/35 bg-blue-400/[.07]"><CircleDot :size="14" class="text-blue-300" /><span>{{ t.diagramApi }}</span><span class="ml-auto font-mono text-[9px] text-blue-300/70">REST</span></div>
          <div class="diagram-node col-start-1 row-start-5 mr-[8%] border-slate-500/50 bg-[#192536]"><GitBranch :size="14" class="text-violet-300" /><span class="text-[10px]">{{ t.diagramRules }}</span></div>
          <div class="diagram-node col-start-2 row-start-5 ml-[8%] border-slate-500/50 bg-[#192536]"><Activity :size="14" class="text-amber-300" /><span class="text-[10px]">Services</span></div>
          <div class="diagram-node col-span-2 row-start-7 mx-auto w-[65%] border-slate-500/55 bg-[#1a2637]"><span class="h-2 w-2 rounded-sm bg-cyan-300"></span><span>{{ t.diagramData }}</span><span class="ml-auto font-mono text-[9px] text-slate-500">SQL</span></div>
        </div>
      </div>
      <div class="mt-5 flex items-center justify-between gap-2 border-t border-slate-700/45 pt-4 font-mono text-[9px] tracking-[.08em] text-slate-500">
        <span>{{ t.diagramFoot }}</span><span class="flex items-center gap-1.5 text-emerald-300/80"><span class="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-300"></span> ONLINE</span>
      </div>
    </div>
  </div>
</template>
