import { reactive } from 'vue';

const KEY = 'jackholding.shell.collapsed';

function readCollapsed() {
  try {
    return localStorage.getItem(KEY) === '1';
  } catch {
    return false;
  }
}

export const shellStore = reactive({
  collapsed: readCollapsed(),
});

export function setSidebarCollapsed(value) {
  shellStore.collapsed = !!value;
  try {
    localStorage.setItem(KEY, shellStore.collapsed ? '1' : '0');
  } catch {
    /* ignore */
  }
}

export function toggleSidebarCollapsed() {
  setSidebarCollapsed(!shellStore.collapsed);
}
