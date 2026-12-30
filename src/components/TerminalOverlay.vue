<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { projects } from '@/data/content'
import { professionalTitle, useLocale } from '@/composables/useLocale'
import { aiExamples } from '@/data/aiExamples'

const props = defineProps<{ open: boolean }>()
const emit = defineEmits<{ close: [] }>()
const { locale, setLocale, ui } = useLocale()
const input = ref('')
const inputRef = ref<HTMLInputElement | null>(null)
const lines = ref<string[]>([])

const helpText = computed(() => locale.value === 'pt'
  ? 'Comandos: help, about, projects, experience, stack, lab, contact, lang pt, lang en, clear, exit'
  : 'Commands: help, about, projects, experience, stack, lab, contact, lang pt, lang en, clear, exit')

function push(line: string) {
  lines.value.push(line)
}

function runCommand(raw: string) {
  const command = raw.trim().toLowerCase()
  if (!command) return
  push(`> ${command}`)
  if (command === 'help') push(helpText.value)
  else if (command === 'about') push(`Marcio Satin — ${professionalTitle}. ${ui.value.heroTitle}`)
  else if (command === 'projects') projects.forEach(project => push(project.title[locale.value]))
  else if (command === 'experience') push(ui.value.experienceIntro)
  else if (command === 'stack') push(ui.value.heroStack.join(' · '))
  else if (command === 'lab') push(aiExamples.map(item => item[locale.value].label).join(' · '))
  else if (command === 'contact') push('marcio.satin@gmail.com · linkedin.com/in/marcio-satin')
  else if (command === 'lang pt') {
    setLocale('pt')
    push('Idioma alterado para PT-BR')
  } else if (command === 'lang en') {
    setLocale('en')
    push('Language switched to EN')
  } else if (command === 'clear') lines.value = []
  else if (command === 'exit') emit('close')
  else push(locale.value === 'pt' ? 'Comando não reconhecido. Digite help.' : 'Unknown command. Type help.')
}

function submit() {
  runCommand(input.value)
  input.value = ''
}

function onKey(event: KeyboardEvent) {
  if (event.key === 'Escape' && props.open) emit('close')
}

onMounted(() => {
  window.addEventListener('keydown', onKey)
  lines.value = [helpText.value]
})

onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
watch(() => props.open, (value) => {
  if (value) {
    if (!lines.value.length) lines.value = [helpText.value]
    nextTick(() => inputRef.value?.focus())
  }
})
</script>

<template>
  <teleport to="body">
    <div v-if="open" class="fixed inset-0 z-[60] bg-slate-950/85 p-4 backdrop-blur-md">
      <div class="mx-auto flex h-full max-w-5xl flex-col overflow-hidden rounded-[28px] border border-emerald-400/20 bg-[#040912]/95 shadow-[0_0_70px_rgba(92,242,177,0.1)]">
        <div class="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div class="font-mono text-sm text-emerald-300">marcio@terminal:~</div>
          <button class="rounded-full border border-white/10 px-3 py-1.5 text-xs uppercase tracking-[0.2em] text-slate-300" @click="emit('close')">Close</button>
        </div>
        <div class="terminal-grid flex-1 overflow-auto px-5 py-5 font-mono text-sm leading-7 text-emerald-200/90">
          <div v-for="(line, index) in lines" :key="index">{{ line }}</div>
        </div>
        <form class="border-t border-white/10 px-5 py-4" @submit.prevent="submit">
          <label class="flex items-center gap-3 font-mono text-sm text-emerald-300">
            <span>></span>
            <input ref="inputRef" v-model="input" class="w-full bg-transparent text-slate-100 outline-none placeholder:text-slate-500" :placeholder="locale === 'pt' ? 'Digite um comando...' : 'Type a command...'" />
          </label>
        </form>
      </div>
    </div>
  </teleport>
</template>
