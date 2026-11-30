# 🗺️ System Blueprint (Auto-Generated from Flutter Codebase)

This documentation maps out your structural layers directly from your local codebase configuration.

---

## 1. Modular Application Architecture Map
This layout visually separates your presentation layer from the core storage logic.
```mermaid
graph TD
    subgraph Flutter App [lib/]
        Root[lib/main.dart] --> Core[core/ common modules]
        Root --> Feat[features/ system components]
        Root --> Data[Data & Storage Isolation Layer]
        Data --> CloudSync[[SharePoint / API Gateway Connection]]
        Data --> ExcelEngine[Excel Storage Backup Engine]
    end
```

---
## Next month availability submission
Via power apps
```mermaid
flowchart TB
    A[Main staff send reminder message via teams]
    B[Students staff submit all availability ]
    A-->B-->C
```
## Reservation
Reservation website: https://gcl-personnel-kohl.vercel.app
```mermaid
flowchart TD
    A(["User submits reservation<br/>利用者が予約を申請"])
    B["Website Form<br/>ウェブサイトの申請フォーム<br/><br/>Desired Date & Time / 希望日時<br/>Nationality / 国籍<br/>Tasks Required / 希望する対応内容<br/>Maximum 30 minutes / 最大30分"]
    
    C["Main Staff receives request<br/>メインスタッフが申請を受信"]
    D["Review through Power Apps<br/>Power Appsで申請内容を確認"]
    
    E{"Approve?<br/>承認する？"}

    F["Reject Reservation<br/>予約を却下"]
    G(["End / 終了"])

    H["Approve Reservation<br/>予約を承認"]
    I["Email sent to User<br/>利用者に確認メールを送信"]
    J["Verbal staff notification to student staff<br/>スタッフへ口頭で通知"]
    K["Student Staff views approved reservation<br/>学生スタッフが承認済み予約を確認<br/>Personal Device / 個人端末"]

    L{"Scheduled Date & Time?<br/>予約日時になった？"}

    M["User meets Student Staff<br/>利用者と学生スタッフが面談"]

    N{"Meeting Method<br/>対応方法"}

    O["In Person / 対面"]
    P["Microsoft Teams / Teams"]

    Q["Reservation Completed<br/>予約対応終了"]

    R["Main Staff requests feedback<br/>メインスタッフがアンケートを依頼"]
    S["Custom Google Form<br/>Googleフォームで回答"]
    T(["Workflow Completed<br/>ワークフロー完了"])

    A --> B --> C --> D --> E
    E -->|No / いいえ| F --> G
    E -->|Yes / はい| H
    H --> I
    H --> J
    H --> K
    I --> L
    J --> L
    K --> L
    L --> M --> N
    N --> O --> Q
    N --> P --> Q
    Q --> R --> S --> T

    classDef user fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    classDef staff fill:#f3e8ff,stroke:#9333ea,color:#581c87
    classDef approved fill:#dcfce7,stroke:#16a34a,color:#14532d
    classDef rejected fill:#fee2e2,stroke:#dc2626,color:#7f1d1d
    classDef finish fill:#d1fae5,stroke:#059669,color:#064e3b

    class A,B,M,O,P user
    class C,D,E,J,R staff
    class H,I,K,L approved
    class F rejected
    class G,Q,S,T finish
```
## Working Schedule 
```mermaid
flowchart TD
    A(["Main Staff requests next month's availability<br/>メインスタッフが翌月の勤務可能日程を依頼"])
    B["Email / Microsoft Teams<br/>メール・Teams"]
    C["Student Staff submits availability via Power Apps<br/>学生スタッフがPower Appsで勤務可能日程を提出"]
    D["Current Month Excel Workbook<br/>当月のExcelブック<br/>Table: availabiliityschedules"]
    E["Main Staff reviews availability via Power Apps<br/>メインスタッフが勤務可能日程を確認"]
    F["Balance Japanese and International Staff workload<br/>日本人・留学生スタッフの勤務負荷を調整"]
    G{"International Staff<br/>25 hours/month or less?<br/>留学生スタッフは月25時間以内？"}
    H["Revise working schedule<br/>勤務スケジュールを再調整"]
    I["Save finalized schedule<br/>確定スケジュールを保存"]
    J["Current Month Excel Workbook<br/>当月のExcelブック<br/>Table: workingSchedule"]
    K["Teams notification<br/>Teamsで確定シフトを通知"]
    L["Student Staff views next month's schedule<br/>学生スタッフが翌月の勤務予定を確認"]
    M["Optional: Export to Personal Outlook<br/>任意：個人Outlookへエクスポート"]
    N(["Monthly Schedule Completed<br/>月間スケジュール確定"])

    A --> B --> C --> D --> E --> F --> G
    G -->|No / いいえ| H --> F
    G -->|Yes / はい| I --> J --> K --> L --> M --> N

    subgraph BG["BACKGROUND AUTOMATION / バックグラウンド自動処理"]
      O["Every weekday at 20:00<br/>毎週月〜金曜日 20:00"]
      P["Backup Today's Working Schedule<br/>当日の勤務スケジュールをバックアップ"]
      Q["GCL Data Excel Workbook<br/>GCLデータ・Excelブック"]
      R["SharePoint List<br/>SharePointリスト"]
      O --> P
      P --> Q
      P --> R
    end

    classDef staff fill:#f3e8ff,stroke:#9333ea,color:#581c87
    classDef app fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    classDef data fill:#fef3c7,stroke:#d97706,color:#78350f
    classDef approved fill:#dcfce7,stroke:#16a34a,color:#14532d
    classDef warning fill:#fee2e2,stroke:#dc2626,color:#7f1d1d
    classDef automated fill:#e2e8f0,stroke:#475569,color:#334155

    class A,B,E,F,K staff
    class C,L,M app
    class D,J,Q,R data
    class G,H warning
    class I,N approved
    class O,P automated
```

# Developer 
## Grouping working schedules
Data table: [Working Schedules](/documentation/data_tables.md#working-schedules)
```mermaid
flowchart TB
    A[Date filtering from Excel]
    B[Staff filtering]
    C[Status filtering]
    D[Extract start and endtime into single array]
    E[Get smallest start time and greatest endtime]
    F[Create new nows]
    G[Delete original rows]
    A-->B-->C-->D-->E-->F-->G
```
## Working report prefill
Data tables:
- [working schedules](./data_tables.md#working-schedules)
- [working reports](./data_tables.md#working-report)
- [reservations](./data_tables.md#reservations)
- [activities](./data_tables.md#activities)
```mermaid
flowchart TB
    A[Daily trigger from Mon-Fri at 20:00]
    subgraph Active_month
        direction TB
        a1[Read data from excel tables        

        - working schedules
        - acivities
        - reservations]
        b1[update excel table

        - reservation set status=完了
        ]
        c1[add new row
        
        - working reports: copy time and set status to pending]
        a1-->b1 & c1
    end
    subgraph Storage_Excel
        direction TB        
        a2[add new rows
        - working schedules 
        - reservations]
        b2[update row
        - activity set status=completed]
        a2
        b2
    end
    A-->a1-->a2 
    A-->b2
```

## passing information from excel to public website
Reservation website: https://gcl-personnel-kohl.vercel.app

Data tables:
- [reservation availability](./data_tables.md#reservation-availability)
- [working schedules](./data_tables.md#working-schedules)
- [reservations](./data_tables.md#reservations)



## Reservation Availability and Booking Workflow

The reservation process begins with a scheduled Power Automate flow that runs Monday through Friday at 19:00. The flow summarizes and compacts changes made to the daily staff schedules, then updates the Reservation Availability Table to keep the available time-slot data organized and ready for retrieval. When an external user accesses the Vercel website, Power Automate retrieves the reservation availability data, converts it into JSON, and sends it to Vercel. The website processes the received data and splits availability into bookable time blocks for the requested date and time, allowing the user to select a desired slot.

When the user submits a reservation, the reservation details are automatically saved to the Reservation Table, and the Reservation Availability Table is updated to remove the booked time slot from available inventory. This ensures that subsequent availability requests reflect the latest reservation data and reduces the risk of duplicate bookings. Developers should ensure that reservation records and availability updates remain consistent, particularly when multiple users attempt to reserve the same time slot concurrently.

```mermaid
flowchart TD
    A([Start])

    subgraph SCHEDULE["1. Scheduled Availability Update"]
        B["Power Automate runs<br/>Monday-Friday at 19:00"]
        C["Summarize and compact<br/>daily schedule changes"]
        D[("Reservation Availability Table")]
        B --> C --> D
    end

    subgraph ACCESS["2. User Access and Availability Retrieval"]
        E["External user accesses<br/>Vercel website"]
        F["Power Automate retrieves<br/>availability data"]
        G["Convert data to JSON<br/>and send to Vercel"]
        H["Vercel receives JSON"]
        I["Split availability into<br/>bookable time blocks for<br/>the selected date and time"]
        J["Display available slots"]
        K["User selects a slot<br/>and submits reservation"]

        E --> F --> G --> H --> I --> J --> K
        D --> F
    end

    subgraph SUBMISSION["3. Reservation Submission"]
        L[("Reservation Table")]
        M["Automatically save<br/>reservation details"]
        N["Update Reservation<br/>Availability Table"]
        O["Remove booked slot<br/>from available inventory"]
        P([Ready for main staff revision])

        K --> M --> L -->P
        M --> N --> D
        N --> O 
    end

    A --> B
```
