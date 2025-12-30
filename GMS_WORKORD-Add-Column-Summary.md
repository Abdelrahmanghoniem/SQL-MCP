# GMS_WORKORD - Add Column Summary

## Quick Facts
- **Table**: `GMS_WORKORD` (73,398 rows, 97 columns)
- **Primary Key**: `WORKORD_CODE`
- **Dependencies**: 27 child tables, 16 views, **73 stored procedures, 8 functions**

## Side Effects

### ✅ Safe
- Views using `SELECT *` automatically include new column
- No breaking changes for nullable columns
- Minimal performance impact

### ⚠️ Requires Attention
- **16 views** need testing (especially `GMS_vwWORKORD`)
- **73 stored procedures** may need review/testing (e.g., `ChangeWorkorderStatus`, `CloseWorkorder`, `CreateWorkorderFromProject`)
- **8 functions** may need review/testing (e.g., `GetWOFaultScore`, `GetWOEndDate`)
- **Application code** may need updates (ORMs, APIs, DTOs)
- **Integration points** may need updates (ETL, reports)

## Required Changes

### 1. Database
```sql
ALTER TABLE GMS_WORKORD
ADD WORKORD_NEWCOLUMN VARCHAR(50) NULL;  -- Replace with actual column definition
```

### 2. Testing
- [ ] Test all 16 views
- [ ] Review/test critical stored procedures (73 total)
- [ ] Review/test functions (8 total)
- [ ] Test application functionality
- [ ] Test integration points

### 3. Application Code
- [ ] Update ORM/entity models
- [ ] Update API contracts
- [ ] Update business logic (if needed)

## Recommended Approach

**Option 1: Nullable Column** (Safest)
- No data migration needed
- Can populate later
- Minimal risk

**Option 2: NOT NULL with Default**
- Ensures data consistency
- SQL Server auto-populates existing rows
- Use when column is required

## Risk Level: 🟡 MEDIUM
- Schema change is safe
- **81 database objects** (procedures/functions) need review
- Coordination with teams needed
- Testing required

## Timeline: 1-2 weeks
- Planning: 1-2 days
- Development: 2-5 days
- Testing: 2-3 days
- Deployment: 1 hour

## Rollback
```sql
ALTER TABLE GMS_WORKORD DROP COLUMN WORKORD_NEWCOLUMN;
```

---
*For detailed analysis, see: `GMS_WORKORD-Add-Column-Analysis.md`*

