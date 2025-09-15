import Vue from 'vue';
import App from './App.vue';
import './assets/tailwind.css';
import Toast from 'vue-toastification';
import 'vue-toastification/dist/index.css';

Vue.use(Toast);
Vue.config.productionTip = false;

new Vue({
  render: h => h(App),
}).$mount('#app');
