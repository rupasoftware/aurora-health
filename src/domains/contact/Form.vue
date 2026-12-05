<script setup>
import { computed, shallowRef, watch } from 'vue'
import { useRoute } from 'vue-router'
import { site } from '../../app/config/site.js'
import { doctors } from '../doctors/content.js'
import { services } from '../services/content.js'
import { validateContact } from './domain/contactMessage.js'
import { prepareContactDraft } from './application/prepareContactDraft.js'
import { openEmailDraft } from './adapters/openEmailDraft.js'

defineOptions({ name: 'ContactForm' })

const route = useRoute()

// Form fields. `shallowRef` is enough because values are replaced, not mutated.
const replyMethod = shallowRef('email')
const name = shallowRef('')
const email = shallowRef('')
const phone = shallowRef('')
const replyTime = shallowRef('')
const topic = shallowRef('Pergunta geral')
const doctor = shallowRef('')
const specialty = shallowRef('')
const message = shallowRef('')
const draft = shallowRef('')

const replyByPhone = computed(() => replyMethod.value === 'phone')

// Pre-fill specialty and doctor from query params sent by service/doctor pages.
function applyRouteContext(specialtyId, doctorId) {
  specialty.value = services.find((item) => item.id === specialtyId)?.id ?? ''
  doctor.value = doctors.find((item) => item.id === doctorId)?.id ?? ''
  topic.value = doctor.value ? 'Médicos' : specialty.value ? 'Serviços' : 'Pergunta geral'
}

watch(
  () => [route.query.especialidade ?? route.query.specialty, route.query.medico ?? route.query.doctor],
  ([specialtyId, doctorId]) => applyRouteContext(specialtyId, doctorId),
  { immediate: true },
)

// Translate selected ids into the labels used in the generated email draft.
function buildFields() {
  return {
    name: name.value,
    email: email.value,
    phone: phone.value,
    replyByPhone: replyByPhone.value,
    replyTime: replyTime.value,
    topic: topic.value,
    specialty: services.find((item) => item.id === specialty.value)?.label,
    doctor: doctors.find((item) => item.id === doctor.value)?.label,
    message: message.value,
  }
}

function submit(event) {
  const form = event.currentTarget
  const fields = buildFields()
  const errors = validateContact(fields)

  // Surface validation errors through the native constraint API.
  for (const field of ['name', 'message', 'phone']) {
    form.elements.namedItem(field).setCustomValidity(errors[field] ?? '')
  }
  if (!form.reportValidity()) return

  // The form never sends data itself; it prepares a reviewable mailto: draft.
  draft.value = prepareContactDraft(fields, site.email)
  openEmailDraft(draft.value)
}
</script>

<template>
  <form
    @submit.prevent="submit"
    class="local-contact clinic-contact-form"
    autocomplete="off"
    aria-describedby="contact-demo-note"
  >
    <!-- Reply method and contact details -->
    <fieldset>
      <legend>Como podemos responder?</legend>
      <div>
        <label for="clinic-message-name">Seu nome</label
        ><input
          class="form-control"
          id="clinic-message-name"
          name="name"
          v-model="name"
          @input="$event.target.setCustomValidity('')"
          autocomplete="name"
          placeholder="Visitante Exemplo"
          maxlength="100"
          required
        />
      </div>
      <div>
        <label for="clinic-reply-method">Como prefere receber a resposta?</label
        ><select class="form-control" id="clinic-reply-method" name="reply_method" v-model="replyMethod">
          <option value="email">E-mail</option>
          <option value="phone">Telefone</option>
        </select>
      </div>
      <div v-show="replyMethod === 'email'">
        <label for="clinic-message-email">Seu e-mail</label
        ><input
          :disabled="replyMethod !== 'email'"
          class="form-control"
          id="clinic-message-email"
          name="email"
          v-model="email"
          type="email"
          autocomplete="email"
          placeholder="visitante@exemplo.example"
          maxlength="254"
          required
        />
      </div>
      <div v-show="replyMethod === 'phone'">
        <label for="clinic-message-phone">Seu telefone</label
        ><input
          :disabled="replyMethod !== 'phone'"
          class="form-control"
          id="clinic-message-phone"
          name="phone"
          v-model="phone"
          @input="$event.target.setCustomValidity('')"
          type="tel"
          autocomplete="tel"
          placeholder="(11) 0000-0000"
          maxlength="26"
          required
        />
      </div>
      <div v-show="replyMethod === 'phone'">
        <label for="clinic-reply-time">Melhor horário para retorno (opcional)</label
        ><select
          :disabled="replyMethod !== 'phone'"
          class="form-control"
          id="clinic-reply-time"
          name="reply_time"
          v-model="replyTime"
        >
          <option value="">Qualquer horário de atendimento</option>
          <option>Manhã</option>
          <option>Tarde</option>
        </select>
      </div>
    </fieldset>
    <!-- Message subject and optional service/doctor context -->
    <fieldset>
      <legend>Qual é o assunto da sua pergunta?</legend>
      <div>
        <label for="clinic-message-subject">Assunto</label
        ><select class="form-control" id="clinic-message-subject" name="topic" v-model="topic">
          <option>Pergunta geral</option>
          <option>Serviços</option>
          <option>Médicos</option>
          <option>Horário de atendimento</option>
        </select>
      </div>
      <div class="clinic-contact-context">
        <div>
          <label for="clinic-message-specialty">Especialidade (opcional)</label
          ><select class="form-control" id="clinic-message-specialty" name="specialty" v-model="specialty">
            <option value="">Selecione uma especialidade</option>
            <option v-for="item in services" :key="item.id" :value="item.id">{{ item.label }}</option>
          </select>
        </div>
        <div>
          <label for="clinic-message-doctor">Profissional (opcional)</label
          ><select class="form-control" id="clinic-message-doctor" name="doctor" v-model="doctor">
            <option value="">Selecione um profissional</option>
            <option v-for="item in doctors" :key="item.id" :value="item.id">{{ item.label }}</option>
          </select>
        </div>
      </div>
      <div>
        <label for="clinic-message-body">Sua pergunta</label
        ><textarea
          class="form-control"
          id="clinic-message-body"
          name="message"
          v-model="message"
          @input="$event.target.setCustomValidity('')"
          rows="5"
          placeholder="Exemplo: Que serviços estão disponíveis para fisioterapia?"
          maxlength="1500"
          required
        ></textarea>
      </div>
    </fieldset>
    <!-- Review action -->
    <button class="home-button" type="submit">
      <i class="fa fa-envelope-o" aria-hidden="true"></i> Abrir rascunho de e-mail →
    </button>
  </form>
  <!-- Status message shown after a draft has been generated -->
  <p class="medics-demo-result" role="status">
    <template v-if="draft">
      Revise e envie o rascunho no seu aplicativo de e-mail.
      <a class="home-text-link" :href="draft">Abrir o rascunho de e-mail novamente</a>
    </template>
  </p>
</template>
