# GMS_WORKORD - Add Column Checklist

## Pre-Implementation
- [ ] Backup database
- [ ] Document column: Name (`WORKORD_*`), Type, Size, Nullable, Default
- [ ] Check if `WORKORD_SPARE1-6` can be used instead
- [ ] Notify stakeholders

---

## Database Changes
- [ ] Execute: `ALTER TABLE GMS_WORKORD ADD WORKORD_NEWCOLUMN VARCHAR(50) NULL;`
- [ ] Verify column exists and properties

---

## View Testing (16 views)
- [ ] `GMS_vwWORKORD` ⚠️ **CRITICAL**
- [ ] `GMS_VWEQUIPWOCMNT`, `GMS_VWWOACTIVITY`, `GMS_VWWOCOST_ACT`, `GMS_VWWOCOST_EST`
- [ ] `GMS_vwWORELEQP`, `GMS_vwWORKORDMR`, `GMS_vwWORKORDSR`
- [ ] All other views (9 remaining)

---

## Child Tables (27 tables - FK relationships)
- [ ] Verify key relationships: `GMS_WOACTIVITY`, `GMS_WODONE`, `GMS_WORKORDMR`, `GMS_WORKORDSR`
- [ ] Spot check remaining 23 child tables

---

## Application Code
- [ ] Refresh ORM/entity models
- [ ] Update DTOs and API contracts
- [ ] Update insert/update/read logic (if needed)

---

## Integration
- [ ] Update ETL processes
- [ ] Update reports
- [ ] Update external systems/APIs

---

## Testing
- [ ] Database: Insert, update, query new column
- [ ] Application: Read/write, no errors, workflows OK
- [ ] Integration: ETL, APIs, reports work
- [ ] Performance: No degradation

---

## Post-Deployment
- [ ] Monitor logs and performance
- [ ] Verify data integrity
- [ ] Update documentation

---

## Rollback (If Needed)
```sql
ALTER TABLE GMS_WORKORD DROP COLUMN WORKORD_NEWCOLUMN;
```
- [ ] Confirm backup exists before rollback

---

## Quick Reference
- **Table**: `GMS_WORKORD` (73K rows, 97 columns)
- **PK**: `WORKORD_CODE`
- **Dependencies**: 27 child tables, 16 views
- **Naming**: All columns start with `WORKORD_`

