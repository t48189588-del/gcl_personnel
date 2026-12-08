>[!Warning]
>Document should be less than 7 pages
# 謝辞

本プロジェクトの企画、開発、導入および運用にあたり、多大なるご支援とご協力をいただいたGCLの大人スタッフならびに学生スタッフの皆様に、心より感謝申し上げます。

特に、プロジェクトの各段階において、継続的なご指導、ご助言、ご理解をいただいた大人スタッフの皆様に深く御礼申し上げます。開発過程における度重なる調整や変更にも、温かいご理解とご辛抱をいただき、実際の業務に即した改善を進めることができました。皆様からいただいたご意見と信頼は、本システムの実現と導入において大きな支えとなりました。

また、技術面での検証に協力してくれた学生スタッフにも感謝いたします。Power Automateのワークフローの確認、Flutterアプリケーションの動作検証、GitHubとの連携確認に加え、業務フローに関する助言や改善提案をいただきました。開発者以外の視点からシステムを確認してもらえたことは、その信頼性と実用性を高めるうえで大変貴重でした。

さらに、技術文書や操作ガイドの日本語翻訳に協力してくれた学生スタッフにも、心より感謝申し上げます。その協力により、日本人学生スタッフにとっても技術情報や操作手順が理解しやすくなり、チーム全体での情報共有とシステムの円滑な利用につながりました。

最後に、日々の業務の中で本システムを実際に利用し、改善に向けた意見やフィードバックを寄せてくださったGCLの皆様に、改めて感謝申し上げます。皆様の協力なくして、本プロジェクトを現在の形に実現することはできませんでした。

**本プロジェクトに関わってくださったすべての皆様に、心より御礼申し上げます。**

# Acknowledgements

I would like to express my sincere gratitude to all GCL supervisors and student staff members for their invaluable support and cooperation throughout the planning, development, implementation, and operation of this project.

First, I am deeply grateful to the supervisors for their continuous guidance, advice, understanding, and patience throughout the project. Their willingness to accommodate repeated adjustments and improvements during development made it possible to align the system with actual operational requirements. Their feedback and trust were essential to bringing this initiative into practice.

I would also like to thank the student staff member who contributed to the technical verification of the project. Their assistance included reviewing Power Automate workflows, testing the Flutter applications, checking GitHub integration, and providing valuable suggestions regarding workflow design and improvement. Having the system reviewed from a perspective beyond that of its original developer was particularly valuable in improving its reliability and practical usability.

My sincere appreciation also goes to the student staff member who assisted with translating the technical documentation and user guides into Japanese. This contribution made technical information and operational procedures more accessible to Japanese-speaking students, supporting better knowledge sharing and smoother system adoption across the team.

Finally, I would like to thank all GCL members who have used the system in their daily activities and shared feedback for its continued improvement. Their cooperation and willingness to adapt to the new platform have been fundamental to the project's progress.

**This project would not have been possible without the collective support, trust, and contributions of everyone involved. Thank you sincerely.**

# グローバルコミュニケーションラウンジ（GCL）

# 2026年度 活動およびデジタル業務改善報告書

**九州工業大学 飯塚キャンパス**  
**グローバルコミュニケーションラウンジ（GCL）**

報告対象期間：2026年4月～12月  
システム導入開始：2026年9月

報告者：[氏名]  
所属：[学部・学科等]

---

## 1. はじめに

九州工業大学飯塚キャンパスのグローバルコミュニケーションラウンジ（GCL）は、日本人学生と留学生の交流およびコミュニケーションを支援するための活動やサービスを提供している。

2026年度は、既存の事務業務の見直し、情報管理方法の改善、および業務を一元管理するデジタルシステムの開発に取り組んだ。

従来、GCLでは勤務予定、勤務報告、予約管理などの主要な業務に、それぞれ独立したExcelファイルを使用していた。情報の入力や転記は手作業に依存しており、ファイル間の情報連携や過去の記録の集約にも課題があった。

これらの課題を改善するため、2026年9月から統合型デジタル業務管理システムを段階的に導入した。

本プロジェクトの主な目的は以下の2点である。

1. 既存の事務手続きを改善し、情報管理の標準化と業務の効率化を図ること。
2. 将来的な業務分析、報告、および根拠に基づく意思決定を支援するためのデータ基盤を構築すること。

本報告書では、2026年度の主な取り組み、システムの構成、導入後の状況、および今後の発展可能性について報告する。

## 2. 導入前の業務環境と課題

GCLは、3名の大人スタッフと15名の学生スタッフで構成されている。

導入前は、主に以下の3種類のExcelファイルを使用していた。

- 勤務予定表
- 勤務報告書
- 予約管理表

これらのファイルはMicrosoft Teams上で共有され、それぞれ独立して管理されていた。

学生スタッフは毎月の勤務可能時間を手作業で入力し、勤務後には勤務報告書を作成していた。大人スタッフは勤務予定を調整し、予約管理表への勤務可能時間の転記や、提出された報告書の確認を行っていた。

この運用には、以下のような課題があった。

- 複数ファイル間での情報の重複入力と転記。
- 入力形式や書式の不統一。
- 情報の集約や過去の記録の確認に要する手間。
- 入力漏れや提出忘れ。
- 予約情報の誤削除や予期しない変更。
- 外部利用者による予約管理表への直接編集。
- 情報を保護するための手動バックアップ作業。

これらの課題から、情報を一元的に管理し、業務ごとの手続きを統合する仕組みの必要性が明らかになった。

## 3. 情報の整理と標準化

2026年度の業務改善に先立ち、2025年4月から2026年7月までの過去の業務情報を調査した。

対象は、4つの主要フォルダ、50個のExcelファイル、およびWebページ上の記録である。

勤務報告、勤務予定、予約、活動情報について、既存データの収集、整理、形式の統一を行った。

その結果、合計4,027件の記録を復元し、大人スタッフとの確認を通じて検証した。

この作業では、入力形式の不統一や欠損、重複などの問題も確認された。

情報を統一された表形式に整理することで、今後の検索、集計、期間比較、および業務分析に活用できる基盤を整備した。

## 4. デジタル業務管理システムの構築

既存業務を一元管理するため、Microsoft Power Appsを中心としたデジタル業務管理システムを開発した。

本システムは、大人スタッフと学生スタッフが共通のアプリケーションを使用し、それぞれの役割に応じた機能へアクセスできる構成となっている。

### 4.1 システム構成

|構成要素|使用技術|主な役割|
|---|---|---|
|ユーザーインターフェース|Microsoft Power Apps|内部利用者向けアプリケーション|
|ワークフロー自動化|Power Automate|データ処理、転送、通知|
|業務データ|Excel Online|月次業務情報および統合記録|
|バックアップ|SharePoint Lists|業務別のバックアップ記録|
|データ処理|Office Scripts|データ変換、帳票生成|
|外部予約システム|Vercel|外部利用者向け予約サイト|
|多言語対応|Microsoft Translator|インターフェースの翻訳|

### 4.2 システム全体構成

```mermaid
flowchart TD
    A[大人スタッフ・学生スタッフ] --> B[Power Apps]
    B --> C[Power Automate]
    C --> D[Office Scripts]
    C --> E[当月業務用Excel]
    E --> F[GCL統合データ]
    C --> G[SharePoint Lists]

    H[外部利用者] --> I[Vercel予約サイト]
    I --> J[HTTPエンドポイント]
    J --> C
    C --> K[自動メール通知]
    K --> H
```
![alt text](image.png)
_Figure 1. Main staff interface within the Power Apps application._

![alt text](image-1.png)
_Figure 2. Student staff interface within the Power Apps application._

Power Appsを操作画面として使用し、データ処理やファイルへの書き込みはPower AutomateとOffice Scriptsを通じて行う。

これにより、スタッフが内部のデータファイルを直接編集することなく、必要な業務情報を登録・確認できる仕組みを構築した。

### 【スクリーンショット 1：システム全体の画面構成】

**配置場所：** 本節のシステム構成説明の直後。

**撮影対象：**

- Power Appsの大人スタッフ用ホーム画面。
- Power Appsの学生スタッフ用ホーム画面。

**目的：** 同一アプリケーション内で、利用者の役割に応じた画面が提供されていることを示す。

推奨ファイル名：

`images/01_role_based_application.png`

!ここにPower Appsの大人スタッフ画面と学生スタッフ画面を配置

_図1. Power Appsによる役割別インターフェース_

## 5. 主な業務機能

### 5.1 勤務予定管理

学生スタッフはPower Appsから翌月の勤務可能時間を提出する。

大人スタッフは提出された情報を確認し、承認または差し戻しを行う。

勤務予定の調整では、留学生の月間勤務時間を25時間以内とする運用ルールを適用している。上限を超える場合は、勤務予定の修正が必要となる。

従来のExcelファイルを使用しない形での運用に変更した。

### 5.2 勤務報告管理

承認済みの勤務予定を基に、Power Automateが勤務報告用の情報を自動生成する。

勤務時間などの基本情報があらかじめ入力されるため、学生スタッフは主に活動内容の記述と実際の勤務時間の確認を行う。

提出された勤務報告は、Power Appsを通じて大人スタッフが確認し、承認または差し戻しを行う。

また、活動内容が未入力の報告に対するリマインドや、承認済み情報を利用した正式な勤務報告書の生成も自動化している。

なお、HRを含む他部署で使用されている正式な勤務報告書Excelファイルは引き続き使用されており、その情報を自動処理によって反映している。

### 5.3 予約管理

外部利用者は、Vercel上で公開されている専用予約サイトから予約申請を行う。

入力情報はHTTPエンドポイントを経由してPower Automateに送信され、処理後、業務用データに記録される。

大人スタッフはPower Appsから以下の操作を行うことができる。

- 予約の承認および却下。
- 学生スタッフの割り当ておよび変更。
- 予約のキャンセルおよび日程変更。
- 予約ステータスの管理。

予約ステータスが変更されると、外部申請者に自動メールが送信される。

この構成により、外部利用者が内部の予約管理ファイルを直接編集する必要がなくなった。

### 5.4 イベント・スタッフ管理

大人スタッフは、スタッフ情報やイベント情報をアプリケーションから管理できる。

イベントについては、開催日時、場所、説明、ステータス、および関連するメディアフォルダなどを管理する。

学生スタッフは、開催予定のイベント情報を確認し、自身のプロフィール情報を更新できる。

### 5.5 多言語対応

Power AppsではMicrosoftの翻訳サービスを利用し、ユーザーの言語設定に応じてインターフェースを翻訳する仕組みを導入した。

これにより、日本人学生と留学生の双方が同じシステムを利用できる環境を整備した。

なお、多言語対応による利用者の満足度や操作性の改善について、定量的な評価はまだ実施していない。

## 6. 導入後の運用状況と成果

システムは2026年9月から段階的に導入され、2026年12月時点では、大人スタッフ3名と学生スタッフ15名の計18名が、主な業務インターフェースとして利用している。

初期導入時は、実際の操作を通じて利用方法を習得する形で運用を開始した。

大人スタッフおよび学生スタッフ向けの操作手順書も作成しており、現在は承認待ちである。

学生スタッフから寄せられた情報表示に関する軽微な改善要望については、対応を完了している。

また、3名すべての大人スタッフから、業務改善につながっているとの評価を得ている。

主な評価内容は以下のとおりである。

- 情報の確認と表示が容易になった。
- 手作業による情報入力が減少した。
- 正式な業務書類の作成が標準化された。
- 管理業務を以前より迅速に進められるようになった。

### 6.1 勤務報告

- 学生1人あたり月平均約14件の報告。
- 15名全体で月約210件と推計。
- 1日分の報告提出は、実際の利用状況において1分未満。
- 勤務時間などの基本情報は自動入力される。

![alt text](image-3.png)
_図3. 勤務情報の自動入力と報告管理_

### 6.2 予約管理

2026年9月から11月までに約30件の予約が新システムを通じて記録された。

大人スタッフは、予約一覧、割り当て、ステータスなどを含む全体の確認を15分未満で行える。

また、予約ステータスの変更に伴う外部利用者へのメール通知も自動化されている。
![alt text](image-4.png)
_Figure 4. Website reservation screen ._

![alt text](image-5.png)
_Figure 3. Automated working information and report management._

### 6.3 情報管理の信頼性

システム導入後、以下の事象は報告されていない。

- データ消失。
- データ復旧作業の発生。
- 書式不備のある提出。
- 内部データへの不正な直接変更。
- システム停止。

日次バックアップおよびSharePoint Listsによる追加バックアップを実施している。

ただし、これらは運用上の観察結果であり、稼働率の独立した測定や導入前後の障害発生率の比較は行っていない。

また、導入前の作業時間に関する体系的な記録がないため、業務時間の削減率を定量的に示すことはできない。

### 【スクリーンショット 2：勤務報告管理】

**配置場所：** 6.1 勤務報告の直後。

**撮影対象：**

- 学生スタッフ側の勤務報告入力画面。
- 勤務時間が自動入力されている状態。
- 大人スタッフ側の勤務報告確認画面。

推奨ファイル名：

`images/02_working_reports.png`

!ここに勤務報告画面を配置

_図2. 勤務情報の自動入力と報告管理_

### 【スクリーンショット 3：予約管理】

**配置場所：** 6.2 予約管理の直後。

**撮影対象：**

- 外部予約サイトの予約フォーム。
- Power Appsの大人スタッフ用予約一覧。

可能であれば、外部サイトと内部管理画面を並べて配置する。

推奨ファイル名：

`images/03_reservation_management.png`

!ここに外部予約サイトと内部管理画面を配置

_図3. 外部予約受付と内部管理の連携_

## 7. 技術的な継続性とドキュメント整備

本プロジェクトでは、将来的な保守や技術的な引き継ぎを考慮し、GitHub上に技術ドキュメントを整備した。

公開リポジトリ： https://github.com/t48189588-del/gcl_personnel

主な収録内容は以下のとおりである。

- Power Automateのワークフロー仕様。
- Office Scriptsおよびデータ構造。
- 業務処理の技術仕様。
- 英語・日本語対応のアニメーション付き業務フロー資料。
- 環境構築およびデプロイ手順。
- Flutterによる別実装。
- 技術的な再現を支援するドキュメント。

現在の本番システムはMicrosoft 365のサービスおよびライセンスに依存している。また、外部予約サイトはVercel上で運用している。

一方、Microsoftのサービスが利用できなくなった場合などに備え、別途Flutterによる代替実装も開発している。

このFlutterアプリケーションは現在の日常業務では使用しておらず、代替実装および技術的な検証を目的としたものである。

技術資料とソースコードを整備することで、開発者以外の技術担当者でもシステム構成や処理内容を理解し、将来的な保守や再構築を検討できる環境を目指している。
![alt text](image-7.png)
_Figure 4. Technical documentation_

![alt text](image-8.png)
_Figure 5. workflow visualization._

## 8. 今後の発展可能性

標準化された業務データを活用することで、今後はより体系的な業務分析が可能になると考えられる。

具体的には、以下のような分析が検討できる。

- 勤務予定と実際の勤務時間の比較。
- 学生スタッフの業務負担の分布。
- 予約件数、承認率、キャンセル傾向。
- 時間帯や場所ごとの予約需要。
- イベントの実施状況と利用状況。
- 言語サポートに関する需要。

例えば、過去の予約情報を比較することで、時間帯や場所ごとの需要を把握し、スタッフ配置の検討に活用できる可能性がある。

また、月次報告の自動生成、インタラクティブなダッシュボード、AIを活用した業務報告の作成なども将来的な開発候補として考えられる。

ただし、現在の段階では、標準化されたKPI報告制度や管理ダッシュボードは承認・導入されていない。

これらは今後、大人スタッフとの協議を通じて検討する提案事項である。

## 9. おわりに

2026年度のGCLデジタル業務管理プロジェクトでは、勤務予定、勤務報告、予約、イベント情報など、複数の業務を統合的に管理するシステムを構築した。

Power Appsを中心とした利用環境に、Power Automate、Office Scripts、Excel Online、SharePoint Lists、および外部予約サイトを連携させることで、従来の分散した手作業中心の業務環境を改善した。

現在ではGCLの全スタッフ18名がシステムを利用しており、大人スタッフからも業務改善に関する肯定的な評価を得ている。

また、情報の標準化と技術ドキュメントの整備により、今後の業務分析、システム保守、および機能拡張に向けた基盤を構築した。

今後は、GCLの運用状況や管理上のニーズを踏まえながら、標準化された業務報告や分析機能の導入を段階的に検討していく。

---

報告者：[氏名]  
九州工業大学 飯塚キャンパス  
報告基準日：2026年12月

---

# GCL Digital Operations Management and Improvement Report — 2026

**Global Communication Lounge (GCL)**  
Kyushu Institute of Technology – Iizuka Campus, Japan

Reporting period: April–December 2026  
System implementation: September 2026 onward

Project Developer: [Name]  
Affiliation: [Academic Department / Program]

---

## 1. Introduction

The Global Communication Lounge (GCL) at Kyushu Institute of Technology's Iizuka Campus provides services and activities that promote communication between Japanese and international students.

During 2026, activities included reviewing existing administrative procedures, improving information management, and developing a centralized digital operations management system.

Previously, GCL relied primarily on separate Excel workbooks to manage working schedules, working reports, and reservations. Information entry and transfer were largely manual, while information across the different workbooks remained disconnected.

To address these limitations, an integrated digital management platform was progressively introduced from September 2026.

The project pursued two main objectives:

1. Improve existing administrative procedures and standardize information management.
2. Establish structured operational information that can support future reporting, analysis, and evidence-based management decisions.

This report summarizes the main activities, system implementation, observed outcomes, and opportunities for future development.

## 2. Initial Operational Environment

GCL consists of three supervisors and fifteen student staff members, including Japanese and international students.

Before implementation, three principal Excel workbooks supported daily operations:

- Working schedules.
- Working reports.
- Reservations.

The workbooks were independently maintained and shared through Microsoft Teams.

Students manually submitted monthly availability and working reports. Supervisors coordinated schedules, transferred availability information into the reservation workbook, and reviewed submitted reports.

This arrangement presented several challenges:

- Repeated information entry across different workbooks.
- Inconsistent documentation and formatting.
- Difficulty consolidating operational information.
- Incomplete submissions and forgotten updates.
- Accidental changes or deletion of reservation information.
- External visitors having direct editing access to reservation records.
- Manual backup procedures.

These limitations demonstrated the need for centralized information management and more controlled administrative processes.

## 3. Information Standardization

An assessment of historical information covering April 2025 through July 2026 identified inconsistent formats and information structures across existing documents.

The assessment involved four main folders, fifty Excel workbooks, and webpage-based records.

Available historical information was collected, reviewed, and standardized for working reports, working schedules, reservations, and activities.

A total of 4,027 records were recovered and validated through supervisor consultation.

The original information contained missing entries, duplicates, and inconsistent formats.

The standardization process established structured records that can support filtering, aggregation, historical comparisons, and future operational analysis.

## 4. Digital Operations Management System

A centralized operational platform was developed using Microsoft Power Apps and supporting Microsoft services.

The system provides a single internal application with role-based functionality for supervisors and student staff.

### 4.1 Technology Architecture

|Component|Technology|Main responsibility|
|---|---|---|
|User interface|Microsoft Power Apps|Internal application|
|Workflow automation|Power Automate|Data processing, transfers, notifications|
|Operational data|Excel Online|Monthly operations and consolidated records|
|Backup records|SharePoint Lists|Process-specific backups|
|Data processing|Office Scripts|Data transformation and document generation|
|External reservation system|Vercel|External visitor reservation portal|
|Localization|Microsoft Translator|Interface translation|

### 4.2 Simplified System Architecture
```mermaid
flowchart TD
    A[Supervisors and Student Staff] --> B[Power Apps]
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

Power Apps provides the user interface, while Power Automate and Office Scripts process and transfer information to the operational data structures.

This design allows staff to manage information through the application without directly editing the underlying operational workbooks.

![alt text](image.png)
_Figure 1. Main staff interface within the Power Apps application._

![alt text](image-1.png)
_Figure 2. Student staff interface within the Power Apps application._
## 5. Main Operational Functions

### 5.1 Working Schedule Management

Student staff submit their availability for the following month through Power Apps.

Supervisors review submissions and approve or reject schedules.

The scheduling process includes a monthly maximum of 25 working hours for international student staff. Schedules exceeding this limit require revision.

The original working schedule workbook is no longer used directly by GCL staff for normal operations.

### 5.2 Working Report Management

Power Automate automatically generates working report records from approved schedules.

Relevant information, including scheduled working hours, is populated automatically. Students primarily need to enter activity descriptions and confirm actual working times.

Supervisors review and approve or reject reports through Power Apps.

Scheduled automation also supports reminders for missing activity descriptions and the generation of official working report documents from approved information.

The original working report Excel documents remain in use by other departments, including HR, and are populated through automated processing rather than manual GCL staff entry.

### 5.3 Reservation Management

External visitors submit reservations through a dedicated website hosted on Vercel.

The portal transfers information through an HTTP endpoint to Power Automate, which processes and records the information in the operational data environment.

Supervisors manage requests through Power Apps, including:

- Approval and rejection.
- Student staff assignment and reassignment.
- Cancellation and rescheduling.
- Reservation status management.

Status changes trigger automated email notifications to external requestors.

This design removes the need for external visitors to directly edit internal reservation workbooks.

### 5.4 Events and Staff Management

Supervisors can manage staff records and event information through the application.

Event management includes dates, times, locations, descriptions, status information, and associated media folders.

Student staff can view upcoming events and maintain personal profile information.

### 5.5 Multilingual Interface

The Power Apps interface uses Microsoft's translation service to localize the interface according to individual language settings.

This supports the participation of Japanese and international student staff.

The quantitative impact of localization has not yet been evaluated.

## 6. Implementation and Operational Results

The platform was progressively introduced from September 2026.

By December 2026, all eighteen GCL personnel were using it as their main internal operational interface.

Implementation initially relied on practical use. A step-by-step PowerPoint training document for supervisors and student staff has been prepared and is awaiting approval.

Minor improvements to student-facing information presentation were implemented following feedback.

All three supervisors explicitly reported improvements in their work, particularly:

- Easier access to and presentation of information.
- Reduced manual information entry.
- More standardized official documentation.
- Faster administrative management.

### 6.1 Working Reports

- Approximately fourteen reports per student per month.
- Approximately 210 reports per month across fifteen students, calculated from the individual estimate.
- Less than one minute for an individual daily report submission in observed usage.
- Automatic population of relevant working-hour information.

![alt text](image-3.png)
_Figure 3. Automated working information and report management._

### 6.2 Reservations

Approximately thirty reservations were recorded through the new system between September and November 2026.

Supervisors can review the entire reservation list, including assignments and statuses, in less than fifteen minutes.

External requestors also receive automated status update emails.
![alt text](image-4.png)
_Figure 4. Website reservation screen ._

![alt text](image-5.png)
_Figure 3. Automated working information and report management._

### 6.3 Information Reliability

Since implementation, there have been no reported data loss incidents, restoration operations, incorrectly formatted submissions, unauthorized direct modifications of underlying operational data, or system downtime.

Daily backup processes and additional SharePoint backup records are in place.

These findings represent operational observations. Formal independent uptime monitoring and historical incident comparisons have not been established.

Historical task-completion times were not systematically recorded, so a percentage reduction in administrative workload cannot currently be established.

## 7. Technical Sustainability and Documentation

Technical documentation has been organized in a public GitHub repository: https://github.com/t48189588-del/gcl_personnel

The repository includes:

- Power Automate workflow documentation.
- Office Scripts and data structures.
- Operational process specifications.
- Bilingual animated workflow presentations.
- Environment setup and deployment instructions.
- A separate Flutter contingency implementation.
- Technical reproduction documentation.

The active production system remains dependent on Microsoft 365 services and associated licensing, together with the Vercel-hosted reservation portal.

A separate Flutter application has been developed as an alternative implementation if the Microsoft ecosystem becomes unsuitable. It is not used in daily GCL operations.

The documentation and alternative implementation are intended to facilitate future maintenance, technical understanding, and potential migration.

![alt text](image-7.png)
_Figure 4. Technical documentation and workflow visualization._

![alt text](image-8.png)
_Figure 5. workflow visualization._

## 8. Future Development Opportunities

The standardized information environment provides opportunities for further operational analysis.

Potential reporting areas include:

- Scheduled versus actual working hours.
- Staff workload distribution.
- Reservation demand and approval patterns.
- Cancellation and rescheduling trends.
- Activity and event utilization.
- Language support requirements.

For example, historical reservation information could support analysis of demand by time and location, helping supervisors consider staff allocation.

Other potential developments include monthly report generation, interactive dashboards, and AI-assisted operational reporting.

The current platform provides the infrastructure for these developments, but a standardized KPI framework and management dashboard have not yet been approved or adopted.

These remain proposals for future consideration.

## 9. Conclusion

The GCL digital operations management project established an integrated platform for working schedules, working reports, reservations, and event-related information.

By connecting application functions, workflow automation, structured records, and external reservation submissions, the project replaced several fragmented manual processes with a more consistent operational environment.

The platform is currently used by all eighteen GCL personnel and has received positive feedback from all three supervisors.

Beyond improving current administrative procedures, the project established a foundation for future operational reporting, historical comparisons, and more structured management decisions.

Continued development should focus on system maintenance, standardized reporting requirements, and gradual expansion of analytical capabilities in consultation with GCL supervisors.

---

Project Developer: [Name]  
Kyushu Institute of Technology – Iizuka Campus  
Reporting reference date: December 2026
