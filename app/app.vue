<script setup lang="ts">
import dayjs from 'dayjs';
import 'dayjs/locale/ru';
dayjs.locale('ru');

const state = useState('app');

await callOnce(async () => {
  state.value = await $fetch<State>('/api/state');
})
</script>

<template>
  <UApp>
    <div class="flex flex-col justify-center h-screen w-screen p-2 gap-2">
      <div class="footer w-full justify-center gap-1 flex items-center text-xs text-muted">
        blink made with <UIcon name="i-lucide-heart" /> by <ULink href="https://tsivx.t.me">@tsivx</ULink>
      </div>
      
      <div class="main flex-1 w-full overflow-auto">
        <NuxtPage /> 
      </div>
    </div>
  </UApp>
</template>
