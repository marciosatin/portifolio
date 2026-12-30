<script setup lang="ts">
import { ref } from 'vue'
import { ArrowUpRight, Menu, X, TerminalSquare } from 'lucide-vue-next'
import { useLocale } from '../composables/useLocale'

defineProps<{ onOpenTerminal: () => void }>()
const { locale, t, setLocale } = useLocale()
const menuOpen = ref(false)
const links = [
  { id: 'about', label: 'navAbout' },
  { id: 'experience', label: 'navExperience' },
  { id: 'projects', label: 'navProjects' },
  { id: 'lab', label: 'navLab' },
] as const
function closeMenu() { menuOpen.value = false }
</script>

<template>
  <header class="site-header sticky top-0 z-40 border-b border-white/[.07] backdrop-blur-xl">
    <div class="container-frame flex h-[76px] items-center justify-between gap-6">
      <a href="#top" class="group flex items-center gap-3" aria-label="Marcio Satin — Home" @click="closeMenu">
        <span class="logo-mark flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-400/25 bg-emerald-300/[.06] font-mono text-[14px] font-bold text-emerald-300">M<span class="text-slate-200">S</span><span class="text-emerald-300">.</span></span>
        <span class="hidden font-mono text-[11px] leading-[1.5] tracking-[.08em] text-slate-300 sm:block">MARCIO<span class="text-emerald-300">.DEV</span><br><span class="text-[9px] tracking-[.22em] text-slate-600">SOFTWARE ENGINEER</span></span>
      </a>
      <nav class="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
        <a v-for="link in links" :key="link.id" class="nav-link" :href="`#${link.id}`">{{ t[link.label] }}</a>
        <a class="nav-link" href="#contact">{{ t.navContact }}</a>
      </nav>
      <div class="ml-auto flex items-center gap-2 sm:gap-3 lg:ml-0">
        <div class="flex items-center rounded-lg border border-slate-700/75 bg-[#111924] p-1 font-mono text-[11px]" aria-label="Language">
          <button class="lang-button" :class="locale === 'pt' ? 'lang-active' : ''" :aria-pressed="locale === 'pt'" @click="setLocale('pt')">PT</button>
          <button class="lang-button" :class="locale === 'en' ? 'lang-active' : ''" :aria-pressed="locale === 'en'" @click="setLocale('en')">EN</button>
        </div>
        <button type="button" class="hidden h-9 items-center gap-2 rounded-lg border border-slate-700/70 px-3 font-mono text-[11px] text-slate-400 transition hover:border-emerald-400/40 hover:text-emerald-300 sm:flex" :title="t.terminalButton" @click="onOpenTerminal">
          <TerminalSquare :size="15" /><span>~ terminal</span>
        </button>
        <a href="#contact" class="hidden items-center gap-1.5 rounded-lg bg-emerald-300 px-4 py-2.5 text-[12px] font-semibold text-[#091611] transition hover:bg-emerald-200 xl:flex">{{ t.navHire }} <ArrowUpRight :size="15" /></a>
        <button type="button" class="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 text-slate-200 lg:hidden" :aria-label="t.mobileMenu" :aria-expanded="menuOpen" @click="menuOpen = !menuOpen"><X v-if="menuOpen" :size="19" /><Menu v-else :size="19" /></button>
      </div>
    </div>
    <nav v-if="menuOpen" aria-label="Mobile navigation" class="mobile-nav border-t border-white/10 bg-[#0b111b] px-6 py-3 lg:hidden">
      <a v-for="link in links" :key="link.id" :href="`#${link.id}`" class="block border-b border-slate-800 py-3 text-sm text-slate-200" @click="closeMenu">{{ t[link.label] }}</a>
      <a href="#contact" class="block border-b border-slate-800 py-3 text-sm text-slate-200" @click="closeMenu">{{ t.navContact }}</a>
      <button type="button" class="flex items-center gap-2 py-4 font-mono text-sm text-emerald-300" @click="onOpenTerminal(); closeMenu()"><TerminalSquare :size="16" /> {{ t.terminalButton }}</button>
    </nav>
  </header>
</template>
