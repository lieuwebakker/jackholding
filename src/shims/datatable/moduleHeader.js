/**
 * Module toolbar strip vs legacy DataTable header.
 * Default = module chrome. Pass config.headerVariant === 'legacy' for the old header.
 *
 * @param {{ headerVariant?: string } | null | undefined} config
 * @returns {boolean}
 */
export function usesModuleHeader(config) {
  const variant = config?.headerVariant;
  if (variant === 'legacy') return false;
  if (variant === 'module') return true;
  return true;
}
