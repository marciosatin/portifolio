<script setup lang="ts">
import { professionalTitle, useLocale } from '@/composables/useLocale'

const emit = defineEmits<{ terminal: [] }>()
const { locale, setLocale, ui } = useLocale()
</script>

<template>
  <header class="sticky top-0 z-30 border-b border-white/8 bg-slate-950/65 backdrop-blur-xl">
    <div class="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-4 md:px-8">
      <a href="#home" class="group flex items-center gap-3">
        <div class="grid h-10 w-10 place-items-center rounded-xl border border-emerald-400/25 bg-emerald-400/10 font-mono text-sm font-semibold text-emerald-300 shadow-[0_0_24px_rgba(92,242,177,0.15)] transition duration-300 group-hover:shadow-[0_0_36px_rgba(92,242,177,0.28)]">MS</div>
        <div>
          <div class="font-space text-base font-semibold text-white">Marcio Satin</div>
          <div class="font-mono text-[10px] uppercase tracking-[0.1em] text-emerald-300/70 sm:text-[11px] xl:text-xs xl:tracking-[0.2em]">{{ professionalTitle }}</div>
        </div>
      </a>

      <nav class="hidden items-center gap-3 text-[13px] text-slate-300 lg:flex xl:gap-5 xl:text-sm">
        <a class="hover:text-emerald-300 transition" href="#lab">{{ ui.navLab }}</a>
        <a class="hover:text-emerald-300 transition" href="#projects">{{ ui.navProjects }}</a>
        <a class="hover:text-emerald-300 transition" href="#about">{{ ui.navAbout }}</a>
        <a class="hover:text-emerald-300 transition" href="#experience">{{ ui.navExperience }}</a>
        <a class="hover:text-emerald-300 transition" href="#learning">{{ ui.navLearning }}</a>
        <a class="hover:text-emerald-300 transition" href="#contact">{{ ui.navContact }}</a>
      </nav>

      <div class="flex items-center justify-between gap-3 max-[550px]:w-full">
        <div class="flex rounded-full border border-white/10 bg-white/5 p-1 text-xs text-slate-200">
          <button class="rounded-full px-3 py-1.5 transition" :class="locale === 'pt' ? 'bg-emerald-400/15 text-emerald-200' : ''" @click="setLocale('pt')">PT</button>
          <button class="rounded-full px-3 py-1.5 transition" :class="locale === 'en' ? 'bg-emerald-400/15 text-emerald-200' : ''" @click="setLocale('en')">EN</button>
        </div>
        <button class="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-4 py-2 font-mono text-xs uppercase tracking-[0.3em] text-emerald-200 transition hover:bg-emerald-400/15" @click="emit('terminal')">Terminal</button>
      </div>
    </div>
  </header>
</template>
