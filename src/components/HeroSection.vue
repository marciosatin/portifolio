<script setup lang="ts">
import { ref } from 'vue'
import { useLocale } from '@/composables/useLocale'

const emit = defineEmits<{ terminal: [] }>()
const { ui } = useLocale()
const portraitSrc = `${import.meta.env.BASE_URL}marcio-satin-anime.jpeg`
const portraitRevealCycle = ref(0)
</script>

<template>
  <section id="home" class="relative overflow-hidden px-5 py-12 md:px-8 md:py-16">
    <div class="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
      <div class="matrix-reveal">
        <div class="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/8 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-emerald-300/90 sm:text-[11px] sm:tracking-[0.25em]">
          <span class="inline-block h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_14px_rgba(92,242,177,0.7)]"></span>
          {{ ui.matrixBadge }}
        </div>
        <p class="mb-4 text-balance font-mono text-xs uppercase leading-6 tracking-[0.1em] text-slate-400">{{ ui.heroEyebrow }}</p>
        <h1 class="font-space max-w-4xl text-balance text-[clamp(2.125rem,6vw,4.5rem)] font-semibold leading-[1.1] text-white">{{ ui.heroTitle }}</h1>
        <p class="mt-6 max-w-2xl text-lg leading-8 text-slate-300">{{ ui.heroDescription }}</p>
        <div class="mt-8 flex flex-wrap items-center gap-4">
          <a href="#lab" class="rounded-full border border-emerald-400/20 bg-emerald-400/15 px-6 py-3 text-sm font-medium text-emerald-100 transition hover:bg-emerald-400/20">{{ ui.heroPrimary }}</a>
          <button class="rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-medium text-slate-100 transition hover:border-emerald-400/20 hover:text-emerald-200" @click="emit('terminal')">{{ ui.heroSecondary }}</button>
        </div>
        <p class="mt-5 font-mono text-xs text-slate-500">{{ ui.terminalHint }}</p>
      </div>

      <div class="matrix-panel relative overflow-hidden rounded-[28px] border border-white/10 bg-slate-900/70 p-5 shadow-[0_20px_70px_rgba(0,0,0,0.45)]">
        <div class="mb-4 flex items-center gap-2">
          <span class="h-3 w-3 rounded-full bg-rose-400/80"></span>
          <span class="h-3 w-3 rounded-full bg-amber-400/80"></span>
          <span class="h-3 w-3 rounded-full bg-emerald-400/80"></span>
          <span class="ml-3 font-mono text-[10px] text-slate-400 sm:text-xs">marcio@engineering-lab:~</span>
        </div>
        <div class="mb-4 flex items-center gap-4 rounded-2xl border border-white/10 bg-slate-950/50 p-4 max-[380px]:flex-col max-[380px]:text-center">
          <div class="portrait-frame h-24 w-24 shrink-0 sm:h-28 sm:w-28" @mouseenter="portraitRevealCycle++">
            <img :src="portraitSrc" :alt="ui.portraitAlt" width="400" height="400" fetchpriority="high" />
            <div :key="portraitRevealCycle" class="portrait-pixels" aria-hidden="true">
              <span
                v-for="tile in 64"
                :key="tile"
                class="portrait-pixel"
                :style="{ animationDelay: `${Math.round(((tile - 1) % 8 + Math.floor((tile - 1) / 8) * 0.6) * 65)}ms` }"
              />
            </div>
          </div>
          <div class="min-w-0">
            <p class="font-mono text-[10px] uppercase tracking-[0.25em] text-emerald-300/70">{{ ui.portraitLabel }}</p>
            <p class="mt-2 font-space text-xl font-semibold text-white sm:text-2xl">Marcio Satin</p>
            <p class="mt-1 text-sm leading-6 text-slate-300">{{ ui.portraitRole }}</p>
          </div>
        </div>
        <div class="rounded-2xl border border-emerald-400/15 bg-emerald-400/6 p-5">
          <div class="font-mono text-xs uppercase tracking-[0.3em] text-emerald-300/75">{{ ui.heroJourneyLabel }}</div>
          <ol class="mt-5 space-y-4">
            <li v-for="(step, index) in ui.heroJourney" :key="step" class="flex items-center gap-4 rounded-xl border border-white/10 bg-slate-950/45 p-3">
              <span class="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-emerald-400/25 font-mono text-xs text-emerald-200">0{{ index + 1 }}</span>
              <span class="font-space text-base text-white">{{ step }}</span>
            </li>
          </ol>
        </div>
        <div class="mt-4 rounded-2xl border border-sky-400/15 bg-sky-400/6 p-5">
          <div class="font-mono text-xs uppercase tracking-[0.3em] text-sky-300/75">{{ ui.heroStackLabel }}</div>
          <div class="mt-4 flex flex-wrap gap-2">
            <span v-for="item in ui.heroStack" :key="item" class="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-200">{{ item }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
