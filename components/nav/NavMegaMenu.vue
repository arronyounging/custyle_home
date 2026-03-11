<template>
  <div class="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[720px] bg-white rounded-b-xl shadow-mega border-t-2 border-purple-500 animate-mega">
    <div class="flex">
      <!-- Left Column: Design + Commerce -->
      <div class="w-[360px] p-6 border-r border-neutral-100">
        <!-- Design Tools -->
        <div class="mb-5">
          <div class="text-xs font-semibold text-neutral-500 tracking-wider uppercase mb-3">{{ aiToolsGroups[0].title }}</div>
          <NuxtLink
            v-for="item in aiToolsGroups[0].items"
            :key="item.url"
            :to="item.url"
            class="mega-item group"
          >
            <span class="text-[13px] font-medium text-neutral-700 group-hover:text-purple-500">{{ item.label }}</span>
          </NuxtLink>
        </div>
        <div class="border-t border-neutral-100 my-4" />
        <!-- Commerce Tools -->
        <div>
          <div class="text-xs font-semibold text-neutral-500 tracking-wider uppercase mb-3">{{ aiToolsGroups[1].title }}</div>
          <NuxtLink
            v-for="item in aiToolsGroups[1].items"
            :key="item.url"
            :to="item.url"
            class="mega-item group"
          >
            <span class="text-[13px] font-medium text-neutral-700 group-hover:text-purple-500">{{ item.label }}</span>
          </NuxtLink>
        </div>
      </div>

      <!-- Right Column: Model & Try-On -->
      <div class="w-[360px] p-6">
        <div class="text-xs font-semibold text-neutral-500 tracking-wider uppercase mb-3">{{ aiToolsGroups[2].title }}</div>
        <NuxtLink
          v-for="item in aiToolsGroups[2].items"
          :key="item.url"
          :to="item.url"
          class="mega-item group"
        >
          <span class="text-[13px] font-medium text-neutral-700 group-hover:text-purple-500">{{ item.label }}</span>
        </NuxtLink>
        <div class="border-t border-neutral-100 my-4" />
        <NuxtLink to="/ai-tools" class="text-sm font-medium text-purple-500 hover:underline">
          View All AI Tools →
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const { aiToolsGroups } = useNavigation()
</script>

<style scoped>
.mega-item {
  @apply flex items-center py-2 px-2 -mx-2 rounded hover:bg-neutral-50 transition-colors duration-150 cursor-pointer;
  @apply border-l-[3px] border-transparent hover:border-purple-500;
}

.animate-mega {
  animation: megaIn 200ms ease-out;
}

@keyframes megaIn {
  from {
    opacity: 0;
    transform: translateX(-50%) translateY(-8px);
  }
  to {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
  }
}
</style>
