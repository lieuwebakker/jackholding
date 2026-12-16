/**
 * Drive panadero-roster tabs / Features panels from host sidebar links.
 */
import { useRosterData } from 'jh-roster-data';

const PANEL_IDS = new Set([
  'info',
  'data-layer',
  'workflow-layer',
  'tickets',
  'seed-data',
  'preference',
  'permissions',
]);

const TAB_IDS = new Set(['infoboard', 'dashboard', 'unit', 'native', 'options']);

export function applyRosterTab(tab) {
  if (!tab) return;
  const id = tab === 'demo' ? 'native' : tab;
  if (!TAB_IDS.has(id)) return;
  const { activeTab } = useRosterData();
  activeTab.value = id;
}

export function applyRosterPanel(panel) {
  if (!panel || !PANEL_IDS.has(panel)) return;
  const { activeTab, activeInfoSubmenu } = useRosterData();
  activeTab.value = 'infoboard';
  activeInfoSubmenu.value = panel;
}

/** Apply route query → roster singleton (tab and/or Features panel). */
export function applyRosterRouteQuery(query = {}) {
  const panel = query.panel ? String(query.panel) : '';
  const tab = query.tab ? String(query.tab) : '';
  if (panel) {
    applyRosterPanel(panel);
    return;
  }
  if (tab) {
    applyRosterTab(tab);
    return;
  }
}
