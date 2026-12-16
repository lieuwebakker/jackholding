/**
 * Live Overview charts from the same roster singleton as RosterWrapper.
 */
import { computed } from 'vue';
import { useRosterData } from 'jh-roster-data';
import { useRosterDashboardViews } from 'jh-roster-dashboard-views';

export function useOverviewDashboard() {
  const roster = useRosterData();

  const {
    unitReadiness,
    roleDistribution,
  } = useRosterDashboardViews({
    get rosterUnits() { return roster.rosterUnits.value; },
    get rosterCrews() { return roster.rosterCrews.value; },
    get rosterRoles() { return roster.rosterRoles.value; },
    get rosterPersons() { return roster.rosterPersons.value; },
    get rosterPeriodPreset() { return roster.rosterPeriodPreset.value; },
    get rosterPeriodDays() { return roster.rosterPeriodDays.value; },
    get rosterShiftCount() { return roster.rosterShiftCount.value; },
    get demoEvents() { return roster.demoEvents.value; },
  });

  const hasUnits = computed(() => (
    Array.isArray(roster.rosterUnits.value) && roster.rosterUnits.value.length > 0
  ));

  return {
    unitReadiness,
    roleDistribution,
    hasUnits,
    rosterUnits: roster.rosterUnits,
  };
}
