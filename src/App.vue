<template>
  <v-app>
    <v-layout>
      <v-app-bar
        flat
        height="64"
        class="px-4"
      >
        <div class="d-flex align-center">
          <v-avatar size="32" class="mr-3" color="primary" variant="flat">
            <v-icon size="22">mdi-rocket-launch</v-icon>
          </v-avatar>
          <div>
            <div class="text-subtitle-1 font-weight-medium">
              Rocket Explorer
            </div>
            <div class="text-caption text-medium-emphasis">
              SpaceX rockets dashboard
            </div>
          </div>
        </div>

        <v-spacer />

        <v-btn
          icon
          variant="text"
          @click="themeStore.toggleTheme"
        >
          <v-icon>
            {{ themeStore.mode === 'dark' ? 'mdi-weather-sunny' : 'mdi-moon-waning-crescent' }}
          </v-icon>
        </v-btn>
      </v-app-bar>

      <v-main class="bg-surface">
        <v-container class="py-8" fluid>
          <router-view />
        </v-container>
      </v-main>
    </v-layout>
  </v-app>
</template>

<script setup lang="ts">
import { watchEffect } from 'vue'
import { useTheme } from 'vuetify'
import { useThemeStore } from './stores/theme.store'

const theme = useTheme()
const themeStore = useThemeStore()

watchEffect(() => {
  theme.global.name.value =
    themeStore.mode === 'dark' ? 'darkTheme' : 'lightTheme'
})
</script>

