# Power automate flows

This documents will document all the workflows currenly working for the GCL power apps

>[!Important]
>After 2 month testing, unfortunately passing data from power apps >> excel is unrealiable, data format is inconsistent

>[!Caution]
>fields for the formulas depend on the JSON and data structure related to your programming.

>[!Note]
>All formulas with `@` at the beggining, are to be plase in power automate expresion 
## Flows
- fillWorkReports (power apps trigger)
- grouing Schedules (recurrence trigger)
- fillingWorkingReport (power apps trigger)
- officialSchedules (power apps trigger)
- working report_prefill (recurrence trigger)
- add_availability_schedule (power apps trigger )
- flutter --> sharpoint (http trigger)
- sharepoint --> flutter (http trigger)
- deleteStaff (power apps trigger)
- removeRow (power apps trigger)
- calendar ICS generator (power apps trigger)
- monthly_backup (recurrence trigger)


## Add availability schedule
This is the script for passing data from power apps to excel


## Working report prefill
Runs Mon, Tue, Wed, Thu, Fri at 20:00 
tables information
- [working schedules](./data_tables.md#working-schedules)
- [working reports](./data_tables.md#working-report)

```mermaid
flowchart TD
    subgraph Apply_to_each
        direction TB        
        a1[Action: Set variable]-->b1[Action: Update a row
        
        status: completed]
    end
    subgraph Apply_to_each2
        direction TB        
        a2["Action: Update row
        
        startHour: @{formatDateTime(items('Apply_to_each_4')?['startDateTime'],'HH:mm')}
        
        <br>endHour: @{formatDateTime(items('Apply_to_each_4')?['endDateTime'],'HH:mm')}"] 
    end
    subgraph Apply_to_each3
        direction TB
            a3 --> b3
            a3["Action: Update row<br>status: 完了"]
            b3["add row into a table<br>
            date: @{formatDateTime(outputs('Update_a_row')?['body/startTime'],'yyyy-MM-dd')}<br>
            startTime: @{formatDateTime(outputs('Update_a_row')?['body/startTime'],'HH:mm')} <br>
            endTime: @{formatDateTime(outputs('Update_a_row')?['body/endTime'],'HH:mm')}"]
    end
    subgraph Apply_to_each4
        direction TB        
        a4["Action: Filter Array"]-->b4
        b4["Action: Parse JSON
        
        コンテンツ: @{body('Filter_array_2')}"]-->Apply_to_each5
        Apply_to_each5-->c4
        c4["Add a row into a table
        <br>description: @{variables('today_activities')}and @{variables('message')}
        <Br>status:まだ提出されていません"]-->e4["Action: Set variable<br>*値:@{null}"]
    subgraph Apply_to_each5
        direction TB        
        a5["Action: Append to string variable
        
        startHour: @{formatDateTime(items('Apply_to_each_4')?['startDateTime'],'HH:mm')}
        
        <br>*値:@{items('Apply_to_each')['purpose']} with @{items('Apply_to_each')['name']}"] 
    end
    end
    A[Trigger: Recurrence
    
    間隔: 1
    頻度:週
    タイム ゾーン: UTC+09:00 大阪、札幌、東京
    設定曜日: 
    設定時刻 時間: 20] --> B
    B[Action: Current Time]-->C
    C[Action: Convert time zone]-->D
    D[Action: List rows present in a table
    
    フィルター クエリ: date 
    DateTime 形式: ISO 8601]-->Apply_to_each
    Apply_to_each-->E[Action: List rows present in a table

    フィルター クエリ: date] 
    Apply_to_each-->Apply_to_each2

    E -->F["Action: Filter Array 
    
    差出人: @outputs('working_schedules')?['body/value']
    <br>@not(equals(item()?['status'], 'available'))"]
    E -->Apply_to_each3
    F-->Apply_to_each4

    click A href "https://learn.microsoft.com/ja-jp/power-automate/run-scheduled-tasks?tabs=using-copilot" "Trigger information"
    click C href "https://learn.microsoft.com/ja-jp/power-automate/convert-time-zone" "Converting time zone from UTC to Tokyo time"
    click D href "https://learn.microsoft.com/ja-jp/connectors/excelonlinebusiness/#list-rows-present-in-a-table" "Reading working schedule"
    click b1 href "https://learn.microsoft.com/ja-jp/connectors/excelonlinebusiness/#update-a-row" "Reading working schedule"
```
## grouping working schedules
### option 1
```mermaid
flowchart TD

    Trigger["
        <b style='margin:0;'>⚡ Trigger</b>
        <hr style='margin: 4px 0 6px 0;'/>
        <table style='margin: 0; border-collapse: collapse; width: 100%;'>
          <tr>
            <td align='left' style='padding: 2px 6px;'><b>Field</b></td>
            <td align='left' style='padding: 2px 6px;'><b>Type</b></td>
          </tr>
          <tr>
            <td align='left' style='padding: 2px 6px; border-top: 1px solid #ddd;'>name</td>
            <td style='padding: 2px 6px; border-top: 1px solid #ddd;'><code>string</code></td>
          </tr>
          <tr>
            <td align='left' style='padding: 2px 6px; border-top: 1px solid #ddd;'>custNumber</td>
            <td style='padding: 2px 6px; border-top: 1px solid #ddd;'><code>string</code></td>
          </tr>
          <tr>
            <td align='left' style='padding: 2px 6px; border-top: 1px solid #ddd;'>sector</td>
            <td style='padding: 2px 6px; border-top: 1px solid #ddd;'><code>string</code></td>
          </tr>
        </table>
    "]:::actionNode

    Action_1["
        <b style='margin:0;'>📋 Action_1</b>
        <hr style='margin: 4px 0 6px 0;'/>
        <table style='margin: 0; border-collapse: collapse; width: 100%;'>
          <tr>
            <td align='left' style='padding: 2px 6px;'><b>Field</b></td>
            <td align='left' style='padding: 2px 6px;'><b>Type</b></td>
          </tr>
          <tr>
            <td align='left' style='padding: 2px 6px; border-top: 1px solid #ddd;'>orderNumber</td>
            <td style='padding: 2px 6px; border-top: 1px solid #ddd;'><code>int</code></td>
          </tr>
          <tr>
            <td align='left' style='padding: 2px 6px; border-top: 1px solid #ddd;'>deliveryAddress</td>
            <td style='padding: 2px 6px; border-top: 1px solid #ddd;'><code>string</code></td>
          </tr>
        </table>
    "]:::actionNode

    LINE_ITEM["
        <b style='margin:0;'>📦 LINE-ITEM</b>
        <hr style='margin: 4px 0 6px 0;'/>
        <table style='margin: 0; border-collapse: collapse; width: 100%;'>
          <tr>
            <td align='left' style='padding: 2px 6px;'><b>Field</b></td>
            <td align='left' style='padding: 2px 6px;'><b>Type</b></td>
          </tr>
          <tr>
            <td align='left' style='padding: 2px 6px; border-top: 1px solid #ddd;'>productCode</td>
            <td style='padding: 2px 6px; border-top: 1px solid #ddd;'><code>string</code></td>
          </tr>
          <tr>
            <td align='left' style='padding: 2px 6px; border-top: 1px solid #ddd;'>quantity</td>
            <td style='padding: 2px 6px; border-top: 1px solid #ddd;'><code>int</code></td>
          </tr>
          <tr>
            <td align='left' style='padding: 2px 6px; border-top: 1px solid #ddd;'>pricePerUnit</td>
            <td style='padding: 2px 6px; border-top: 1px solid #ddd;'><code>float</code></td>
          </tr>
        </table>
    "]:::actionNode

    Trigger -- "places" --> Action_1
    Action_1 -- "contains" --> LINE_ITEM
```
### option 2
```mermaid
erDiagram
    Trigger ||--o{ Action_1 : places
    Trigger {
        string name
        string custNumber
        string sector
    }
    Action_1 ||--|{ LINE-ITEM : contains
    Action_1 {
        int orderNumber
        string deliveryAddress
    }
    LINE-ITEM {
        string productCode
        int quantity
        float pricePerUnit
    }

```

## Excel --> flutter
```mermaid
graph TD
    classDef trigger fill:#ffccd5,stroke:#333,stroke-width:2px,color:#333;
    classDef action fill:#d0ebff,stroke:#333,stroke-width:1px,color:#333;
    classDef response fill:#d3f9d8,stroke:#333,stroke-width:2px,color:#333;

    S1["1. When an HTTP request is received<br/>🌐 Trigger by Anyone"]:::trigger
    S2["2. Get current time<br/>⏱️ Capture UTC Timestamp"]:::action
    S3["3. Convert time zone<br/>🌍 UTC to UTC+9 Tokyo"]:::action
    S4["4. List rows present in a table<br/>📊 SharePoint Excel (status eq 'approved')"]:::action
    S5["5. Select<br/>🔄 Map to Custom JSON"]:::action
    S6["6. Response<br/>📤 HTTP 200 with JSON Body"]:::response

    S1 --> S2 --> S3 --> S4 --> S5 --> S6
```
Here is the best of both worlds: a clear **Mermaid Flowchart** at the top to give you the exact visual sequence of the actions, followed by a **Reference Table** below it.

Each box in the diagram corresponds directly to a numbered row in the table, allowing you to see the big-picture workflow while keeping all the copy-and-paste details right at your fingertips.

---

### Part 1: Visual Action Sequence Diagram

```mermaid
graph TD
    classDef trigger fill:#ffccd5,stroke:#333,stroke-width:2px,color:#333;
    classDef action fill:#d0ebff,stroke:#333,stroke-width:1px,color:#333;
    classDef response fill:#d3f9d8,stroke:#333,stroke-width:2px,color:#333;

    S1["1. When an HTTP request is received<br/>🌐 Trigger by Anyone"]:::trigger
    S2["2. Get current time<br/>⏱️ Capture UTC Timestamp"]:::action
    S3["3. Convert time zone<br/>🌍 UTC to UTC+9 Tokyo"]:::action
    S4["4. List rows present in a table<br/>📊 SharePoint Excel (status eq 'approved')"]:::action
    S5["5. Select<br/>🔄 Map to Custom JSON"]:::action
    S6["6. Response<br/>📤 HTTP 200 with JSON Body"]:::response

    S1 --> S2 --> S3 --> S4 --> S5 --> S6

```

---

### Part 2: Configuration & Copy-Paste Reference Table

| Step # & Action Name | Field / Property | Content / Value to Input (Click to Copy) |
| --- | --- | --- |
| **1. Trigger**<br><br>`When an HTTP request is received` | **Who Can Trigger** | `Anyone` |
|  | **HTTP POST URL** | *Auto-generated after first save* |
|  | **JSON Schema** | `json<br>{<br>  "type": "object",<br>  "properties": {<br>    "exampleField": { "type": "string" }<br>  }<br>}<br>` |
| **2. Action**<br><br>`Get current time` | *N/A* | *No fields required (automatic)* |
| **3. Action**<br><br>`Convert time zone` | **Base time** | `text<br>@outputs('Get_current_time')<br>` |
|  | **Format string** | `text<br>2026-06-15T13:45:30.0000<br>` |
|  | **Source time zone** | `(UTC) Coordinated Universal Time` |
|  | **Destination time zone** | `(UTC+09:00) Osaka, Sapporo, Tokyo` |
| **4. Action**<br><br>`List rows present in a table` | **Location & File** | *Custom user path* |
|  | **Table** | *Custom user table* |
|  | **Filter Query** | `text<br>status eq 'approved'<br>` |
|  | **DateTime Format** | `ISO 8601` |
| **5. Action**<br><br>`Select` | **From** | `text<br>@body('List_rows_present_in_a_table')?['value']<br>` |
|  | **Map** | *User custom JSON mapping* |
| **6. Action**<br><br>`Response` | **Status Code** | `200` |
|  | **Headers** | **Key:** `Content-Type`<br><br>**Value:** `application/json` |
|  | **Body** | `text<br>@outputs('Select')<br>` |

