<script setup lang="ts">
import { experience } from '~/data/experience'
</script>

<template>
  <section id="experience" class="section-block experience-section">
    <div class="site-container">
      <div class="section-heading section-heading--split" data-reveal>
        <div>
          <p class="eyebrow"><span class="eyebrow-index">04</span> EXPERIENCE</p>
          <h2 class="section-title">In production,<br />with purpose.</h2>
        </div>
        <p class="section-intro">
          Frontend and backend development for FinTech and transaction-compliance products at
          HDWEBSOFT.
        </p>
      </div>
      <article
        v-for="job in experience"
        :key="`${job.company}-${job.role}`"
        class="experience-entry"
        data-reveal
      >
        <div class="experience-aside">
          <span class="rail-label">{{ job.period }}</span>
          <h3>{{ job.company }}</h3>
          <p>{{ job.role }}</p>
        </div>
        <div class="experience-main">
          <p class="experience-summary">{{ job.summary }}</p>
          <div class="experience-metrics">
            <div v-for="metric in job.metrics" :key="metric.label" class="experience-metric">
              <strong>{{ metric.value }}</strong>
              <span>{{ metric.label }}</span>
            </div>
          </div>
          <ul class="experience-highlights">
            <li v-for="highlight in job.highlights" :key="highlight">{{ highlight }}</li>
          </ul>
        </div>
      </article>
    </div>
  </section>
</template>
