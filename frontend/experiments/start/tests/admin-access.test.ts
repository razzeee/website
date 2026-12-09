import { describe, expect, it } from "vitest"
import { hasAdminDestination } from "../../../src/components/adminNavigation"
import { Permission } from "../../../src/codegen/model/permission"
import { hasAdminAccess } from "../../../src/utils/admin-access.mjs"

describe("Start admin access", () => {
  it("matches the source navigation guard for each permission", () => {
    for (const permissions of [
      [],
      ...Object.values(Permission).map((permission) => [permission]),
    ]) {
      const user = { permissions } as Parameters<typeof hasAdminDestination>[0]
      for (const path of ["/admin", "/admin/users"]) {
        expect(
          hasAdminAccess(user, path),
          `${path}: ${permissions.join(",")}`,
        ).toBe(hasAdminDestination(user, path === "/admin" ? "/" : "/admin/"))
      }
    }
  })
})
