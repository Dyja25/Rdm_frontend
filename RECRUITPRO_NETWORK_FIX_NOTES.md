# RecruitPro network/import fix

## Fixes

1. `normalizeArray` is now exported as a named export from `rdmRecruitmentApi.js`.
   - This fixes the Vite runtime error:
     `does not provide an export named 'normalizeArray'`.

2. `/designation` is no longer loaded during the initial Recruitment 2.0 workspace bootstrap.
   - In the current local backend this endpoint returns `401 Unauthorized`.
   - Recruitment 2.0 now uses the existing `roleType/{organizationId}` data as the Role/Designation dropdown fallback.
   - This prevents an optional masterdata endpoint from producing noisy failed calls on every page load.

3. `roleTypeExternal/{organizationId}` remains opt-in only and is not loaded during the initial workspace load.
   - This avoids the earlier CORS/preflight Network Error.

## Files changed

- `src/Containers/RecruitmentWorkspace/services/rdmRecruitmentApi.js`

## Test

1. Restart Vite after replacing the file.
2. Log in.
3. Open `/recruitment-workspace/dashboard`.
4. Open `/recruitment-workspace/vacatures/new`.
5. Confirm the app no longer crashes on the `normalizeArray` import.
6. Confirm Role/Designation dropdowns are populated from `roleType/{organizationId}` when available.
