<template>
  <v-card
    class="rocket-card cursor-pointer"
    elevation="2"
    @click="$emit('select')"
  >
    <v-img
      :src="primaryImage"
      height="160"
      cover
      class="rocket-card__image"
    >
      <template #error>
        <div class="d-flex align-center justify-center h-100 text-caption text-medium-emphasis">
          No image
        </div>
      </template>
    </v-img>

    <v-card-text class="pt-3">
      <div class="text-subtitle-1 font-weight-medium mb-1">
        {{ rocket.name }}
      </div>
      <div class="text-body-2 text-medium-emphasis line-clamp-3">
        {{ rocket.description }}
      </div>
    </v-card-text>
  </v-card>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import type { Rocket } from '../api/spacex';

const props = defineProps<{
  rocket: Rocket;
}>();

defineEmits<{
  (e: 'select'): void;
}>();

const primaryImage = computed<string | undefined>(() => {
  return props.rocket.flickr_images[0] ?? undefined;
});
</script>

<style scoped>
.rocket-card {
  border-radius: 16px;
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}

.rocket-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.16);
}

.rocket-card__image :deep(img) {
  filter: saturate(1.1);
}

.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>

