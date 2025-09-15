<template>
    <div :class="['page-wrapper', isToggleDark ? 'dark' : 'light']">
      <OverViewPanel id="testTable_overViewPanel" :total="120" :passed="90" :failed="20" :inProgress="10" />
        <!-- Toggle Btn -->
       
      <header class="flex justify-between items-center mb-4">
        <div class="flex items-center gap-x-4">
        <h1 class="font-bold">Test Table</h1>
       <label class="flex items-center gap-2 cursor-pointer">
        <input
            id="testTable_toggle_button"
            type="checkbox"
            v-model="isToggleDark"
            @change="toggleScreen"
            class="toggle-checkbox hidden"
        />
      <div class="w-12 h-6 bg-gray-300 rounded-full p-1 transition-colors duration-300" :class="{ 'bg-blue-500': isToggleDark }">
      <div class="h-4 w-4 bg-white rounded-full shadow-md transform transition-transform duration-300" :class="{ 'translate-x-6': isToggleDark }"></div>
      </div>
      </label>

        </div>
          <!-- Dropdown option with mark as investigated-->
        <div class="flex flex-wrap gap-x-4 items-center">
          <div class="actions-dropdown">
            <select id="testTable_actions_dropdown" v-model="selectedAction" @change="handleAction">
            <option value="" disabled>Select Action</option>
            <option value="investigated">Mark as Investigated</option>
            <option value="delete">Delete</option>
            </select>
          </div>
          <div class="actions-dropdown">
            <select id="testTable_export_dropdown" v-model="selectedExport" @change="handleExport">
            <option value="" disabled>Select Export</option>
            <option value="excel">Excel</option>
            <option value="csv">CSV</option>
            <option value="pdf">PDF</option>
            </select>
          </div>
        </div>
      </header>

  <!-- AG Grid Table to view all test details -->
      <div class="ag-grid-wrapper">
        <div
          :class="['ag-theme-alpine', { 'ag-theme-alpine-dark': isToggleDark }]"
          style="min-width: 100%; height: 250px;"
        >
          <ag-grid-vue
            ref="agGrid"
            style="width: 100%; height: 100%;"
            class="ag-theme-alpine"
            :columnDefs="columnDefs"
            :defaultColDef="defaultColDef"
            :rowData="rows"
            rowSelection="multiple"
            :pagination="true"
            :paginationPageSize="20"
            @rowClicked="rowClickHandler"
            overlayNoRowsTemplate="<span class='no-rows-message'>No test data available to show.</span>"
          />
        </div>
      </div>
  
        <!-- Table row details -->
      <div v-if="selectedRow" :class="['detail-container', isToggleDark ? 'dark' : 'light']">
        <h3>Row Details</h3>
        <ul>
          <li><strong>Test ID: </strong> {{ selectedRow.test_id }}</li>
          <li><strong>Name: </strong> {{ selectedRow.test_name }}</li>
          <li><strong>Status: </strong> {{ selectedRow.status }}</li>
          <li><strong>Environment: </strong> {{ selectedRow.environment }}</li>
          <li><strong>Region: </strong> {{ selectedRow.region }}</li>
          <li><strong>Created At: </strong> {{ selectedRow.timestamp }}</li>
          <li><strong>Duration (ms): </strong> {{ selectedRow.duration_ms }}</li>
          <li><strong>Logs: </strong>{{ selectedRow.logs }}</li>
          <li><strong>Steps Involved: </strong>{{ selectedRow.steps }}</li>
        </ul>
        <button id="testTable_button" @click="acknowledgeRow" class="acknowledge-btn">Acknowledge</button>
      </div>
      <!-- Line Chart -->
      <canvas id="lineChart" style="width: 100%; height: 300px; margin-top: 20px;"></canvas>
    </div>
  </template>
  
  <script>
  import { AgGridVue } from 'ag-grid-vue';
  import testMockData from './MockData.js';
  import OverViewPanel from './OverViewPanel.vue';
  
  import {
    Chart,
    LineController,
    LineElement,
    PointElement,
    LinearScale,
    CategoryScale,
    Title
  } from 'chart.js';
  
  import 'ag-grid-community/styles/ag-grid.css';
  import 'ag-grid-community/styles/ag-theme-alpine.css';
  
  Chart.register(LineController, LineElement, PointElement, LinearScale, CategoryScale, Title);
  
  export default {
    name: 'TestTable',
    components: {
      AgGridVue,
      OverViewPanel
    },
    props: ['total', 'passed', 'failed', 'inProgress'],
    data() {
      return {
        isToggleDark: false,
        chartColorUpdate: null,
        selectedRow: null,
        selectedAction: '',
        selectedExport: '',
        columnDefs: [
          { headerName: 'Test ID', field: 'test_id', sortable: true, filter: true, checkboxSelection: true, headerCheckboxSelection: true },
          { headerName: 'Name', field: 'test_name', sortable: true, filter: true },
          { headerName: 'Status', field: 'status', sortable: true, filter: true, cellStyle: params => {
              switch (params.value) {
                  case 'Passed':
                    return { backgroundColor: '#22c55e', color: '#166534', fontWeight: 'bold' };
                  case 'Failed':
                    return { backgroundColor: '#ef4444', color: '#7f1d1d', fontWeight: 'bold' };
                  case 'In Progress':
                    return { backgroundColor: '#facc15', color: '#78350f', fontWeight: 'bold' }; 
                  default:
                    return null;
                  }
              }
          },
          { headerName: 'Env', field: 'environment', sortable: true, filter: true },
          { headerName: 'Region', field: 'region', sortable: true, filter: true },
          { headerName: 'CreatedAt', field: 'timestamp', sortable: true, filter: true }
        ],
        defaultColDef: {
          resizable: true,
          flex: 1,
          minWidth: 120
        },
        rows: [],
      };
    },
    mounted() {
      this.rows = testMockData;
      this.$nextTick(() => {
        this.renderChart();
      });
    },
    methods: {
      rowClickHandler(event) {
        this.selectedRow = event.data;
      },
      acknowledgeRow() {
        if (this.selectedRow) {
          this.selectedRow = null;
          this.onDeSelectAll();
        }
      },
      toggleScreen() {
        this.switchChartTheme();
      },
      handleAction() {
        if (this.selectedAction === "investigated") {
            if (this.selectedRow) {
                this.$toast.success(`Marked as investigated with ID: ${this.selectedRow.test_id}`);
                this.selectedAction = "";
                this.selectedRow = null;
                this.onDeSelectAll();
            } else {
                this.$toast.error("No row selected to mark as investigated.");
                this.selectedAction = "";
          }
        } else if (this.selectedAction === "delete") {
          if (this.selectedRow) {
            this.$toast.success(`Deleted row with ID: ${this.selectedRow.test_id}`);
            this.selectedAction = "";
            this.selectedRow = null;
            this.onDeSelectAll();
          } else {
            this.$toast.error("No row selected to delete.");
            this.selectedAction = "";
          }
        }
      },
      handleExport() {
        if (this.selectedExport === "excel") {
            this.$toast.success(`The test data have been exported as Excel successfully`);
            this.selectedExport = "";
            this.onDeSelectAll();
        } else if (this.selectedExport === "csv") {
            this.$toast.success(`The test data have been exported as CSV successfully`);
            this.selectedExport = "";
            this.onDeSelectAll();
        } else if (this.selectedExport === "pdf") {
            this.$toast.success(`The test data have been exported as PDF successfully`);
            this.selectedExport = "";
            this.onDeSelectAll();
        }
      },
      renderChart() {
        const chartData = document.getElementById('lineChart');
  
        this.chartColorUpdate = new Chart(chartData, {
          type: 'line',
          data: {
            labels: this.rows.map(it => it.test_id),
            datasets: [
                {
                    label: 'Creation Time',
                    data: this.rows.map(d => d.duration_ms),
                    borderColor: this.isToggleDark ? 'rgba(255, 255, 255, 1)' : 'rgba(0, 200, 150, 1)',
                    backgroundColor: this.isToggleDark ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 200, 150, 0.2)',
                    fill: false,
                    tension: 0.4
                }
            ]
          },
          options: {
            responsive: true,
            plugins: {
              title: {
                display: true,
                text: 'Test Run Duration',
                color: this.isToggleDark ? '#eee' : '#111'
              }
            },
            scales: {
              y: {
                beginAtZero: true,
                title: {
                  display: true,
                  text: 'Duration(ms)',
                  color: this.isToggleDark ? '#eee' : '#111'
                },
                ticks: {
                  color: this.isToggleDark ? '#eee' : '#111'
                }
              },
              x: {
                title: {
                  display: true,
                  text: 'Test ID',
                  color: this.isToggleDark ? '#eee' : '#111'
                },
                ticks: {
                  color: this.isToggleDark ? '#eee' : '#111'
                }
              }
            }
          }
        });
      },
      switchChartTheme() {
        if (!this.chartColorUpdate) return;

        const col = this.isToggleDark ? '#eee' : '#111';

        this.chartColorUpdate.options.plugins.title.color = col;
        this.chartColorUpdate.options.scales.x.title.color = col;
        this.chartColorUpdate.options.scales.y.title.color = col;
        this.chartColorUpdate.options.scales.x.ticks.color = col;
        this.chartColorUpdate.options.scales.y.ticks.color = col;
        
        this.chartColorUpdate.update();
      },
      onDeSelectAll(){
        this.$refs.agGrid.api.deselectAll();
      }
    }
  };
  </script>

<style scoped>

.page-wrapper.light {
    background-color: #ffffff;
    color: #000000;
}

.page-wrapper.dark {
    background-color: #1e1e1e;
    color: #f1f1f1;
}

.acknowledge-btn {
    margin-top: 10px;
    padding: 8px 18px;
    background: #28a745;
    border: none;
    border-radius: 6px;
    color: #fff;
    cursor: pointer;
    font-weight: 600;
}

.acknowledge-btn:hover {
    background-color: #218838;
}

.detail-container {
    margin-top: 20px;
    padding: 15px;
    border-radius: 6px;
    transition: background-color 0.3s, color 0.3s;
}

.detail-container.light {
    background-color: #f9f9f9;
    color: #000;
    border: 1px solid #ccc;
}

.detail-container.dark {
    background-color: #2c2c2c;
    color: #fff;
    border: 1px solid #444;
}
.actions-dropdown select {
    padding: 5px 10px;
    border-radius: 6px;
    border: 1px solid #ccc;
    background-color: #f9f9f9;
    color: #000;
    cursor: pointer;
    transition: background-color 0.3s, color 0.3s;
}

.actions-dropdown select.dark {
    background-color: #2c2c2c;
    color: #fff;
    border: 1px solid #444;
}

.actions-dropdown select.light {
    background-color: #f9f9f9;
    color: #000;
    border: 1px solid #ccc;
}

.actions-dropdown select:focus {
    outline: none;
}
.no-rows-message {
  display: block;
  text-align: center;
  margin-top: 100px;
  color: #999;
  font-size: 16px;
}
.page-wrapper {
  padding: 1rem;
  max-width: 100%;
  overflow-x: hidden;
  box-sizing: border-box;
}

header {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.actions-dropdown select {
  padding: 0.5rem 0.75rem;
  font-size: 0.9rem;
  max-width: 100%;
}

.ag-grid-wrapper {
  width: 100%;
  overflow-x: auto;
  box-sizing: border-box;
  margin-bottom: 1rem;
}
/*small screen sizes*/
@media (max-width: 768px) {
  .page-wrapper {
    padding: 1rem 0.5rem;
  }

  header {
    flex-direction: column;
    align-items: flex-start;
  }

  .actions-dropdown {
    width: 100%;
  }

  .detail-container {
    font-size: 0.95rem;
  }

  .acknowledge-btn {
    width: 100%;
  }

  canvas {
    width: 100%;
    height: auto;
    max-width: 100%;
  }
}

@media (min-width: 769px) and (max-width: 1024px) {
  .detail-container {
    font-size: 1rem;
  }

  .acknowledge-btn {
    font-size: 0.95rem;
  }
}</style>