import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { existsSync } from 'fs';
import { builtinModules } from 'module';
import { resolve } from 'path';
import { fileURLToPath } from 'url';

const root = fileURLToPath(new URL('.', import.meta.url));
/** Sibling layout: wwwdevelop/sites/jackholding next to wwwdevelop/sites/i3v2-bots */
const packages = resolve(root, '../i3v2-bots/packages');
const hostImporter = resolve(root, 'index.html');
const builtins = new Set([
  ...builtinModules,
  ...builtinModules.map((m) => `node:${m}`),
]);

function packageNameOf(id) {
  if (!id || id.startsWith('.') || id.startsWith('/') || id.startsWith('\0')) return null;
  if (id.startsWith('@')) {
    const parts = id.split('/');
    return parts.length >= 2 ? `${parts[0]}/${parts[1]}` : null;
  }
  return id.split('/')[0];
}

function resolvePackageEntry(name, subpath = 'index.js') {
  const fromSibling = resolve(packages, name, subpath);
  if (existsSync(fromSibling)) return fromSibling;
  const fromNm = resolve(root, 'node_modules', name, subpath);
  if (existsSync(fromNm)) return fromNm;
  return fromSibling;
}

/**
 * Linked packages live under ../i3v2-bots/packages; bare imports from those files
 * must resolve against this site's node_modules (peers are not nested).
 *
 * Use Vite's own resolver (ESM / package exports) — never createRequire (CJS).
 */
function resolveHostNodeModules() {
  return {
    name: 'resolve-host-node-modules',
    enforce: 'pre',
    async resolveId(id, importer, options) {
      if (!id || id.startsWith('\0') || id.startsWith('.') || id.startsWith('/') || id.includes('\0')) {
        return null;
      }
      if (builtins.has(id) || id.startsWith('node:')) return null;
      if (id.includes('://') || id.startsWith('@/')) return null;

      const pkg = packageNameOf(id);
      if (!pkg) return null;
      if (pkg.startsWith('panadero-')) return null;

      // Only re-root when the importer is outside this host (linked package source)
      if (importer && (importer.startsWith(root) || importer.includes('/node_modules/'))) {
        return null;
      }
      if (!importer) return null;

      const pkgDir = resolve(root, 'node_modules', pkg);
      if (!existsSync(pkgDir)) return null;

      return this.resolve(id, hostImporter, { ...options, skipSelf: true });
    },
  };
}

function shimMissingDatatableUtils() {
  const shims = {
    'statusBadgeClasses.js': resolve(root, 'src/shims/datatable/statusBadgeClasses.js'),
    'moduleHeader.js': resolve(root, 'src/shims/datatable/moduleHeader.js'),
  };
  return {
    name: 'shim-missing-datatable-utils',
    enforce: 'pre',
    resolveId(id, importer) {
      if (!importer) return null;
      if (!importer.includes('panadero-datatable')) return null;
      const base = id.split('/').pop();
      if (shims[base]) return shims[base];
      return null;
    },
  };
}

export default defineConfig({
  plugins: [
    vue({
      template: {
        transformAssetUrls: {
          includeAbsolute: false,
        },
      },
    }),
    resolveHostNodeModules(),
    shimMissingDatatableUtils(),
  ],
  resolve: {
    alias: {
      vue: resolve(root, 'node_modules/vue/dist/vue.esm-bundler.js'),
      pinia: resolve(root, 'node_modules/pinia/dist/pinia.mjs'),
      'vue-router': resolve(root, 'node_modules/vue-router/dist/vue-router.mjs'),
      '@headlessui/vue': resolve(root, 'node_modules/@headlessui/vue/dist/headlessui.esm.js'),
      axios: resolve(root, 'node_modules/axios/index.js'),
      '@inertiajs/vue3': resolve(root, 'src/shims/inertia-vue3.js'),
      '@/stores/settings': resolve(root, 'src/shims/stores/settings.js'),
      '@/utils/validators': resolve(root, 'src/shims/utils/validators.js'),
      'panadero-roster': resolvePackageEntry('panadero-roster', 'index.js'),
      'jh-roster-data': resolve(packages, 'panadero-roster/src/composables/useRosterData.js'),
      'jh-roster-dashboard-views': resolve(
        packages,
        'panadero-roster/src/composables/useRosterDashboardViews.js',
      ),
      'panadero-shared-components-pkg': resolvePackageEntry('panadero-shared-components', 'index.js'),
      'panadero-shared-components': resolve(root, 'src/shims/panadero-shared-components.js'),
      'panadero-shared-styling': resolvePackageEntry('panadero-shared-styling', 'index.js'),
      'panadero-datatable': resolvePackageEntry('panadero-datatable', 'index.js'),
      'panadero-filters': resolvePackageEntry('panadero-filters', 'src/index.js'),
    },
    dedupe: ['vue', 'pinia', 'vue-router', '@headlessui/vue', 'axios'],
    conditions: ['import', 'module', 'browser', 'default'],
  },
  server: {
    port: 5174,
    host: 'localhost',
    strictPort: false,
    fs: {
      allow: [root, packages, resolve(root, 'node_modules')],
    },
  },
  build: {
    chunkSizeWarningLimit: 5000,
    minify: 'esbuild',
    commonjsOptions: {
      transformMixedEsModules: true,
    },
  },
  optimizeDeps: {
    include: [
      'vue',
      'vue-router',
      '@headlessui/vue',
      'axios',
      'pinia',
    ],
    exclude: [
      'panadero-roster',
      'panadero-shared-components',
      'panadero-shared-styling',
      'panadero-datatable',
      'panadero-filters',
    ],
  },
});
