<script setup lang="ts">
import { useAppConfig } from '#imports'

const emailAddress = useAppConfig().portfolio.email
const form = reactive({ name: '', email: '', message: '' })
const formError = ref('')
const formStatus = ref('')

function submitContact() {
  formError.value = ''
  formStatus.value = ''
  const name = form.name.trim()
  const email = form.email.trim()
  const message = form.message.trim()
  if (!name || !email || !message) {
    formError.value = 'Please complete each field before sending.'
    return
  }
  const subject = encodeURIComponent(`Portfolio enquiry from ${name}`)
  const body = encodeURIComponent(`${message}\n\nFrom: ${name} (${email})`)
  window.location.href = `mailto:${emailAddress}?subject=${subject}&body=${body}`
  formStatus.value = 'Your email app should open with the message ready to send.'
}
</script>

<template>
  <section id="contact" class="section-block contact-section">
    <div class="site-container">
      <div class="contact-panel">
        <div class="contact-copy" data-reveal>
          <p class="eyebrow"><span class="eyebrow-index">06</span> CONTACT</p>
          <h2 class="section-title">Let's make it<br />work well<span>.</span></h2>
          <p>
            I'm open to frontend roles in FinTech and banking, frontend-oriented full-stack work,
            and Figma-to-HTML/SCSS markup roles for Japanese clients.
          </p>
          <a class="contact-email" :href="`mailto:${emailAddress}`"
            ><span class="contact-email-label">EMAIL</span>{{ emailAddress }} <span>↗</span></a
          >
          <div class="social-links">
            <a href="https://www.facebook.com/hiu.1811/" target="_blank" rel="noopener noreferrer"
              >Facebook <span>↗</span></a
            >
            <a href="https://github.com/hiees-u" target="_blank" rel="noopener noreferrer"
              >GitHub <span>↗</span></a
            >
            <a href="https://www.linkedin.com/in/hiu18/" target="_blank" rel="noopener noreferrer"
              >LinkedIn <span>↗</span></a
            >
            <a href="tel:+84393370172">039 3370 172</a>
          </div>
        </div>
        <form class="contact-form" data-reveal @submit.prevent="submitContact">
          <div class="form-field">
            <label for="contact-name">Your name</label>
            <input id="contact-name" v-model="form.name" name="name" autocomplete="name" required />
          </div>
          <div class="form-field">
            <label for="contact-email">Email address</label>
            <input
              id="contact-email"
              v-model="form.email"
              name="email"
              type="email"
              autocomplete="email"
              required
            />
          </div>
          <div class="form-field">
            <label for="contact-message">Your message</label>
            <textarea
              id="contact-message"
              v-model="form.message"
              name="message"
              rows="4"
              required
            ></textarea>
          </div>
          <p v-if="formError" class="form-message form-message--error" role="alert">
            {{ formError }}
          </p>
          <p v-if="formStatus" class="form-message" role="status">{{ formStatus }}</p>
          <BaseButton type="submit">Open email app <span aria-hidden="true">↗</span></BaseButton>
          <p class="form-note">
            This form opens your email app; it does not send data to a server.
          </p>
        </form>
      </div>
    </div>
  </section>
</template>
