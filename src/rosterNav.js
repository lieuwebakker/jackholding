/**
 * Drive panadero-roster Features panels from host sidebar links.
 * Uses the roster singleton so Preferences / Seed data land on the right submenu.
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

export function applyRosterPanel(panel) {
  if (!panel || !PANEL_IDS.has(panel)) return;
  const { activeTab, activeInfoSubmenu } = useRosterData();
  activeTab.value = 'infoboard';
  activeInfoSubmenu.value = panel;
}
