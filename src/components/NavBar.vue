<template>
  <nav
    :class="['navbar', { shifted: open }]"
    class="bg-gray-100 text-gray-700 h-16 flex items-center px-5 transition-[width] duration-300 ml-0"
  >
    <button
      class="border-none text-gray-700 text-2xl cursor-pointer mr-5"
      @click="$emit('toggle')"
    >
      <FontAwesome icon="sliders" class="text-2xl" />
    </button>
    <h1 class="font-bold">Admin Dashboard</h1>
  </nav>
</template>

<script setup>
defineProps({
  open: Boolean,
});
</script>

<style>

.toggle-btn {
  background: none;
  border: none;
  color: white;
  font-size: 24px;
  cursor: pointer;
  margin-right: 20px;
}
</style>
