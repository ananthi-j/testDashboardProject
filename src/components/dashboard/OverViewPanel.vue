<template>
    <div>
        <header class="flex justify-between items-center mb-4">
            <h1 class="font-bold">Test Overview</h1>
        </header>
        <section>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div class="p-4 bg-blue-500 rounded shadow">
                    <div>Total</div>
                    <div class="text-xl font-semibold">{{ total }}</div>
                </div>
                <div class="p-4 bg-green-500 text-green-800 rounded shadow">
                    <div>Passed</div>
                    <div class="text-xl font-semibold">{{ passed }}</div>
                </div>
                <div class="p-4 bg-red-500 text-red-800 rounded shadow">
                    <div>Failed</div>
                    <div class="text-xl font-semibold">{{ failed }}</div>
                </div>
                <div class="p-4 bg-yellow-500 text-yellow-800 rounded shadow">
                    <div>In Progress</div>
                    <div class="text-xl font-semibold">{{ inProgress }}</div>
                </div>
            </div>
        </section>
        <br/>
    </div>
</template>


<script>
export default {
    name: 'OverViewPanel',
    props: ['total', 'passed', 'failed', 'inProgress']
};
</script>