<script setup lang="ts">
const runtimeConfig = useRuntimeConfig()
const logoUrl = `${runtimeConfig.app.baseURL}logo-hiu-portfolio.png`
</script>

<template>
  <footer class="site-footer">
    <div class="site-container footer-inner">
      <a class="brand" href="#home">
        <img
          class="brand-logo"
          :src="logoUrl"
          alt=""
          width="36"
          height="36"
        />
        <span class="brand-name">NGUYEN MINH HIEU</span>
      </a>
      <p>NGUYEN MINH HIEU · FULL-STACK DEVELOPER</p>
      <a href="#home" class="back-to-top">BACK TO TOP ↑</a>
    </div>
  </footer>
</template>
