# Global Communication Lounge User Interface

A single screen web app for managing all Global Communication Lounge (GCL) staff and processes 


- Instragram: https://www.instagram.com/gclkyutech/  
- Line ID: kyutechgcl  
- Email: gcl@lai.kyutech.ac.jp  
- Youtube: https://www.youtube.com/channel/UCXeW6dvL52EJgPPNJMlVt0A  
- Moodle reservation: https://horyu.el.kyutech.ac.jp/course/view.php?id=767 
- Teams group
- Website (hosted in google sites): https://sites.google.com/view/gclkyutech/about-us  [soon to be deprecated]

## Wanna test?
### Public website Power apps

### Public website (testing purposes only) Flutter
Main page: https://t48189588-del.github.io/gcl_personnel/
<br>
Reservation: https://t48189588-del.github.io/gcl_personnel/reservation/
<br>
Documentation (animated): https://t48189588-del.github.io/gcl_personnel/documentation/
> [!Note]
> The website are for testing purposes only. The information presented is presented only as an auxiliary for testing and interactivity, submission is not enabled either.

### Code
Ensure that Docker is properly installed locally. Otherwise check: [instructions for installing Docker](https://docs.docker.com/engine/install/)
| Where                                | File                                                                                                                                                                                                                                    | command                                                                             |
| ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| GitHub Codespace<br> (cloud testing) | [![Open in GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://github.com/codespaces/new?hide_repo_select=true&ref=main&repo=t48189588-del/gcl_personnel)                                                              | testing<br>`flutter run -d web-server --web-port=8080 --web-hostname=0.0.0.0`       |
| Mac & linux<br>(local testing)       | 1. **Download** and extract this repository ZIP folder to your desktop. <br>2. **Execute** `./setup.sh` via your terminal<br>3. Type `y` and user password to approve when prompted, then sit back while the setup launches the system. |
| Windows<br>(local testing)           | 1. **Download** and extract this repository ZIP folder to your desktop.<br>2. **Double-Click**: `setup.bat`<br>3. Type `y` to approve when prompted, then sit back while the setup launches the system.                                 |
| All devices                          |                                                                                                                                                                                                                                         | In order to convert the changes to a web app <br>[Convert to website](./publish.sh) |


> [!Note]
> If you wish to remove the system from your computer, simply drag the main `gcl_personnel` directory folder into your **Trash / Recycle Bin** and empty it. Because all caches and engines are stored directly inside this folder, 100% of all dependencies are wiped instantly from your computer without leaving single file fragments behind.

Currently all information is hosted in excel files in teams groups
## Project Tree
- [documentation](./documentation/): To find all the codes and logs related to the general GCL project
- [web reservation for external users](./sharepoint_reservation_app/): the template to for building the external reservation website
- [realTime availability for 65in-TV](./realTime_what_are_we_doing_app/): Stll in development!

## 2027 projects 

|Category|Proposal 01 — Operational Analytics|Proposal 02 — Smart Information Display|Proposal 03 — Digital Twin|
|---|---|---|---|
|Full title|GCL Operational Analytics & Automated Reporting System|GCL Smart Information Display & Availability Platform|GCL Digital Twin & Spatial Reconstruction|
|Difficulty|Medium|Medium|High–Very High|
|Estimated timeline|5–10 weeks|4–8 weeks|8–16 weeks (initial prototype)|
|Main objective|Automate departmental statistics and six-month reporting.|Transform the 65-inch TV into a dynamic information and availability display.|Create a realistic, measurable 3D representation of the GCL interior.|
|Description|Develop an analytics platform that collects existing operational records and generates departmental statistics, visual dashboards, historical comparisons, and downloadable reports. Cover activities, reservations, visitors, staffing, and facility usage.|Develop an internet-accessible web application that automatically displays GCL information, available staff, facilities, equipment, resources, and upcoming activities. Replace the existing manually updated image slideshow with a live information interface.|Reconstruct the GCL interior using 3D Gaussian Splatting and complementary geometric modeling. Enable remote exploration, spatial measurement, furniture identification, and future integration with 3D software for planning and simulation.|
|Existing resources|Power Platform, Excel, SharePoint, Vercel, working reports, schedules, reservations, and activity records.|Vercel, Power Platform, existing schedules, reservation records, activity records, and 65-inch TV.|Vercel for hosting; existing GCL floor plans or facility documentation, if available.|
|Recommended tools|Power BI, Python/Pandas, Chart.js or Recharts.|React / Next.js, REST API, HTML/CSS, SSE or WebSockets, optional mini-PC for TV kiosk operation.|Nerfstudio, COLMAP, Blender, LiDAR scanning, Three.js / WebGL, point-cloud and mesh processing tools.|
|Expected deliverables|Operational dashboard, six-month automated report generator, historical statistics, PDF/Excel exports, data archive.|Public-facing digital signage website, live availability dashboard, automatic data updates, TV kiosk configuration.|Photorealistic Gaussian Splat, geometrically useful 3D model, measurement validation, interactive web viewer, exportable 3D assets.|
|Success indicators|Six-month reports generated automatically; statistical results verified against source records.|TV displays current approved information without manually replacing slideshow images.|Complete interactive reconstruction with validated dimensions and exportable geometry.|
|Additional resources to request|Historical departmental reports, data access permissions, reporting templates, KPI definitions, supervisor approval.|TV model specifications, reliable internet, browser or mini-PC, public information permissions, staff availability update procedure.|LiDAR-capable device, camera, GPU workstation, laser distance meter, storage, access to GCL outside operating hours.|
|Priority|1 — Immediate|2 — Immediate|3 — Experimental / Long-term|
|Long-term potential|Departmental performance monitoring and evidence-based decision-making.|Centralized public communication and improved visitor experience.|University-wide facility visualization, renovation planning, spatial simulations, and digital facility management.|
|AI collaboration prompt|[See Prompt](#ai-prompt-for-dashboard).|[See Prompt](./realTime_what_are_we_doing_app/readme.md#ai-prompt).|[See Prompt](./3d_modeling/readme.md#version-1).|


## General information
- profiles
    - Main staff
    - Student assistants
        - Japanese staff
        - International staff
    - visitors
- processes
    - Working
        - schedules
        - reports
    - activities
        - events
        - meetings
    - reservations
## Tasks
- [ ] admin information
  - [x] seniour staff (3 people)
    - [ ] Hatsuda Hisanori
    - [ ] Shiraishi Shinyav
    - [ ] Kiruma Tomoko
  - [x] student staff (~25 people)
    - [ ] admin / owner
    - [ ] users
  - [x] GCL hour schedule
    - Working hours: 11:30-14:00; 16:00-19:00 allow to be modified by personel
    - [x] export (auto generated)
      - [x] Excel 
      - [x] generate PDF naming=japanese year.month_GCL_Schedule.pdf
  - [x] Staff information
  - [x] holidays input (to pull from internet yearly and ask for user confirmation)v
  - [x] platform management logging
    - [x] instagram
    - [ ] website
    - [x] Twitter
    - [ ] Line
    - [ ] Email
    - [x] Youtube
    - [ ] Moodle
- [ ] scheduling platform
  - [x] ~~date and time handler (within GCL hour schedule limit, holidays and events)~~
  - [x] ~~type of availability~~
    - [x] in person
    - [x] online only
  - [x] attendance confirmation 
  - [x] working report (only activated AFTER the shift)
    - [x] confirm time (start time - finish time)
    - [x] number of hours (floating data type)
    - [x] what did you do?
    - [ ] when exporting 
      - [ ] header
        - [x] name
        - [x] affiliation
      - [x] 1 book per year
      - [x] 1 month per tab
      - [x] 1 day per row
- [ ] Event handler
  - [x] event proposal: is it limited to GCL working schedule?
  - [x] before event
    - [x] start date and time
    - [ ] end date and time
    - [x] title
    - [x] location
    - [ ] type of event
  - [ ] post event
    - [ ] inmediately after event
      - [ ] customer satisfaction questionare
    - [ ] post event
      - [ ] photos
      - [ ] summary 
      - [ ] SNS publication
- [x] Meeting reservation forms (for external people of GCL)
  - [x] date and time (30 minute limit per session) based on approved schedule
  - [x] japanese compatibility
  - [ ] forms
    - [x] place
      - [ ] online
      - [ ] in person
    - [x] department
    - [x] grade
    - [x] name
      - [ ] organizer
      - [ ] participant
    - [x] purpose
      - [x] assignment
      - [x] conversation
      - [x] Presentation practice
    - [x] purpose language
        - [x] English
        - [x] Japanese
    - [ ] export
      - [ ] create menu and log to register previously exported information
      - [ ] Excel (1 tab per month - 1 book per year)
## capabilities
- photos & video submission
  - events
  - profile 
- [x] email and calendar integration (google and outlook)
- export logging
  - events
  - attendance
  - meeting agenda
- [x] Login capability
  - cojoin with office 365 (kyutech credentials) 
- Multi-language support (integrate with translation API and cache saving)
  - [x] English
  - [x] Japanese
  - Chinese
- dashboard visualization
  - public information from the SNS 
    - instagram: views, followers, likes?
    - youtube: subscriber, video views
- hability to configure - generate content to all platforms from dashboard
- local storage?
- sharepoint storage in teams
- automatic backup generation 
  - [x] locally 
  - online
- power automate integration
  - [x] sharepoing -> flutter
  - [x] flutter -> sharepoint
  - [x] excel backup
  - [ ] SQLite3 backup

## Pendings
- [ ] make short format videos for each stage (both student and seniors taff)
- [x] Working reports (information and standards)
- [ ] Meeting Agenda & Minutes
- [ ] SNS scrapper (only public information)
- [ ] Media generator - integration with LLM
- [ ] user uploading media
  - [ ] image
  - [ ] video
  - [ ] audio
- [ ] saving settings and data
  - [ ] locally
  - [ ] sharepoint
  - [ ] syncing between sources
- [ ] Data collecting
  - [ ] staff web information
  - [ ] event information
  - [x] staff schedule information 
  - [ ] fix information formatting for online/local storage and dashboard reading or excel pivoting
- [ ] People counter (to be defined)
  - [ ] GCL staff
  - [ ] non staff (public?)
  - [ ] frequency count?
- [ ] montly? check teams members - share/delete access to power apps
- [ ] for testing purposes, add fake data and/or allow user to insert their own .env API keys (using UI)

### issues to be fixed!!
1. meetings hours are not being correctly processed by the system 

in the student block, block ONLY the meeting hours block

for students staff
in the schedule view, show also de the details of approved external meeting request.

in the event proposal tab, add a log of previosly proposed events (show if they are approved, pending or rejected)

commander view-senior staff
approve windows - next month availability 
1. add a new layout option for day presentation.
   1. When multiple staff has submitted availability for the same time block change layout to each day show the time block grid, inside each block show the proposed schedule for the respective studnet staff with an approve or reject option

fix to optimize view in web browser mobile format
add graphings for the senior dashboard reports
1. historgram chart showing the total approved hours worked per time block
2. based on all the staff languages proficiency, a bar grpahs showing the amount of speakers per language 
3. a line chart per staff member, showing the accumulative worked hours per day
4. based on the staff academic status (master, bacherlor, phd, reseatch) show a column bar graphs showing the number of staff per academic status

to try 
only apply to approved student staff schedule

# System architecture
> [!Note]
> Convert to flowchart diagram presentation
```mermaid
graph TB
    %% Core Architecture with Bidirectional Flows
    UI <--> Backbone
    Backbone <--> Data

    %% Subgraphs acting as the "Boxes" containing the possibilities
    subgraph UI [User Interface]
        direction LR
        UI_PA[Power Apps]
        UI_FL[Flutter]
    end

    subgraph Backbone [Backbone]
        direction LR
        BB_PA[Power Automate]
        BB_PY[Python]
    end

    subgraph Data [Data]
        direction LR
        D_EX[Excel]
        D_SP[SharePoint List]
        D_SQ[SQLite3]
    end

       %% Styling
    style UI fill:#f9f9f9,stroke:#283747,stroke-width:2px,color:#283747,font-weight:bold
    style Backbone fill:#f9f9f9,stroke:#283747,stroke-width:2px,color:#283747,font-weight:bold
    style Data fill:#f9f9f9,stroke:#283747,stroke-width:2px,color:#283747,font-weight:bold
```

## Data
- Sharepoint list
- Excel tables (saved in teams group)
- SQlite

Currently "human-readable but not machine-readable"

## User interface (UI)
- Power apps
- Flutter (hosted in github pages)

## backbone 
- power automate 
- python? (webscrapping)
- google apps script (backup)?

## Pending features to add

enable a tab if multiple working reports are pending (>3), display all missing in table layout, each day per row 

for senior staff, allow export per group/all junior staff (multiple excel books 1 per staff member)

Social media stats must be able to be shown in japanese

senior metrics
add "finish employment" button for ever row 

add event proposals tab
After the initial event proposal is approved, the proposer shall be able to add:
  - event date & time
  - event summary 
  - event photos for SNS publication

# Logs
See [logs](/documentation/logs.md)

## Tangent/psicological questions
1. What's the inconvenience?
2. What's the experience?
3. What is the highest priority per profile?
 - student: max amount of payment
 - main staff: faster organization
 - visitor: easy of understanding and update


# Common problems
## Variables names
use **ONLY** english variable in excel and sharepoint. When using power automate calling japanese characters becomes not human readable.
| Variable name <br> (Sharepoint, excel column) | Power automate field name              |
| --------------------------------------------- | -------------------------------------- |
| スタッフ                                      | OData__x30b9__x30bf__x30c3__x30d5_     |
| 氏名                                          | OData__x540d__x524d_                   |
| 名前                                          | OData__x540d__x524d_                   |
| メール                                        | OData__x30e1__x30fc__x30eb_            |
| 国                                            | OData__x56fd_                          |
| 母語                                          | OData__x6bcd__x8a9e_                   |
| 他の言語                                      | OData__x4ed6__x306e__x8a00__x8a9e_     |
| プロフィール                                  | OData__x30d7__x30ed__x30d5__x30a3__x30 |
| 私について                                    | OData__x79c1__x306b__x3064__x3044__x30 |
| キャンパス                                    | OData__x30ad__x30e3__x30f3__x30d1__x30 |

## Power automate & Flutter communication
the JSON fields must be **EXACTLY equal** (name and data type)
Power automate expects to receive
```
{
    "type": "object",
    "properties": {
        "start": {
            "type": "string"
        },
        "end": {
            "type": "string"
        },
        "name": {
            "type": "string"
        },
        "email": {
            "type": "string"
        },
        "department": {
            "type": "string"
        },
        "grade": {
            "type": "string"
        },
        "location": {
            "type": "string"
        },
        "purpose": {
            "type": "string"
        },
        "targetLanguage": {
            "type": [
                "string"
            ]
        },
        "staffPreference": {
            "type": "string"
        },
        "nativeLanguage": {
            "type": "string"
        }
    }
}
```
Good example
```
start: 2026-08-03T13:30:00.000
end: 2026-08-03T14:00:00.000
name: test
email: kung@mail.kyutech.jp
department: test2
grade: B2
location: GCL Lounge
purpose: Conversation
targetLanguage:英語 - en
staffPreference: anyone
nativeLanguage: en-US
```
Bad Example

```start: 2026-08-03T13:30:00.000
end: 2026-08-03T14:00:00.000
name: test
email: kung@mail.kyutech.jp
department: test2
grade: B2
location: GCL Lounge
purpose: Conversation
targetLanguage: null
staffPreference: anyone
nativeLanguage: en-US
```

Explanation: The variable *targetLanguage* only expects to receives a string, but if a null value is send, the flow crashes with responde Bad request (from power automate) and ERROR SYNCING TO POWER AUTOMATE: Exception: Server returned status code 400 (from flutter)

## Power apps
### data Power apps -> Excel table
when using updates functions (that write information from power apps to excel data) like:
- patch
- updateIf

this functions will return `Network error when using Patch function: The specified record was not found.` if the power apps Id column is blank

Even if the column is not used/called by the user.

# Additional prompt for improving functionality
```
{
  "conversation_session": {
    "topic": "Microsoft Power Platform Architecture, Optimization, and Data Flow",
    "date": "2026-09-28",
    "system_overview": {
      "front_end": "Power Apps (Internal users: ~20) & Flutter Website + Power Automate (External users: ~10,000)",
      "staging_storage": "Active Month Data Book & GCL Data Book (Excel via OneDrive)",
      "historical_storage": "SharePoint Lists (Active/Operational) & Future PostgreSQL/Access (Historical View-Only)",
      "key_challenges": ["Multilanguage performance", "Excel vs. Power Apps data type mismatches", "Office Script persistence", "Data cleaning, deduplication, and archival workflows"]
    },
    "messages": [
      {
        "role": "user",
        "content": "this is an exploratory Q&A session, no code or file generation \n\nbase information\n1. Using microsoft power platform (automate, apps, bi) and services (onedrive, sharepoint lists, excel files)\n2. a single application for ALL user to access, see, edit and submit data in an easy way. Apps is incharge of collecting and sending information. All other data processes (data grouping, data cleaning, data duplication and backup) are to be processed in the background (either by excel, sharepoint or power apps) \n3. Power apps MUST support multilanguage for anyone in any language to understand. \ntoday im looking for optimization processes and setting the correct functions to be done by each tool.\n\nask any other additional question to understand the base system, then ill begin asking the doubts I have in order to learn and possible implement"
      },
      {
        "role": "assistant",
        "content": "Hello! This sounds like a robust and practical architecture... [Clarifying questions regarding user scale, data storage backend, and multilanguage strategy]"
      },
      {
        "role": "user",
        "content": "1. dept users... 20 people. external users... 10,000 people (at most 5 simultaneous requests)\n2. I plan to use excel for drafting information, once officially approved transfer to sharepoint... eventually integrate database for historical data.\n3. static UI labels, currently microsoft translate function is being implemented... taking 10-30 seconds, want smooth experience and localized meaning."
      },
      {
        "role": "assistant",
        "content": "Recommended tool responsibilities table and initial optimization tips (moving away from dynamic translation to static localization tables/collections, Excel concurrency precautions)."
      },
      {
        "role": "user",
        "content": "Issues to fix:\n1. Duplicate/error data cleaning & email notification (When should it be done?)\n2. Excel vs Power Apps data type mismatch (dates/times) and establishing a clear data manipulation scheme.\n3. Excel-to-SharePoint backup/archival schedule for active daily edited tables."
      },
      {
        "role": "assistant",
        "content": "Addressed the three issues: split validation into real-time basic checks and background deep logic/deduplication; use ISO 8601 text formatting in Power Automate as a shield; implement rolling window archival schedules (daily reports, weekly schedules, nightly reservations)."
      },
      {
        "role": "user",
        "content": "what other recommendation can you make on this fronts? optimizations, proper data clenaning, savings, backups, formats...."
      },
      {
        "role": "assistant",
        "content": "Provided advanced recommendations: Quarantine Table pattern, Composite Hash Keys, Power Automate Parsing Shield, Excel Table formatting, Rolling Window Excel strategy, OneDrive backups, and API/Delegation conservation."
      },
      {
        "role": "user",
        "content": "Described data scheme (Active Month Book, GCL Book, SharePoint list). Noted specific draft tables (`reservationavailability`, `workingavailaibility`) suffering from Patch type mismatches. Asked if Power Automate can pass clean array to Excel for Office Scripts."
      },
      {
        "role": "assistant",
        "content": "Confirmed Office Scripts + Power Automate is the gold standard for bulk insertion and type enforcement, completely bypassing fragile direct Patch operations."
      },
      {
        "role": "user",
        "content": "Follow-up issues:\n1. 'Office script not found' error on new books and how to prevent it.\n2. Should approvals/rejections use Patch or Power Automate?\n3. How Option A sync pattern checks for duplicates before writing to Excel."
      },
      {
        "role": "assistant",
        "content": "Provided solutions: Master Template method with pre-embedded scripts and folder permission lockdowns, routing approvals through Power Automate for business logic/notifications, and building a List rows + Filter array duplication gate in Power Automate prior to script execution."
      }
    ]
  }
}
```

## Ai prompt for dashboard 
```
Act as a senior software architect and business intelligence developer.

Help me build an Operational Analytics & Automated Reporting System for the Global Communication Lounge (GCL) at Kyushu Institute of Technology, Japan.

BACKGROUND: GCL currently uses:

- Microsoft Power Platform for operational management.
- Excel for daily data backups.
- SharePoint for monthly backups.
- Vercel-hosted web applications.

Existing operational records include:

- Working schedules.
- Staff working reports.
- Facility and room reservations.
- Departmental activities and events.
- Staff and student assistant operations.

The department must submit statistical reports every six months.

MAIN OBJECTIVE: Automate the collection and analysis of operational data, generate dashboards, calculate departmental statistics, compare historical reporting periods, and export reports to PDF and Excel.

EXPECTED FEATURES:

1. Overall departmental activity dashboard.
2. Activity statistics, event categories, and participation.
3. Reservation statistics, including approved, rejected, and cancelled reservations.
4. Visitor and facility usage statistics.
5. Staff and student assistant working statistics.
6. Historical comparisons between reporting periods.
7. Automated six-month report generation.
8. PDF and Excel exports.
9. Historical data archiving.
10. Data validation and duplicate detection.

TECHNICAL CONSTRAINTS: Prioritize reuse of the existing Power Platform, Excel, SharePoint, and Vercel infrastructure.

Evaluate Power BI, Python/Pandas, Chart.js, and Recharts where appropriate.

Do not assume all required data is already available. Identify missing fields and recommend the minimum necessary changes to existing data collection.

EXPECTED OUTPUT:

- System architecture.
- Database and data structures.
- Recommended KPIs.
- Integration strategy.
- Dashboard design.
- Six-month report structure.
- Security and backup strategy.
- Development roadmap and testing procedures.

Help implement the project incrementally. Prioritize maintainability, low operational costs, and usability by non-technical GCL staff.
```