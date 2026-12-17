# Power automate flows

This documents will document all the workflows currenly working for the GCL power apps

>[!Important]
>After 2 month testing, unfortunately passing data from power apps >> excel is unrealiable, data format is inconsistent

>[!Caution]
>fields for the formulas depend on the JSON and data structure related to your programming.

>[!Note]
>All formulas with `@` at the beggining, are to be plase in power automate expresion <br>
>New month data has id = null <br>
>Power apps JSON pushes data in UTC+9 format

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

## Senior_staff_flow
```mermaid

flowchart TD
    A["Power Apps request"] --> B["Switch: process"]
    B -->|workingSchedules| C["Parse JSON"]
    B -->|Other| X["Other process"]

    C --> D["List rows present in Excel<br/>OData: date eq requestedDate"]

    D --> F{"JSON id is null?"}
    subgraph loop1["Apply to each<br/>Parse JSON body"]
    F -->|Yes| G["Add a row into Excel"]
    F -->|No| H["Filter array<br/>Excel: Id"]
    
    subgraph loop2["Apply to each<br>For excel filter arrays"]
		    H --> I{"Matching Excel row?"}
		    I -->|No| J["Exception handling"]
		    I -->|Yes| C1
		    C1 --> D1{"Intervals overlap?"}
		
		    D1-->|No| E1["No change / exception"]
		    D1 -->|Yes| F1{"Start and end both equal?"}
		
		    F1 -->|Yes| G1["Exact match: Update row"]
		    F1 -->|No| H1{"partial match: 
Start OR End match ?"}
		
		    H1 -->|Yes| I1["Update existing row"] --> I11["Add new row"]-->T
		    H1 -->|No| J1["Update existing row"]-->J11["Add new row- JSON data"]  --> J12["Add new row - remaining"]--> T
		end    
	end 
	
	H & F -.->|data| C1
	C1["Calculate overlap conditions"]
    G --> T["End"]
```
## partial overlap start or end match 
update 
start: `if ([Excel]start = [Json]start, start, min([Excel]start,[JSON]start))`
<br>end: `if ([Excel]end = [JSON]end, [JSON]start, min([Excel]end, [JSON]end)`
<br>status: `if ([Excel]end = [JSON]end, [Excel]status, [JSON]status)`

new block
start: `if([Excel]start = [JSON]start, min([Excel]end,[JSON]end),max([Excel]start, [JSON]start))`
<br>end: `if([Excel]end = [JSON]end, end, max([Excel]end,[JSON]end))`
<br>status: `if ([Excel]end = [JSON]end, [JSON]status, [Excel]status)`

## no overlap
update 

start: no change
<br>end: `JSON[start]`

new

start: `JSON[start]`
<br>end: `JSON[end]`

new 2

start: `JSON[end]`
<br>end: no change 

### power automate formulas
```
formatDateTime(if(equals(items('Apply_to_each_4')?['startDateTime'],items('Apply_to_each_3')['startDateTime']),items('Apply_to_each_3')['startDateTime'],if(less(ticks(items('Apply_to_each_4')?['startDateTime']),ticks(items('Apply_to_each_3')['startDateTime'])),items('Apply_to_each_4')?['startDateTime'],items('Apply_to_each_3')['startDateTime'])),'yyyy-MM-dd HH:mm')


formatDateTime(if(equals(items('Apply_to_each_4')?['endDateTime'],items('Apply_to_each_3')['endDateTime']),items('Apply_to_each_3')['startDateTime'],if(less(ticks(items('Apply_to_each_3')['endDateTime']),ticks(items('Apply_to_each_4')?['endDateTime'])),items('Apply_to_each_3')['endDateTime'],items('Apply_to_each_4')?['endDateTime'])),'yyyy-MM-dd HH:mm')

new block 

formatDateTime(if(equals(items('Apply_to_each_4')?['startDateTime'],items('Apply_to_each_3')['startDateTime']),if(less(ticks(items('Apply_to_each_4')?['endDateTime']),ticks(items('Apply_to_each_3')['endDateTime'])),items('Apply_to_each_4')?['endDateTime'],items('Apply_to_each_3')['endDateTime']),if(greater(ticks(items('Apply_to_each_4')?['startDateTime']),ticks(items('Apply_to_each_3')['startDateTime'])),items('Apply_to_each_4')?['startDateTime'],items('Apply_to_each_3')?['startDateTime'])),'yyyy-MM-dd HH:mm')

formatDateTime(if(equals(items('Apply_to_each_4')?['endDateTime'],items('Apply_to_each_3')['endDateTime']),items('Apply_to_each_3')['endDateTime'],if(greater(ticks(items('Apply_to_each_4')?['endDateTime']),ticks(items('Apply_to_each_3')['endDateTime'])),items('Apply_to_each_4')?['endDateTime'],items('Apply_to_each_3')?['endDateTime'])),'yyyy-MM-dd HH:mm')

if(equals(items('Apply_to_each_4')?['endDateTime'],items('Apply_to_each_3')['endDateTime']),items('Apply_to_each_3')['status'],items('Apply_to_each_4')?['status'])
```