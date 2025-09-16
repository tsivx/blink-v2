<script setup lang="ts">
const { lessons, profile, weekday } = defineProps<{ lessons: Lesson[], profile: Profile, weekday: number }>();

const items = computed(() => {
  const keyMap: Record<string, keyof Lesson> = {
    group: 'group',
    teacher: 'teacher',
    auditory: 'auditory',
  };

  const key = keyMap[profile.type]!;

  return lessons.filter((lesson) => {
    const matchProfile = lesson[key] === profile.name;
    const matchDay = lesson.weekday === weekday + 1;
    return matchProfile && matchDay;
  });
});
</script>

<template>
    <div class="flex flex-col gap-2">
        <div v-for="lesson of items" :key="lesson.number" class="lesson flex items-center gap-4 bg-elevated/50 py-3 px-4 rounded-lg">
            <div class="number text-lg font-bold">{{ lesson.number }}</div>

            <div class="flex flex-col gap-1">
                <div class="time text-muted text-xs">{{ lesson.timeStart }} - {{ lesson.timeEnd }}</div>
                <div class="subject">{{ lesson.subject }}</div>

                <div class="blobs flex items-center gap-1 flex-wrap">
                    <UBadge color="neutral" variant="soft" :label="lesson.group" />
                    <UBadge color="neutral" variant="soft" :label="lesson.teacher" />
                    <UBadge color="neutral" variant="soft" :label="lesson.auditory" />
                </div>
            </div>
        </div>
    </div>
</template>