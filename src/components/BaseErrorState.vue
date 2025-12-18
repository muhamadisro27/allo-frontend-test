<template>
  <div class="base-error-state d-flex flex-column align-center justify-center py-8">
    <v-icon color="error" size="40">mdi-alert-circle-outline</v-icon>
    <div class="mt-2 text-subtitle-1 font-weight-medium">
      {{ title }}
    </div>
    <div v-if="message" class="mt-1 text-body-2 text-medium-emphasis text-center px-4">
      {{ message }}
    </div>
    <v-btn
      class="mt-4"
      color="primary"
      variant="flat"
      @click="$emit('retry')"
    >
      Retry
    </v-btn>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title?: string;
  message?: string;
}>();

defineEmits<{
  (e: 'retry'): void;
}>();
</script>

