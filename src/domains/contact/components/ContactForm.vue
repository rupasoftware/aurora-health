<script setup>
import { computed, shallowRef, watch } from 'vue'
import { useRoute } from 'vue-router'
import { doctors } from '@/domains/doctors/data/doctors.js'
import { services } from '@/domains/services/data/services.js'
import { contactForm } from '../data/content.js'
import { validateContact } from '../domain/contactMessage.js'
import { sendContact } from '../adapters/contactApi.js'

defineOptions({ name: 'ContactForm' })

const route = useRoute()

// Form fields. `shallowRef` is enough because values are replaced, not mutated.
const replyMethod = shallowRef('email')
const name = shallowRef('')
const email = shallowRef('')
const phone = shallowRef('')
const replyTime = shallowRef('')
const topic = shallowRef(contactForm.topics.general)
const doctor = shallowRef('')
const specialty = shallowRef('')
const message = shallowRef('')
const sending = shallowRef(false)
const status = shallowRef('')

const replyByPhone = computed(() => replyMethod.value === 'phone')

// Pre-fill specialty and doctor from query params sent by service/doctor pages.
function applyRouteContext(specialtySlug, doctorSlug) {
  specialty.value = services.find((item) => item.slug === specialtySlug || item.id === specialtySlug)?.id ?? ''
  doctor.value = doctors.find((item) => item.slug === doctorSlug || item.id === doctorSlug)?.id ?? ''
  topic.value = doctor.value
    ? contactForm.topics.doctors
    : specialty.value
      ? contactForm.topics.services
      : contactForm.topics.general
}

watch(
  () => [route.query.especialidade ?? route.query.specialty, route.query.medico ?? route.query.doctor],
  ([specialtySlug, doctorSlug]) => applyRouteContext(specialtySlug, doctorSlug),
  { immediate: true },
)

// Translate selected ids into the labels used in the email.
function buildFields() {
  return {
    name: name.value,
    email: replyByPhone.value ? '' : email.value,
    phone: replyByPhone.value ? phone.value : '',
    replyByPhone: replyByPhone.value,
    replyTime: replyByPhone.value ? replyTime.value : '',
    topic: topic.value,
    specialty: services.find((item) => item.id === specialty.value)?.label,
    doctor: doctors.find((item) => item.id === doctor.value)?.label,
    message: message.value,
  }
}

async function submit(event) {
  if (sending.value) return
  const form = event.currentTarget
  const fields = buildFields()
  const errors = validateContact(fields)

  // Surface validation errors through the native constraint API.
  for (const field of ['name', 'message', 'phone']) {
    form.elements.namedItem(field).setCustomValidity(errors[field] ?? '')
  }
  if (!form.reportValidity()) return

  sending.value = true
  status.value = ''
  try {
    const statusCode = await sendContact({ ...fields, website: form.elements.namedItem('website').value })
    if (statusCode !== 204) {
      status.value = statusCode === 429 ? 'rateLimited' : 'sendError'
      return
    }
    message.value = ''
    status.value = 'sent'
  } catch {
    status.value = 'sendError'
  } finally {
    sending.value = false
  }
}
</script>

<template>
  <form
    @submit.prevent="submit"
    class="local-contact clinic-contact-form"
    autocomplete="off"
    aria-describedby="contact-form-note"
  >
    <input type="text" name="website" hidden tabindex="-1" autocomplete="off" />
    <!-- Reply method and contact details -->
    <fieldset :disabled="sending">
      <legend>{{ contactForm.replyLegend }}</legend>
      <div>
        <label for="clinic-message-name">{{ contactForm.nameLabel }}</label
        ><input
          class="form-control"
          id="clinic-message-name"
          name="name"
          v-model="name"
          @input="$event.target.setCustomValidity('')"
          autocomplete="name"
          :placeholder="contactForm.namePlaceholder"
          maxlength="100"
          required
        />
      </div>
      <div>
        <label for="clinic-reply-method">{{ contactForm.replyMethodLabel }}</label
        ><select class="form-control" id="clinic-reply-method" name="reply_method" v-model="replyMethod">
          <option value="email">{{ contactForm.replyMethods.email }}</option>
          <option value="phone">{{ contactForm.replyMethods.phone }}</option>
        </select>
      </div>
      <div v-show="replyMethod === 'email'">
        <label for="clinic-message-email">{{ contactForm.emailLabel }}</label
        ><input
          :disabled="replyMethod !== 'email'"
          class="form-control"
          id="clinic-message-email"
          name="email"
          v-model="email"
          type="email"
          autocomplete="email"
          :placeholder="contactForm.emailPlaceholder"
          maxlength="254"
          required
        />
      </div>
      <div v-show="replyMethod === 'phone'">
        <label for="clinic-message-phone">{{ contactForm.phoneLabel }}</label
        ><input
          :disabled="replyMethod !== 'phone'"
          class="form-control"
          id="clinic-message-phone"
          name="phone"
          v-model="phone"
          @input="$event.target.setCustomValidity('')"
          type="tel"
          autocomplete="tel"
          :placeholder="contactForm.phonePlaceholder"
          maxlength="26"
          required
        />
      </div>
      <div v-show="replyMethod === 'phone'">
        <label for="clinic-reply-time">{{ contactForm.replyTimeLabel }}</label
        ><select
          :disabled="replyMethod !== 'phone'"
          class="form-control"
          id="clinic-reply-time"
          name="reply_time"
          v-model="replyTime"
        >
          <option value="">{{ contactForm.replyTimeDefault }}</option>
          <option v-for="time in contactForm.replyTimes" :key="time">{{ time }}</option>
        </select>
      </div>
    </fieldset>
    <!-- Message subject and optional service/doctor context -->
    <fieldset :disabled="sending">
      <legend>{{ contactForm.subjectLegend }}</legend>
      <div>
        <label for="clinic-message-subject">{{ contactForm.subjectLabel }}</label
        ><select class="form-control" id="clinic-message-subject" name="topic" v-model="topic">
          <option>{{ contactForm.topics.general }}</option>
          <option>{{ contactForm.topics.services }}</option>
          <option>{{ contactForm.topics.doctors }}</option>
          <option>{{ contactForm.topics.hours }}</option>
        </select>
      </div>
      <div class="clinic-contact-context">
        <div>
          <label for="clinic-message-specialty">{{ contactForm.specialtyLabel }}</label
          ><select class="form-control" id="clinic-message-specialty" name="specialty" v-model="specialty">
            <option value="">{{ contactForm.specialtyPlaceholder }}</option>
            <option v-for="item in services" :key="item.id" :value="item.id">{{ item.label }}</option>
          </select>
        </div>
        <div>
          <label for="clinic-message-doctor">{{ contactForm.doctorLabel }}</label
          ><select class="form-control" id="clinic-message-doctor" name="doctor" v-model="doctor">
            <option value="">{{ contactForm.doctorPlaceholder }}</option>
            <option v-for="item in doctors" :key="item.id" :value="item.id">{{ item.label }}</option>
          </select>
        </div>
      </div>
      <div>
        <label for="clinic-message-body">{{ contactForm.messageLabel }}</label
        ><textarea
          class="form-control"
          id="clinic-message-body"
          name="message"
          v-model="message"
          @input="$event.target.setCustomValidity('')"
          rows="5"
          :placeholder="contactForm.messagePlaceholder"
          maxlength="1500"
          required
        ></textarea>
      </div>
    </fieldset>
    <button class="home-button" type="submit" :disabled="sending">
      <i class="fa fa-envelope-o" aria-hidden="true"></i> {{ sending ? contactForm.sending : contactForm.submit }} →
    </button>
    <div class="clinic-contact-status" role="status">
      <p v-if="status" class="clinic-contact-feedback" :class="{ 'is-error': status !== 'sent' }">
        <i class="fa" :class="status === 'sent' ? 'fa-check-circle-o' : 'fa-exclamation-circle'" aria-hidden="true"></i>
        <span>{{ contactForm[status] }}</span>
      </p>
    </div>
  </form>
</template>
