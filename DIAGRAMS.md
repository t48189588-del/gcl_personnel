# GCL Personnel Workflows & Architecture Diagrams

This document outlines the system architecture and key operational workflows for the `gcl_personnel` project, rendered in Mermaid.

## 1. General System Architecture & Data Flow
```mermaid
graph TD
    subgraph Flutter App [lib/]
        Root[lib/main.dart] --> Core[core/ common modules]
        Root --> Feat[features/ system components]
        Root --> Data[Data & Storage Isolation Layer]
        Data --> CloudSync[[SharePoint / Vercel API Gateway]]
        Data --> ExcelEngine[Excel Storage Backup Engine]
    end
```

## 2. Monthly Working Schedule & Availability Workflow
```mermaid
flowchart TD
    A([Main Staff requests availability]) --> B[Email / Microsoft Teams]
    B --> C[Student Staff submits via Power Apps]
    C --> D[(Excel Workbook: availabiliityschedules)]
    D --> E[Main Staff reviews availability]
    E --> F[Balance Staff workload]
    F --> G{International staff <= 25 hrs?}
    G -->|No| H[Revise schedule] --> F
    G -->|Yes| I[Save finalized schedule]
    I --> J[(Excel Workbook: workingSchedule)]
    J --> K[Teams notification]
    K --> L[Student Staff views schedule]
    L --> M[Optional: Export to Outlook]
    M --> N([Monthly Schedule Completed])
```

## 3. Reservation & Booking Workflow
```mermaid
flowchart TD
    A([User submits reservation]) --> B[Website Form: Date, Country, Task]
    B --> C[Main Staff receives request]
    D[Power Apps Review] --> E{Approve?}
    C --> D
    E -->|No| F[Reject Reservation] --> G([End])
    E -->|Yes| H[Approve Reservation]
    H --> I[Email confirmation sent to User]
    H --> J[Verbal staff notification]
    H --> K[Student staff views approved slot]
    I --> L{Scheduled time arrives?}
    J --> L
    K --> L
    L --> M[Meeting: In-Person or Teams]
    M --> N[Reservation Completed]
    N --> O[Main Staff requests feedback]
    O --> P[Google Form questionnaire] --> Q([Workflow Completed])
```

## 4. Automated Daily Background Sync (20:00)
```mermaid
flowchart TD
    A([Daily Trigger: Mon-Fri at 20:00]) --> B[Read Excel Tables: schedules, activities, reservations]
    B --> C[Update Reservation Status to Completed]
    B --> D[Add New Row to Working Reports - Status: Pending]
    A --> E[Backup Today Schedule to GCL Data Excel]
    E --> F[Sync / Push to SharePoint List]
```
