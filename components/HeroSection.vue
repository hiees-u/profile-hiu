<script setup lang="ts">
import { useAppConfig } from '#imports'

const config = useAppConfig()
const email = config.portfolio.email
</script>

<template>
  <section id="home" class="hero-section">
    <div class="site-container hero-grid">
      <div class="hero-main" data-reveal>
        <p class="eyebrow">
          <span class="eyebrow-index">01</span> PORTFOLIO · HO CHI MINH CITY, VN
        </p>
        <h1>Nguyen Minh<br />Hieu<span class="hero-period" aria-hidden="true">.</span></h1>
        <p class="hero-role">Full-stack Developer</p>
        <p class="hero-description">
          I turn complex product work into clear, responsive interfaces.
        </p>
        <div class="hero-actions">
          <BaseButton href="#projects">View projects <span aria-hidden="true">↘</span></BaseButton>
          <BaseButton :href="`mailto:${email}`" variant="secondary">
            Contact me <span aria-hidden="true">↗</span>
          </BaseButton>
        </div>
        <a class="cv-link" href="#" aria-label="Download CV (add your CV URL)">
          Download CV <span aria-hidden="true">↓</span>
        </a>
      </div>
      <aside class="hero-rail" data-reveal aria-label="Professional focus">
        <div class="hero-rail-item">
          <span class="rail-label">FOCUS</span>
          <p>FinTech<br />Banking<br />Web markup<br />Full-stack systems</p>
        </div>
        <div class="hero-rail-item">
          <span class="rail-label">STACK</span>
          <p>
            Vue · Nuxt · React · TypeScript<br />
            Node.js · NestJS · Hapi.js<br />
            Redis · BullMQ · Elasticsearch
          </p>
        </div>
        <div class="hero-rail-item">
          <span class="rail-label">EXPERIENCE</span>
          <p>Frontend · Feb 2025 – Apr 2026<br />Backend · 2026 – Present</p>
        </div>
        <a class="scroll-cue" href="#projects"><span>SCROLL TO SELECTED WORK</span><b>↓</b></a>
      </aside>
    </div>
  </section>
</template>
