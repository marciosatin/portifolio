<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { ChevronRight, TerminalSquare, X } from 'lucide-vue-next'
import { useLocale } from '../composables/useLocale'
import { projects } from '../data/content'
const props = defineProps<{ open: boolean }>()
const emit = defineEmits<{ close: [], openProject: [id: string] }>()
const { t, locale, setLocale } = useLocale()
type Entry = { type: 'command' | 'output', content: string }
const entries = ref<Entry[]>([])
const input = ref('')
const inputRef = ref<HTMLInputElement | null>(null)
const history = ref<string[]>([])
const historyCursor = ref(-1)
function print(value: string) { entries.value.push({ type: 'output', content: value }) }
function goTo(id: string) { emit('close'); nextTick(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })) }
function submit() {
  const raw = input.value.trim()
  if (!raw) return
  entries.value.push({ type: 'command', content: raw })
  history.value.push(raw)
  historyCursor.value = history.value.length
  input.value = ''
  const [command, ...args] = raw.toLowerCase().split(/\s+/)
  if (command === 'clear') { entries.value = []; return }
  if (command === 'exit' || command === 'close') { emit('close'); return }
  if (command === 'help') return print(t.value.terminalHelp)
  if (command === 'about' || command === 'whoami') { print(t.value.terminalAbout); return goTo('about') }
  if (command === 'projects' || command === 'ls') { print(t.value.terminalProjects); return }
  if (command === 'experience') { print(`${t.value.terminalGo}: experience`); return goTo('experience') }
  if (command === 'stack') { print(t.value.terminalStack); return goTo('expertise') }
  if (command === 'lab') { print(`${t.value.terminalGo}: lab`); return goTo('lab') }
  if (command === 'contact') { print(t.value.terminalContact); return }
  if (command === 'lang') {
    if (args[0] === 'pt' || args[0] === 'en') { setLocale(args[0]); print(t.value.terminalLang) }
    else print('Usage: lang pt | lang en')
    return
  }
  if (command === 'open') {
    const found = projects.find(p => p.id === args[0])
    if (!found) return print(t.value.terminalOpenError)
    emit('close'); emit('openProject', found.id); return
  }
  print(t.value.terminalUnknown)
}
function onInputKeydown(event: KeyboardEvent) {
  if (event.key === 'ArrowUp') { event.preventDefault(); historyCursor.value = Math.max(0, historyCursor.value - 1); input.value = history.value[historyCursor.value] ?? '' }
  if (event.key === 'ArrowDown') { event.preventDefault(); historyCursor.value = Math.min(history.value.length, historyCursor.value + 1); input.value = history.value[historyCursor.value] ?? '' }
  if (event.key === 'Escape') emit('close')
}
function onKeydown(event: KeyboardEvent) { if (event.key === 'Escape' && props.open) emit('close') }
watch(() => props.open, async isOpen => {
  if (isOpen) { if (!entries.value.length) print(t.value.terminalWelcome); await nextTick(); inputRef.value?.focus() }
})
onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <Teleport to="body">
    <div v-if="open" class="fixed inset-0 z-[100] flex items-end justify-center p-3 sm:items-center sm:p-6" @mousedown.self="emit('close')">
      <div class="absolute inset-0 bg-[#020508]/85 backdrop-blur-md" aria-hidden="true" @mousedown="emit('close')"></div>
      <div class="relative z-10 flex h-[min(77vh,610px)] w-full max-w-[820px] flex-col overflow-hidden rounded-2xl border border-emerald-300/25 bg-[#080f17] shadow-[0_35px_150px_rgba(0,0,0,.9)]" role="dialog" aria-modal="true" aria-label="Interactive terminal">
        <div class="flex h-12 shrink-0 items-center justify-between border-b border-slate-700/50 bg-[#101c2a] px-5">
          <div class="flex items-center gap-3"><TerminalSquare :size="17" class="text-emerald-300"/><span class="font-mono text-xs text-slate-300">marcio@portfolio:~</span></div>
          <button type="button" class="rounded-md p-1.5 text-slate-400 hover:bg-slate-700/30 hover:text-white" :aria-label="t.close" @click="emit('close')"><X :size="19" /></button>
        </div>
        <div class="flex-1 space-y-4 overflow-y-auto px-5 py-6 font-mono text-[12px] leading-relaxed sm:px-7">
          <div class="mb-5 whitespace-pre-wrap text-emerald-300">╭───────────────────────────────╮
│  MARCIO.SATIN / TERMINAL v1.0 │
╰───────────────────────────────╯</div>
          <div v-for="(entry, index) in entries" :key="index" :class="entry.type === 'command' ? 'text-emerald-300' : 'text-slate-300'" class="whitespace-pre-wrap break-words"><span v-if="entry.type === 'command'" class="mr-2 text-slate-500">➜ ~</span>{{ entry.content }}</div>
          <form class="flex items-center gap-2" @submit.prevent="submit"><ChevronRight :size="17" class="shrink-0 text-emerald-300" /><span class="shrink-0 text-slate-500">~</span><input ref="inputRef" v-model="input" type="text" class="w-full min-w-0 bg-transparent text-emerald-100 outline-none placeholder:text-slate-600" :placeholder="t.terminalPlaceholder" autocomplete="off" spellcheck="false" aria-label="Terminal command" @keydown="onInputKeydown" /></form>
        </div>
        <div class="border-t border-slate-800 px-5 py-3 font-mono text-[10px] text-slate-500 sm:px-7">{{ t.terminalHint }} <span class="float-right hidden text-emerald-300/60 sm:block">{{ locale.toUpperCase() }} / UTF-8</span></div>
      </div>
    </div>
  </Teleport>
</template>
