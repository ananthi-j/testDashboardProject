<template>
    <div class="p-4 space-y-4">
        <TestTable />
    </div>
</template>

<script>
import TestTable from '@/components/dashboard/TestTable.vue';
export default {
    name: 'UserDashboard',
    components: {
        TestTable,
    }
};
</script>
