<template>
  <div class="rocket-filter d-flex flex-column flex-md-row align-center gap-3">
    <v-text-field
      v-model="internalValue"
      variant="outlined"
      density="comfortable"
      hide-details
      prepend-inner-icon="mdi-magnify"
      label="Search rockets"
      class="flex-grow-1 rocket-filter__input"
    />

    <v-btn
      color="primary"
      variant="flat"
      class="text-none rocket-filter__button"
      @click="$emit('add')"
    >
      <v-icon start>mdi-plus</v-icon>
      Add Rocket
    </v-btn>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
  modelValue: string;
}>();

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void;
  (e: 'add'): void;
}>();

const internalValue = computed({
  get: () => props.modelValue,
  set: (value: string) => emit('update:modelValue', value),
});
</script>

<style scoped>
.gap-3 {
  gap: 12px;
}

.rocket-filter__input {
  width: 100%;
}

.rocket-filter__button {
  width: 100%;
}

@media (min-width: 960px) {
  .rocket-filter__button {
    width: auto;
  }
}
</style>

