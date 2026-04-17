<template>
    <NuxtLayout>
        <h1>Dashboard</h1>
    </NuxtLayout>
</template>

<script setup>
definePageMeta({
  middleware: 'auth'
})
</script>