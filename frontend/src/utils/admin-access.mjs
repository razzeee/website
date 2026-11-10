export function hasAdminAccess(user, path = "/admin/") {
  return (
    Array.isArray(user?.permissions) &&
    [
      "moderation",
      "quality-moderation",
      "view-users",
      "modify-users",
      "manage-oidc-clients",
      ...(path === "/admin" ? ["manage-apps"] : []),
    ].some((permission) => user?.permissions?.includes(permission))
  )
}
