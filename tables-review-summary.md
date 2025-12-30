# Tables Requiring Review - Quick Summary

## Overview
**71 tables** missing primary keys need review to comply with 2025 database governance standards.

---

## Quick Reference by Priority

### 🔴 Priority 1: Production Tables (HIGH) - 26 tables

| Table Name | Type | PK Candidate | Why Review | Action |
|------------|------|--------------|------------|--------|
| **MMS_POLICY_ITEM** | Policy | DETAILLINK | Policy config - needs data integrity | Add PK on DETAILLINK |
| **MMS_POLICY_ADD_EXP** | Policy | AutoFieldNum? | Additional expense policy | Find unique ID, add PK |
| **MMS_POLICY_IDEAS_DB** | Policy | AutoFieldNum? | Ideas database policy | Find unique ID, add PK |
| **MMS_POLICY_REVISE** | Policy | Composite? | Policy revision tracking | Add composite PK |
| **MMS_POLICY_VND_EVAL** | Policy | AutoFieldNum? | Vendor evaluation policy | Find unique ID, add PK |
| **MMS_POLICY_VND_REG** | Policy | AutoFieldNum? | Vendor registration policy | Find unique ID, add PK |
| **MMS_CSCOMMITTEE** | Committee | AutoFieldNum | Committee table - has AutoFieldNum | Add PK on AutoFieldNum |
| **MMS_QUOTECOMMITTEE** | Committee | AutoFieldNum? | Quotation committee | Find unique ID, add PK |
| **MMS_CCVADJUSTMENT** | Adjustment | Transaction ID? | CCV adjustment records | Find unique ID, add PK |
| **MMS_MTADJUSTMENT** | Adjustment | Transaction ID? | Material transfer adjustment | Find unique ID, add PK |
| **MMS_RMRADJUSTMENT** | Adjustment | Transaction ID? | RMR adjustment records | Find unique ID, add PK |
| **MMS_SUADJUSTMENT** | Adjustment | Transaction ID? | Stock update adjustment | Find unique ID, add PK |
| **MMS_CFTITEM** | Operational | Item ID? | CFT items | Find unique ID, add PK |
| **MMS_ICUFVNDPARTNO** | Operational | Composite | Vendor + part number | Add composite PK |
| **MMS_MRR** | Operational | ⚠️ Only 1 column | Material request return | Investigate purpose |
| **MMS_STCKDESCTRACING** | Trace | Trace ID? | Stock description tracing | Find unique ID, add PK |
| **MMS_STCKITEM_TRACE** | Trace | Trace ID? | Stock item tracing | Find unique ID, add PK |
| **MMS_TRACE** | Trace | Trace ID? | General tracing | Find unique ID, add PK |
| **GMS_WOMWI** | Operational | Composite | Work order + MWI | Add composite PK |
| **GMS_ACTIONPRJCTCMNT** | Operational | Comment ID? | Action project comment | Find unique ID, add PK |
| **GMS_ISSUESUBPLAN** | Operational | Plan ID? | Issue sub-plan | Find unique ID, add PK |
| **GMS_METERTRC** | Trace | Trace ID? | Meter tracing | Find unique ID, add PK |
| **GMS_MOCCloseOut** | Operational | Close ID? | MOC close out | Find unique ID, add PK |
| **GMS_WO_FAILED_ISSUE** | Operational | Failure ID? | Failed issue tracking | Find unique ID, add PK |
| **GMS_WORKORDAUTOTRC** | Trace | Trace ID? | Work order auto tracing | Find unique ID, add PK |
| **HOLIDAYS** | Lookup | Composite | Holiday calendar | Add composite PK (date+country) |
| **SHIFTTIME** | Config | Shift ID? | Shift time configuration | Find unique ID, add PK |

---

### 🟡 Priority 2: Archive/Deleted Tables (MEDIUM) - 7 tables

| Table Name | Type | PK Candidate | Why Review | Action |
|------------|------|--------------|------------|--------|
| **GMS_ARCHWOACTIVITY** | Archive | Activity ID? | Archived work order activities | Add PK if actively used |
| **GMS_ARCHWODONE** | Archive | Done ID? | Archived work order done | Add PK if actively used |
| **GMS_ARCHWOMWI** | Archive | MWI ID? | Archived work order MWI | Add PK if actively used |
| **GMS_DELWOACTIVITY** | Deleted | Activity ID? | Deleted activities (audit?) | Add PK if used for audit |
| **GMS_DELWODONE** | Deleted | Done ID? | Deleted done records (audit?) | Add PK if used for audit |
| **GMS_DELWOMWI** | Deleted | MWI ID? | Deleted MWI (audit?) | Add PK if used for audit |
| **GMS_DELWOREADING** | Deleted | Reading ID? | Deleted readings (audit?) | Add PK if used for audit |

---

### 🟠 Priority 3: Import/Export Tables (LOW-MEDIUM) - 3 tables

| Table Name | Type | PK Candidate | Why Review | Action |
|------------|------|--------------|------------|--------|
| **GMS_IMPORTED_MATERIAL** | Import | Row number? | Import staging - 30 columns | Add PK if persistent |
| **GMS_IMPORTED_MATERIAL_XLS** | Import | Row number? | Excel import staging | Add PK if persistent |
| **GMS_IMPORTED_EQUIP_XLS** | Import | Row number? | Equipment Excel import | Add PK if persistent |

---

### 🔵 Priority 4: Temporary/Staging (LOW) - 3 tables

| Table Name | Type | PK Candidate | Why Review | Action |
|------------|------|--------------|------------|--------|
| **RELATION_TEMP** | Temp | Composite? | Temporary relation table | Remove if unused, or add PK |
| **RELATION_TEMPA** | Temp | Composite? | Temporary relation table | Remove if unused, or add PK |
| **TABLE_TEMP** | Temp | Row ID? | Generic temporary table | Remove if unused, or add PK |

---

### ⚪ Priority 5: System/Config (LOW) - 29 tables

| Table Name | Type | PK Candidate | Why Review | Action |
|------------|------|--------------|------------|--------|
| **AUTOTRC_LOG** | Log | Log ID? | Auto trace log | Add PK if queried by record |
| **AUTOTRC_SETTING** | Config | Setting ID? | Auto trace settings | Add PK |
| **BASE** | Config | Config ID? | Base configuration | Add PK |
| **CMN_EMPLOYEE_RECODING** | Config | Composite | Employee recoding | Add composite PK |
| **CMN_EMWADRS** | Config | Address ID? | Email wizard addresses | Add PK |
| **CMN_WorkHours** | Config | Hours ID? | Work hours config | Add PK |
| **EQTYPESP** | Config | Type ID? | Equipment type | Add PK |
| **EQTYSP** | Config | Type ID? | Equipment type | Add PK |
| **GMS_EQUIPAUTOTRC** | Trace | Trace ID? | Equipment auto trace | Add PK |
| **GMS_PEQUIPHIST** | History | History ID? | Project equipment history | Add PK |
| **GMS_POV_BeginTrans** | Transaction | Trans ID? | POV begin transaction | Add PK |
| **GMS_POV_EX** | Transaction | Trans ID? | POV export | Add PK |
| **GMS_POVXLS** | Export | Row ID? | POV Excel export | Add PK |
| **GMS_PROFILE_TRACE** | Trace | Trace ID? | Profile tracing | Add PK |
| **GMS_RELATION_23-DEC-2024 11:04:23** | Backup | ⚠️ Date-stamped | Likely backup table | Archive or add PK |
| **GMS_RELATION_23-DEC-2024 11:08:36** | Backup | ⚠️ Date-stamped | Likely backup table | Archive or add PK |
| **GMS_VWEQUIPAUTOTRC** | Trace | Trace ID? | View equipment auto trace | Add PK |
| **GMS_WorkHours** | Config | Hours ID? | Work hours | Add PK |
| **GMS_Mobile_Sync_Tasks** | Mobile | Task ID? | Mobile sync tasks | Add PK |
| **GMS_Mobile_Tasks_Data** | Mobile | Data ID? | Mobile tasks data | Add PK |
| **LOGO** | Config | Logo ID? | Logo storage | Add PK |
| **MMS_WorkHours** | Config | Hours ID? | MMS work hours | Add PK |
| **MSsavedforeignkeycolumns** | System | ⚠️ Metadata | SQL Server FK backup | Review purpose |
| **MSsavedforeignkeyextendedproperties** | System | ⚠️ Metadata | SQL Server FK backup | Review purpose |
| **MSsavedforeignkeys** | System | ⚠️ Metadata | SQL Server FK backup | Review purpose |
| **POV_ORG** | Config | Org ID? | POV organization | Add PK |
| **PRIVILEGE_APP** | Config | Privilege ID? | Application privileges | Add PK |

---

### 🟣 Priority 6: View-like Tables (LOW) - 3 tables

| Table Name | Type | PK Candidate | Why Review | Action |
|------------|------|--------------|------------|--------|
| **VWMMS_CONSUMP** | View-like | Material ID? | View-like consumption | Convert to view or add PK |
| **WH_SOH_by_StockNo** | View-like | StockNo? | Warehouse stock on hand | Convert to view or add PK |
| **WH_Stats_by_StockNo_Cons** | View-like | StockNo? | Warehouse statistics | Convert to view or add PK |

---

## Review Checklist for Each Table

### What to Review:

1. **Purpose & Usage**
   - Is this table actively used in production?
   - What is its primary function?
   - Is it transactional, lookup, staging, or archive?

2. **Uniqueness Analysis**
   - What makes each row unique?
   - Are there duplicate records?
   - Is there a natural key or need for surrogate key?

3. **Primary Key Candidate**
   - Single column (ID, AutoFieldNum, etc.)
   - Composite key (multiple columns)
   - Surrogate key needed (add IDENTITY column)

4. **Foreign Key Relationships**
   - Does this table have foreign keys? (indicates it's referenced)
   - Does this table reference other tables?
   - Are relationships properly defined?

5. **Data Integrity**
   - Are there NULL values in key columns?
   - Are there orphaned records?
   - Is data quality acceptable?

6. **Performance Impact**
   - Will adding PK improve query performance?
   - Are there indexes that could benefit from PK?

---

## Recommended Actions Summary

| Action | Count | Tables |
|--------|-------|--------|
| **Add Primary Key** | ~50 | Production/operational tables |
| **Review & Archive** | ~10 | Backup/temporary tables |
| **Convert to View** | ~3 | View-like tables (VWMMS_*, WH_*) |
| **Remove** | ~8 | Unused temporary/test tables |

---

## Quick Wins (Easy to Fix)

These tables have obvious PK candidates:

1. **MMS_CSCOMMITTEE** - Has `AutoFieldNum` (NOT NULL) → Add PK immediately
2. **MMS_POLICY_ITEM** - Has `DETAILLINK` → Likely PK candidate
3. **HOLIDAYS** - Date + Country combination → Composite PK
4. **MMS_ICUFVNDPARTNO** - Vendor + Part Number → Composite PK

---

## Special Cases Requiring Investigation

1. **MMS_MRR** - Only 1 column, verify if valid table
2. **GMS_RELATION_23-DEC-2024 11:04:23** - Date-stamped, likely backup
3. **GMS_RELATION_23-DEC-2024 11:08:36** - Date-stamped, likely backup
4. **MSsavedforeignkey*** - SQL Server metadata tables, verify purpose
5. **GMS_EQPEXDTL_test** - Test table, consider removing

---

*Total: 71 tables requiring review*
*Generated: January 2025*




