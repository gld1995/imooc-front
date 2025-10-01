<script setup>
import mobileNavigation from './mobile/index.vue'
import pcNavigation from './pc/index.vue'

import { isMobileTerminal } from '@/utils/flexible'
import { useStore } from 'vuex'

const store = useStore()

store.dispatch('category/useCategoryData')
</script>

<template>
  <mobile-navigation v-if="isMobileTerminal" />
  <pc-navigation v-else />
</template>
