<template>
  <div class="rocket-detail-view">
    <v-btn
      variant="text"
      class="mb-4 text-none"
      prepend-icon="mdi-arrow-left"
      @click="goBack"
    >
      Back to list
    </v-btn>

    <base-loading-state
      v-if="isLoading"
      message="Loading rocket details..."
    />

    <base-error-state
      v-else-if="isError"
      title="Unable to load rocket"
      :message="error?.message ?? 'An unknown error occurred.'"
      @retry="refetch"
    />

    <base-error-state
      v-else-if="!rocket"
      title="Rocket not found"
      message="We could not find this rocket. It may have been removed or the link is invalid."
      @retry="refetch"
    />

    <template v-else>
      <v-row>
        <v-col cols="12" md="5">
          <v-card elevation="2">
            <v-img
              :src="primaryImage"
              height="320"
              cover
            >
              <template #error>
                <div class="d-flex align-center justify-center h-100 text-subtitle-2 text-medium-emphasis">
                  No image
                </div>
              </template>
            </v-img>
          </v-card>
        </v-col>

        <v-col cols="12" md="7">
          <v-card elevation="2" class="pa-5">
            <div class="text-h5 font-weight-bold mb-1">
              {{ rocket.name }}
            </div>
            <div class="text-body-2 text-medium-emphasis mb-4">
              {{ rocket.description }}
            </div>

            <v-divider class="mb-4" />

            <v-row dense>
              <v-col cols="12" sm="6">
                <div class="text-caption text-medium-emphasis mb-1">
                  Country
                </div>
                <div class="text-subtitle-2 font-weight-medium">
                  {{ rocket.country }}
                </div>
              </v-col>
              <v-col cols="12" sm="6">
                <div class="text-caption text-medium-emphasis mb-1">
                  First flight
                </div>
                <div class="text-subtitle-2 font-weight-medium">
                  {{ rocket.first_flight }}
                </div>
              </v-col>
              <v-col cols="12" sm="6">
                <div class="text-caption text-medium-emphasis mb-1">
                  Cost per launch
                </div>
                <div class="text-subtitle-2 font-weight-medium">
                  {{ formattedCostPerLaunch }}
                </div>
              </v-col>
            </v-row>
          </v-card>
        </v-col>
      </v-row>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useRockets } from '../composables/useRockets'
import BaseLoadingState from '../components/BaseLoadingState.vue'
import BaseErrorState from '../components/BaseErrorState.vue'

const route = useRoute()
const router = useRouter()

const { isLoading, isError, error, refetch, findRocketById } = useRockets()

const rocketId = computed(() => String(route.params.id ?? ''))

const rocket = computed(() => {
  if (!rocketId.value) return undefined
  return findRocketById(rocketId.value)
})

const primaryImage = computed<string | undefined>(() => {
  const current = rocket.value
  if (!current || current.flickr_images.length === 0) return undefined
  return current.flickr_images[0]
})

const formattedCostPerLaunch = computed(() => {
  const current = rocket.value
  if (!current) return '-'
  if (!current.cost_per_launch || current.cost_per_launch <= 0) {
    return 'N/A'
  }

  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(current.cost_per_launch)
})

function goBack() {
  router.push({ name: 'RocketList' })
}
</script>

<style scoped>
.rocket-detail-view {
  max-width: 1200px;
  margin: 0 auto;
}
</style>

