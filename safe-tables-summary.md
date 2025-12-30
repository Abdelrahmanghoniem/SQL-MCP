# Safest Tables to Remove - Complete Analysis

## Overview
**Total Safe Tables: 12**
- All have **0 records**
- All have **NO foreign key relationships** (completely isolated)
- All are **safe to drop** from a database structure perspective

---

## ✅ DEFINITELY SAFE TO REMOVE (9 tables)

### 1. Test Tables
- **`v`** - Single character test table (6 columns)
  - Clearly a test/development table
  - **Risk: NONE** - Definitely safe

### 2. Configuration Tables
- **`CMN_DOCCLS`** - Document class configuration (4 columns)
  - Empty configuration table
  - **Risk: NONE** - No dependencies

- **`CMN_EMAILS`** - Email configuration (16 columns)
  - Empty email settings table
  - **Risk: NONE** - No dependencies

- **`CMN_USERDEFCRITRIA`** - User-defined criteria (13 columns)
  - Empty user criteria table
  - **Risk: NONE** - No dependencies

- **`MMS_SCREENFILES`** - Screen files configuration (10 columns)
  - Empty screen/file configuration
  - **Risk: NONE** - No dependencies

### 3. Application Settings Tables
- **`FIRST_DESKTOP_SETTING`** - Desktop settings (2 columns)
  - Empty desktop configuration
  - **Risk: NONE** - No dependencies

- **`PRIVILEGE_APP`** - Application privileges (2 columns)
  - Empty privilege table
  - **Risk: NONE** - No dependencies

- **`REPORTS_PROFILE`** - Report profiles (2 columns)
  - Empty report configuration
  - **Risk: NONE** - No dependencies

- **`WEBFILTERS`** - Web filters (8 columns)
  - Empty web filter configuration
  - **Risk: NONE** - No dependencies

---

## ⚠️ REVIEW BEFORE REMOVING (3 tables)

These tables are structurally safe but might be referenced in application code:

### Reservation Status Lookup Tables
- **`CMN_CancelRes`** - Cancelled reservation reasons (3 columns)
  - Code, Description, Active flag
  - **Risk: LOW** - Might be used in application logic for dropdowns/lookups
  - **Action:** Search application code for references before removing

- **`CMN_PendRes`** - Pending reservation reasons (3 columns)
  - Code, Description, Active flag
  - **Risk: LOW** - Might be used in application logic for dropdowns/lookups
  - **Action:** Search application code for references before removing

- **`CMN_RejectRes`** - Rejected reservation reasons (3 columns)
  - Code, Description, Active flag
  - **Risk: LOW** - Might be used in application logic for dropdowns/lookups
  - **Action:** Search application code for references before removing

---

## SQL Drop Script

A complete SQL script is available in `safe-tables-to-remove.sql`

### Quick Drop (Definitely Safe - 9 tables):
```sql
DROP TABLE IF EXISTS [dbo].[v];
DROP TABLE IF EXISTS [dbo].[CMN_DOCCLS];
DROP TABLE IF EXISTS [dbo].[CMN_EMAILS];
DROP TABLE IF EXISTS [dbo].[CMN_USERDEFCRITRIA];
DROP TABLE IF EXISTS [dbo].[MMS_SCREENFILES];
DROP TABLE IF EXISTS [dbo].[FIRST_DESKTOP_SETTING];
DROP TABLE IF EXISTS [dbo].[PRIVILEGE_APP];
DROP TABLE IF EXISTS [dbo].[REPORTS_PROFILE];
DROP TABLE IF EXISTS [dbo].[WEBFILTERS];
```

---

## Verification Checklist

Before removing any table, verify:
- ✅ Table has 0 records
- ✅ No foreign keys pointing TO the table
- ✅ No foreign keys FROM the table
- ⚠️ Search application code for table name references
- ⚠️ Check if table is used in stored procedures/views
- ⚠️ Verify table is not used in application dropdowns/lookups

---

## Notes

1. **All 12 tables are database-safe** - no structural dependencies
2. **9 tables are completely safe** - no application dependencies likely
3. **3 reservation tables** - check application code first
4. **Backup recommended** - Always backup before dropping tables
5. **Test environment first** - Test in development before production

---

## Impact Assessment

- **Database Structure:** ✅ No impact (no foreign keys)
- **Data Loss:** ✅ No impact (all tables empty)
- **Application Code:** ⚠️ Low risk (check reservation tables)
- **System Functionality:** ✅ No impact expected






