<script setup lang="ts">
import HomeCommunity from '@/components/home/HomeCommunity.vue'
import HomeHero from '@/components/home/HomeHero.vue'
import HomeHistory from '@/components/home/HomeHistory.vue'
import HomePlan from '@/components/home/HomePlan.vue'
import HomeServices from '@/components/home/HomeServices.vue'
import HomeStores from '@/components/home/HomeStores.vue'
import HomeToday from '@/components/home/HomeToday.vue'
</script>

<template>
  <div>
    <HomeHero />
    <HomeToday />
    <HomeHistory />
    <HomeStores />
    <HomeServices />
    <HomeCommunity />
    <HomePlan />
  </div>
</template>
