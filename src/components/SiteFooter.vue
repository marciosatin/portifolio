<script setup lang="ts">
import { ArrowUp, ArrowUpRight, Copy, Check, Linkedin, Mail } from 'lucide-vue-next'
import { ref } from 'vue'
import { useLocale } from '../composables/useLocale'
const { t } = useLocale()
const copied = ref(false)
async function copyEmail() {
  try {
    await navigator.clipboard.writeText('marcio.satin@gmail.com')
    copied.value = true
    window.setTimeout(() => { copied.value = false }, 1800)
  } catch {
    window.location.href = 'mailto:marcio.satin@gmail.com'
  }
}
</script>

<template>
  <section id="contact" class="section-space relative overflow-hidden border-t border-white/[.07]">
    <div class="pointer-events-none absolute inset-x-0 bottom-[-380px] mx-auto h-[600px] max-w-[850px] rounded-full bg-emerald-300/[.055] blur-[115px]"></div>
    <div class="container-frame relative">
      <div class="mb-6 flex items-center gap-3 font-mono text-[10px] font-medium tracking-[.18em] text-emerald-300"><span class="h-px w-7 bg-emerald-300/65"></span>{{ t.contactEyebrow }}</div>
      <div class="flex flex-wrap items-end justify-between gap-10">
        <div class="max-w-[810px]"><h2 class="font-display text-[clamp(2.5rem,6vw,5.8rem)] font-semibold leading-[1.07] tracking-[-.075em] text-slate-50">{{ t.contactTitleA }}<br><span class="gradient-text">{{ t.contactTitleB }}</span></h2><p class="mt-7 max-w-[570px] text-[15px] leading-[1.9] text-slate-400">{{ t.contactDesc }}</p></div>
        <span class="flex h-20 w-20 items-center justify-center rounded-full border border-emerald-300/25 text-emerald-300/65"><ArrowUpRight :size="36" :stroke-width="1.1" /></span>
      </div>
      <div class="mt-12 flex flex-wrap gap-3">
        <a href="mailto:marcio.satin@gmail.com" class="inline-flex min-h-12 items-center gap-2.5 rounded-lg bg-emerald-300 px-5 py-3 text-sm font-semibold text-[#082018] transition hover:bg-emerald-200"><Mail :size="17" /> {{ t.contactMail }} <ArrowUpRight :size="16" /></a>
        <a href="https://www.linkedin.com/in/marcio-satin/" target="_blank" rel="noopener noreferrer" class="inline-flex min-h-12 items-center gap-2.5 rounded-lg border border-slate-600/70 px-5 py-3 text-sm text-slate-100 transition hover:border-emerald-300/40 hover:text-emerald-300"><Linkedin :size="17" /> {{ t.contactLinkedin }} <ArrowUpRight :size="16" /></a>
        <button type="button" class="inline-flex min-h-12 items-center gap-2.5 rounded-lg border border-slate-700 px-4 py-3 font-mono text-[11px] text-slate-400 transition hover:text-emerald-300" @click="copyEmail"><Check v-if="copied" :size="17"/><Copy v-else :size="17"/> {{ copied ? t.contactCopied : t.contactCopy }}</button>
      </div>
    </div>
  </section>
  <footer class="border-t border-slate-700/55 bg-[#080d15]">
    <div class="container-frame flex min-h-[105px] flex-wrap items-center justify-between gap-4 py-6">
      <div class="flex items-center gap-4"><div class="font-display text-xl font-bold text-slate-100">MS<span class="text-emerald-300">.</span></div><span class="h-7 w-px bg-slate-700"></span><span class="max-w-[310px] font-mono text-[10px] leading-[1.7] text-slate-500">{{ t.footerTag }}</span></div>
      <div class="flex items-center gap-5"><span class="font-mono text-[10px] text-slate-600">© {{ new Date().getFullYear() }} MARCIO SATIN</span><a href="#top" class="flex items-center gap-2 font-mono text-[11px] text-slate-400 transition hover:text-emerald-300">{{ t.footerBack }} <ArrowUp :size="14"/></a></div>
    </div>
  </footer>
</template>
