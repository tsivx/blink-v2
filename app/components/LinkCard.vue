<script setup lang="ts">
interface LinkCardProps {
    title: string,
    description?: string,
    icon: string,
    href: string
}

const { item } = defineProps<{ item: LinkCardProps }>();
</script>

<template>
    <UCard as="a" :href="item.href" target="_blank" variant="soft" class="hover:bg-elevated transition-colors duration-200">
        <div class="flex items-center gap-4">
            <UIcon :name="item.icon" size="28" />

            <div class="flex flex-col w-full">
                <div class="title text-lg">{{ item.title }}</div>
                <div v-if="item.description" class="description text-muted">{{ item.description }}</div>
            </div>
        </div>
    </UCard>
</template>