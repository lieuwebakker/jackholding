/**
 * Host barrel: re-export package + EntityCard (shim until package export ships).
 * Uses panadero-shared-components-pkg alias to avoid circular resolve through this file.
 */
export * from 'panadero-shared-components-pkg';
export { default as EntityCard } from './components/EntityCard.vue';
