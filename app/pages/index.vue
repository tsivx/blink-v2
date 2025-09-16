<script setup lang="ts">
const state = useState<State>('app');

const currentWeekday = ref<number>(0);
const currentProfile = ref<Profile>();

const links = [
    {
        title: 'Поддержать проект',
        description: 'было бы ахуенно',
        icon: 'i-lucide-heart',
        href: '/h',
    },
    {
        title: 'upload new state',
        icon: 'i-lucide-calendar',
        href: '/upload',
    },
]
</script>

<template>
    <div class="flex flex-col gap-2">
        <ProfileSelectMenu :profiles="state.profiles" :is-loading="false" v-model="currentProfile" />

        <div v-if="currentProfile" class="flex flex-col gap-2">
            <ProfileCard :profile="currentProfile"  />
            <WeekdayTabs v-model="currentWeekday" :date-start="state.week.dateStart" :date-end="state.week.dateEnd">
                <Lessons :lessons="state.lessons" :profile="currentProfile" :weekday="+currentWeekday!" />
            </WeekdayTabs>
        </div>

        <div v-else class="flex flex-col gap-2">
            <LinkCard v-for="item in links" :item="item" />
        </div>
    </div>
</template>
