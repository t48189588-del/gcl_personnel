# GCL統合型デジタル業務管理システムの設計・開発・導入

**プロジェクト事例 / Professional Project Case Study**

九州工業大学 飯塚キャンパス  
グローバルコミュニケーションラウンジ（GCL）

プロジェクト期間：2026年4月～12月  
本番システム導入：2026年9月以降  
プロジェクト上の役割：プロジェクトリード・システムエンジニア・R&D  
利用規模：18名

---

## 1. プロジェクト概要

九州工業大学飯塚キャンパスのグローバルコミュニケーションラウンジ（GCL）では、学生スタッフの勤務予定、勤務報告、外部予約、およびイベント情報など、複数の業務を管理している。

従来は、それぞれの業務を独立したExcelファイルで管理しており、情報の転記、書類作成、予約管理などの多くを手作業で行っていた。

これらの課題を改善するため、業務プロセスの再設計と統合型デジタル業務管理システムの開発に取り組んだ。

本プロジェクトでは、既存業務の調査から初期技術方針の策定、システム設計、開発、サービス間連携、導入、および運用後の改善までを担当した。

本番環境は、Microsoft Power Apps、Power Automate、Excel Online、SharePoint Lists、Office Scripts、およびVercel上の外部予約サイトを組み合わせて構築している。

2026年12月時点で、GCLの全スタッフ18名が日常業務の主要インターフェースとして利用している。

本プロジェクトを通じて、業務分析、システム設計、データエンジニアリング、ワークフロー自動化、システム連携、プロジェクト推進、および技術ドキュメント整備に関する実務経験を得た。

## 2. 背景と課題分析

### 2.1 導入前の業務環境

従来、GCLの主要業務は以下の3種類のExcelファイルを中心に管理されていた。

- 勤務予定表
- 勤務報告書
- 予約管理表

これらは独立して管理され、ファイル間の情報連携は行われていなかった。

学生スタッフは勤務予定から勤務時間を確認し、勤務報告書へ手作業で転記していた。

大人スタッフも勤務可能時間を予約管理表へ転記する必要があり、情報の更新や確認に複数のファイルを使用していた。

また、外部利用者が予約管理表を直接編集できる環境であったため、予約情報の誤削除や予期しない変更が発生する可能性があった。

### 2.2 プロジェクト目標

本プロジェクトでは、以下の4つを主要な目標とした。

1. **業務プロセス改善：** 分散していた管理業務を統合し、手続きの標準化を進める。
2. **情報の標準化：** 一貫したデータ構造を構築する。
3. **業務自動化：** 情報転記や書類作成などの反復作業を自動化する。
4. **技術的継続性：** 保守、技術移管、および将来的なシステム移行を考慮した環境を整備する。

単純にExcelをアプリケーションへ置き換えるのではなく、利用者、業務プロセス、情報、および外部サービスを接続する統合型の業務環境を構築することを目指した。

## 3. プロジェクト推進と要件定義

### 3.1 現状調査と初期設計

2026年4月から8月にかけて、既存の事務手続きと情報管理方法を調査した。

大人スタッフおよび学生スタッフが勤務予定、勤務報告、予約をどのように管理しているかを確認し、情報の重複入力、手作業への依存、業務間の分断などの課題を整理した。

その後、初期の技術方針とシステム構成を独自に検討・策定し、大人スタッフとの相談を通じて必要な機能や運用要件を確認した。

組織側の要求を技術的な機能へ落とし込みながら、既存の大学事務手続きとの互換性を維持することを重視した。

### 3.2 要件と機能設計

システムは、主に大人スタッフと学生スタッフの2つの利用者区分を想定して設計した。

|業務領域|大人スタッフ|学生スタッフ|
|---|---|---|
|勤務予定|確認・承認|提出・確認|
|勤務報告|確認・承認・差し戻し|提出・編集|
|予約|申請管理・担当者割当|担当予約の確認|
|イベント|登録・編集・管理|開催情報の確認|
|スタッフ|スタッフ情報管理|プロフィール更新|

その他、多言語対応、外部予約受付、自動通知、構造化データ管理、およびバックアップを要件に含めた。

特に、外部予約受付と内部の業務管理を分離し、外部利用者に内部Excelファイルの直接編集権限を与えない構成を採用した。

## 4. 本番システムのアーキテクチャ

### 4.1 全体構成

本番システムは、内部業務をMicrosoft 365のサービスで管理し、外部予約サイトをVercel上で運用する構成とした。

システムは以下の3つの役割に分けられる。

- **アプリケーション層：** 利用者とのインターフェースおよび役割別機能。
- **自動化・処理層：** ワークフロー制御、情報処理、通知。
- **データ層：** 月次業務情報、統合記録、バックアップ。
```mermaid
flowchart TB
    subgraph USERS["内部利用者"]
        A[大人スタッフ]
        B[学生スタッフ]
    end

    subgraph APP["アプリケーション層"]
        C[Power Apps]
    end

    subgraph AUTOMATION["自動化・処理層"]
        D[Power Automate]
        E[Office Scripts]
    end

    subgraph STORAGE["データ管理層"]
        F[当月業務用Excel]
        G[GCL統合データ]
        H[SharePoint Lists]
    end

    subgraph EXTERNAL["外部予約システム"]
        I[Flutter Web予約サイト]
        J[Vercel Serverless API]
    end

    A --> C
    B --> C
    C --> D
    D --> E
    D --> F
    F --> G
    D --> H
    I --> J
    J --> D
    D --> I
```

### 4.2 アプリケーション層：Power Apps

内部利用者向けに、役割別機能を備えた単一のPower Appsアプリケーションを開発した。

実装した画面は以下のとおりである。

- 大人スタッフ向け：5画面。
- 学生スタッフ向け：4画面。

勤務予定、勤務報告、予約、イベント、およびスタッフ管理などの業務を同一アプリケーションから操作できる。

また、Microsoftの翻訳サービスを利用した多言語対応を導入した。

### 4.3 自動化層：Power Automate

Power Automateを業務処理の中心として使用した。

ワークフローは、以下の複数の起動方式に対応している。

- Power Appsの画面操作による起動。
- 管理者による手動起動。
- スケジュールによる自動起動。
- HTTPリクエストによる外部連携。

各ワークフローは、データの取得、変換、転送、通知、およびバックアップなどの処理を担当する。

### 4.4 データ処理：Office Scripts

実装時の管理対象として、4つのOffice Scriptsを開発した。

主な処理内容は以下のとおりである。

- Excelのマトリクス形式の勤務予定を構造化データへ変換。
- 印刷用レイアウトの勤務報告書や予約情報を解析・変換。
- 正式な月次勤務報告書テンプレートの生成。
- 自動化ワークフローから受け取った情報を利用した帳票へのデータ反映。

特に、日本の大学事務で使用される正式な勤務報告書の生成では、令和年表記、勤務時間の書式、合計時間の計算、印刷レイアウトなどを考慮した。

これにより、既存の大学事務・人事関連書類との互換性を維持しながら、情報入力と帳票生成の自動化を実現した。

### 4.5 データ管理とバックアップ

2つのExcelワークブックを異なる目的で使用している。

**当月業務用ワークブック**

現在の業務情報の入力、更新、および処理を担当する。

**GCL統合データワークブック**

業務情報を集約し、過去の記録を管理する。

また、勤務報告、勤務予定、予約の各業務について、3つのSharePoint Listsを追加のバックアップとして使用している。

日次および定期的な自動処理によって、必要な情報をバックアップ構造へ転送する。

### 【スクリーンショット 1：Power Appsの内部アプリケーション】

**配置場所：** 4.2節の直後。

**撮影対象：**

- 大人スタッフ用ホーム画面。
- 学生スタッフ用ホーム画面。
- 可能であれば、ナビゲーションや役割別表示が分かる状態。

推奨ファイル名：

`images/01_power_apps_architecture.png`

!Power Appsの役割別画面

_図1. Power Appsによる役割別業務インターフェース_

## 5. 業務プロセス設計と自動化

### 5.1 勤務予定管理

学生スタッフはPower Appsから翌月の勤務可能時間を提出する。

大人スタッフは提出情報を確認し、勤務負担の調整を行ったうえで承認する。

主な運用ルールは以下のとおりである。

- 毎月20日～25日：学生スタッフによる勤務可能時間の提出。
- 毎月25日～30日：大人スタッフによる勤務調整。
- 留学生の月間勤務時間上限：25時間。
- 上限超過時：勤務予定を修正する。
- 承認後：Power Appsから勤務予定を確認できる。
- 定期処理：GCL統合データおよびSharePoint Listsへのバックアップ。

この仕組みにより、勤務可能時間の手作業による集約や共有ファイルの直接編集を削減した。

### 5.2 勤務報告の自動生成

勤務報告の処理では、承認済みの勤務予定を基に、Power Automateが勤務報告用のデータを生成する。

平日の20:00（日本時間）に実行されるスケジュール処理では、承認済みの勤務予定を取得し、対応する勤務報告レコードを作成する。

学生スタッフはPower Appsから報告内容を入力する。

活動内容には定型項目を用意し、必要に応じて自由記述も可能とした。また、実際の勤務開始・終了時刻は編集できる。

毎週水曜日10:00には、活動内容が未入力の報告を対象にリマインドメールを送信する。

大人スタッフは提出された報告を確認し、承認または差し戻しを行う。

承認済みの情報はバックアップへ転送され、月2回の正式な勤務報告書生成処理にも利用される。

これにより、勤務予定と勤務報告の情報連携を実現し、同じ情報を複数回入力する必要性を減らした。

### 5.3 外部予約システムとの連携

外部予約サイトはFlutter Webで開発し、Vercel上にホスティングしている。

バックエンドにはTypeScriptによるServerless Functionsを使用した。

主なAPIエンドポイントは以下のとおりである。

|Endpoint|Method|用途|
|---|---|---|
|`/api/booking`|POST|予約可能情報の取得|
|`/api/reservation`|POST|予約申請情報の送信|

これらのAPIは、設定されたPower AutomateのHTTPエンドポイントへリクエストを転送する。

予約処理は以下の流れで実行される。

```mermaid
flowchart TD
    A[外部利用者] --> B[Vercel予約サイト]
    B --> C[Serverless HTTP API]
    C --> D[Power Automate]
    D --> E[業務データへの記録]
    E --> F[Power Appsでの確認]
    F --> G{予約判断}
    G -->|承認| H[担当者割当・確定]
    G -->|却下| I[予約却下]
    H --> J[自動メール通知]
    I --> J
    J --> K[外部申請者]
```

大人スタッフは、予約の承認、却下、担当者の再割当、キャンセル、および日程変更を行うことができる。

予約ステータスが変更されると、Power Automateが外部申請者へメールを送信する。

この設計により、外部利用者と内部業務データの間に明確なアクセス境界を設けた。

### 【スクリーンショット 2：予約サイトと内部管理画面】

**配置場所：** 5.3節の直後。

**撮影対象：**

- Vercelで公開している外部予約サイト。
- 大人スタッフ向け予約管理画面。
- 予約の承認・担当者割当・ステータス表示が分かる画面。

推奨ファイル名：

`images/02_reservation_integration.png`

!外部予約サイトと内部予約管理画面

_図2. 外部予約受付と内部業務管理の連携_

## 6. 過去データの整理とデータエンジニアリング

対象期間は2025年4月から2026年7月までである。

4つの主要フォルダ、50個のExcelファイル、およびWebページ上の記録を対象に、過去情報の収集、整理、標準化を行った。

元データには欠損、重複、書式の不統一、および非構造化されたレイアウトが含まれていた。

Microsoft Office ScriptsとPower Automateを使用して情報を収集・整理し、構造化データへ変換した。

その結果、以下の合計4,027件の記録を復元した。

|データ分類|件数|
|---|---|
|勤務報告|1,328|
|勤務予定|2,427|
|予約|264|
|活動|8|
|**合計**|**4,027**|

収集した情報は大人スタッフとの確認を通じて検証した。

この作業の主な成果は、過去の情報を統一された形式へ整理し、検索、集計、期間比較、および将来的なKPI計算に活用できるデータ構造を構築したことである。

なお、4,027件は復元された記録数であり、ユニークな人物数やイベント数を意味するものではない。

## 7. システム導入と運用結果

### 7.1 導入状況

2026年9月から段階的にシステムを導入した。

2026年12月時点では、GCLの全スタッフ18名が日常業務の主要インターフェースとして利用している。

|実装項目|現在の構成|
|---|---|
|Power Apps画面|9|
|大人スタッフ画面|5|
|学生スタッフ画面|4|
|Office Scripts|4|
|SharePointバックアップリスト|3|
|利用者数|18名|

Power Automateについては、複数の業務処理を異なる起動方式で連携させている。

### 7.2 運用上の成果

**勤務報告**

- 学生1人あたり月約14件。
- 15名全体で月約210件と推計。
- 1日分の提出は実際の利用状況において1分未満。
- 勤務時間などの基本情報を自動入力。

**予約管理**

- 2026年9月～11月に約30件の予約を記録。
- 大人スタッフによる予約一覧全体の確認は15分未満。
- 外部利用者へのステータス通知を自動化。

**利用者からの評価**

3名すべての大人スタッフから、情報表示の改善、手作業の削減、書類の標準化、および管理業務の迅速化について肯定的な評価を得た。

また、学生スタッフからの情報表示に関する軽微な改善要望にも対応した。

### 7.3 測定上の制約

導入前の業務時間を体系的に測定していなかったため、業務時間の削減率を定量的に示すことはできない。

また、稼働率の独立した監視や、過去の障害記録との比較も実施していない。

そのため、信頼性に関する結果は、運用開始後の観察に基づくものであり、統計的に証明された改善値ではない。

### 【スクリーンショット 3：勤務報告の自動化】

**配置場所：** 7.2節の勤務報告の直後。

**撮影対象：**

- Power Apps上の勤務報告入力画面。
- 自動入力された勤務予定時間。
- 大人スタッフの承認画面。

推奨ファイル名：

`images/03_working_report_automation.png`

!勤務報告の自動化画面

_図3. 勤務予定と勤務報告の情報連携_

## 8. 技術ドキュメントと代替実装

### 8.1 GitHubによる技術ドキュメント整備

本プロジェクトのソースコードと技術資料は、以下のGitHubリポジトリで公開している。 https://github.com/t48189588-del/gcl_personnel

主な内容は以下のとおりである。

- Power Automateのワークフロー仕様。
- Office Scriptsおよびデータ構造。
- Excel・SharePointのテーブル仕様。
- 業務プロセスの技術資料。
- 日英対応のアニメーション付き業務フロー。
- 開発環境の構築およびデプロイ手順。
- Flutterによる代替実装。
- 技術的な再現を支援するLLM用プロンプト。

アニメーション付き業務フローは、予約、勤務予定、勤務報告の各プロセスを英語と日本語で可視化するために作成した。

GitHub Pagesのデプロイ環境では、ドキュメントおよびコンパイル済みアプリケーションを公開できる構成としている。

### 8.2 Flutterによる代替実装

Microsoftのサービスが利用できなくなった場合や、将来的に別の技術環境へ移行する必要が生じた場合に備え、独立したFlutterアプリケーションも開発した。

このアプリケーションは、Hiveによるローカルデータ保存を中心とした構成である。

主な技術要素は以下のとおりである。

- Flutter / Dart
- Providerによる状態管理
- Hiveによるローカルデータ保存
- Excel・CSVの入出力
- 英語・日本語対応
- 勤務予定および勤務報告の管理
- イベント・スタッフ情報管理

Dockerや環境構築用のスクリプトも用意し、開発環境の再現性を考慮した。

このアプリケーションはGitHub Pagesへのコンパイル済みビルドの公開実績があるが、現在のGCLの日常業務では使用していない。

あくまで代替実装および技術的な検証を目的としたものであり、本番システムの稼働中バックアップサービスではない。

### 8.3 技術的な継続性

現在の本番システムは、Microsoft 365のサービスとライセンス、およびVercel上の外部予約サイトに依存している。

代替実装と技術ドキュメントは、将来的な技術移行を検討するための基盤となる。

ただし、実際の移行には追加の開発、検証、および運用移行計画が必要である。

### 【スクリーンショット 4：GitHubと技術ドキュメント】

**配置場所：** 8.1節の直後。

**撮影対象：**

- GitHubリポジトリのトップページ。
- `documentation/` ディレクトリ。
- 英語・日本語のアニメーション付き業務フロー。

推奨ファイル名：

`images/04_github_documentation.png`

!GitHubリポジトリと技術ドキュメント

_図4. 技術資料と業務プロセスの可視化_

### 【スクリーンショット 5：Flutter代替実装】

**配置場所：** 8.2節の直後。

**撮影対象：**

- Flutterアプリケーションの管理画面。
- 勤務予定またはスタッフ管理画面。
- 可能であれば、英語・日本語の切り替え画面。

推奨ファイル名：

`images/05_flutter_contingency.png`

!Flutter代替アプリケーション

_図5. Microsoft環境からの移行を想定したFlutter代替実装_

## 9. 今後の開発可能性

標準化された業務情報を活用することで、今後はより体系的な業務分析が可能になると考えられる。

**業務報告・分析**

- 月次KPI報告。
- スタッフの勤務負担分析。
- 勤務予定と実績の比較。
- 予約件数、承認率、キャンセル傾向。
- イベントやサービスの利用状況。

**データ活用**

- 学期・年度単位の履歴比較。
- インタラクティブなダッシュボード。
- 時間帯・場所別の予約需要分析。
- 業務上の傾向や課題の把握。

**AIを活用した業務支援**

- 月次報告書の自動生成。
- 業務情報の要約。
- 文書やコンテンツの作成支援。
- 外部コミュニケーションサービスとの連携。

これらは今後の開発候補であり、現在実装済みの機能や承認済みの組織要件ではない。

## 10. 本プロジェクトで示した技術・業務スキル

本プロジェクトでは、業務分析からシステム設計、開発、導入、および運用改善まで、幅広い領域を担当した。

|領域|担当内容|
|---|---|
|プロジェクト推進|開発全体の進行管理、関係者との要件確認|
|業務分析|既存業務の調査、課題抽出、プロセス改善|
|システムエンジニアリング|初期アーキテクチャと技術方針の策定|
|アプリケーション開発|Power Appsの設計・実装|
|ワークフロー開発|Power Automateによる業務自動化|
|データエンジニアリング|4,027件の過去記録の復元・標準化|
|システム連携|Vercel、HTTP API、Power Automateの連携|
|帳票自動化|Office Scriptsによるデータ処理と正式帳票生成|
|導入・運用改善|本番導入、利用者からのフィードバックへの対応|
|技術ドキュメント|再現性を考慮した技術資料と代替実装の整備|

## まとめ

本プロジェクトは、実際の組織が抱える業務上の課題を分析し、技術的な要件へ落とし込み、統合型のデジタル業務管理システムとして実装した取り組みである。

主な成果は、分散していた管理業務を、内部利用者、外部利用者、自動化ワークフロー、および構造化データを接続する一つの運用環境へ統合したことである。

単なるアプリケーション開発にとどまらず、業務プロセスの設計、複数サービス間の連携、データの標準化、運用への導入、および技術的な継続性までを考慮したプロジェクトとなった。

組織の課題を技術的な解決策へ変換し、初期設計から実際の運用まで推進した経験として、システムエンジニアリング、業務改善、およびプロジェクト推進に関する実務能力を示す事例である。

---

プロジェクト上の役割：プロジェクトリード・システムエンジニア・R&D  
組織：九州工業大学 飯塚キャンパス グローバルコミュニケーションラウンジ  
プロジェクト期間：2026年4月～12月

ソースコード・技術ドキュメント：  
https://github.com/t48189588-del/gcl_personnel

---

# Design and Implementation of an Integrated Digital Operations Management System

**Professional Project Case Study**

Global Communication Lounge (GCL)  
Kyushu Institute of Technology – Iizuka Campus, Japan

Project period: April–December 2026  
Production implementation: September 2026 onward  
Project role: Project Lead – Systems Engineering & R&D  
Operational users: 18

---

## 1. Executive Summary

The Global Communication Lounge (GCL) at Kyushu Institute of Technology's Iizuka Campus manages administrative processes involving student working schedules, working reports, external reservations, and events.

Previously, these processes relied primarily on separate Excel workbooks maintained manually by supervisors and student staff.

The fragmented environment created repeated information entry, inconsistent documentation, difficulties consolidating operational information, and insufficient control over external reservation editing.

The objective was to redesign these processes and implement an integrated digital operations management system.

I established the initial technical direction and architecture, investigated existing procedures, consulted supervisors to clarify requirements, and led the development, integration, deployment, and subsequent improvement of the platform.

The active production environment combines Microsoft Power Apps, Power Automate, Excel Online, SharePoint Lists, Office Scripts, and a Vercel-hosted external reservation portal.

By December 2026, the system had become the main operational interface for all eighteen GCL personnel.

The project demonstrates experience in project coordination, business process engineering, systems architecture, data standardization, workflow automation, application development, system integration, and technical documentation.

## 2. Organizational Problem and Project Objectives

### 2.1 Original Environment

Three separate Excel workbooks supported the principal operational processes:

- Working schedules.
- Working reports.
- Reservations.

Each workbook was independently maintained, without automated information transfer between them.

Students manually transferred working-hour information from schedules into working reports. Supervisors copied availability information into the reservation workbook.

External visitors could also directly edit shared reservation information, creating risks of accidental deletion and unexpected modifications.

Other problems included:

- Inconsistent data structures.
- Repeated manual information entry.
- Difficulty consolidating historical records.
- Incomplete submissions.
- Time-consuming document preparation.
- Limited ability to generate structured operational summaries.

### 2.2 Project Objectives

The project was established around four objectives:

1. **Process redesign:** Replace fragmented administrative procedures with integrated workflows.
2. **Information standardization:** Establish consistent operational data structures.
3. **Automation:** Reduce repeated manual work through application-based processes and workflow integration.
4. **Sustainability:** Document the implementation and establish a technical foundation for future maintenance and potential migration.

The intended outcome was not simply an application replacing Excel, but an integrated operational environment connecting users, processes, information, and external services.

## 3. Project Coordination and Requirements Engineering

### 3.1 Investigation and Planning

The project began with an investigation of existing administrative processes between April and August 2026.

I reviewed how supervisors and students managed schedules, reports, and reservations, identifying duplicated information, manual dependencies, and operational limitations.

I independently established the initial technical direction and architecture before consulting supervisors to clarify requirements and validate the proposed approach.

This allowed organizational requirements to be translated into technical functions while maintaining compatibility with existing departmental procedures.

### 3.2 Requirements and Process Design

The system was designed around two main internal user roles.

|Area|Supervisor functions|Student staff functions|
|---|---|---|
|Scheduling|Review and approve availability|Submit and view schedules|
|Working reports|Review, filter, approve, reject|Submit and edit reports|
|Reservations|Manage requests and assignments|View assigned reservations|
|Events|Create and manage events|View upcoming events|
|Staff|Manage staff records|Update personal profiles|

Additional requirements included multilingual interface support, external reservation submission, automated notifications, structured records, and backup operations.

A significant design decision was to separate external reservation submission from internal operational management rather than providing visitors with direct access to shared Excel documents.

## 4. Active Production Architecture

### 4.1 Architecture Overview

The active system uses Microsoft 365 services for internal operational management and Vercel for the external reservation portal.

The architecture separates three principal responsibilities:

- **Application layer:** User interaction and role-based functionality.
- **Automation layer:** Workflow orchestration, information processing, and notifications.
- **Data layer:** Current operational records, consolidated information, and backup records.
```mermaid
flowchart TB
    subgraph USERS["Internal users"]
        A[Supervisors]
        B[Student staff]
    end

    subgraph APP["Application layer"]
        C[Power Apps]
    end

    subgraph AUTOMATION["Automation and processing"]
        D[Power Automate]
        E[Office Scripts]
    end

    subgraph STORAGE["Operational information"]
        F[Current-month Excel]
        G[GCL Data workbook]
        H[SharePoint Lists]
    end

    subgraph EXTERNAL["External reservation service"]
        I[Flutter Web reservation portal]
        J[Vercel Serverless API]
    end

    A --> C
    B --> C
    C --> D
    D --> E
    D --> F
    F --> G
    D --> H
    I --> J
    J --> D
    D --> I
```

### 4.2 Application Layer – Microsoft Power Apps

A single Power Apps application was developed with role-based screens.

The implementation contains:

- Five supervisor screens.
- Four student staff screens.

The application provides access to scheduling, working reports, reservations, event information, and staff management.

Its interface uses Microsoft's translation service to support Japanese and international student staff.

### 4.3 Automation Layer – Power Automate

Power Automate coordinates the operational processes.

The documented automation architecture includes:

- Power Apps-initiated operations.
- Manually triggered administrative processes.
- Scheduled processing.
- HTTP-triggered external integrations.
- Email notifications.
- Data backup and transfer operations.

Automation is used to transfer information between the application, Excel workbooks, and SharePoint Lists.

### 4.4 Data Processing – Office Scripts

Four Office Scripts were developed as part of the implementation inventory.

Their documented processing responsibilities include:

- Converting matrix-based Excel schedules into structured records.
- Flattening printed-format working reports and reservation information.
- Generating official monthly working report templates.
- Populating official documents using structured information supplied by automation workflows.

An important example is the generation of Japanese official working report documents using Reiwa-era year notation, formatted working-hour fields, calculated totals, and standardized print layouts.

This integration preserves compatibility with existing administrative and HR documentation requirements.

### 4.5 Operational Data and Backups

Two Excel workbooks have distinct responsibilities.

**Current-month workbook**

Handles active operational records and current-period processing.

**GCL Data workbook**

Receives consolidated operational information and supports historical record management.

Three SharePoint Lists provide additional process-specific backup records for working reports, working schedules, and reservations.

Daily and scheduled automation supports the transfer of information into these backup structures.

### Figure 1 — Power Apps Internal Application

**Placement:** After Section 4.2.

Include:

- Supervisor application home screen.
- Student staff application home screen.
- Optionally, navigation showing role-specific functionality.

Suggested filename: `images/01_power_apps_architecture.png`

!Power Apps role-based application screens

_Figure 1. Role-based interfaces within the Power Apps application._

## 5. Workflow Engineering and Business Process Automation

### 5.1 Working Schedule Management

Students submit availability through Power Apps.

Supervisors review the information and balance the monthly workload before confirming schedules.

The documented scheduling procedure includes:

- Availability collection between the 20th and 25th.
- Supervisory workload balancing and schedule preparation.
- A monthly maximum of 25 working hours for international student staff.
- Revision of schedules exceeding the permitted limit.
- Publication of confirmed schedules through the application.
- Scheduled backup operations.

The process replaces manual consolidation and direct editing of shared scheduling workbooks.

### 5.2 Working Report Automation

The working report process connects approved schedules to report generation and subsequent supervisory approval.

A scheduled Power Automate process runs on weekdays at 20:00 JST to identify approved working schedules and generate corresponding working report records.

Students then complete their reports through Power Apps.

The application provides predefined activity descriptions and allows additional information to be entered manually. Actual working times remain editable.

A separate Wednesday 10:00 JST reminder process identifies missing activity descriptions and sends notification emails.

Supervisors review submitted reports and approve or reject them.

Approved records are transferred into backup structures. Supervisors can also initiate official working report generation twice monthly, using approved information.

This process reduces repeated information entry while preserving existing official documentation requirements.

### 5.3 Reservation Management and External Integration

The external reservation portal is a separate Flutter Web application hosted on Vercel.

Its backend integration uses TypeScript serverless functions:

- `POST /api/booking`
- `POST /api/reservation`

These functions forward requests to configured Power Automate HTTP endpoints.

The portal provides external visitors with access to available reservation periods and a structured submission form.

The workflow then proceeds through internal supervisory review.

```mermaid
flowchart TD
    A[External Visitor] --> B[Vercel Reservation Portal]
    B --> C[Serverless HTTP API]
    C --> D[Power Automate]
    D --> E[Operational Records]
    E --> F[Supervisor Review in Power Apps]
    F --> G{Reservation Decision}
    G -->|Approve| H[Confirm and Assign]
    G -->|Reject| I[Reject Request]
    H --> J[Automated Email]
    I --> J
    J --> K[External Requestor]
```

Supervisors can approve, reject, reassign, cancel, and reschedule reservations.

Status changes trigger automated email notifications.

This design provides a controlled boundary between external visitors and internal operational information.

### Figure 2 — External Reservation Integration

**Placement:** After Section 5.3.

Include:

- Vercel external reservation portal.
- Internal supervisor reservation management screen.
- Approval, assignment, and status information.

Suggested filename: `images/02_reservation_integration.png`

!External reservation portal and internal management

_Figure 2. Integration of external reservation submission and internal management._

## 6. Historical Data Engineering

The historical assessment covered April 2025 through July 2026.

The source material included four main folders, fifty Excel workbooks, and webpage-based records.

The original information contained missing entries, duplicate records, inconsistent formatting, and unstructured layouts.

I personally collected, reviewed, cleaned, and standardized the available historical information using Microsoft Office Scripts and Power Automate.

The resulting dataset contains:

|Category|Records|
|---|---|
|Working reports|1,328|
|Working schedules|2,427|
|Reservations|264|
|Activities|8|
|**Total**|**4,027**|

The recovered information was validated through supervisor consultation.

The principal contribution was the establishment of consistent structures that support filtering, aggregation, historical comparisons, and potential KPI calculations.

The recovered record count represents records rather than unique individuals or events.

## 7. Deployment, Operational Adoption, and Results

### 7.1 Implementation

The system was progressively implemented from September 2026.

By December 2026, all eighteen GCL personnel were using it as their main internal operational interface.

|Implementation area|Current inventory|
|---|---|
|Internal Power Apps screens|9|
|Supervisor screens|5|
|Student staff screens|4|
|Office Scripts|4|
|SharePoint backup Lists|3|
|Internal operational users|18|

The Power Automate implementation consists of multiple integrated workflows with different triggers and responsibilities.

### 7.2 Observed Results

**Working reports**

- Approximately 210 reports per month across fifteen students, calculated from approximately fourteen reports per student.
- Less than one minute for an individual daily submission in observed student usage.
- Automatic population of relevant working-hour information.

**Reservations**

- Approximately thirty reservations recorded between September and November 2026.
- Less than fifteen minutes for supervisors to review the entire reservation list, including assignments and statuses.
- Automated external status notifications.

**Operational feedback**

All three supervisors explicitly reported improvements in information presentation, reduced manual work, standardized documentation, and faster administrative management.

Minor improvements to student-facing data presentation were also implemented following feedback.

### 7.3 Measurement Limitations

No systematic historical task-completion measurements were maintained.

Therefore, the project cannot establish a quantified percentage reduction in administrative workload.

Similarly, the absence of formal uptime monitoring and historical incident measurements means that operational reliability findings should be treated as observations rather than statistically demonstrated improvements.

### Figure 3 — Working Report Automation

**Placement:** After the Working Reports subsection in Section 7.2.

Include:

- Student report entry screen.
- Automatically populated scheduled hours.
- Supervisor approval screen.

Suggested filename: `images/03_working_report_automation.png`

!Working report automation screens

_Figure 3. Integration of working schedules and working reports._

## 8. Technical Documentation and Contingency Development

### 8.1 Technical Documentation

The project repository is publicly available:

https://github.com/t48189588-del/gcl_personnel

It contains:

- Power Automate workflow documentation.
- Office Scripts and implementation specifications.
- Data structures and table schemas.
- Operational process documentation.
- Bilingual animated workflow presentations.
- Environment setup and deployment scripts.
- A separate Flutter implementation.
- Technical reproduction instructions and LLM-assisted documentation prompts.

The animated presentations provide visual explanations of reservation, scheduling, and working report procedures in English and Japanese.

The repository also includes GitHub Pages deployment tooling for publishing documentation and compiled application builds.

No GCL personal information or operational records are intended to be stored in the public repository.

### Figure 4 — GitHub Technical Documentation

**Placement:** After Section 8.1.

Include:

- GitHub repository overview.
- `documentation/` directory.
- Bilingual animated workflow presentation.

Suggested filename: `images/04_github_documentation.png`

!GitHub repository and workflow documentation

_Figure 4. Technical documentation and workflow visualization._

### 8.2 Flutter Contingency Implementation

A separate Flutter application was developed as an alternative implementation if the Microsoft ecosystem becomes unsuitable.

Unlike the active Microsoft 365 production system, this application uses local-first data persistence through Hive.

Its architecture includes:

- Flutter and Dart.
- Provider-based state management.
- Hive local storage.
- Excel and CSV data export.
- Data import functionality.
- English and Japanese localization.
- Scheduling and working report management.
- Event and staff management interfaces.

Docker and environment setup documentation support technical reproducibility.

The application has been compiled and published through the repository's GitHub Pages deployment process, but it is not used in daily GCL operations.

It should be understood as an alternative implementation and contingency prototype, not as an active production backup service.

### Figure 5 — Flutter Contingency Application

**Placement:** After Section 8.2.

Include:

- Flutter application dashboard.
- Scheduling or staff management screen.
- Optional language switching interface.

Suggested filename: `images/05_flutter_contingency.png`

!Flutter contingency application

_Figure 5. Alternative Flutter implementation developed for technical contingency._

### 8.3 Sustainability Considerations

The active production system depends on Microsoft 365 services and associated licensing, as well as the external Vercel-hosted reservation portal.

The contingency implementation and technical documentation provide an alternative technical direction, but migration would require additional development, validation, and operational transition planning.

## 9. Future Development Opportunities

The standardized operational information provides a foundation for more structured management analysis.

Potential developments include:

**Operational reporting**

- Monthly KPI reports.
- Staff workload distribution.
- Scheduled versus actual working hours.
- Reservation demand and approval patterns.
- Event and service utilization.

**Business intelligence**

- Historical comparisons across semesters and academic years.
- Interactive dashboards.
- Analysis of reservation demand by location and time.
- Identification of operational trends.

**AI-assisted administration**

- Automated monthly report generation.
- Summarization of operational information.
- Document and content generation.
- Integration with external communication and publishing services.

These are development proposals, not currently implemented or approved institutional requirements.

## 10. Professional Competencies Demonstrated

This project required combining organizational analysis, technical architecture, implementation, and operational coordination.

My principal responsibilities included:

|Competency|Demonstrated work|
|---|---|
|Project coordination|Managed development and coordinated requirements with supervisors|
|Business analysis|Investigated existing processes and identified operational problems|
|Systems engineering|Established the initial architecture and technology direction|
|Application development|Designed and implemented the Power Apps interface|
|Workflow engineering|Developed integrated Power Automate processes|
|Data engineering|Recovered and standardized 4,027 historical records|
|Systems integration|Connected external reservation submissions through Vercel and HTTP endpoints|
|Document automation|Developed Office Scripts for data processing and official document generation|
|Deployment and maintenance|Implemented the production system and incorporated operational feedback|
|Technical documentation|Prepared reproducible technical documentation and a contingency implementation|

## Conclusion

The GCL project demonstrates the practical application of business process transformation and systems engineering within a real organizational environment.

The central achievement was the transition from fragmented, manually maintained administrative documents to an integrated operational platform connecting internal users, external requestors, automated workflows, and structured information.

Beyond the implementation itself, the project established a foundation for future operational analysis, technical sustainability, and potential expansion.

It demonstrates experience in translating organizational problems into technical requirements, independently establishing a system architecture, coordinating implementation with stakeholders, and delivering an operational solution.

---

**Project role:** Project Lead – Systems Engineering & R&D  
**Organization:** Global Communication Lounge, Kyushu Institute of Technology  
**Project period:** April–December 2026

**Source code and technical documentation:**  
https://github.com/t48189588-del/gcl_personnel