<script setup lang="ts">
defineProps<{ eyebrow: string, titleA: string, titleB: string, description?: string }>()
</script>
<template>
  <div class="mb-11 sm:mb-14">
    <div class="mb-5 flex items-center gap-3 font-mono text-[10px] font-medium tracking-[.18em] text-emerald-300"><span class="h-px w-7 bg-emerald-300/65"></span>{{ eyebrow }}</div>
    <h2 class="font-display max-w-[780px] text-[clamp(2.1rem,4.6vw,3.9rem)] font-semibold leading-[1.14] tracking-[-.065em] text-slate-50">{{ titleA }} <span class="gradient-text">{{ titleB }}</span></h2>
    <p v-if="description" class="mt-5 max-w-[680px] text-sm leading-[1.9] text-slate-400 sm:text-[15px]">{{ description }}</p>
  </div>
</template>
