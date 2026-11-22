<template>
  <div class="contact-page">
    <PageHead
      label="Contact"
      title="Travaillons ensemble"
      :lead="profile.availability.summary || 'Une opportunité, un projet ou une question : le plus simple est le formulaire ci-dessous, ou directement par e-mail.'"
    />

    <div class="container layout">
      <section v-reveal="160" class="card form-card" aria-labelledby="form-title">
        <h2 id="form-title" class="title-3">Écrire un message</h2>
        <p class="form-intro">
          En validant, votre messagerie s’ouvre avec le message prêt à être envoyé à
          <strong>{{ profile.email }}</strong>.
        </p>

        <form class="form" novalidate @submit.prevent="submit">
          <div class="field-row">
            <div class="field">
              <label for="c-name" class="field-label">Votre nom</label>
              <input
                id="c-name"
                v-model.trim="form.name"
                class="input"
                autocomplete="name"
                placeholder="Jean Dupont"
                required
                :aria-invalid="showErrors && !!errors.name"
                :aria-describedby="showErrors && errors.name ? 'c-name-error' : undefined"
              />
              <p v-if="showErrors && errors.name" id="c-name-error" class="field-error">{{ errors.name }}</p>
            </div>

            <div class="field">
              <label for="c-email" class="field-label">Votre e-mail</label>
              <input
                id="c-email"
                v-model.trim="form.email"
                type="email"
                inputmode="email"
                class="input"
                autocomplete="email"
                placeholder="jean.dupont@exemple.fr"
                required
                :aria-invalid="showErrors && !!errors.email"
                :aria-describedby="showErrors && errors.email ? 'c-email-error' : undefined"
              />
              <p v-if="showErrors && errors.email" id="c-email-error" class="field-error">{{ errors.email }}</p>
            </div>
          </div>

          <fieldset class="field">
            <legend class="field-label">Sujet <span class="optional">(facultatif)</span></legend>
            <div class="options">
              <label v-for="s in subjects" :key="s" class="option" :class="{ checked: form.subject === s }">
                <input v-model="form.subject" type="radio" name="subject" :value="s" class="sr-only" />
                <span>{{ s }}</span>
              </label>
            </div>
          </fieldset>

          <div class="field">
            <label for="c-message" class="field-label">Message</label>
            <textarea
              id="c-message"
              v-model="form.message"
              class="input textarea"
              rows="7"
              :maxlength="MAX_LENGTH"
              placeholder="Décrivez votre projet ou votre demande…"
              required
              :aria-invalid="showErrors && !!errors.message"
              aria-describedby="c-message-meta"
            ></textarea>
            <div id="c-message-meta" class="field-meta">
              <span v-if="showErrors && errors.message" class="field-error">{{ errors.message }}</span>
              <span class="counter">{{ form.message.length }} / {{ MAX_LENGTH }}</span>
            </div>
          </div>

          <button type="submit" class="btn btn-primary btn-lg submit">
            <Icon name="send" :size="18" /> Ouvrir dans ma messagerie
          </button>

          <div v-if="opened" class="notice" role="status">
            <Icon name="check" :size="18" :stroke-width="2.25" />
            <p>
              Votre messagerie va s’ouvrir avec le message pré-rempli : il ne reste qu’à l’envoyer.
              Rien ne s’ouvre&nbsp;? Écrivez-moi directement à <strong>{{ profile.email }}</strong>.
            </p>
            <button type="button" class="btn btn-secondary" @click="copy(profile.email)">
              <Icon :name="copied ? 'check' : 'copy'" :size="16" />
              {{ copied ? 'Adresse copiée' : 'Copier l’adresse' }}
            </button>
          </div>
        </form>
      </section>

      <aside class="side">
        <div v-if="profile.status.label" v-reveal="200" class="card status-card">
          <span class="live-dot" aria-hidden="true"></span>
          <div>
            <p class="status-label">{{ profile.status.label }}</p>
            <p v-if="profile.status.detail" class="status-detail">{{ profile.status.detail }}</p>
          </div>
        </div>

        <div v-reveal="240" class="card side-card">
          <h2 class="side-title">Contact direct</h2>
          <div class="email-box">
            <a :href="`mailto:${profile.email}`" class="email-link">
              <Icon name="mail" :size="18" /><span>{{ profile.email }}</span>
            </a>
            <button
              type="button"
              class="icon-btn"
              :aria-label="copied ? 'Adresse copiée' : 'Copier l’adresse e-mail'"
              :title="copied ? 'Adresse copiée' : 'Copier l’adresse e-mail'"
              @click="copy(profile.email)"
            >
              <Icon :name="copied ? 'check' : 'copy'" :size="16" />
            </button>
          </div>
          <ul class="channels">
            <li v-for="c in channels" :key="c.label">
              <a :href="c.href" target="_blank" rel="noopener noreferrer" class="channel">
                <span class="channel-icon"><Icon :name="c.icon" :size="18" /></span>
                <span class="channel-text">
                  <span class="channel-label">{{ c.label }}</span>
                  <span class="channel-value">{{ c.value }}</span>
                </span>
                <Icon name="arrow-up-right" :size="16" class="channel-arrow" />
              </a>
            </li>
            <li v-if="profile.cv">
              <a :href="profile.cv" download class="channel">
                <span class="channel-icon"><Icon name="download" :size="18" /></span>
                <span class="channel-text">
                  <span class="channel-label">CV</span>
                  <span class="channel-value">Télécharger le CV (PDF)</span>
                </span>
              </a>
            </li>
          </ul>
        </div>

        <div v-reveal="280" class="card side-card">
          <h2 class="side-title">Localisation</h2>
          <p class="place"><Icon name="map-pin" :size="18" />{{ profile.location }}</p>
          <p class="place-detail">{{ profile.remote }}</p>
        </div>

        <div v-if="profile.availability.items.length" v-reveal="320" class="card side-card">
          <h2 class="side-title">Disponibilités</h2>
          <ul class="avail">
            <li v-for="a in profile.availability.items" :key="a.label" :class="`avail-${a.state}`">
              <span class="avail-dot" aria-hidden="true"></span>
              <div>
                <p class="avail-title">{{ a.label }}</p>
                <p class="avail-detail">{{ a.detail }}</p>
              </div>
            </li>
          </ul>
        </div>
      </aside>
    </div>

    <p class="sr-only" aria-live="polite">{{ copied ? 'Adresse e-mail copiée dans le presse-papiers' : '' }}</p>
  </div>
</template>

<script setup>
import { ref, reactive, computed, nextTick } from 'vue'
import Icon from '@/core/components/Icon.vue'
import PageHead from '@/core/components/PageHead.vue'
import { useCopy } from '@/core/composables/useCopy.js'
import { profile } from '@/data'

// Au-delà, certains clients mail tronquent les liens mailto:
const MAX_LENGTH = 1500
const EMAIL_PATTERN = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.\p{L}{2,}$/u

const subjects = ['Opportunité professionnelle', 'Projet ou collaboration', 'Question technique', 'Autre']
const channels = [
  { label: 'LinkedIn', icon: 'linkedin', href: profile.linkedin },
  { label: 'GitHub',   icon: 'github',   href: profile.github },
  { label: 'LiftConnect', icon: 'globe', href: profile.website },
].map(c => ({ ...c, value: c.href.replace(/^https?:\/\/(www\.)?/, '') }))

const form = reactive({ name: '', email: '', subject: '', message: '' })
const showErrors = ref(false)
const opened = ref(false)

const errors = computed(() => ({
  name: form.name ? '' : 'Indiquez votre nom.',
  email: !form.email
    ? 'Indiquez votre e-mail, pour que je puisse vous répondre.'
    : EMAIL_PATTERN.test(form.email) ? '' : 'Cet e-mail ne semble pas valide (ex. jean.dupont@exemple.fr).',
  message: form.message.trim().length >= 10 ? '' : 'Votre message doit contenir au moins 10 caractères.',
}))

async function submit() {
  showErrors.value = true
  const firstInvalid = ['name', 'email', 'message'].find(k => errors.value[k])
  if (firstInvalid) {
    await nextTick()
    document.getElementById(`c-${firstInvalid}`)?.focus()
    return
  }
  const subject = `[Portfolio] ${form.subject || 'Prise de contact'} — ${form.name}`
  const body = `${form.message.trim()}\n\n${form.name}\n${form.email}`
  window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  opened.value = true
}

const { copied, copy } = useCopy()
</script>

<style scoped>
.contact-page {
  padding-bottom: var(--section-y);
}

.layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 360px;
  align-items: start;
  gap: var(--space-6);
}

/* Formulaire */
.form-card {
  padding: clamp(var(--space-6), 4vw, var(--space-9));
  border-radius: var(--r-xl);
}
.form-intro {
  margin: var(--space-2) 0 var(--space-7);
  font-size: var(--fs-sm);
  line-height: 1.6;
  color: var(--text-3);
}
.form-intro strong {
  font-weight: 600;
  color: var(--text-2);
}
.form {
  display: grid;
  gap: var(--space-6);
}
.field-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-4);
}
.optional {
  font-weight: 400;
  color: var(--text-3);
}
legend.field-label {
  margin-bottom: 10px;
}
.options {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}
.option span {
  display: inline-flex;
  align-items: center;
  min-height: 40px;
  padding: 0 14px;
  border-radius: var(--r-sm);
  border: 1px solid var(--line-strong);
  font-size: var(--fs-sm);
  font-weight: 500;
  color: var(--text-2);
  cursor: pointer;
  transition: color 0.2s, background-color 0.2s, border-color 0.2s;
}
.option:hover span {
  border-color: var(--line-hover);
  color: var(--text-1);
}
.option.checked span {
  border-color: var(--accent-line);
  background: var(--accent-soft);
  color: var(--accent);
}
.option input:focus-visible + span {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}
.textarea {
  min-height: 170px;
  resize: vertical;
  line-height: 1.6;
}
.field-meta {
  display: flex;
  justify-content: space-between;
  gap: var(--space-3);
  font-size: var(--fs-xs);
  color: var(--text-3);
}
.counter {
  margin-left: auto;
  font-variant-numeric: tabular-nums;
}
.submit {
  justify-self: start;
}

.notice {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: var(--space-3);
  padding: var(--space-4) 18px;
  border-radius: var(--r-md);
  border: 1px solid var(--accent-line);
  background: var(--accent-soft);
  font-size: var(--fs-sm);
  line-height: 1.6;
  color: var(--text-1);
}
.notice > .icon {
  margin-top: 2px;
  color: var(--accent);
}
.notice .btn {
  grid-column: 2;
  justify-self: start;
}

/* Colonne latérale */
.side {
  display: grid;
  gap: var(--space-4);
}
.status-card {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 18px var(--space-5);
  border-color: var(--accent-line);
  background: var(--accent-soft);
}
.status-label {
  font-weight: 600;
  color: var(--accent);
}
.status-detail {
  font-size: var(--fs-sm);
  color: var(--text-2);
}

.side-card {
  padding: var(--space-5) 22px;
}
.side-title {
  margin-bottom: 14px;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-3);
}

.email-box {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  margin-bottom: 10px;
  padding: var(--space-1) var(--space-1) var(--space-1) 14px;
  border-radius: var(--r-md);
  border: 1px solid var(--line-strong);
  background: var(--surface-2);
}
.email-link {
  display: flex;
  align-items: center;
  gap: 10px;
  flex: 1;
  min-width: 0;
  min-height: var(--tap);
  font-size: var(--fs-sm);
  font-weight: 600;
  color: var(--text-1);
  transition: color 0.2s;
}
.email-link span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.email-link .icon {
  color: var(--accent);
}
.email-link:hover {
  color: var(--accent);
}

.channels {
  display: grid;
  gap: 2px;
}
.channel {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  margin-inline: -10px;
  padding: 10px;
  border-radius: var(--r-md);
  transition: background-color 0.2s;
}
.channel:hover {
  background: var(--fill-2);
}
.channel-icon {
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  flex-shrink: 0;
  border-radius: 10px;
  border: 1px solid var(--line);
  background: var(--surface-2);
  color: var(--text-2);
}
.channel-text {
  min-width: 0;
}
.channel-label {
  display: block;
  font-size: var(--fs-xs);
  color: var(--text-3);
}
.channel-value {
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: var(--fs-sm);
  font-weight: 500;
  color: var(--text-1);
}
.channel-arrow {
  margin-left: auto;
  color: var(--text-3);
  transition: color 0.2s, transform 0.25s var(--ease);
}
.channel:hover .channel-arrow {
  color: var(--accent);
  transform: translate(2px, -2px);
}

.place {
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 600;
  color: var(--text-1);
}
.place .icon {
  color: var(--accent);
}
.place-detail {
  margin-top: 2px;
  padding-left: 28px;
  font-size: var(--fs-sm);
  color: var(--text-3);
}

.avail {
  display: grid;
  gap: 14px;
}
.avail li {
  display: flex;
  gap: var(--space-3);
}
.avail-dot {
  flex-shrink: 0;
  width: 8px;
  height: 8px;
  margin-top: 7px;
  border-radius: 50%;
  border: 1.5px solid var(--accent);
}
.avail-open .avail-dot {
  background: var(--accent);
}
.avail-title {
  font-size: var(--fs-sm);
  font-weight: 600;
  color: var(--text-1);
}
.avail-detail {
  font-size: var(--fs-xs);
  color: var(--text-3);
}

@media (max-width: 900px) {
  .layout {
    grid-template-columns: minmax(0, 1fr);
  }
}
@media (max-width: 560px) {
  .field-row {
    grid-template-columns: minmax(0, 1fr);
  }
  .submit {
    justify-self: stretch;
  }
}
</style>
