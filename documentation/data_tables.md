# Data tables
This documents show the data table with their respective names, data time and examples
- [Data tables](#data-tables)
  - [Working schedules](#working-schedules)
  - [Working report](#working-report)
  - [Reservations](#reservations)
  - [Activities](#activities)
  - [Reservation availability](#reservation-availability)
  - [Staff](#staff)


Here are the completed Markdown tables with the missing data types and examples filled in from the provided samples:

## Working schedules
This registers the information regarding the working schedules after being checked by the main staff

table name: workingSchedules

|Field|Data type|Example|
|---|---|---|
|Id|excel formula<br>`=Row()`|3|
|staff|String|Taketo|
|country|excel formula<br>`=XLOOKUP([@staff],スタッフ[nickname],スタッフ[国])`|日本|
|date|date|2026-10-01|
|weekday|string <br>excel format `aaa`|月<br>火<br>水<br>木<br>金|
|startDateTime|dateTime|2026-10-01 9:00|
|endDateTime|dateTime|2026-10-01 9:00|
|calculatedHours|number<br>excel format: `number`|0.00|
|location|string|◯<br>GCL<br>Teams|
|status|string|approved<br>available|
|checked_main_staff|boolean|True<br>False|
|updatedTime|dateTime<br>excel format: `yyyy/m/dd HH:mm:ss`|2026/10/1  5:14:18|
|__PowerAppsId__|string|ee60c9cc-09dd-4515-9170-44d04387c7bb|

## Working report

table name: workingReports

|Field|Data type|Example|
|---|---|---|
|id|excel formula<br>`=Row()`|3|
|staff|string|Aimi|
|date|date|2026-10-01|
|weekday|string|月<br>火<br>水<br>木<br>金|
|scheduledStart|Time|13:00|
|scheduledEnd|Time|15:00|
|actualStart|Time|13:00|
|actualEnd|Time|15:00|
|calculated|number<br>2 decimals|2.00|
|description|string|"Talk with visitors",<br>"English conversation",<br>"Staff meetings [note taker, meeting coordinator, attendance]",<br>"Assignments from reservation",<br>"Event assistance",<br>"Others"|
|additional details|string|11月度スタッフミーティング/November Staff Meeting|
|submitted_time|dateTime<br>excel format: `yyyy/m/dd HH:mm:ss`|2026/10/1  5:14:18|
|status|string|承認|
|__PowerAppsId__|string|48e65b5d-ecaf-4c27-aac8-5ebad9057cfd|

## Reservations

table name: reservations

|Field|Data type|Example|
|---|---|---|
|ID|excel formula<br>`=Row()`|3|
|date|date|2026-10-01|
|startTime|dateTime|2026-08-06T13:00:00.000|
|endTime|dateTime|2026-08-06T13:30:00.000|
|requestedNationality|string|マレーシア|
|assignedStaffNickname|string|Aimi|
|japSupport|string|TRUE<br>FALSE|
|location|string|GCL Lounge<br>オンライン [Teams]<br>GCL ラウンジ|
|email|string<br><span style="color:red">Only kyutech address</span>|tomokura.airi497@mail.kyutech.jp|
|name|string|友倉愛理|
|dept|string|情報工学部|
|affiliation|string|B4|
|participant|integer|1|
|purpose|string|フリートーク・会話|
|desired_language|string|English|
|status|string|完了|
|__PowerAppsId__|string|48e65b5d-ecaf-4c27-aac8-5ebad9057cfd|

## Activities

table name: gclActivities

|Field|Data type|Example|
|---|---|---|
|activityID|excel formula<br>`=Row()`|3|
|activityType|string|event<br>meeting|
|title|string|Eid Al-Fitr|
|location|string|GCL lounge<br>both|
|date|date|2025/4/10|
|Schedule_Start|dateTime|2025/4/10 12:00|
|Scheduled_end|dateTime|2025/4/10 17:30|
|status|string|completed|
|staff|string|Hana|
|preActivityNotes|sharepoint URL|`[https://mailkyutechjp.sharepoint.com/:w:/r/sites/grp_GCLTEAM/..../](https://mailkyutechjp.sharepoint.com/:w:/r/sites/grp_GCLTEAM/..../)`|
|postActivityNotes|sharepoint URL|`[https://mailkyutechjp.sharepoint.com/:w:/r/sites/grp_GCLTEAM/..../](https://mailkyutechjp.sharepoint.com/:w:/r/sites/grp_GCLTEAM/..../)`|
|media_folder|sharepoint URL|`[https://mailkyutechjp.sharepoint.com/:f:/r/sites/grp_GCLTEAM/Shared%20Documents/General/Events/2025/4%E6%9C%8810%E6%97%A5%E3%83%8F%E3%83%AA%E3%83%A9%E3%83%A4?csf=1&web=1&e=7PQtbH](https://mailkyutechjp.sharepoint.com/:f:/r/sites/grp_GCLTEAM/Shared%20Documents/General/Events/2025/4%E6%9C%8810%E6%97%A5%E3%83%8F%E3%83%AA%E3%83%A9%E3%83%A4?csf=1&web=1&e=7PQtbH)`|
|__PowerAppsId__|string|48e65b5d-ecaf-4c27-aac8-5ebad9057cfd|

## Reservation availability

table name: reservationAvailability

|Field|Data Type|Example|
|---|---|---|
|staff|string|Hana|
|country|string<br>Excel formula <br>`=XLOOKUP([@staff],スタッフ[nickname],スタッフ[国])`|日本|
|date|date|2026/10/01|
|weekday|string<br>Excel format `aaa`|月<br>火<br>水<br>木<br>金|
|startDateTime|datetime|2026/10/01 13:00|
|endDateTime|datetime|2026/10/01 15:00|
|location|string|◯<br>GCL<br>Teams|

## Staff
table name: スタッフ
|Field|Data Type|Example|
|---|---|---|
|スタッフ|string|Japanese staff<br>Main staff<br>International staff|
|氏名|string<br>romanji only|MIYATA Hana<br>HATSUDA Hisanori<br>AIMI ALINA BINTI HUSSIN<br>KUNG GOMEZ KELVIN|
|名前|string<br>漢字のみ<br><span style="color:red">remains empty for international staff</span>|宮田　花<br>初田　久典<br>""<br>""|
|nickname|string<br>romanji letter only|Hana<br>Hatsuda<br>Aimi<br>Kelvin|
|メール|string<br>kyutech email only|miyata.hana649@mail.kyutech.jp|
|国|string<br>Japanaese version|日本<br>日本<br>マレーシア<br>パナマ|
|母語|string|japanese - ja<br>malay - ms|
|他の言語|string|english, japanese|
|プロフィール|sharepoint URL|`[https://mailkyutechjp.sharepoint.com/:i:/r/sites/grp_GCLTEAM/Shared%20Documents/UI_System/profile_images/hana.png?csf=1&web=1&e=qI2BJK](https://mailkyutechjp.sharepoint.com/:i:/r/sites/grp_GCLTEAM/Shared%20Documents/UI_System/profile_images/hana.png?csf=1&web=1&e=qI2BJK)`|
|私について|string|I love video games, and learning new things.|
|キャンパス|string|Iizuka|
|academic_level|string|B4<br>M1|