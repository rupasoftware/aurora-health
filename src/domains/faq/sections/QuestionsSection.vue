<script setup>
// Renders a list of FAQ items; each answer may contain inline links.
defineOptions({ name: 'FaqQuestions' })

defineProps({
  questions: { type: Array, required: true },
})
</script>

<template>
  <details v-for="{ question, answer } in questions" :key="question" class="editorial-policy-nav">
    <summary>{{ question }}</summary>
    <p>
      <template v-for="(part, index) in answer" :key="index"
        ><RouterLink v-if="part.to" :to="part.to">{{ part.text }}</RouterLink
        ><template v-else>{{ part }}</template></template
      >
    </p>
  </details>
</template>
