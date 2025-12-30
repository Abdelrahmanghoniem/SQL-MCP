# Governance Rules Comparison: 2025 Standards vs GMMMS Database

## Executive Summary

This document compares the latest corporate governance rules applied to most companies in 2025 with the governance rules stored in the GMMMS database. The comparison highlights key areas of alignment and potential gaps.

---

## Latest Governance Rules Applied to Companies in 2025

### 1. Board Diversity and Independence

#### United States
- **Vanguard Policy Update (January 2025)**: Removed explicit support for diversity in personal characteristics (gender, race, ethnicity) on U.S. corporate boards, aligning with regional standards where the U.S. lacks formal diversity mandates.
- **Delaware Law Amendment (March 2025)**: Senate Bill 21 amended the Delaware General Corporation Law to relax requirements for transactions involving interested directors, officers, and controlling stockholders. Now requires only ONE of two procedural safeguards (either independent director approval OR informed minority shareholder approval) rather than both.

#### Hong Kong Stock Exchange (HKEx) - Effective July 1, 2025
- **Mandatory Director Training**: First-time directors must complete 24 hours of training within 18 months of appointment
- **Nine-Year Term Limit**: Independent non-executive directors (INEDs) have a 9-year term limit with a 6-year transition period
- **INED Directorship Cap**: Phased out by first annual general meeting on or after July 1, 2028
- **Lead INED Requirement**: Companies encouraged to appoint a lead INED if board chair is not independent
- **Gender Diversity**: Requirement for at least one director of a different gender on the nomination committee

#### Nigeria SEC (June 2025)
- **INED Transition Prohibition**: Independent Non-Executive Directors cannot transition into executive roles within the same company or its group
- **Cool-Off Period**: Mandatory 3-year "cool-off" period before a former CEO or executive director can be appointed as board chairman
- **Maximum Tenure**: 4-year maximum tenure for board chairman position

### 2. Regulatory and Compliance Changes

#### United States SEC (February 2025)
- **Shareholder Resolution Bypass**: Revised guidance allows companies greater ability to bypass shareholder resolutions during annual meetings, particularly affecting ESG-related proposals
- **Reporting Frequency**: Proposal to shift from quarterly to semiannual earnings reporting (under consideration)

#### European Union
- **Corporate Sustainability Reporting Directive (CSRD) - October 2025**: 
  - Revised thresholds: Now applies to companies with over 1,000 employees (up from 250) and net turnover exceeding €450 million (up from €40 million)
  - Sector-specific reporting standards canceled
  - Due diligence law scope reduced to direct business partners and subsidiaries only

### 3. Internal Controls and Audit

#### Saudi Arabia CMA (January 2024, effective 2025)
- **Internal Auditor Provisions**: New provisions on appointment and dismissal of internal auditors
- **Mandatory Training**: Required training for board and executive members
- **Enhanced Oversight**: Improved oversight of internal audit resources
- **Audit Committee Meetings**: Periodic audit committee meetings with auditors required
- **Internal Audit Unit**: Mandatory establishment of internal audit unit, adoption of internal audit plan, and preparation of internal audit report

#### Hong Kong Stock Exchange
- **Risk Management**: Enhanced requirements for risk management and internal control systems
- **Capital Management Policies**: Mandatory transparent dividend policies and capital management strategies

---

## GMSMMS Database Analysis

**Status**: *Database accessed and analyzed*

### Database Overview
The GMSMMS database has been successfully connected and analyzed. The database contains **716 tables** primarily related to:
- **GMS (General Maintenance System)**: Equipment maintenance, work orders, projects, and asset management
- **MMS (Material Management System)**: Procurement, inventory, purchase orders, quotations, and vendor management

### Key Findings

#### Policy Tables Identified
The database contains several policy-related tables, but these contain **operational/configuration policies** for the maintenance and material management systems, **NOT corporate governance rules**:

1. **MMS_POLICY** - Contains 60+ configuration flags for material management operations:
   - Material Request (MR) review settings
   - Purchase Order (PO) review settings
   - Stock code generation rules
   - Transaction tracing controls
   - Department and cost center controls
   - Vendor evaluation policies
   - Inventory management rules

2. **GMS_POLICY** - Contains 60+ configuration flags for maintenance operations:
   - Work order numbering and reset policies
   - Equipment serial number automation
   - Work order review and approval workflows
   - Archive and retention policies
   - Integration settings (HSE, MMS)
   - Meter reading and measurement policies
   - Activity and task management rules

3. **Other Policy Tables**:
   - `MMS_POLICY_VND_EVAL` - Vendor evaluation policies
   - `MMS_POLICY_VND_REG` - Vendor registration policies
   - `MMS_POLICY_ITEM` - Item-related policies
   - `MMS_POLICY_REVISE` - Policy revision tracking
   - `MMS_POLICY_ADD_EXP` - Additional expense policies
   - `MMS_POLICY_IDEAS_DB` - Ideas database policies

#### Company and Committee Tables
The database contains company and committee tables, but these are for **operational purposes** (procurement committees, quotation committees, etc.), not corporate governance:

- **MMS_COMPANY** - Vendor/company master data (contact info, accounts, addresses)
- **MMS_CSCOMMITTEE** - Committee for comparison sheets (procurement)
- **MMS_QUOTECOMMITTEE** - Quotation evaluation committees
- **MMS_ENQUIRYCOMMITTEE** - Enquiry/bidding committees
- **MMS_CFTCOMMITTEEMEMBERS** - Committee members for various procurement processes

### Critical Finding: No Corporate Governance Rules

**The GMSMMS database does NOT contain corporate governance rules** such as:
- ❌ Board composition requirements
- ❌ Director independence criteria
- ❌ Diversity mandates
- ❌ Director training requirements
- ❌ Term limits for directors
- ❌ Compliance standards
- ❌ Audit committee requirements
- ❌ Shareholder rights
- ❌ Fiduciary duty standards
- ❌ Related party transaction rules

The database is designed for **operational management** (maintenance and procurement), not corporate governance compliance.

---

## Comparison Framework

### Key Areas for Comparison:

1. **Board Composition Requirements**
   - Diversity mandates
   - Independence criteria
   - Term limits
   - Training requirements

2. **Director Qualifications**
   - Experience requirements
   - Education standards
   - Professional certifications
   - Conflict of interest rules

3. **Compliance and Reporting**
   - Financial reporting frequency
   - Sustainability reporting requirements
   - Disclosure obligations
   - Audit requirements

4. **Internal Controls**
   - Risk management frameworks
   - Internal audit requirements
   - Audit committee composition
   - Control mechanisms

5. **Shareholder Rights**
   - Voting procedures
   - Resolution processes
   - Proxy voting rules
   - Meeting requirements

6. **Transaction Governance**
   - Related party transaction rules
   - Director interest disclosures
   - Approval mechanisms
   - Fiduciary duty standards

---

## Comparison Results

### Direct Comparison: Not Applicable

**The GMSMMS database and 2025 corporate governance rules serve completely different purposes:**

| Aspect | 2025 Corporate Governance Rules | GMSMMS Database Policies |
|--------|-------------------------------|--------------------------|
| **Purpose** | Corporate board structure, director requirements, compliance | Operational system configuration for maintenance & procurement |
| **Scope** | Board composition, diversity, independence, audit, reporting | Work orders, purchase orders, inventory, vendor management |
| **Audience** | Board of directors, executives, compliance officers | Maintenance staff, procurement teams, inventory managers |
| **Regulatory Focus** | SEC, stock exchanges, corporate law | Internal operational procedures |

### Key Differences

1. **2025 Governance Rules** focus on:
   - How companies are governed at the board level
   - Director qualifications and independence
   - Shareholder rights and transparency
   - Regulatory compliance and reporting

2. **GMSMMS Database Policies** focus on:
   - How maintenance work orders are processed
   - How purchase orders are approved
   - How inventory is managed
   - How vendors are evaluated

## Recommendations

### For Corporate Governance Compliance

If corporate governance rules need to be tracked and managed, consider:

1. **Separate Governance Database**: Create a dedicated corporate governance database or module to track:
   - Board composition and director information
   - Director qualifications and training records
   - Compliance with regional governance codes
   - Audit committee activities
   - Shareholder meeting records

2. **Integration Points**: The GMSMMS database could potentially support governance through:
   - **MMS_COMPANY** table: Could be extended to track corporate entities (not just vendors)
   - **Committee tables**: Could be adapted to track board committees (audit, nomination, compensation)
   - **Policy tables**: Could be extended to include governance policy tracking

3. **New Tables Needed**: To support corporate governance, new tables would be required:
   - `GOV_BOARD_MEMBERS` - Board director information
   - `GOV_DIRECTOR_QUALIFICATIONS` - Director qualifications and certifications
   - `GOV_TRAINING_RECORDS` - Director training completion records
   - `GOV_COMPLIANCE_STANDARDS` - Applicable governance codes and standards
   - `GOV_AUDIT_COMMITTEE` - Audit committee composition and activities
   - `GOV_SHAREHOLDER_MEETINGS` - Meeting records and resolutions

4. **Regional Compliance Tracking**: Implement tracking for:
   - US SEC requirements
   - EU CSRD compliance
   - Hong Kong HKEx listing rules
   - Saudi Arabia CMA regulations
   - Nigeria SEC directives
   - Other regional requirements

---

## Sources

- Reuters: Vanguard diversity policy update (January 2025)
- Reuters: Delaware law amendments (March 2025)
- Reuters: SEC shareholder resolution guidance (February 2025)
- Reuters: EU CSRD revisions (October 2025)
- Reed Smith: HKEx corporate governance reforms (July 2025)
- OECD: Saudi Arabia CMA amendments (2025)
- Brand Icon Image: Nigeria SEC directives (June 2025)
- Axios: SEC quarterly reporting proposal (September 2025)

---

---

## Conclusion

The GMSMMS database is an **operational management system** for maintenance and material management, not a corporate governance database. It does not contain corporate governance rules and cannot be directly compared with 2025 corporate governance standards.

**To implement corporate governance tracking**, a separate governance module or database would need to be created to track board composition, director requirements, compliance standards, and regulatory adherence as outlined in the 2025 governance rules.

---

*Document prepared: January 2025*
*Last updated: January 2025*
*Status: Analysis complete - GMSMMS database accessed and analyzed*
*Database: GMSMMS (716 tables analyzed)*

