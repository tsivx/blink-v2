<script setup lang="ts">
const appConfig = useAppConfig();
const state = useState('app');

await callOnce(async () => {
  const data = await $fetch<string>(`${appConfig.api.host}/v1/state.json`);
  state.value = JSON.parse(data);
});

</script>

<template>
  <UApp>
    <div class="flex flex-col justify-center h-screen w-screen gap-2 p-2">
      <div class="flex items-center justify-between text-sm text-muted">
        <div class="blink flex items-center gap-1">
          <UIcon name="i-lucide-graduation-cap" size="16" />
          <span>блинк</span>
        </div>
        <div class="date">
          {{ djs().format('D MMMM, dddd') }}
        </div>
      </div>


      <div class="main flex-1 w-full overflow-auto">
        <NuxtPage /> 
      </div>
    </div>
  </UApp>
</template>
