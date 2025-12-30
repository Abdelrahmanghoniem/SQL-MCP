-- ============================================================================
-- GMS_WORKORD - Add Column Script Template
-- ============================================================================
-- Purpose: Add a new column to GMS_WORKORD table
-- Database: GMSMMS
-- Table: GMS_WORKORD
-- 
-- IMPORTANT: 
-- 1. Review and modify this script before execution
-- 2. Test in development environment first
-- 3. Backup database before execution
-- 4. Execute during maintenance window if possible
-- ============================================================================

USE GMSMMS;
GO

-- ============================================================================
-- STEP 1: VERIFY CURRENT TABLE STRUCTURE
-- ============================================================================
-- Review current columns before adding new one
SELECT 
    COLUMN_NAME,
    DATA_TYPE,
    CHARACTER_MAXIMUM_LENGTH,
    IS_NULLABLE,
    COLUMN_DEFAULT
FROM INFORMATION_SCHEMA.COLUMNS
WHERE TABLE_NAME = 'GMS_WORKORD'
ORDER BY ORDINAL_POSITION;
GO

-- ============================================================================
-- STEP 2: CHECK EXISTING ROW COUNT
-- ============================================================================
SELECT COUNT(*) AS CurrentRowCount FROM GMS_WORKORD;
GO

-- ============================================================================
-- STEP 3: ADD NEW COLUMN
-- ============================================================================
-- OPTION A: Nullable Column (Safest - Recommended for initial implementation)
-- ============================================================================
/*
ALTER TABLE GMS_WORKORD
ADD WORKORD_NEWCOLUMN VARCHAR(50) NULL;
GO
*/

-- ============================================================================
-- OPTION B: NOT NULL with Default Value
-- ============================================================================
/*
ALTER TABLE GMS_WORKORD
ADD WORKORD_NEWCOLUMN VARCHAR(50) NOT NULL DEFAULT 'DefaultValue';
GO
*/

-- ============================================================================
-- OPTION C: NOT NULL without Default (3-step process)
-- ============================================================================
/*
-- Step 1: Add as nullable
ALTER TABLE GMS_WORKORD
ADD WORKORD_NEWCOLUMN VARCHAR(50) NULL;
GO

-- Step 2: Populate existing rows
UPDATE GMS_WORKORD
SET WORKORD_NEWCOLUMN = 'CalculatedValue'  -- Replace with actual logic
WHERE WORKORD_NEWCOLUMN IS NULL;
GO

-- Step 3: Make NOT NULL
ALTER TABLE GMS_WORKORD
ALTER COLUMN WORKORD_NEWCOLUMN VARCHAR(50) NOT NULL;
GO
*/

-- ============================================================================
-- STEP 4: VERIFY COLUMN WAS ADDED
-- ============================================================================
SELECT 
    COLUMN_NAME,
    DATA_TYPE,
    CHARACTER_MAXIMUM_LENGTH,
    IS_NULLABLE,
    COLUMN_DEFAULT
FROM INFORMATION_SCHEMA.COLUMNS
WHERE TABLE_NAME = 'GMS_WORKORD'
  AND COLUMN_NAME = 'WORKORD_NEWCOLUMN';  -- Replace with actual column name
GO

-- ============================================================================
-- STEP 5: TEST BASIC OPERATIONS
-- ============================================================================

-- Test INSERT (if column is nullable, can omit it)
/*
INSERT INTO GMS_WORKORD (WORKORD_CODE, WORKORD_EQUIPGMSNUMBER, WORKORD_NEWCOLUMN)
VALUES ('TEST001', 'EQUIP001', 'TestValue');
GO
*/

-- Test UPDATE
/*
UPDATE GMS_WORKORD
SET WORKORD_NEWCOLUMN = 'UpdatedValue'
WHERE WORKORD_CODE = 'TEST001';
GO
*/

-- Test SELECT
/*
SELECT TOP 10 
    WORKORD_CODE,
    WORKORD_NEWCOLUMN
FROM GMS_WORKORD;
GO
*/

-- ============================================================================
-- STEP 6: VERIFY VIEWS (Test Critical Views)
-- ============================================================================

-- Test primary view
/*
SELECT TOP 10 * FROM GMS_vwWORKORD;
GO
*/

-- Test other views
/*
SELECT TOP 10 * FROM GMS_VWWOACTIVITY;
GO

SELECT TOP 10 * FROM GMS_VWWOCOST_ACT;
GO

SELECT TOP 10 * FROM GMS_VWWOCOST_EST;
GO
*/

-- ============================================================================
-- STEP 7: VERIFY FOREIGN KEY RELATIONSHIPS (Sample)
-- ============================================================================

-- Test child table relationships
/*
SELECT COUNT(*) AS WOActivityCount
FROM GMS_WOACTIVITY wo
INNER JOIN GMS_WORKORD w ON wo.WODONE_WORKORDCODE = w.WORKORD_CODE;
GO

SELECT COUNT(*) AS WODoneCount
FROM GMS_WODONE wo
INNER JOIN GMS_WORKORD w ON wo.WODONE_WORKORDCODE = w.WORKORD_CODE;
GO
*/

-- ============================================================================
-- STEP 8: ADD INDEX (If Needed - Optional)
-- ============================================================================
-- Only add index if column will be used in WHERE clauses or JOINs
/*
CREATE NONCLUSTERED INDEX IX_GMS_WORKORD_NEWCOLUMN
ON GMS_WORKORD (WORKORD_NEWCOLUMN);
GO
*/

-- ============================================================================
-- STEP 9: ADD CHECK CONSTRAINT (If Needed - Optional)
-- ============================================================================
-- Add constraint if column values need validation
/*
ALTER TABLE GMS_WORKORD
ADD CONSTRAINT CK_GMS_WORKORD_NEWCOLUMN
CHECK (WORKORD_NEWCOLUMN IN ('Value1', 'Value2', 'Value3'));
GO
*/

-- ============================================================================
-- STEP 10: ADD FOREIGN KEY (If Needed - Optional)
-- ============================================================================
-- Add FK if column references another table
/*
ALTER TABLE GMS_WORKORD
ADD CONSTRAINT FK_GMS_WORKORD_NEWCOLUMN
FOREIGN KEY (WORKORD_NEWCOLUMN)
REFERENCES OtherTable(OtherColumn);
GO
*/

-- ============================================================================
-- ROLLBACK SCRIPT (Use Only If Needed)
-- ============================================================================
/*
-- WARNING: This will permanently delete the column and all its data
-- Only execute if you have a backup and are certain about rollback

-- Step 1: Drop any constraints on the column
ALTER TABLE GMS_WORKORD
DROP CONSTRAINT CK_GMS_WORKORD_NEWCOLUMN;  -- If constraint exists
GO

ALTER TABLE GMS_WORKORD
DROP CONSTRAINT FK_GMS_WORKORD_NEWCOLUMN;  -- If FK exists
GO

-- Step 2: Drop any indexes on the column
DROP INDEX IX_GMS_WORKORD_NEWCOLUMN ON GMS_WORKORD;  -- If index exists
GO

-- Step 3: Drop the column
ALTER TABLE GMS_WORKORD
DROP COLUMN WORKORD_NEWCOLUMN;
GO

-- Step 4: Verify column is removed
SELECT COLUMN_NAME
FROM INFORMATION_SCHEMA.COLUMNS
WHERE TABLE_NAME = 'GMS_WORKORD'
  AND COLUMN_NAME = 'WORKORD_NEWCOLUMN';
GO
*/

-- ============================================================================
-- NOTES
-- ============================================================================
/*
1. Column Naming Convention:
   - All columns in GMS_WORKORD start with "WORKORD_"
   - Follow existing naming patterns
   - Example: WORKORD_NEWCOLUMN

2. Data Type Considerations:
   - VARCHAR: Use appropriate length
   - INT: For numeric values
   - DATETIME: For date/time values
   - FLOAT: For decimal values
   - BIT: For boolean values

3. Nullability:
   - NULL: Allows NULL values (safest for initial implementation)
   - NOT NULL: Requires value (use with DEFAULT or data migration)

4. Default Values:
   - Use DEFAULT for NOT NULL columns
   - Choose appropriate default for business logic
   - Consider impact on existing 73K+ rows

5. Performance:
   - Adding nullable column: Very fast (< 1 second)
   - Adding NOT NULL with DEFAULT: Fast (populates all rows)
   - Adding NOT NULL without DEFAULT: Requires UPDATE (slower)

6. Views:
   - Views using SELECT * will automatically include new column
   - No view changes needed for SELECT * views
   - Test all 16 views after column addition

7. Child Tables:
   - 27 child tables have FK to GMS_WORKORD
   - No changes needed to child tables
   - Verify relationships still work

8. Application Code:
   - Update ORM models
   - Update DTOs
   - Update API contracts
   - Update business logic if needed
*/

-- ============================================================================
-- END OF SCRIPT
-- ============================================================================




