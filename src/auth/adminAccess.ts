export const ADMIN_ROLE_POLICY_VERSION = '1.0.0'
export type AdminRole = 'support' | 'operator' | 'superAdmin'

const ADMIN_ROLES = new Set<AdminRole>(['support', 'operator', 'superAdmin'])

export function hasAdminDashboardAccess(data: Record<string, unknown>): boolean {
  const hasVersionedRole = 'adminRole' in data || 'adminRoleVersion' in data
  if (hasVersionedRole) {
    return data.adminRoleVersion === ADMIN_ROLE_POLICY_VERSION &&
      typeof data.adminRole === 'string' &&
      ADMIN_ROLES.has(data.adminRole as AdminRole)
  }
  return data.isAdmin === true || data.role === 'admin'
}
