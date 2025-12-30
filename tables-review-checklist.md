# Tables Requiring Review - Complete Checklist

## Summary
**71 tables** are missing primary keys and require review to comply with 2025 database governance rules.

---

## Priority 1: Production Tables (HIGH PRIORITY)

### 1. Policy/Configuration Tables (6 tables)

#### MMS_POLICY_ITEM
- **Why Review**: Policy configuration table - should have PK for data integrity
- **What to Review**: 
  - Identify unique identifier column (likely AutoFieldNum or composite key)
  - Check for duplicate records
  - Verify if this is a lookup table or transactional table
- **Action**: Add primary key constraint

#### MMS_POLICY_ADD_EXP
- **Why Review**: Additional expense policy configuration
- **What to Review**: Find unique identifier or composite key
- **Action**: Add primary key

#### MMS_POLICY_IDEAS_DB
- **Why Review**: Ideas database policy table
- **What to Review**: Check for unique identifier
- **Action**: Add primary key

#### MMS_POLICY_REVISE
- **Why Review**: Policy revision tracking - critical for audit trail
- **What to Review**: Identify revision identifier (likely date + policy ID composite)
- **Action**: Add composite primary key

#### MMS_POLICY_VND_EVAL
- **Why Review**: Vendor evaluation policy
- **What to Review**: Check for unique identifier
- **Action**: Add primary key

#### MMS_POLICY_VND_REG
- **Why Review**: Vendor registration policy
- **What to Review**: Check for unique identifier
- **Action**: Add primary key

### 2. Committee Tables (2 tables)

#### MMS_CSCOMMITTEE
- **Why Review**: Comparison sheet committee - operational table
- **What to Review**: 
  - Check AutoFieldNum column (likely PK candidate)
  - Verify uniqueness of committee records
  - Check if date + company combination is unique
- **Action**: Add primary key (likely AutoFieldNum)

#### MMS_QUOTECOMMITTEE
- **Why Review**: Quotation committee - operational table
- **What to Review**: Similar to MMS_CSCOMMITTEE
- **Action**: Add primary key

### 3. Adjustment Tables (3 tables)

#### MMS_CCVADJUSTMENT
- **Why Review**: CCV adjustment records - transactional data
- **What to Review**: 
  - Identify unique transaction identifier
  - Check for date + reference composite key
- **Action**: Add primary key

#### MMS_MTADJUSTMENT
- **Why Review**: Material transfer adjustment
- **What to Review**: Find unique transaction identifier
- **Action**: Add primary key

#### MMS_RMRADJUSTMENT
- **Why Review**: RMR adjustment records
- **What to Review**: Find unique transaction identifier
- **Action**: Add primary key

#### MMS_SUADJUSTMENT
- **Why Review**: Stock update adjustment
- **What to Review**: Find unique transaction identifier
- **Action**: Add primary key

### 4. Operational Tables (15+ tables)

#### MMS_CFTITEM
- **Why Review**: CFT items - operational data
- **What to Review**: Check for unique item identifier
- **Action**: Add primary key

#### MMS_ICUFVNDPARTNO
- **Why Review**: ICUF vendor part numbers
- **What to Review**: Check for unique vendor + part number combination
- **Action**: Add composite primary key

#### MMS_MRR
- **Why Review**: Material request return - only 1 column, likely needs review
- **What to Review**: Verify if this is a valid table or should be removed
- **Action**: Investigate purpose, add PK if needed

#### MMS_STCKDESCTRACING
- **Why Review**: Stock description tracing
- **What to Review**: Find unique trace identifier
- **Action**: Add primary key

#### MMS_STCKITEM_TRACE
- **Why Review**: Stock item tracing
- **What to Review**: Find unique trace identifier
- **Action**: Add primary key

#### MMS_TRACE
- **Why Review**: General tracing table
- **What to Review**: Find unique trace identifier
- **Action**: Add primary key

#### GMS_WOMWI
- **Why Review**: Work order MWI - operational table
- **What to Review**: Check for unique work order + MWI combination
- **Action**: Add composite primary key

#### GMS_ACTIONPRJCTCMNT
- **Why Review**: Action project comment
- **What to Review**: Check for unique comment identifier
- **Action**: Add primary key

#### GMS_ISSUESUBPLAN
- **Why Review**: Issue sub-plan
- **What to Review**: Find unique plan identifier
- **Action**: Add primary key

#### GMS_METERTRC
- **Why Review**: Meter tracing
- **What to Review**: Find unique trace identifier
- **Action**: Add primary key

#### GMS_MOCCloseOut
- **Why Review**: MOC close out
- **What to Review**: Check for unique close out identifier
- **Action**: Add primary key

#### GMS_WO_FAILED_ISSUE
- **Why Review**: Work order failed issue tracking
- **What to Review**: Find unique failure identifier
- **Action**: Add primary key

#### GMS_WORKORDAUTOTRC
- **Why Review**: Work order auto tracing
- **What to Review**: Find unique trace identifier
- **Action**: Add primary key

#### HOLIDAYS
- **Why Review**: Holiday calendar - lookup table
- **What to Review**: Check if date + country is unique
- **Action**: Add composite primary key

#### SHIFTTIME
- **Why Review**: Shift time configuration
- **What to Review**: Find unique shift identifier
- **Action**: Add primary key

---

## Priority 2: Archive/Deleted Tables (MEDIUM PRIORITY)

### Archive Tables (3 tables)

#### GMS_ARCHWOACTIVITY
- **Why Review**: Archived work order activities - may need PK for retrieval
- **What to Review**: 
  - Check if archive has unique identifier
  - Verify if this is truly archive or still in use
- **Action**: Add primary key if table is actively used

#### GMS_ARCHWODONE
- **Why Review**: Archived work order done records
- **What to Review**: Similar to GMS_ARCHWOACTIVITY
- **Action**: Add primary key if actively used

#### GMS_ARCHWOMWI
- **Why Review**: Archived work order MWI
- **What to Review**: Similar to above
- **Action**: Add primary key if actively used

### Deleted Tables (4 tables)

#### GMS_DELWOACTIVITY
- **Why Review**: Deleted work order activities
- **What to Review**: 
  - Determine if this is a soft-delete table
  - Check if PK needed for recovery/audit
- **Action**: Add primary key if used for audit trail

#### GMS_DELWODONE
- **Why Review**: Deleted work order done records
- **What to Review**: Similar to GMS_DELWOACTIVITY
- **Action**: Add primary key if used for audit

#### GMS_DELWOMWI
- **Why Review**: Deleted work order MWI
- **What to Review**: Similar to above
- **Action**: Add primary key if used for audit

#### GMS_DELWOREADING
- **Why Review**: Deleted work order readings
- **What to Review**: Similar to above
- **Action**: Add primary key if used for audit

---

## Priority 3: Import/Export Tables (LOW-MEDIUM PRIORITY)

### Import Tables (3 tables)

#### GMS_IMPORTED_MATERIAL
- **Why Review**: Import staging table - may not need PK if temporary
- **What to Review**: 
  - Determine if this is temporary staging or permanent
  - Check if import process needs unique identifier
- **Action**: Add primary key if table persists data

#### GMS_IMPORTED_MATERIAL_XLS
- **Why Review**: Excel import staging
- **What to Review**: Similar to GMS_IMPORTED_MATERIAL
- **Action**: Add primary key if persistent

#### GMS_IMPORTED_EQUIP_XLS
- **Why Review**: Equipment Excel import staging
- **What to Review**: Similar to above
- **Action**: Add primary key if persistent

---

## Priority 4: Temporary/Staging Tables (LOW PRIORITY)

### Temporary Tables (3 tables)

#### RELATION_TEMP
- **Why Review**: Temporary relation table
- **What to Review**: 
  - Verify if this should be cleaned up
  - Check if it's used in production or just staging
- **Action**: Remove if unused, or add PK if needed

#### RELATION_TEMPA
- **Why Review**: Another temporary relation table
- **What to Review**: Similar to RELATION_TEMP
- **Action**: Remove if unused, or add PK if needed

#### TABLE_TEMP
- **Why Review**: Generic temporary table
- **What to Review**: Verify purpose and usage
- **Action**: Remove if unused, or add PK if needed

---

## Priority 5: System/Configuration Tables (LOW PRIORITY)

### System Tables (15+ tables)

#### AUTOTRC_LOG
- **Why Review**: Auto trace log - may not need PK if append-only
- **What to Review**: Check if log needs unique identifier for querying
- **Action**: Add PK if log is queried by specific records

#### AUTOTRC_SETTING
- **Why Review**: Auto trace settings - configuration table
- **What to Review**: Check if settings need unique identifier
- **Action**: Add primary key

#### BASE
- **Why Review**: Base configuration table
- **What to Review**: Verify purpose and add PK if needed
- **Action**: Add primary key

#### CMN_EMPLOYEE_RECODING
- **Why Review**: Employee recoding table
- **What to Review**: Find unique employee + date combination
- **Action**: Add composite primary key

#### CMN_EMWADRS
- **Why Review**: Email wizard addresses
- **What to Review**: Find unique identifier
- **Action**: Add primary key

#### CMN_WorkHours
- **Why Review**: Work hours configuration
- **What to Review**: Find unique identifier
- **Action**: Add primary key

#### EQTYPESP / EQTYSP
- **Why Review**: Equipment type tables
- **What to Review**: Find unique type identifier
- **Action**: Add primary key

#### GMS_EQUIPAUTOTRC
- **Why Review**: Equipment auto trace
- **What to Review**: Find unique trace identifier
- **Action**: Add primary key

#### GMS_PEQUIPHIST
- **Why Review**: Project equipment history
- **What to Review**: Find unique history identifier
- **Action**: Add primary key

#### GMS_POV_BeginTrans / GMS_POV_EX / GMS_POVXLS
- **Why Review**: POV transaction tables
- **What to Review**: Find unique transaction identifier
- **Action**: Add primary key

#### GMS_PROFILE_TRACE
- **Why Review**: Profile tracing
- **What to Review**: Find unique trace identifier
- **Action**: Add primary key

#### GMS_RELATION_23-DEC-2024 11:04:23 / GMS_RELATION_23-DEC-2024 11:08:36
- **Why Review**: Date-stamped relation tables - likely backups
- **What to Review**: 
  - Verify if these are backups that should be archived
  - Check if they're still in use
- **Action**: Archive if backups, or add PK if in use

#### GMS_VWEQUIPAUTOTRC
- **Why Review**: View equipment auto trace
- **What to Review**: Find unique identifier
- **Action**: Add primary key

#### GMS_WorkHours
- **Why Review**: Work hours table
- **What to Review**: Find unique identifier
- **Action**: Add primary key

#### GMS_Mobile_Sync_Tasks / GMS_Mobile_Tasks_Data
- **Why Review**: Mobile sync tables
- **What to Review**: Find unique sync identifier
- **Action**: Add primary key

#### LOGO
- **Why Review**: Logo storage table
- **What to Review**: Find unique logo identifier
- **Action**: Add primary key

#### MMS_WorkHours
- **Why Review**: MMS work hours
- **What to Review**: Find unique identifier
- **Action**: Add primary key

#### MSsavedforeignkeycolumns / MSsavedforeignkeyextendedproperties / MSsavedforeignkeys
- **Why Review**: SQL Server metadata backup tables
- **What to Review**: 
  - Verify if these are system backup tables
  - Check if they should be in production database
- **Action**: Review purpose, add PK if needed

#### POV_ORG
- **Why Review**: POV organization table
- **What to Review**: Find unique identifier
- **Action**: Add primary key

#### PRIVILEGE_APP
- **Why Review**: Application privileges
- **What to Review**: Find unique privilege identifier
- **Action**: Add primary key

---

## Priority 6: View-like Tables (LOW PRIORITY)

### View-like Tables (3 tables)

#### VWMMS_CONSUMP
- **Why Review**: View-like consumption table
- **What to Review**: 
  - Verify if this should be a view instead of table
  - Check if it needs PK if it's a materialized view
- **Action**: Convert to view if possible, or add PK

#### WH_SOH_by_StockNo
- **Why Review**: Warehouse stock on hand - likely materialized view
- **What to Review**: Similar to VWMMS_CONSUMP
- **Action**: Convert to view or add PK

#### WH_Stats_by_StockNo_Cons
- **Why Review**: Warehouse statistics - likely materialized view
- **What to Review**: Similar to above
- **Action**: Convert to view or add PK

---

## Review Checklist Template

For each table, review:

1. **Purpose**: What is this table used for?
2. **Data Type**: Is it transactional, lookup, staging, or archive?
3. **Uniqueness**: What makes each row unique?
4. **PK Candidate**: Identify column(s) that can serve as primary key
5. **Foreign Keys**: Check if table has FKs (indicates it's referenced)
6. **Usage**: Is table actively used in production?
7. **Action**: Add PK, convert to view, archive, or remove

---

## Recommended Actions Summary

- **Add Primary Keys**: ~50 tables (production/operational tables)
- **Review & Archive**: ~10 tables (backup/temporary tables)
- **Convert to Views**: ~3 tables (view-like tables)
- **Remove**: ~8 tables (unused temporary/test tables)

---

*Generated: January 2025*
*Total Tables Requiring Review: 71*




