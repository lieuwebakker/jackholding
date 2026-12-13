/**
 * Minimal @inertiajs/vue3 shim for the static Vite host.
 * RosterCardMarks (and similar) call usePage() for optional admin badges —
 * there is no Laravel/Inertia session here.
 */
import { reactive } from 'vue';

const page = reactive({
  props: {
    auth: {
      user: null,
    },
  },
  url: '/',
  component: 'JackHolding',
});

export function usePage() {
  return page;
}

export function router() {
  return {
    visit() {},
    get() {},
    post() {},
    put() {},
    patch() {},
    delete() {},
    reload() {},
  };
}

export default { usePage, router };
