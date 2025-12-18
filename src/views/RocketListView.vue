<template>
  <div class="rocket-list-view">
    <div class="d-flex justify-space-between align-center mb-6">
      <div>
        <div class="text-h5 font-weight-bold">Rocket Explorer</div>
        <div class="text-body-2 text-medium-emphasis">
          Browse SpaceX rockets and add your own concepts.
        </div>
      </div>
    </div>

    <rocket-filter
      :model-value="rocketStore.search"
      @update:modelValue="rocketStore.setSearch"
      @add="showAddDialog = true"
      class="mb-6"
    />

    <base-loading-state
      v-if="isLoading"
      message="Fetching rockets from SpaceX..."
    />

    <base-error-state
      v-else-if="isError"
      title="Unable to load rockets"
      :message="error?.message ?? 'An unknown error occurred.'"
      @retry="refetch"
    />

    <template v-else>
      <div v-if="!filteredRockets || filteredRockets.length === 0">
        <v-card class="py-10 px-6 text-center" variant="outlined">
          <div class="text-subtitle-1 font-weight-medium mb-2">
            No rockets found
          </div>
          <div class="text-body-2 text-medium-emphasis mb-4">
            Try adjusting your search or add a new rocket.
          </div>
          <v-btn color="primary" variant="flat" @click="showAddDialog = true">
            <v-icon start>mdi-plus</v-icon>
            Add Rocket
          </v-btn>
        </v-card>
      </div>

      <v-row v-else dense>
        <v-col
          v-for="rocket in filteredRockets"
          :key="rocket.id"
          cols="12"
          sm="6"
          md="4"
          lg="3"
        >
          <rocket-card :rocket="rocket" @select="goToDetail(rocket.id)" />
        </v-col>
      </v-row>
    </template>

    <v-dialog v-model="showAddDialog" max-width="480">
      <v-card>
        <v-card-title class="text-h6 font-weight-medium">
          Add New Rocket
        </v-card-title>
        <v-card-text>
          <v-form @submit.prevent="handleAddRocket">
            <v-text-field
              v-model="newRocket.name"
              label="Name"
              variant="outlined"
              density="comfortable"
              required
              class="mb-3"
            />
            <v-textarea
              v-model="newRocket.description"
              label="Description"
              variant="outlined"
              density="comfortable"
              auto-grow
              rows="3"
              required
              class="mb-3"
            />
            <v-text-field
              v-model="newRocket.country"
              label="Country"
              variant="outlined"
              density="comfortable"
              class="mb-3"
            />
            <v-text-field
              v-model.number="newRocket.cost_per_launch"
              label="Cost per launch (USD)"
              type="number"
              variant="outlined"
              density="comfortable"
              class="mb-3"
            />
            <v-text-field
              v-model="newRocket.first_flight"
              label="First flight (YYYY-MM-DD)"
              type="date"
              variant="outlined"
              density="comfortable"
              class="mb-3"
            />
            <v-text-field
              v-model="newRocket.imageUrl"
              label="Image URL"
              variant="outlined"
              density="comfortable"
              class="mb-1"
            />
          </v-form>
        </v-card-text>
        <v-card-actions class="justify-end">
          <v-btn variant="text" @click="showAddDialog = false"> Cancel </v-btn>
          <v-btn
            color="primary"
            variant="flat"
            :disabled="!newRocket.name || !newRocket.description"
            @click="handleAddRocket"
          >
            Save
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from "vue";
import { useRouter } from "vue-router";
import { useRockets } from "../composables/useRockets";
import { useRocketStore } from "../stores/rocket.store";
import RocketCard from "../components/RocketCard.vue";
import RocketFilter from "../components/RocketFilter.vue";
import BaseLoadingState from "../components/BaseLoadingState.vue";
import BaseErrorState from "../components/BaseErrorState.vue";

const router = useRouter();
const rocketStore = useRocketStore();

const { filteredRockets, isLoading, isError, error, refetch } = useRockets();

const showAddDialog = ref(false);

const newRocket = reactive<{
  name: string;
  description: string;
  country: string;
  cost_per_launch: number | null;
  first_flight: string;
  imageUrl: string;
}>({
  name: "",
  description: "",
  country: "",
  cost_per_launch: null,
  first_flight: "",
  imageUrl: "",
});

function resetNewRocket() {
  newRocket.name = "";
  newRocket.description = "";
  newRocket.country = "";
  newRocket.cost_per_launch = null;
  newRocket.first_flight = "";
  newRocket.imageUrl = "";
}

function handleAddRocket() {
  if (!newRocket.name || !newRocket.description) return;

  rocketStore.addLocalRocket({
    name: newRocket.name,
    description: newRocket.description,
    country: newRocket.country || undefined,
    cost_per_launch:
      newRocket.cost_per_launch !== null
        ? newRocket.cost_per_launch
        : undefined,
    first_flight: newRocket.first_flight || undefined,
    imageUrl: newRocket.imageUrl || undefined,
  });

  resetNewRocket();
  showAddDialog.value = false;
}

function goToDetail(id: string) {
  router.push({ name: "RocketDetail", params: { id } });
}
</script>

<style scoped>
.rocket-list-view {
  max-width: 1200px;
  margin: 0 auto;
}
</style>
