<template>
  <div
    class="absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-white rounded-b-lg shadow-dropdown border-t-2 border-purple-500 animate-dropdown"
    :class="type === 'explore' ? 'w-[280px]' : 'w-[320px]'"
    @mouseenter="$emit('mouseenter')"
    @mouseleave="$emit('mouseleave')"
  >
    <div class="py-2">
      <!-- Create Dropdown -->
      <template v-if="type === 'create'">
        <NuxtLink
          v-for="item in createItems"
          :key="item.url"
          :to="item.url"
          class="dropdown-item group"
        >
          <span class="text-lg mr-3">{{ item.icon }}</span>
          <div>
            <div class="text-sm font-medium text-neutral-700 group-hover:text-purple-500">{{ item.label }}</div>
            <div class="text-xs text-neutral-500 opacity-0 group-hover:opacity-100 transition-opacity">{{ item.hook }}</div>
          </div>
        </NuxtLink>
        <div class="border-t border-neutral-100 mx-4 my-1" />
        <NuxtLink to="/create" class="block px-4 py-2.5 text-sm font-medium text-purple-500 hover:underline">
          Browse All Scenes →
        </NuxtLink>
      </template>

      <!-- Products Dropdown -->
      <template v-if="type === 'products'">
        <NuxtLink
          v-for="item in productItems"
          :key="item.url"
          :to="item.url"
          class="dropdown-item group"
        >
          <div class="w-8 h-8 bg-neutral-100 rounded border border-neutral-100 mr-3 shrink-0" />
          <div class="flex-1">
            <div class="text-sm font-medium text-neutral-700 group-hover:text-purple-500">{{ item.label }}</div>
          </div>
          <span class="text-xs text-neutral-500">{{ item.sku }}</span>
        </NuxtLink>
        <div class="border-t border-neutral-100 mx-4 my-1" />
        <div class="px-4 py-2 flex items-center gap-4">
          <NuxtLink to="/products/staff-picks" class="text-sm font-medium text-neutral-700 hover:bg-purple-50 px-2 py-1 rounded">⭐ Staff Picks</NuxtLink>
          <NuxtLink to="/products" class="text-sm font-medium text-purple-500 hover:underline">All Products →</NuxtLink>
        </div>
      </template>

      <!-- Explore Dropdown -->
      <template v-if="type === 'explore'">
        <template v-for="(group, gi) in exploreGroups" :key="gi">
          <div v-if="gi > 0" class="border-t border-neutral-100 mx-4 my-1" />
          <div class="px-4 pt-3 pb-1 text-xs font-semibold text-neutral-500 tracking-wider uppercase">{{ group.title }}</div>
          <NuxtLink
            v-for="item in group.items"
            :key="item.url"
            :to="item.url"
            class="dropdown-item group"
            :target="item.url.startsWith('http') ? '_blank' : undefined"
          >
            <span class="text-sm font-medium text-neutral-700 group-hover:text-purple-500">{{ item.label }}</span>
          </NuxtLink>
        </template>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
const { createItems, productItems, exploreGroups } = useNavigation()

defineProps<{
  type: 'create' | 'products' | 'explore'
}>()

defineEmits(['mouseenter', 'mouseleave'])
</script>

<style scoped>
.dropdown-item {
  @apply flex items-center px-4 py-2.5 hover:bg-neutral-50 transition-colors duration-150 cursor-pointer;
  @apply border-l-4 border-transparent hover:border-purple-500;
}

.animate-dropdown {
  animation: dropdownIn 200ms ease-out;
}

@keyframes dropdownIn {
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
