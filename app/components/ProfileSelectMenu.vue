<script setup lang="ts">
const { profiles, isLoading } = defineProps<{profiles: Profile[], isLoading: boolean}>();
const currentProfile = defineModel<Profile>();

const items = computed(() => {
    return profiles.map((profile) => ({ label: profile.name, value: profile }));
});
</script>

<template>
    <div class="flex items-center gap-2">
        <USelectMenu
            class="w-full"
            variant="soft"
            v-model="currentProfile"
            value-key="value"
            size="lg"
            :loading="isLoading"
            placeholder="Поиск по группам, преподавателям, аудиториям..."
            :items="items"

            :search-input="{
                placeholder: 'Например, Раемгулова или ТЭ-1-22...',
                icon: 'i-lucide-search'
            }"        
        />

        <UButton
            v-if="!!currentProfile"
            @click="currentProfile = undefined"
            icon="i-lucide-x"
            size="lg"
            color="neutral"
            variant="soft"
            class="cursor-pointer bg-elevated/50"
        />
    </div>

</template>