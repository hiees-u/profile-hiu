<script setup lang="ts">
import { skillGroups } from '~/data/skills'
</script>

<template>
  <section id="skills" class="section-block skills-section">
    <div class="site-container">
      <div class="section-heading section-heading--split" data-reveal>
        <div>
          <p class="eyebrow"><span class="eyebrow-index">03</span> TOOLKIT</p>
          <h2 class="section-title">A considered<br />stack.</h2>
        </div>
        <p class="section-intro">Technologies I use to build frontend experiences and backend services.</p>
      </div>
      <div class="skills-grid">
        <article
          v-for="(group, index) in skillGroups"
          :key="group.title"
          class="skill-card"
          data-reveal
          :style="{ '--reveal-order': index }"
        >
          <span class="skill-number">
            {{ String(index + 1).padStart(2, '0') }} /
            {{ String(skillGroups.length).padStart(2, '0') }}
          </span>
          <h3>{{ group.title }}</h3>
          <p class="skill-values">{{ group.skills.join(' · ') }}</p>
        </article>
      </div>
    </div>
  </section>
</template>
