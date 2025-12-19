<template>
  <div class="base-loading-state d-flex flex-column align-center justify-center py-8">
    <v-progress-circular indeterminate color="primary" size="40" />
    <div v-if="message" class="mt-3 text-body-2 text-medium-emphasis">
      {{ message }}
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  message?: string;
}>();
</script>

