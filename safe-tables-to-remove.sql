-- =====================================================
-- SAFE TABLES TO REMOVE IMMEDIATELY
-- =====================================================
-- These tables are completely isolated:
-- - Have 0 records
-- - No foreign keys pointing TO them (not referenced)
-- - No foreign keys FROM them (not referencing other tables)
-- =====================================================

-- Test Tables (Highest Priority - Definitely Safe)
-- =====================================================
DROP TABLE IF EXISTS [dbo].[v];
-- Single character test table - clearly not production

-- Configuration/System Tables (Safe - No Dependencies)
-- =====================================================
DROP TABLE IF EXISTS [dbo].[CMN_DOCCLS];
-- Document class configuration - empty, no references

DROP TABLE IF EXISTS [dbo].[CMN_EMAILS];
-- Email configuration - empty, no references

DROP TABLE IF EXISTS [dbo].[CMN_USERDEFCRITRIA];
-- User-defined criteria - empty, no references

DROP TABLE IF EXISTS [dbo].[MMS_SCREENFILES];
-- Screen files configuration - empty, no references

-- Application Settings Tables (Safe - No Dependencies)
-- =====================================================
DROP TABLE IF EXISTS [dbo].[FIRST_DESKTOP_SETTING];
-- Desktop settings - empty, no references

DROP TABLE IF EXISTS [dbo].[PRIVILEGE_APP];
-- Application privileges - empty, no references

DROP TABLE IF EXISTS [dbo].[REPORTS_PROFILE];
-- Report profiles - empty, no references

DROP TABLE IF EXISTS [dbo].[WEBFILTERS];
-- Web filters - empty, no references

-- Reservation Status Tables (CAUTION - May be used by application logic)
-- =====================================================
-- These are lookup tables that might be referenced in code even if empty
-- Review application code before removing
DROP TABLE IF EXISTS [dbo].[CMN_CancelRes];
-- Cancelled reservation reasons - empty, but might be used in application logic

DROP TABLE IF EXISTS [dbo].[CMN_PendRes];
-- Pending reservation reasons - empty, but might be used in application logic

DROP TABLE IF EXISTS [dbo].[CMN_RejectRes];
-- Rejected reservation reasons - empty, but might be used in application logic

-- =====================================================
-- SUMMARY
-- =====================================================
-- Total Tables: 12
-- 
-- DEFINITELY SAFE (9 tables):
--   1. v (Test table)
--   2. CMN_DOCCLS
--   3. CMN_EMAILS
--   4. CMN_USERDEFCRITRIA
--   5. MMS_SCREENFILES
--   6. FIRST_DESKTOP_SETTING
--   7. PRIVILEGE_APP
--   8. REPORTS_PROFILE
--   9. WEBFILTERS
--
-- REVIEW BEFORE REMOVING (3 tables):
--   10. CMN_CancelRes (Reservation status - check app code)
--   11. CMN_PendRes (Reservation status - check app code)
--   12. CMN_RejectRes (Reservation status - check app code)
-- =====================================================






