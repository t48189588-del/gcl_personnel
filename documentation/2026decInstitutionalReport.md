# GCL Digital Transformation and Operational Improvement Report

**Global Communication Lounge (GCL)**  
Kyushu Institute of Technology — Iizuka Campus  
**Reporting date:** December 2026  
**Prepared by:** [Full Name] — [Project Position / Student Status]

---
# Acknowledgments and Formal Salutation

To the Supervisors and Student Staff of the Global Communication Lounge,

First, sincere appreciation is extended to the GCL supervisory staff for their cooperation, guidance, and continued support throughout the review and development of the operational management system.

Their explanations of existing administrative procedures, clarification of operational requirements, and assistance in verifying historical information were essential to understanding the original working environment and establishing an appropriate framework for improvement.

Special acknowledgment is also extended to the <span style="color: cyan">菅原羽奈-さん and 岩田知大-さん</span> who contributed to this initiative.

<span style="color:cyan">菅原羽奈-さん</span> provided valuable assistance in documenting GCL's operational processes and organizing information regarding existing administrative procedures. This contribution supported the standardization of operational knowledge and the development of clearer documentation.

<span style="color:cyan">岩田知大-さん</span> assisted with the translation of documentation between Japanese and English, helping make the resulting materials more accessible to both Japanese and international members of the GCL community.

The cooperation of all staff members has contributed to the development of a more structured operational environment and a foundation for continued improvement.

Thank you for your time, cooperation, and contributions to this initiative.

**[Full Name]**  
**[Project Position / Student Status]**  
Global Communication Lounge  
Kyushu Institute of Technology — Iizuka Campus

---

# Executive Summary

## GCL Digital Transformation and Operational Improvement

**Global Communication Lounge — Kyushu Institute of Technology, Iizuka Campus**

### Project overview

The Global Communication Lounge (GCL) transitioned from independently maintained Excel-based administrative processes to an integrated digital operations management platform, progressively implemented from September 2026.

Previously, working schedules, working reports, and reservations were managed through separate Excel workbooks. Information was entered manually, frequently transferred between documents, and maintained without a standardized data structure. These conditions increased administrative workload and made it difficult to maintain consistent information and evaluate operational activities.

The new platform centralizes these processes through Microsoft Power Apps, Power Automate, Excel, SharePoint Lists, and an external reservation website.

### Historical information recovery

Before implementation, historical operational information covering April 2025 to July 2026 was collected, reviewed, and standardized from four main folders, 50 Excel workbooks, and webpage-based records.

<grid columns={2} gap={2}>
<grid-item>
<title size="2xl" color="default" tabularNums>4,027</title>
<text color="secondary" size="xs">Historical records recovered</text>
</grid-item>
<grid-item>
<title size="2xl" color="default" tabularNums>18</title>
<text color="secondary" size="xs">Current platform users</text>
</grid-item>
<grid-item>
<title size="2xl" color="default" tabularNums>50</title>
<text color="secondary" size="xs">Excel workbooks reviewed</text>
</grid-item>
<grid-item>
<title size="2xl" color="default" tabularNums>3</title>
<text color="secondary" size="xs">Main operational processes integrated</text>
</grid-item>
</grid>

### Operational improvements

The platform provides a unified interface for supervisors and student staff.

- Working reports automatically retrieve relevant schedule information, reducing repeated manual entry.
- Student staff can submit working reports in less than one minute per daily entry.
- Supervisors can filter working reports and review total working hours and days centrally.
- Working schedules are submitted and approved through the application.
- External reservations are submitted through a dedicated website and processed automatically.
- Reservation status changes trigger automatic email notifications.
- Daily backups are maintained for working reports, schedules, and reservations.

All three supervisors have reported improvements in their work following implementation.

No data loss, restoration incidents, incorrectly formatted submissions, or system downtime have been reported since implementation.

### Future operational development

The standardized data structure establishes the foundation for calculating operational indicators, including working hours, schedule fulfillment, staff workload distribution, reservation trends, and service utilization.

The next development stage may include standardized KPI reporting, operational dashboards, historical comparisons, and further automation.

**Overall assessment:** The initiative has established an integrated operational information framework for GCL, improving access to administrative information while creating the foundation for future measurement, planning, and continuous improvement.

_Note: Historical performance comparisons were not recorded under the original manual system. Therefore, quantitative improvement percentages have not been established._

---

# 1. Executive Summary

This report presents the digital transformation and operational improvements implemented at the Global Communication Lounge (GCL), Kyushu Institute of Technology, Iizuka Campus.

Before September 2026, GCL administrative processes relied primarily on manually maintained Excel workbooks for working schedules, working reports, and reservations. These documents were independently managed, requiring staff to repeatedly enter, transfer, and verify information across multiple files. The absence of standardized data structures also limited the ability to consolidate historical information and systematically evaluate operational activities.

To address these challenges, an integrated digital operations management platform was introduced progressively from September 2026. The platform combines Microsoft Power Apps, Excel, SharePoint Lists, Power Automate, Office Scripts, and an external reservation website to centralize administrative processes and automate information management.

The transformation included two major components: the recovery and standardization of historical operational information, and the development of a digital platform for continuous data collection and daily administrative management.

Historical information covering April 2025 to July 2026 was reviewed and consolidated from four main folders, 50 Excel workbooks, and webpage-based records. A total of 4,027 operational records were recovered and organized, comprising 1,328 working records, 2,427 schedule records, 264 reservation records, and 8 activity records.

The implemented platform currently supports all 18 GCL staff members, including three supervisors and 15 student staff members. It provides a unified interface for submitting and reviewing working reports, managing schedules, processing reservations, and maintaining event and staff information.

Since implementation, operational observations indicate improvements in information accessibility, administrative coordination, and data reliability. Student staff currently submit approximately 14 working reports per month on average, with each daily report entry taking less than one minute. Supervisors can review and filter working reports through a centralized interface and manage reservation information within approximately 15 minutes.

No data loss, restoration incidents, incorrectly formatted submissions, or system downtime have been reported since implementation.

Although standardized KPI reporting has not yet been adopted, the structured data architecture provides the foundation for future operational analysis, including staff workload distribution, working-hour comparisons, reservation trends, and service utilization.

The project therefore represents not only a transition from manual documentation to digital administration, but also the establishment of an operational information framework intended to support GCL's future planning, management, and continuous improvement.

# 2. Background and Original Operational Environment

## 2.1 GCL operational structure

The Global Communication Lounge provides services and activities involving Japanese and international students at Kyushu Institute of Technology, Iizuka Campus.

Its daily operations involve student staff members and supervisors responsible for coordinating working schedules, documenting activities, managing reservations, and supporting visitors.

The operational workforce consists of three supervisors and 15 student staff members.

Given the international composition of the student workforce, administrative procedures must accommodate different language backgrounds and varying levels of familiarity with digital tools.

## 2.2 Original information management system

Before September 2026, GCL primarily relied on three independent Excel workbooks:

- Working schedules.
- Working reports.
- Reservations.

All documents were hosted through Microsoft Teams and made available for editing by relevant organizational users.

Information was entered manually by staff members, and the workbooks were not interconnected.

Consequently, the completion of one administrative process frequently required consulting information stored in another document.

### Working schedules

At the beginning of each month, student staff members manually entered their availability into the working schedule workbook.

Supervisors subsequently reviewed the information and used it to coordinate staff assignments.

The available working periods were also manually transferred into the reservation workbook to communicate reservation availability to external visitors.

### Working reports

Student staff members manually completed their working reports.

To record their working hours, staff needed to consult the working schedule workbook, locate the corresponding information, and copy it into the working report workbook.

This process required switching between documents and repeatedly entering information that was already available elsewhere.

### Reservations

The reservation workbook allowed individuals throughout the organization, including people outside GCL, to edit its contents.

External visitors used the workbook to submit reservation information.

Because multiple users could modify the same document, accidental deletion and unannounced changes to existing reservations were reported.

Manual backups were therefore necessary to reduce the risk of information loss.

Supervisors were also responsible for manually maintaining reservation availability based on student staff schedules.

## 2.3 Identified operational limitations

The original documentation environment presented several challenges.

**Information consistency**

Information was frequently entered using free-form text and spreadsheet positioning rather than standardized tabular structures. This limited the application of conventional Excel analytical functions, including pivot tables and structured summaries.

**Administrative workload**

Staff repeatedly transferred information between workbooks. Manual documentation and formatting could require considerable time, with an observed instance taking up to approximately two hours.

**Information reliability**

Accidental overwriting, deletion, inconsistent formatting, and missing submissions created additional administrative work.

**Document management**

Independent workbooks required separate maintenance and made it difficult to obtain a consolidated overview of GCL activities.

**Operational analysis**

The absence of standardized information structures prevented the consistent collection and analysis of operational indicators. Before September 2026, no established KPI reporting framework was maintained.

These limitations indicated the need for an integrated information management approach.

# 3. Historical Data Recovery and Standardization

## 3.1 Assessment and collection

Before the new platform entered operational use, existing GCL records were reviewed to establish an initial overview of historical activities.

The assessment covered April 2025 through July 2026.

The source material included four main folders, 50 Excel workbooks, and webpage-based records.

Historical information was collected, reviewed, cleaned, and standardized using Microsoft Office Scripts and Power Automate.

Where necessary, information was verified through consultation with the supervisor to recover missing or unclear historical records.

Following this process, all available historical information was recovered.

## 3.2 Recovered operational records

The resulting dataset contains 4,027 records across four operational categories.

|Information category|Recovered records|
|---|---:|
|Working reports|1,328|
|Working schedules|2,427|
|Reservations|264|
|Activities|8|
|**Total**|**4,027**|

The original information contained missing entries, duplicate records, and inconsistencies. Although these issues were addressed during the standardization process, their individual quantities were not systematically recorded.

The final dataset provides a consolidated historical reference for subsequent operational monitoring.

## 3.3 Standardized data structure

The collected information was organized into common categories and structured tabular formats.

This standardization supports:

- Consistent information storage.
- Filtering and aggregation.
- Historical comparisons.
- Working-hour calculations.
- Reservation trend analysis.
- Future KPI development.
- Potential migration to alternative platforms.

The standardized structure also provides a common foundation for the digital platform and future reporting functions.

# 4. Digital Operations Management Platform

## 4.1 System overview

The new platform was progressively introduced from September 2026 to centralize GCL administrative processes.

Its primary interface was developed using Microsoft Power Apps, allowing supervisors and student staff to access the functions relevant to their responsibilities from a single screen.

The system integrates several Microsoft services and an external website to manage information from submission through processing, storage, review, and notification.

## 4.2 Technical architecture

The platform consists of the following components:

|Component|Technology|Main function|
|---|:---:|:---:|
|User interface|Power Apps|Centralized operational interface|
|Current operational records|Excel|Current-month data management|
|Historical operational records|Excel|Consolidated GCL data storage|
|Backup records|SharePoint Lists|Process-specific backup storage|
|Workflow automation|Power Automate|Data processing and automated actions|
|Data transformation|Office Scripts|Formatting and data manipulation|
|External reservation interface|Vercel website|Reservation submission by external visitors|
|Alternative implementation|Flutter|Contingency platform, not currently deployed|

### Information processing

Information submitted through Power Apps and the external reservation website is processed through Power Automate before being stored in the operational data structures.

This approach reduces direct interaction with the underlying workbooks and provides standardized processing.

The current-month data workbook supports active operations, while the GCL data workbook maintains consolidated records.

SharePoint Lists provide additional backup records for working reports, working schedules, and reservations.

Daily backup operations transfer current-month information into the GCL data workbook for each process.

## 4.3 Student staff functionality

Student staff can access the following functions through Power Apps:

**Working schedules**

- View schedules across multiple months.
- Review schedule approval status.
- Submit availability for the following month.

**Working reports**

- Submit daily working reports.
- Review relevant working information.
- Edit report fields where necessary.

**Reservations and events**

- View assigned reservations.
- Review upcoming events.
- Access event dates, times, titles, locations, and descriptions.

**Personal information**

- Edit language preferences.
- Update academic level.
- Update country and campus information.
- Maintain personal profile descriptions.

## 4.4 Supervisor functionality

The supervisor interface provides centralized administrative control.

**Working schedules**

- Review submitted availability.
- Approve or reject schedules.

**Working reports**

- Review submitted reports.
- Filter information by student staff member.
- Check total working hours and working days.
- Approve or reject reports.

**Reservations**

- Review reservation requests.
- Approve or reject requests.
- Reassign student staff members.
- Update reservation status.
- Manage cancellations and rescheduling.

Reservation status changes automatically trigger email notifications to external requestors through Power Automate.

**Staff and event management**

- Add or remove staff members.
- Create, edit, and remove events.
- Maintain event dates, locations, descriptions, and status.
- Access associated media folders.

## 4.5 External reservation interface

A separate website hosted on Vercel was developed to allow external visitors to submit reservation requests without directly accessing internal GCL workbooks.

The submitted information is transferred to Power Automate, formatted, and recorded in the current-month operational data workbook.

Supervisors then manage the requests through Power Apps.

This approach separates external information submission from internal operational management and removes the need for external users to edit shared reservation workbooks.

## 4.6 Multilingual accessibility

The Power Apps interface incorporates Microsoft's translation service to localize application content according to individual user language settings.

This functionality is intended to support both Japanese and international student staff.

The implementation provides a common operational interface while accommodating the linguistic diversity of the GCL workforce.

The actual language selections and quantitative accessibility outcomes have not yet been evaluated.

# 5. Implementation and Operational Adoption

## 5.1 Implementation timeline

The transformation followed a gradual implementation process.

|Period|Main activities|
|---|---|
|April–August 2026|Process investigation and documentation|
|September 2026|Historical data consolidation and initial operational report|
|September 2026 onward|Progressive implementation of the digital platform|
|September–November 2026|Initial operational use and reservation processing|
|December 2026|Current operational assessment|

The initial operational report was prepared in September 2026 using the historical records collected and standardized before the new platform entered operational use.

The subsequent implementation established a new method for collecting and managing operational information.

## 5.2 Staff adoption

The platform has become the primary operational interface for all GCL staff members.

Its current user group consists of:

- 3 supervisors.
- 15 student staff members.

Implementation was gradual rather than simultaneous.

The system became the required method for recording operational information and accessing the relevant administrative processes.

No formal training was initially conducted. Staff learned to use the platform through practical interaction.

A step-by-step PowerPoint training document has also been prepared for both supervisors and student staff. This material is currently pending approval.

Minor requests concerning information presentation were received from student staff and subsequently implemented.

# 6. Operational Impact Assessment

This section evaluates the observed changes following the introduction of the platform.

Because the original environment did not maintain systematic performance measurements, historical time comparisons and quantified improvement percentages are not available. Accordingly, the assessment distinguishes documented operational changes from improvements that require further measurement.

## 6.1 Working report management

The previous working report process required student staff to consult the schedule workbook and manually copy working hours into the report workbook.

The new platform automatically populates relevant information, including working hours and associated event information where applicable.

Student staff primarily need to provide activity descriptions and submit their reports.

Current observations indicate:

|Indicator|Current result|
|---|---:|
|Student staff|15|
|Average reports per student per month|Approximately 14|
|Estimated total monthly reports|Approximately 210|
|Time per daily report entry|Less than 1 minute|

The estimated monthly report volume is calculated using the average of 14 reports per student across 15 student staff members.

Supervisors also benefit from consolidated report access, allowing records to be filtered by student and reviewed alongside total working hours and working days.

This reduces the need to consult multiple independent documents when reviewing staff activities.

## 6.2 Working schedule management

Working schedules are now submitted and reviewed through Power Apps.

Student staff can submit their availability for the following month, while supervisors can approve or reject submissions through the same interface.

Previously, supervisors needed to manually maintain the reservation availability information using the schedule workbook.

The integrated workflow provides centralized access to availability and approval information, supporting the coordination of Japanese and international student staff.

Although workload allocation remains an important supervisory responsibility, the information required for schedule management is now accessible through a common interface.

## 6.3 Reservation management

The reservation process has transitioned from an organization-wide editable Excel workbook to a dedicated external submission website and internal management interface.

Approximately 30 reservation requests were recorded between September and November 2026.

Supervisors can now review all reservation records in less than 15 minutes and manage their status through Power Apps.

Available actions include approval, rejection, reassignment, cancellation, and rescheduling.

Whenever a reservation status changes, an automated email is sent to the external requestor.

This arrangement separates external submission from internal reservation management and reduces direct exposure of internal operational records.

Historical measurements of reservation processing time are unavailable, so the extent of time reduction cannot yet be quantified.

## 6.4 Information reliability and protection

The new information management structure introduces automated processing and daily backup operations.

Since implementation, the following have been reported:

- No data loss.
- No requirement for data restoration or recovery.
- No incomplete or incorrectly formatted submissions reported.
- No system downtime reported.
- Daily backups maintained across the three principal operational processes.

The original working report Excel files remain in use because other university departments, including HR, rely on them. However, their information is now populated through Power Automate and Excel Scripts rather than manual staff entry.

The original working schedule and reservation workbooks are no longer used directly by GCL staff for normal operations.

These changes provide a more controlled method of managing operational information.

However, because the original system did not maintain comparable incident statistics, a numerical reduction in errors or data loss cannot be established.

## 6.5 Administrative coordination

The centralized interface provides supervisors with a consolidated view of working reports, schedules, and reservations.

This improves access to information required for daily administrative decisions.

All three supervisors have indicated that the new system has improved their work.

The main remaining administrative challenge identified in staffing management concerns balancing workloads between Japanese and international student staff members.

The platform provides access to availability and scheduling information through a centralized interface, supporting this coordination process.

## 6.6 Operational comparison

The following table summarizes the principal differences between the original and current environments.

|Operational area|Previous environment|Current environment|
|---|---|---|
|Working reports|Manual entry and copying|Automated pre-filling and submission|
|Working schedules|Manually maintained Excel|Centralized submission and approval|
|Reservations|Shared editable workbook|External website and controlled internal management|
|Information access|Multiple independent workbooks|Unified interface|
|Data formatting|Free-form spreadsheet layouts|Standardized tabular records|
|Supervisor review|Manual document inspection|Filtering and consolidated review|
|Notifications|Manual communication|Automated email updates|
|Backup operations|Manual backups|Daily automated backups|
|Staff accessibility|Shared Excel documents|Multilingual application interface|
|KPI preparation|No standardized framework|Structured data available for KPI calculations|

# 7. KPI Availability and Future Operational Analysis

## 7.1 Establishing the foundation for KPI measurement

Before the digital transformation, operational information was distributed across independent documents and lacked consistent data structures.

As a result, standardized operational indicators were not maintained.

The historical data consolidation and new information architecture provide the foundation for calculating and monitoring a range of indicators.

These indicators can support future assessments of staffing, service demand, reservation activity, and resource utilization.

## 7.2 Potential staffing indicators

The standardized information structure makes it possible to calculate:

- Active student staff numbers.
- Scheduled working hours.
- Actual reported working hours.
- Number of working days.
- Schedule fulfillment rates.
- Availability versus approved working schedules.
- Individual and collective workload distribution.

These indicators could support the evaluation of staffing allocation and workload balance.

## 7.3 Potential service indicators

Reservation and activity records can support analysis of:

- Total reservation requests.
- Approved reservations.
- Rejected reservations.
- Cancelled reservations.
- Rescheduled reservations.
- Successfully completed reservations.
- Reservation distribution by location.
- Activity by weekday.
- Language support requests.
- Event utilization.

These measurements could provide a clearer understanding of service demand and the distribution of GCL activities.

## 7.4 Current limitations in KPI adoption

Although the current data structure supports these calculations, supervisors have not yet approved a standardized KPI reporting framework or dashboard.

Management decisions continue to rely primarily on supervisory experience and practical judgment.

The current achievement is therefore the establishment of the data infrastructure required for future measurement, rather than the implementation of a complete data-driven management process.

## 7.5 Proposed reporting development

Potential next steps include:

1. Establishing standardized monthly operational reports.
2. Developing a KPI dashboard for supervisors.
3. Comparing operational indicators across semesters.
4. Evaluating workload distribution.
5. Analyzing reservation demand by location and weekday.
6. Monitoring language support requirements.
7. Evaluating event activity and utilization.

These developments could progressively strengthen the use of operational information in planning and resource allocation.

# 8. System Sustainability and Knowledge Management

## 8.1 Technical documentation

The platform's processes, automation flows, and supporting scripts have been documented.

A public GitHub repository provides technical reference materials, including Power Automate workflows, Office Scripts, data structures, and implementation documentation.

The repository does not contain GCL personal information or operational records.

The documentation is intended to allow technically capable personnel to understand and reproduce the system without depending exclusively on undocumented knowledge.

## 8.2 Alternative implementation

A separate Flutter implementation has been developed as a contingency project.

Its purpose is to provide an alternative implementation if the Microsoft ecosystem becomes unavailable or unsuitable.

The project includes a Dockerfile, workflow documentation, data schemas, and technical instructions.

However, the Flutter implementation is not currently deployed or used in daily GCL operations.

The current platform remains dependent on Microsoft services and their associated licensing.

## 8.3 Training and knowledge transfer

A PowerPoint training document has been prepared to explain the administrative procedures for supervisors and student staff.

The material includes step-by-step instructions for the main operational processes and is pending approval.

Continued documentation and knowledge transfer are important to support future staff transitions and system maintenance.

# 9. Future Development Opportunities

The current platform establishes a foundation for further digital and analytical development.

The following areas represent potential opportunities rather than currently approved requirements.

## 9.1 Operational dashboards

A standardized dashboard could provide supervisors with an overview of:

- Working hours.
- Working days.
- Staff availability.
- Schedule fulfillment.
- Reservation volume.
- Reservation status distribution.
- Event activity.
- Location-based utilization.

## 9.2 Historical comparisons

Continuous structured data collection could support comparisons across:

- Academic semesters.
- Academic years.
- Different operational periods.
- Potentially, different university campuses.

These comparisons could help identify changes in demand, staffing requirements, and service utilization.

## 9.3 Workload analysis

Staffing data could be used to examine workload distribution and support the allocation of responsibilities between Japanese and international student staff.

## 9.4 AI-assisted reporting

Future integration with large language models could support the preparation of operational summaries and reports based on structured data.

Potential applications include:

- Automated monthly report drafting.
- Summarization of operational trends.
- Identification of unusual changes in service demand.
- Preparation of administrative documents.

Any such integration would require appropriate validation, data protection measures, and human review.

## 9.5 Content generation and external communication

Further development could explore the generation of documents and visual materials for external communication.

Potential integrations include communication and publishing platforms such as Outlook and Instagram.

These functions would require separate approval, access controls, and review procedures before operational adoption.

## 9.6 Institutional expansion

The standardized information architecture and documented workflows may provide a reference model for other university departments or campuses.

Any expansion would require an assessment of local administrative requirements, licensing, data governance, and operational responsibilities.

# 10. Conclusion

The digital transformation of the Global Communication Lounge has established a more integrated and structured approach to operational information management.

The transition from independent manually maintained Excel workbooks to a centralized platform has changed how working schedules, working reports, and reservations are submitted, reviewed, and managed.

The recovery and standardization of 4,027 historical operational records also established a consolidated reference for understanding GCL activities between April 2025 and July 2026.

The current system supports all 18 GCL staff members and integrates application-based management, automated information processing, external reservation submission, structured data storage, and daily backup operations.

Operational observations indicate improvements in administrative coordination, information accessibility, and data reliability. Supervisors have reported improvements in their work, while student staff can complete daily report submissions through a process that takes less than one minute.

Although quantitative comparisons with the original manual processes are not yet available, the current system provides a more consistent operational framework and makes future performance measurement possible.

The next stage of development should focus on establishing standardized KPI reporting, improving operational visualization, and evaluating historical trends.

Through continued documentation, structured data collection, and periodic review, the GCL platform can support increasingly systematic operational management and provide a foundation for future institutional improvement.

---

# Acknowledgment and Project Responsibility

The analysis, historical data recovery, process standardization, system architecture, and platform implementation described in this report were undertaken by **[Full Name]**, **[Project Position / Student Status]**.

The development was carried out in coordination with GCL supervisors, with the objective of improving operational information management and establishing a sustainable digital framework for future GCL activities.

The continued use, review, and development of this framework will depend on institutional oversight and cooperation among supervisors and student staff.

---

**End of report.**

