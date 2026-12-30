<script setup lang="ts">
import { ref } from 'vue'
import { professionalTitle, useLocale } from '@/composables/useLocale'

const { ui } = useLocale()
const copied = ref(false)

async function copyEmail() {
  await navigator.clipboard.writeText('marcio.satin@gmail.com')
  copied.value = true
  setTimeout(() => (copied.value = false), 1600)
}
</script>

<template>
  <footer id="contact" class="border-t border-white/10 px-5 py-16 md:px-8">
    <div class="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.65fr_0.35fr]">
      <div>
        <p class="font-space text-4xl font-semibold text-white">{{ ui.sectionContact }}</p>
        <p class="mt-4 max-w-2xl text-base leading-7 text-slate-300">{{ ui.contactLead }}</p>
        <div class="mt-6 flex flex-wrap gap-3">
          <a class="rounded-full border border-emerald-400/20 bg-emerald-400/12 px-5 py-3 text-sm text-emerald-100" href="https://www.linkedin.com/in/marcio-satin/" target="_blank" rel="noreferrer">LinkedIn</a>
          <a class="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-slate-100" href="mailto:marcio.satin@gmail.com">marcio.satin@gmail.com</a>
          <button class="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-slate-100" @click="copyEmail">{{ copied ? ui.copied : ui.ctaEmail }}</button>
        </div>
      </div>
      <div class="matrix-panel rounded-[24px] border border-white/10 bg-slate-900/60 p-6">
        <div class="font-mono text-xs uppercase tracking-[0.35em] text-emerald-300/70">contact.signal</div>
        <ul class="mt-5 space-y-3 text-sm leading-7 text-slate-300">
          <li>→ Japurá · Paraná · Brasil</li>
          <li>→ {{ professionalTitle }} · Full-stack · APIs</li>
          <li>→ {{ ui.footer }}</li>
        </ul>
      </div>
    </div>
  </footer>
</template>
