# RBAC Permissions Specification

## Purpose
Define client-side permission context loading and page/element-level authorization guards (`src/components/permissions-provider.tsx`).

## Requirements

### Requirement: Permissions Provider and Hook
`PermissionsProvider` SHALL expose `{ permissions, isLoading, hasPermission }` via `usePermissions()`.

#### Scenario: Checking permission availability
- **WHEN** `hasPermission(permission)` is invoked
- **THEN** it returns `true` when `permission` is omitted or present in `permissions`, and `false` otherwise

### Requirement: Permission Guard Modes
`PermissionGuard` SHALL enforce route-level (`type="page"`) and UI-element-level (`type="element"`) access control.

#### Scenario: Loading permissions state
- **WHEN** a guarded route or element renders while `isLoading` is `true` and `permission` is provided
- **THEN** `PermissionGuard` renders a localized loading state rather than flashing unauthorized content

#### Scenario: Denied page access
- **WHEN** `hasPermission(permission)` is `false` and `type` is `"page"` (the default)
- **THEN** `PermissionGuard` renders a localized Unauthorized fallback screen with a link back to `/`

#### Scenario: Denied element access
- **WHEN** `hasPermission(permission)` is `false` and `type` is `"element"`
- **THEN** `PermissionGuard` renders `null`
