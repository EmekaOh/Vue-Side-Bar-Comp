<template>
  <div
    :class="['sidebar', { open: open }]"
    class="w-0 bg-gray-700 h-screen overflow-hidden fixed top-0 left-0 pt-16 transition-[width] duration-300"
  >
    <ul v-if="open" class="list-none m-0 px-2 py-0 space-y-2">
      <li>
        <router-link
          to="/"
          @click="handleLinkClick"
          class="flex items-center gap-3 px-2 py-2 text-white no-underline rounded-lg hover:bg-gray-100 hover:text-gray-700 transition-colors"
        >
          <FontAwesome icon="tachometer-alt" class="w-5" />
          <span>Dashboard</span>
        </router-link>
      </li>

      <li>
        <router-link
          to="/users"
          @click="handleLinkClick"
          class="flex items-center gap-3 px-2 py-2 text-white no-underline rounded-lg hover:bg-gray-100 hover:text-gray-700 transition-colors"
        >
          <FontAwesome icon="user" class="w-5" />
          <span>Users</span>
        </router-link>
      </li>

      <li>
        <router-link
          to="/settings"
          @click="handleLinkClick"
          class="flex items-center gap-3 px-2 py-2 text-white no-underline rounded-lg hover:bg-gray-100 hover:text-gray-700 transition-colors"
        >
          <FontAwesome icon="cog" class="w-5" />
          <span>Settings</span>
        </router-link>
      </li>
    </ul>
  </div>
</template>

<script setup>
const props = defineProps({
  open: Boolean,
});

// Emit close event
const emit = defineEmits(["closeSidebar"]);

// Function triggers only on mobile
const handleLinkClick = () => {
  if (window.innerWidth < 768) {
    emit("closeSidebar");
  }
};
</script>

<style>
.sidebar.open {
  width: 220px;
}
</style>
