import { computed, reactive, onMounted, onUnmounted } from 'vue';
import { moduleName, moduleVersion } from 'panadero-roster';
import { packageInfo as stylingInfo } from 'panadero-shared-styling';
import { packageInfo as componentsInfo } from 'panadero-shared-components';
import { instanceConfig } from './instanceConfig.js';

function canUseLocalStorage() {
  try {
    const k = '__jh_ping__';
    localStorage.setItem(k, '1');
    localStorage.removeItem(k);
    return true;
  } catch {
    return false;
  }
}

export const platformStatus = reactive({
  envLabel: instanceConfig.envLabel || 'DEV',
  envTone: instanceConfig.envTone || 'dev',
  host: typeof window !== 'undefined' ? window.location.host : 'localhost',
  role: instanceConfig.role || 'host',
  module: moduleName || 'Panadero-Roster',
  version: String(moduleVersion || '0.0.0').replace(/^v/i, ''),
  stylingVersion: stylingInfo?.version || '—',
  componentsVersion: componentsInfo?.version || '—',
  instance: instanceConfig.name,
  online: typeof navigator !== 'undefined' ? navigator.onLine : true,
  localStorage: canUseLocalStorage(),
  memory: true,
});

export function refreshPlatformStatus() {
  platformStatus.host = typeof window !== 'undefined' ? window.location.host : platformStatus.host;
  platformStatus.online = typeof navigator !== 'undefined' ? navigator.onLine : true;
  platformStatus.localStorage = canUseLocalStorage();
  platformStatus.version = String(moduleVersion || '0.0.0').replace(/^v/i, '');
}

export function usePlatformStatusLifecycle() {
  function onOnline() {
    platformStatus.online = true;
  }
  function onOffline() {
    platformStatus.online = false;
  }
  onMounted(() => {
    refreshPlatformStatus();
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
  });
  onUnmounted(() => {
    window.removeEventListener('online', onOnline);
    window.removeEventListener('offline', onOffline);
  });
}

export const platformServices = computed(() => [
  {
    key: 'memory',
    label: 'memory',
    status: platformStatus.memory ? 'ok' : 'down',
    tone: platformStatus.memory ? 'ok' : 'down',
  },
  {
    key: 'localStorage',
    label: 'localStorage',
    status: platformStatus.localStorage ? 'ok' : 'down',
    tone: platformStatus.localStorage ? 'ok' : 'down',
  },
  {
    key: 'net',
    label: 'net',
    status: platformStatus.online ? 'online' : 'offline',
    tone: platformStatus.online ? 'ok' : 'warn',
  },
]);
