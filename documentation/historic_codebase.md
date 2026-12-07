# GCL Digital Operations Management System

## Project Knowledge Base — Master Reference

**Reference date:** December 2026  
**Institution:** Kyushu Institute of Technology (Kyutech)  
**Campus:** Iizuka Campus, Japan  
**Organization:** Global Communication Lounge (GCL)  
**Project period:** April 2026 onward  
**System implementation:** September 2026 onward  
**Document purpose:** Reusable project context for future documentation, reporting, analysis, and professional case-study development.

---

# 1. Project overview

The Global Communication Lounge (GCL) at Kyushu Institute of Technology, Iizuka Campus, provides services and activities involving Japanese and international students.

GCL personnel consists of:

- 3 supervisors.
- 15 student staff members.
- Student staff include Japanese and international students, primarily in their twenties.
- Supervisors represent different age groups, including individuals in their mid-thirties and over sixty.

Before September 2026, GCL administrative processes relied primarily on manually maintained Excel workbooks.

The project aimed to document, standardize, automate, and integrate these processes into a centralized digital management platform.

The platform has been progressively implemented since September 2026 and is currently the main operational interface used by all 18 GCL staff members.

The project has two connected objectives:

1. Improve existing administrative processes and information management.
2. Establish a structured operational dataset that supports future measurement, analysis, and evidence-based decision-making.

# 2. Original operational environment

## 2.1 Original documentation

Three principal Excel workbooks supported GCL operations:

- Working schedules.
- Working reports.
- Reservations.

Each workbook was independently maintained. Information was not linked or automatically transferred between workbooks.

Every staff member was responsible for manually entering or editing the relevant information.

All documents were hosted in Microsoft Teams and shared for editing.

## 2.2 Working schedules

Student staff manually entered their availability at the beginning of each month.

Supervisors subsequently used this information to coordinate staff schedules.

Supervisors also copied availability information into the reservation workbook so external visitors could identify available reservation periods.

## 2.3 Working reports

Student staff manually completed working reports.

To enter working hours, they needed to consult the working schedule workbook, locate the relevant information, and manually copy it into the working report workbook.

This required switching between separate files.

The working report process also required manual information entry and formatting.

## 2.4 Reservations

The reservation workbook was accessible for editing by people throughout the organization, including individuals outside GCL.

External visitors used the workbook to enter reservation information.

Reported problems included:

- Accidental deletion of reservations.
- Unannounced changes to existing reservations.
- Changes made by people outside GCL.
- The need for manual backups to protect information.

Supervisors also manually copied student availability into the reservation workbook.

## 2.5 General limitations

The original environment presented several operational challenges:

- Inconsistent formatting.
- Long manual documentation processes.
- Accidental overwriting or deletion.
- Staff forgetting to submit reports or update schedules.
- Repeated information entry.
- Disconnected information across multiple workbooks.
- Difficulty consolidating historical information.
- Lack of standardized tabular data.
- Inability to effectively apply pivot tables or structured summaries to the original free-form layouts.
- No established operational KPI framework.

A particularly long manual documentation task was observed to take up to approximately two hours on one occasion. This is an isolated observation, not an established average.

No systematic historical measurements of task completion times were maintained.

# 3. Historical data recovery and standardization

## 3.1 Assessment period

The historical data assessment covered April 2025 through July 2026.

The source material consisted of:

- Four main folders.
- Fifty Excel workbooks.
- Webpage-based records.

The historical information was reviewed, collected, cleaned, and standardized.

The process used Microsoft Office Scripts and Power Automate.

The historical data was personally collected and standardized by the project developer, with supervisor consultation to verify and recover information.

All available historical information was recovered following consultation with the supervisor.

## 3.2 Historical dataset

The recovered information consists of:

|Category|Recovered records|
|---|---|
|Working reports|1,328|
|Working schedules|2,427|
|Reservations|264|
|Activities|8|
|**Total**|**4,027**|

These figures represent recovered records, not necessarily unique individuals or unique events.

The original data contained missing entries, duplicates, and inconsistencies. These issues were encountered during historical processing, but their individual quantities were not recorded.

The final recovery was validated through consultation with the supervisor.

## 3.3 Standardization objectives

The historical standardization established common data structures for:

- Working reports.
- Working schedules.
- Reservations.
- Activities.

The information was converted into structured tabular formats to support:

- Consistent data entry.
- Filtering and aggregation.
- Historical comparisons.
- Future migration.
- KPI calculations.
- Automated reporting.

# 4. Digital system architecture

## 4.1 Technology stack

The main operational system integrates:

|Component|Technology|Purpose|
|---|---|---|
|User interface|Microsoft Power Apps|Centralized staff interface|
|Current operational data|Excel workbook|Current-month editing and processing|
|Historical data|Excel workbook|Consolidated GCL operational records|
|Backup records|SharePoint Lists|Process-specific backup and structured records|
|Workflow automation|Power Automate|Data processing, validation, transfer, and notifications|
|Data transformation|Office Scripts|Excel data manipulation and formatting|
|External reservation interface|Vercel-hosted website|External visitor reservation submission|
|Contingency implementation|Flutter|Alternative implementation, not deployed|
|Source documentation|GitHub|Technical documentation and reproducibility|

## 4.2 Main data architecture

Two Excel workbooks have different responsibilities:

**Current-month data workbook**

- Handles current operational information.
- Supports editing and current-month processes.
- Receives information processed by Power Automate.

**GCL data workbook**

- Stores consolidated operational records.
- Receives daily backups from the current-month workbook.
- Supports historical information management.

SharePoint Lists provide additional process-specific backup records for:

- Working reports.
- Working schedules.
- Reservations.

Power Automate processes information before it is written to the operational data structures.

Staff do not directly edit the underlying data workbooks through the application.

## 4.3 External reservation architecture

External visitors access a separate website hosted on Vercel.

The process is:

1. External visitor enters reservation information.
2. Website submits the information to the automation workflow.
3. Power Automate processes and formats the information.
4. Processed information is recorded in the current-month data workbook.
5. Reservation information becomes available to supervisors through Power Apps.

External visitors do not directly edit the internal operational workbooks.

## 4.4 Contingency architecture

A separate Flutter implementation has been developed as a contingency project.

Its purpose is to provide an alternative implementation if the Microsoft ecosystem becomes unavailable or unsuitable.

The Flutter implementation is not currently deployed or used in normal GCL operations.

Supporting materials include:

- Source code.
- Dockerfile for environment reproduction.
- Interactive HTML documentation of Power Automate workflow actions and required inputs.
- Table schemas, column names, and data types.
- LLM prompts intended to help users reproduce technical processes.

The intended objective is to facilitate a controlled migration to an alternative implementation if required.

The Flutter system should not be described as a currently active backup service.

# 5. User roles and functionality

## 5.1 Supervisor role

Supervisors can:

**Working schedules**

- View submitted working schedules.
- Approve schedules.
- Reject schedules.

**Working reports**

- View submitted working reports.
- Filter reports by student.
- Review total working days and hours.
- Approve reports.
- Reject reports.

**Reservations**

- Review all reservation requests.
- Approve reservations.
- Reject reservations.
- Reassign student staff.
- Change reservation status.
- Manage cancellations and rescheduling.
- Notify external requestors automatically when reservation status changes.

**Staff management**

- Add staff members.
- Remove staff members.

**Event management**

- Add events.
- Edit events.
- Remove events.
- Manage event start and end date/time.
- Manage event location and status.
- Access associated media folders.
- Maintain event descriptions and other information.

## 5.2 Student staff role

Student staff can:

- View schedules across multiple months.
- View schedule approval status.
- View assigned reservations.
- View upcoming events.
- Review event date/time, title, location, and description.
- Submit daily working reports.
- Edit working report fields.
- Submit availability for the following month.
- Edit personal profile information.

Personal profile fields include:

- Language.
- Academic level.
- Country.
- Campus.
- About-me information.

## 5.3 Multilingual interface

The Power Apps interface uses Microsoft's translation service to localize the interface according to each user's language.

The objective is to support Japanese and international student staff.

The actual language selections of individual users have not been documented.

No quantitative evaluation of the impact of localization has been conducted.

# 6. Automation and operational processes

## 6.1 Working report automation

Previously, students manually copied working hours from the schedule workbook into the working report workbook.

The new platform automatically populates default information, including:

- Working hours.
- Relevant schedule information.
- Event-related information where applicable.

Students primarily need to enter their activity descriptions and submit the report.

All working report fields remain editable.

The original working report Excel files continue to exist because other departments, including HR, use them.

Their information is now populated through Power Automate and Excel Scripts rather than manual staff entry.

## 6.2 Working schedule automation

Student staff submit their next month's availability through Power Apps.

Supervisors review and approve or reject submissions through the same interface.

The original working schedule Excel workbook is no longer used directly by staff for normal operations.

## 6.3 Reservation automation

External visitors submit reservations through the Vercel website.

Supervisors manage reservations through Power Apps.

Available actions include:

- Approval.
- Rejection.
- Reassignment.
- Cancellation.
- Rescheduling.
- Status updates.

Whenever a reservation status changes, Power Automate sends an update email to the external requestor.

The original reservation Excel workbook is no longer used directly by staff.

## 6.4 Backup operations

Daily backups transfer current-month data into the GCL data workbook for each process:

- Working reports.
- Working schedules.
- Reservations.

SharePoint Lists also provide process-specific backup records.

No restoration or recovery incident has occurred since implementation.

# 7. Implementation timeline

|Period|Activities|
|---|---|
|April–August 2026|Initial investigation, process documentation, and assessment of original workflows|
|September 2026|Historical data consolidation and submission of the initial operational report|
|September 2026 onward|Gradual implementation of the digital platform|
|September–November 2026|Approximately 30 reservations recorded through the new system|
|December 2026|Current reference point for operational assessment|

The September operational report established the initial data-based overview before the new system began its operational use.

# 8. Current operational adoption

The platform is currently used by:

- 3 supervisors.
- 15 student staff members.

All GCL staff use the platform as the main interface for operational information, submissions, reviews, and management.

Implementation was gradual.

No formal training was initially required for adoption because the platform became the required method for recording information and accessing the relevant processes.

Users initially learned through practical use.

A PowerPoint training document containing step-by-step procedures for supervisors and student staff has been prepared but is pending approval.

Student staff have requested minor improvements to data presentation. These changes have been completed.

All three supervisors have explicitly indicated that their work has improved through the new system.

# 9. Observed operational results

## 9.1 Working reports

- Average of approximately 14 reports per student per month.
- Approximately 210 reports per month across 15 student staff members.
- Submission takes less than one minute per daily report entry, according to current operational observations.
- Working hours and other relevant default information are automatically populated.
- Supervisors can filter reports by student.
- Supervisors can quickly review total working days and hours.

The historical time required to complete an equivalent report was not recorded.

## 9.2 Reservations

Approximately 30 reservations were recorded between September and November 2026.

Supervisors can review all reservation records in less than 15 minutes.

They can manage reservation status and assignments from the same interface.

External requestors receive automated status update emails.

The historical average time required for reservation management is unknown.

## 9.3 Information integrity

Since implementation:

- No reported data loss.
- No restoration or recovery operations required.
- No reported incomplete or incorrectly formatted submissions.
- No reported unauthorized direct modification of underlying operational data.
- Daily backup operations are in place.
- No system downtime has been reported.

These are operational observations. Formal independent uptime monitoring and historical incident comparisons have not been established.

# 10. KPI capabilities

Before September 2026, no standardized operational KPI framework was maintained because information lacked consistent structure and formatting.

The current standardized data structure makes it possible to calculate:

**Staffing**

- Active student staff.
- Scheduled working hours.
- Actual reported working hours.
- Number of working days.
- Schedule fulfillment.
- Availability versus approved schedules.
- Staff workload distribution.

**Reservations**

- Total reservation requests.
- Approved reservations.
- Rejected reservations.
- Cancelled reservations.
- Rescheduled or delayed reservations.
- Successfully completed reservations.
- Reservation distribution by location.

**Activities and service utilization**

- Activity by weekday.
- Language support requests.
- Location-based utilization.
- Event activity and participation, where records permit.

The supervisors have not yet approved a standardized KPI report or dashboard.

Current management decisions continue to rely primarily on supervisory experience and practical judgment.

The new system should therefore be described as providing the infrastructure for KPI analysis, rather than as an already established data-driven management program.

# 11. Sustainability and technical documentation

The project documentation is publicly available:

https://github.com/t48189588-del/gcl_personnel

The repository documents:

- Power Automate workflows.
- Office Scripts.
- System processes.
- Data structures.
- Required workflow inputs.
- Flutter contingency implementation.
- Docker environment.
- Interactive workflow documentation.
- LLM prompts intended to support technical reproduction.

No GCL personal information or operational records are intended to be stored in the public repository.

The application itself relies on the Microsoft ecosystem and associated licensing.

The Flutter implementation uses open-source technologies.

The Power Apps system is currently operationally dependent on Microsoft services and licensing.

The objective of the documentation is to enable another technically capable person to understand, maintain, or reproduce the system without relying exclusively on the original developer.

# 12. Current limitations and unverified outcomes

The following points must not be presented as established achievements:

- No historical time comparison is available.
- No measured percentage reduction in administrative workload is available.
- No standardized KPI dashboard has been approved.
- No formal supervisor KPI reporting process has been adopted.
- No quantitative evaluation of multilingual accessibility has been performed.
- No quantitative staff satisfaction survey has been conducted.
- No historical reservation management time is available.
- No quantified error reduction rate is available.
- No formal system uptime monitoring result is available.
- The Flutter contingency system is not deployed.
- The PowerPoint training material is pending approval.

The supervisors have reported operational improvements, but no formal quantitative evaluation of their time savings has yet been conducted.

# 13. Future development proposals

Potential future developments include:

1. Standardized monthly KPI reporting.
2. Interactive operational dashboards.
3. Historical comparisons across semesters and academic years.
4. Staff workload distribution analysis.
5. Reservation demand analysis.
6. Language support demand analysis.
7. Event utilization analysis.
8. LLM integration for operational report generation.
9. AI-assisted content generation, including documents and images.
10. Potential integration with external communication and publishing services such as Outlook and Instagram.
11. Further development of the Flutter contingency implementation.
12. Potential adoption of the framework by other campuses.

These are proposals, not currently approved GCL requirements.

# 14. Reporting strategy

Two separate documents will be produced using this knowledge base.

## Deliverable A — Institutional report

Working title:

**GCL Digital Transformation and Operational Improvement Report**

Audience:

- GCL supervisors.
- University administration.
- Current and future GCL personnel.
- Japanese and international students.

Characteristics:

- Neutral institutional language.
- Evidence-based findings.
- Comparison of historical and current operations.
- Clear separation of achieved results and future proposals.
- English and Japanese editions.

The project developer's name and status should appear only twice: at the beginning and at the end.

## Deliverable B — Professional case study

Working title:

**Design and Implementation of an Integrated Digital Operations Management System for GCL**

Audience:

- Japanese employers.
- Recruiters.
- Technical managers.
- University-related organizations.

Characteristics:

- Explicit identification of individual responsibilities.
- Requirements analysis and process engineering.
- Technical architecture and integration.
- Data engineering and historical recovery.
- Automation and system development.
- Measurable operational results.
- Technical sustainability and knowledge transfer.

# 15. Important factual and editorial rules

When using this knowledge base in future documents:

1. Never invent historical performance measurements.
2. Distinguish estimates, observations, calculations, and measured results.
3. Use approximately 210 monthly reports as a calculated estimate, based on 15 students × 14 reports.
4. Describe 4,027 as the total number of recovered records, not unique people or events.
5. Describe the historical recovery as complete following supervisor consultation.
6. Do not claim that the Flutter implementation is deployed.
7. Do not claim that KPI dashboards are already in use.
8. Do not claim that supervisors have adopted data-driven decision-making.
9. Do not claim that staff efficiency has improved by a specific percentage without measured comparisons.
10. Do not describe the original working report Excel files as discontinued; they remain in use for HR and are populated automatically.
11. Describe the original working schedule and reservation workbooks as no longer used directly by GCL staff.
12. Distinguish technical safeguards from statistically demonstrated reductions in incidents.
13. Preserve the April 2025–July 2026 historical data coverage period.
14. Preserve the April–August 2026 assessment and September 2026 implementation timeline.
15. Keep the institutional report neutral and identify the project developer only at its beginning and end.

---

**End of master reference document.**