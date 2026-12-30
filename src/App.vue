<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import MatrixBackground from '@/components/MatrixBackground.vue'
import HeaderBar from '@/components/HeaderBar.vue'
import HeroSection from '@/components/HeroSection.vue'
import SectionTitle from '@/components/SectionTitle.vue'
import ProjectGrid from '@/components/ProjectGrid.vue'
import ProjectModal from '@/components/ProjectModal.vue'
import EngineeringLab from '@/components/EngineeringLab.vue'
import TerminalOverlay from '@/components/TerminalOverlay.vue'
import FooterBar from '@/components/FooterBar.vue'
import { careerStages, learningItems, projects, type ProjectItem } from '@/data/content'
import { useLocale } from '@/composables/useLocale'

const { locale, ui } = useLocale()
const terminalOpen = ref(false)
const activeProject = ref<ProjectItem | null>(null)
const year = new Date().getFullYear()

function openTerminal() {
  terminalOpen.value = true
}

function onShortcut(event: KeyboardEvent) {
  if (event.repeat) return

  const isCommandShortcut = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k'
  const isEditable = event.target instanceof HTMLElement && (
    event.target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(event.target.tagName)
  )
  const isTildeShortcut = event.key === '~'
    || event.key === '`'
    || event.code === 'Backquote'
    || (event.key === 'Dead' && event.code === 'Quote' && !event.shiftKey)

  if (activeProject.value) return
  if (!isCommandShortcut && (!isTildeShortcut || isEditable)) return

  event.preventDefault()
  terminalOpen.value = !terminalOpen.value
}

onMounted(() => window.addEventListener('keydown', onShortcut))
onBeforeUnmount(() => window.removeEventListener('keydown', onShortcut))
</script>

<template>
  <div class="min-h-screen bg-slate-950 text-slate-100">
    <MatrixBackground />
    <div class="relative z-10">
      <HeaderBar @terminal="openTerminal" />
      <main>
        <HeroSection @terminal="openTerminal" />

        <section id="lab" class="px-5 py-14 md:px-8">
          <div class="mx-auto max-w-7xl">
            <SectionTitle index="01" :title="ui.sectionLab" :lead="ui.sectionLabLead" />
            <EngineeringLab @open="activeProject = $event" />
          </div>
        </section>

        <section id="projects" class="px-5 py-14 md:px-8">
          <div class="mx-auto max-w-7xl">
            <SectionTitle index="02" :title="ui.sectionProjects" :lead="ui.sectionProjectsLead" />
            <ProjectGrid :items="projects" @open="activeProject = $event" />
          </div>
        </section>

        <section id="about" class="px-5 py-14 md:px-8">
          <div class="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.62fr_0.38fr]">
            <div class="matrix-panel rounded-[28px] border border-white/10 bg-slate-900/60 p-7">
              <SectionTitle index="03" :title="ui.aboutCardTitle" :lead="ui.aboutCardBody" />
            </div>
            <div class="matrix-panel rounded-[28px] border border-white/10 bg-slate-900/60 p-7">
              <div class="font-mono text-xs uppercase tracking-[0.35em] text-emerald-300/70">{{ ui.aboutFocusLabel }}</div>
              <ul class="mt-5 space-y-3 text-sm leading-7 text-slate-300">
                <li v-for="focus in ui.aboutFocus" :key="focus">→ {{ focus }}</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="experience" class="px-5 py-14 md:px-8">
          <div class="mx-auto max-w-7xl">
            <SectionTitle index="04" :title="ui.sectionExperience" :lead="ui.sectionExperienceLead" />
            <div class="matrix-panel rounded-[28px] border border-white/10 bg-slate-900/60 p-7 md:p-10">
              <div class="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-7">
                <div>
                  <p class="font-mono text-xs uppercase tracking-[0.3em] text-emerald-300/70">Grupo DBM de Tecnologia</p>
                  <h3 class="mt-3 font-space text-2xl font-semibold text-white">Software Engineer</h3>
                </div>
                <span class="rounded-full border border-emerald-400/20 bg-emerald-400/8 px-4 py-2 font-mono text-xs text-emerald-200">{{ ui.experiencePeriod }}</span>
              </div>
              <p class="mt-6 max-w-3xl text-base leading-8 text-slate-300">{{ ui.experienceIntro }}</p>
              <ol class="career-line mt-10 grid gap-6 md:grid-cols-2">
                <li v-for="stage in careerStages" :key="stage.number" class="career-stage rounded-2xl border border-white/10 bg-white/4 p-6 md:last:odd:col-span-2">
                  <div class="font-mono text-xs tracking-[0.3em] text-emerald-300">{{ stage.number }} / {{ ui.stageLabel }}</div>
                  <h4 class="mt-4 font-space text-xl font-semibold text-white">{{ stage.title[locale] }}</h4>
                  <p class="mt-3 text-sm leading-7 text-slate-300">{{ stage.description[locale] }}</p>
                </li>
              </ol>
            </div>
            <div class="mt-6 grid gap-6 md:grid-cols-2">
              <div class="matrix-panel rounded-[24px] border border-white/10 bg-slate-900/60 p-6">
                <p class="font-mono text-xs uppercase tracking-[0.3em] text-emerald-300/70">{{ ui.previousRoleLabel }}</p>
                <h3 class="mt-3 font-space text-xl font-semibold text-white">MSSystems</h3>
                <p class="mt-1 text-sm text-slate-400">{{ ui.previousRolePeriod }}</p>
                <p class="mt-3 text-sm leading-7 text-slate-300">{{ ui.previousRoleDescription }}</p>
              </div>
              <div class="matrix-panel rounded-[24px] border border-white/10 bg-slate-900/60 p-6">
                <p class="font-mono text-xs uppercase tracking-[0.3em] text-emerald-300/70">{{ ui.educationLabel }}</p>
                <h3 class="mt-3 font-space text-xl font-semibold text-white">Unipar</h3>
                <p class="mt-1 text-sm text-slate-400">2008 · 2010</p>
                <p class="mt-3 text-sm leading-7 text-slate-300">{{ ui.educationDescription }}</p>
              </div>
            </div>
          </div>
        </section>

        <section id="learning" class="px-5 py-14 md:px-8">
          <div class="mx-auto max-w-7xl">
            <SectionTitle index="05" :title="ui.sectionLearning" :lead="ui.sectionLearningLead" />
            <div class="grid gap-6 md:grid-cols-2">
              <article
                v-for="item in learningItems"
                :key="item.title.pt"
                class="matrix-panel rounded-[24px] border bg-slate-900/60 p-6 md:p-7 md:last:odd:col-span-2"
                :class="item.kind === 'mentorship' ? 'border-emerald-400/20' : 'border-white/10'"
              >
                <div class="flex flex-wrap items-center justify-between gap-3">
                  <span class="rounded-full border border-emerald-400/20 bg-emerald-400/8 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-emerald-200">{{ ui.learningTypes[item.kind] }}</span>
                  <span v-if="item.date" class="font-mono text-xs text-slate-400">{{ item.date[locale] }}</span>
                </div>
                <h3 class="mt-5 font-space text-xl font-semibold text-white md:text-2xl">{{ item.title[locale] }}</h3>
                <p v-if="item.issuer" class="mt-2 text-sm text-emerald-200/80">{{ item.issuer }}</p>
                <p class="mt-4 text-sm leading-7 text-slate-300">{{ item.description[locale] }}</p>
              </article>
            </div>
          </div>
        </section>
      </main>

      <FooterBar />
      <div class="pb-8 text-center font-mono text-xs uppercase tracking-[0.35em] text-slate-600">© {{ year }} Marcio Satin</div>
    </div>

    <ProjectModal :item="activeProject" @close="activeProject = null" />
    <TerminalOverlay :open="terminalOpen" @close="terminalOpen = false" />
  </div>
</template>
