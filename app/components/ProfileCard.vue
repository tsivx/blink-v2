<script setup lang="ts">
const { profile } = defineProps<{ profile: Profile }>();

const profileTypes: Record<ProfileType, { label: string, icon: string }> = {
    group: { label: 'группа', icon: 'i-lucide-users' },
    teacher: { label: 'преподаватель', icon: 'i-lucide-user' },
    auditory: { label: 'аудитория', icon: 'i-lucide-map-pin' },
    admin: { label: 'вожак', icon: 'i-lucide-heart' },
}
</script>


<template>
    <UCard variant="soft">
        <div class="flex items-center gap-4">
            <UAvatar size="2xl" :icon="profileTypes[profile.type].icon" />

            <div class="flex flex-col">
                <div class="type text-muted text-xs">
                    {{ profileTypes[profile.type].label }}
                    <span v-if="profile.meta.course">• {{ profile.meta.course }} курс</span>
                </div>
                <div class="name text-lg font-bold">{{ profile.name }}</div>
                <div v-if="profile.meta.description" class="description text-muted">{{ profile.meta.description }}</div>
            </div>
        </div>
    </UCard>
</template>