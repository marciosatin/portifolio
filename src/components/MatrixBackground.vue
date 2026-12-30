<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

const canvasRef = ref<HTMLCanvasElement | null>(null)
let raf = 0
let resizeHandler: (() => void) | null = null

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const canvas = canvasRef.value
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  const state = {
    width: 0,
    height: 0,
    fontSize: 14,
    columns: [] as number[]
  }

  const setup = () => {
    const scale = window.devicePixelRatio || 1
    state.width = window.innerWidth
    state.height = window.innerHeight
    canvas.width = state.width * scale
    canvas.height = state.height * scale
    canvas.style.width = `${state.width}px`
    canvas.style.height = `${state.height}px`
    ctx.setTransform(scale, 0, 0, scale, 0, 0)
    const count = Math.ceil(state.width / state.fontSize)
    state.columns = Array.from({ length: count }, () => Math.random() * -50)
  }

  const draw = () => {
    ctx.fillStyle = 'rgba(4, 10, 16, 0.12)'
    ctx.fillRect(0, 0, state.width, state.height)
    ctx.font = `${state.fontSize}px JetBrains Mono, monospace`

    state.columns.forEach((y, index) => {
      const text = Math.random() > 0.5 ? '1' : '0'
      const x = index * state.fontSize
      const fade = 0.35 + Math.random() * 0.5
      ctx.fillStyle = `rgba(92, 242, 177, ${fade})`
      ctx.fillText(text, x, y * state.fontSize)
      if (y * state.fontSize > state.height && Math.random() > 0.98) {
        state.columns[index] = 0
      } else {
        state.columns[index] = y + 1
      }
    })

    raf = requestAnimationFrame(draw)
  }

  setup()
  draw()
  resizeHandler = () => setup()
  window.addEventListener('resize', resizeHandler)
})

onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
  if (resizeHandler) window.removeEventListener('resize', resizeHandler)
})
</script>

<template>
  <div class="pointer-events-none fixed inset-0 overflow-hidden">
    <canvas ref="canvasRef" class="absolute inset-0 opacity-40"></canvas>
    <div class="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(18,66,58,0.22),transparent_32%),radial-gradient(circle_at_bottom_right,rgba(35,92,145,0.18),transparent_25%)]"></div>
    <div class="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(6,10,16,0.48),rgba(6,10,16,0.88))]"></div>
  </div>
</template>
