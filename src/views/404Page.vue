<template>
  <div
    class="w-screen h-screen flex justify-center items-center flex-col text-center"
  >
    <h1 class="font-bold text-green-600 text-6xl">
      <span class="text-5xl">O</span>OPS !
    </h1>
    <h1 class="mt-3 mb-2 text-orange-500 text-5xl">404 - Page Not Found</h1>
    <p class="text-gray-500">
      Sorry, the page you are looking for does not exist.
    </p>
    <router-link
      to="/"
      class="uppercase mt-5 text-white btn-green-500 rounded-4xl px-5 py-2 text-center"
    >
      Go To Homepage
    </router-link>
  </div>
</template>

<script setup>
defineOptions({
  name: "404-Page",
});
</script>

<style>
</style>