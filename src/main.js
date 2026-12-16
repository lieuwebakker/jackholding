import { createApp } from 'vue';
import { createPinia } from 'pinia';
import { createRouter, createWebHistory } from 'vue-router';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './style.css';
import App from './App.vue';
import OverviewPage from './pages/OverviewPage.vue';
import RosterPage from './pages/RosterPage.vue';
import { applyHtmlDarkClass, settingsStore, syncFrameworkFontSize } from './settingsStore.js';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'overview', component: OverviewPage },
    { path: '/roster', name: 'roster', component: RosterPage },
  ],
});

applyHtmlDarkClass();
syncFrameworkFontSize();

const app = createApp(App);
app.provide('settingsStore', settingsStore);
// Pinia only for panadero-datatable peer (not host settings)
app.use(createPinia());
app.use(router);
app.mount('#app');
