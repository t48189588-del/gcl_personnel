# Acknowledgements
  
I would like to express my sincere gratitude to all GCL staff members, including Main Staff and student staff, for their invaluable support and cooperation throughout the planning, development, implementation, and operation of this project.
  
In particular, I am deeply grateful to the Main Staff for their continuous guidance, advice, and understanding throughout every stage of the project. Their patience and willingness to accommodate repeated adjustments and changes during development made it possible to refine the system in accordance with actual operational requirements. Their feedback and trust were essential to the successful development and implementation of this system.
  
I would also like to express my appreciation to <span style="color:cyan">菅原羽奈さん</span> for her assistance with the technical verification of the project. Her contributions included reviewing Power Automate workflows, testing the Flutter application, checking GitHub integration, and providing valuable suggestions regarding workflow design and improvement. Having the system reviewed from a perspective beyond that of its original developer was particularly valuable in improving its reliability and practical usability.
  
My sincere appreciation also goes to <span style="color:cyan">岩田知大さん</span>, who assisted with translating the technical documentation and user guides into Japanese. This contribution made technical information and operational procedures more accessible to Japanese-speaking student staff, supporting better knowledge sharing and smoother system adoption across the team.
  
Finally, I would like to thank all GCL members who have used the system in their daily activities and shared feedback for its continued improvement. Their cooperation and willingness to adapt to the new platform have been fundamental to the project's progress.
  
This project would not have been possible without the collective support, trust, and contributions of everyone involved. Thank you sincerely.
  
Best regards <br>
Kelvin Kung
<div style="page-break-after: always;"></div>
  
# GCL Operational Improvement and Digital Transformation Report — 2026
  
Global Communication Lounge (GCL)<br>
Kyushu Institute of Technology – Iizuka Campus, Japan
  
Reporting period: April–December 2026<br>
System implementation period: September–December 2026
  
Project Developer: Kelvin Kung<br>
Affiliation: Student Staff
  
## 1. Introduction
  
The Global Communication Lounge (GCL) at Kyushu Institute of Technology's Iizuka Campus provides services and activities that promote communication and interaction between Japanese and international students.
  
During 2026, efforts were undertaken to review existing administrative procedures, improve information management, and develop a centralized digital operations management system.
  
Previously, GCL relied primarily on separate Excel workbooks to manage working schedules, work reports, and reservations. Information entry and transfer were largely manual, while records across the different workbooks remained disconnected. These arrangements required staff to perform repetitive administrative tasks, including transferring information, checking records, and maintaining separate files.
  
To address these limitations, an integrated digital management platform was progressively introduced from September 2026.
  
The project pursued three main objectives:
  
1. Improve existing administrative procedures and standardize information management.
2. Reduce repetitive administrative work and manual information handling through automation.
3. Establish structured operational data that can support future reporting, analysis, and evidence-based management decisions.
  
This report examines the operational environment before and after implementation, summarizes the system architecture and implementation activities, presents observed outcomes, and identifies opportunities for future development.
  
## 2. Initial Operational Environment and Challenges
  
GCL consists of three Main Staff members and fifteen student staff members, including Japanese and international students.
  
Before implementation, three principal Excel workbooks supported daily operations:
  
- Work schedules.
- Work reports.
- Reservations.
  
These workbooks were independently maintained and shared through Microsoft Teams.
  
Student staff manually submitted their monthly availability and prepared work reports after completing their shifts. Main Staff coordinated schedules, transferred availability information into the reservation workbook, and reviewed submitted reports.
  
This arrangement presented several operational challenges:
  
- Repeated information entry across different workbooks.
- Inconsistent documentation and formatting.
- Difficulty consolidating operational information.
- Incomplete submissions and forgotten updates.
- Accidental changes or deletion of reservation information.
- External visitors having direct editing access to reservation records.
- Manual backup procedures.
  
As a result, staff needed to spend additional effort on administrative activities such as information entry, transferring records, checking submissions, and maintaining separate files.
  
These limitations demonstrated the need for centralized information management, standardized administrative processes, and automation of repetitive tasks.
  
## 3. Historical Information Recovery and Standardization
  
An assessment of historical information covering April 2025 through July 2026 was conducted before the main system implementation.
  
The assessment involved four main folders, **fifty Excel workbooks**, and webpage-based records.
  
Available historical information relating to work reports, working schedules, reservations, and activities was collected, reviewed, and standardized.
  
**A total of 4,027 records** were recovered and validated through consultation with Main Staff.
  
The original information contained missing entries, duplicate records, and inconsistent formats.
  
The standardization process established structured records that can support filtering, aggregation, historical comparisons, and future operational analysis.
  
This work also provided a more consistent foundation for managing historical information within the new operational environment.
  
## 4. Digital Operations Management System
  
To centralize existing operations and reduce manual information processing, an integrated digital operations management platform was developed using Microsoft Power Apps and supporting Microsoft services.
  
The system provides a shared internal application with role-based functionality for Main Staff and student staff.
  
### 4.1 Technology Architecture
|Component|Technology|Main responsibility|
|---|---|---|
|User interface|Microsoft Power Apps|Internal application|
|Workflow automation|Power Automate|Data processing, transfers, notifications|
|Operational data|Excel Online|Monthly operations and consolidated records|
|Backup records|SharePoint Lists|Process-specific backup records|
|Data processing|Office Scripts|Data transformation and document generation|
|External reservation system|Vercel|External visitor reservation portal|
|Multilingual support|Microsoft Translator|Interface translation|
  
### 4.2 Simplified System Architecture
```mermaid
flowchart TD
A[Main Staff and Student Staff] --> B[Power Apps]
B --> C[Power Automate]
C --> D[Office Scripts]
C --> E[Current-Month Excel]
E --> F[GCL Consolidated Data]
C --> G[SharePoint Lists]
  
H[External Visitors] --> I[Vercel Reservation Portal]
I --> J[HTTP Endpoint]
J --> C
C --> K[Automated Email Notifications]
K --> H
```
![alt text](image.png)
Figure 1. Main Main Staff interface within Power Apps.
![alt text](image-1.png)
Figure 2. Student Staff interface within Power Apps.
  
Power Apps provides the user interface, while Power Automate and Office Scripts handle data processing, transfers, and updates to the operational data structures.
  
This design allows staff to manage information through the application without directly editing the underlying operational workbooks.
  
The external reservation portal is also integrated with the internal management environment, allowing external submissions to be processed and managed centrally.
<div style="page-break-after: always;"></div>
  
## 5. Main Operational Functions and Before-and-After Comparison
  
The system was designed not merely to digitize existing procedures, but also to integrate and automate information entry, transfers, verification, and notifications.
  
### 5.1 Operational Comparison Before and After Implementation
|Operational task|Before implementation|After implementation|
|---|---|---|
|Working schedule management|Manual Excel entry and information transfer|Submission and approval through Power Apps|
|Work report preparation|Manual report creation and information entry|Automated population of basic information|
|Reservation management|Shared Excel workbook|Integrated external portal and Power Apps|
|Information transfer|Manual copying between files|Automated Power Automate workflows|
|Notifications|Manual checking and communication|Automated email notifications|
|Backups|Manual backup procedures|Daily backups and additional SharePoint records|
|Information access|Separate files requiring individual review|Centralized access through the application|
  
Before implementation, staff needed to manage several independent Excel workbooks and manually transfer information between them.
  
After implementation, the main operational processes were integrated into a shared digital environment.
  
In particular, repetitive activities such as transferring information, entering basic report details, and sending notifications were automated.
  
This reduced the need for repeated manual administrative work and provided a more standardized operational process.
  
### 5.2 Working Schedule Management
  
Student staff submit their availability for the following month through Power Apps.
  
Main Staff review submissions and approve or reject schedules.
  
The scheduling process includes a monthly maximum of 25 working hours for international student staff. Schedules exceeding this limit require revision.
  
The original working schedule workbook is no longer used directly by GCL staff for routine operations.
  
This change centralizes schedule submission and review while eliminating the need for manual transfers of availability information into separate reservation records.
  
### 5.3 Work Report Management
  
Power Automate automatically generates work report records from approved schedules.
  
Relevant information, including scheduled working hours, is populated automatically. Students primarily need to enter activity descriptions and confirm their actual working times.
  
Main Staff review and approve or reject submitted reports through Power Apps.
  
Scheduled automation also supports reminders for missing activity descriptions and the generation of official work report documents from approved information.
  
The original work report Excel documents remain in use by other departments, including HR, and are populated through automated processing rather than manual GCL staff entry.
  
This arrangement reduces repetitive information entry by student staff and simplifies the review and document preparation processes handled by Main Staff.
  
### 5.4 Reservation Management
  
External visitors submit reservations through a dedicated website hosted on Vercel.
  
The portal transfers information through an HTTP endpoint to Power Automate, which processes and records the information in the operational data environment.
  
Main Staff manage requests through Power Apps, including:
  
- Approval and rejection.
- Student staff assignment and reassignment.
- Cancellation and rescheduling.
- Reservation status management.
  
Status changes trigger automated email notifications to external applicants.
  
This design removes the need for external visitors to directly edit internal reservation workbooks.
  
It also integrates the reservation process, from initial submission to internal review, assignment, and notification, within a centralized management environment.
  
### 5.5 Events and Staff Management
  
Main Staff can manage staff records and event information through the application.
  
Event management includes dates, times, locations, descriptions, status information, and associated media folders.
  
Student staff can view upcoming events and maintain their personal profile information.
  
This provides a common environment for accessing and maintaining staff and event-related information.
  
### 5.6 Multilingual Interface
  
The Power Apps interface uses Microsoft's translation service to localize the interface according to individual language settings.
  
This supports participation by both Japanese and international student staff through a shared application.
  
The quantitative impact of multilingual support on user satisfaction and usability has not yet been evaluated.
  
## 6. Implementation and Operational Results
  
The platform was progressively introduced from September 2026.
  
By December 2026, all eighteen GCL personnel, consisting of three Main Staff members and fifteen student staff members, were using it as their primary internal operational interface.
  
Implementation initially relied on practical use to help staff become familiar with the system.
  
Step-by-step PowerPoint operation guides for Main Staff and student staff have also been prepared and are currently awaiting approval.
  
Minor improvements to the presentation of student-facing information were implemented following feedback.
  
All three Main Staff members explicitly reported improvements in their work, particularly:
  
- Easier access to and presentation of information.
- Reduced manual information entry.
- More standardized official documentation.
- Faster administrative management.
  
### 6.1 Work Reports
  
The following operational observations were recorded after implementation:
  
Approximately fourteen reports per student per month.
Approximately 210 reports per month across fifteen students, calculated from the individual estimate.
Less than one minute for an individual daily report submission in observed usage.
Automatic population of relevant working-hour information.
  
These changes allow student staff to focus primarily on activity descriptions and confirmation of actual working hours rather than repeatedly entering basic information.
![alt text](image-2.png)
Figure 3. Automated working information and work report management.
  
### 6.2 Reservations
  
Approximately thirty reservations were recorded through the new system between September and November 2026.
  
Main Staff can review the entire reservation list, including assignments and statuses, in less than fifteen minutes.
  
External applicants also receive automated status update emails.
  
Compared with the previous shared Excel-based arrangement, reservation information, assignments, and status management can now be handled within an integrated system.
![alt text](image-4.png)
Figure 4. External reservation submission and internal management integration.
![alt text](image-5.png)
Figure 5. Main Staff reservation management interface in Power Apps.
  
### 6.3 Information Reliability
  
Since implementation, there have been no reported instances of:
  
- Data loss.
- Data restoration operations.
- Incorrectly formatted submissions.
- Unauthorized direct modifications to underlying operational data.
- System downtime.
  
Daily backup processes and additional SharePoint backup records are in place.
  
These findings represent operational observations. Formal independent uptime monitoring and historical incident comparisons have not been established.
  
Historical task-completion times were not systematically recorded, so a percentage reduction in administrative workload cannot currently be established.
  
Nevertheless, the automation of information transfers, basic data entry, and notifications has reduced the number of repetitive manual procedures required in daily operations.
  
## 7. Technical Sustainability and Documentation
  
Technical documentation has been organized in a public GitHub repository to support future maintenance and technical knowledge transfer.
  
Repository:
https://github.com/t48189588-del/gcl_personnel
  
The repository includes:
  
- Power Automate workflow documentation.
- Office Scripts and data structures.
- Operational process specifications.
- Bilingual animated workflow presentations.
- Environment setup and deployment instructions.
- An alternative Flutter implementation.
- Technical implementation and reproduction documentation.
  
The active production system remains dependent on Microsoft 365 services and associated licensing, together with the Vercel-hosted reservation portal.
  
A separate Flutter application has also been developed as an alternative implementation to provide greater flexibility in the event that the Microsoft ecosystem becomes unsuitable for future operational requirements.
  
This Flutter application is not used in daily GCL operations. Its purpose is alternative implementation and technical verification.
  
The documentation and source code are intended to help technical personnel other than the original developer understand the system architecture and processing logic, supporting future maintenance, technical knowledge transfer, and potential reconstruction or migration.
![alt text](image-7.png)
Figure 6. Technical documentation and system architecture materials.
![alt text](image-8.png)
Figure 7. Operational workflow visualization.
  
## 8. Future Development Opportunities
  
The standardized operational data environment provides opportunities for more systematic analysis of GCL activities.
  
Potential reporting and analysis areas include:
  
Scheduled versus actual working hours.
Student staff workload distribution.
Reservation volume and approval patterns.
Cancellation and rescheduling trends.
Event implementation and utilization.
Language support requirements.
  
For example, historical reservation information could support analysis of demand by time and location, helping Main Staff make more informed decisions regarding staff allocation.
  
Other potential developments include automated monthly report generation, interactive dashboards, and AI-assisted operational reporting.
  
The current platform provides the infrastructure for these developments, but a standardized KPI reporting framework and management dashboard have not yet been approved or adopted.
  
These remain proposals for future consideration in consultation with Main Staff.
  
Future development could also include more systematic methods of recording operational workloads and evaluating improvements, allowing subsequent reports to provide more objective measurements of administrative efficiency.
  
## 9. Conclusion
  
The GCL Operational Improvement and Digital Transformation Project established an integrated platform for managing working schedules, work reports, reservations, and event-related information.
  
By connecting Power Apps, Power Automate, Office Scripts, Excel Online, SharePoint Lists, and the external reservation portal, the project transformed several fragmented, manual administrative processes into a more integrated and standardized digital operating environment.
  
The platform is currently used by all eighteen GCL personnel and has received positive feedback from all three Main Staff members.
  
In particular, automating previously manual procedures such as information entry, transfers, verification, and notifications has reduced repetitive administrative work and established a more efficient environment for daily operations.
  
The project also established a foundation for future development through the recovery and standardization of historical operational information and the preparation of technical documentation.
  
Although systematic pre-implementation workload measurements were not available, making it impossible to quantify the overall reduction in administrative time, the operational changes demonstrate how repetitive manual procedures have been eliminated, automated, or simplified.
  
Looking ahead, continued development should focus on system maintenance, standardized reporting requirements, and the gradual introduction of analytical capabilities in consultation with Main Staff.
  
Overall, the project represents not only the introduction of a new digital system, but also a broader improvement in how GCL manages its daily operations and operational information.
  
Kelvin Kung<br>
Kyushu Institute of Technology – Iizuka Campus<br>
Reporting reference date: December 2026