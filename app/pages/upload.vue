<script setup lang="ts">
const toast = useToast();
const file = ref(null);

const onUpload = () => {
    if (file) {
        const reader = new FileReader();
        
        reader.onloadend = async (ev: ProgressEvent<FileReader>) => {
            try {
                await $fetch('/api/state', {
                    method: 'POST',
                    body: ev.target?.result,
                });
                toast.add({ title: 'супер! расписание обновлено', description: 'можно и отдохнуть' })
                location.reload();
            } catch (error) {
                toast.add({ title: 'произошла ошибка :с', description: 'нажми F12, перейди в console и сообщи об ошибке которая там появилась' })
            }
        }

        reader.readAsText(file.value!, 'utf-8');
    }
};
</script>

<template>
    <div class="flex flex-col gap-2 p-2">
        <UFileUpload
            v-model="file"
            accept="application/json"
            color="neutral"
            icon="i-lucide-calendar"
            label="нажми или брось файл сюда"
            description="экспортированный файл с программы AVTOR в формате JSON"
            class="cursor-pointer"
        />

        <div class="flex items-center justify-center gap-2">
            <UButton to="/" label="назад" icon="i-lucide-arrow-left" color="neutral" variant="soft" />
            <UButton to="https://tsivx.t.me" label="сообщить об ошибке" color="info" variant="soft" />
            <UButton @click="onUpload" label="обновить" color="success" variant="soft" />
        </div>
    </div>
</template>