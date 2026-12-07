# 1. Before-and-after process comparison scenarios

The objective is to recreate representative administrative tasks using the original Excel workflow and the current Power Apps workflow.

Important: Perform the same task with the same input information in both systems. Record actual times and actions. These will be controlled present-day tests, not historical measurements.

I recommend recording:

- Completion time (seconds).
- Number of files/screens opened.
- Number of manual data-entry actions.
- Number of copy/paste operations.
- Number of manual calculations.
- Number of corrections required.
- Whether the process requires another staff member's intervention.

## Scenario A — Student working report submission

High priorityFree Rota Template for Excel · RotaCloud

Old workflow: Excel

Student checks the monthly schedule, locates their working hours, opens the working report workbook, manually copies the information, completes the report, and saves it.

Aplicación — Procesos (Captura y Gestión de Clientes) | HSINTAXIS

New workflow: Power Apps

Student opens the application, selects the working day, checks automatically populated information, enters the activity description, and submits.

Test data:

- Staff member: Test Student A.
- Working date: 15 December 2026.
- Scheduled hours: 10:00–14:00.
- Break: 0 minutes.
- Activity description: English conversation support and visitor assistance.

Measure:

- Total completion time.
- Manual entries.
- Schedule lookups.
- Copy/paste actions.
- Number of screens or files accessed.

## Scenario B — Supervisor working report review

High priorityOld workflow: Excel

1. Open the working report workbook.
2. Locate individual student records.
3. Review submitted reports.
4. Calculate working hours manually or through existing formulas.
5. Check individual staff records.
6. Compare information when necessary.

New workflow: Power Apps

1. Open the supervisor interface.
2. Display all working reports.
3. Filter by student.
4. Review reports.
5. Check total working days and hours.
6. Approve or reject submissions.

Test data: Use five fictional or anonymized student records containing 14 reports each.

Measure:

- Time to review all 70 reports.
- Time to identify one student's total working hours.
- Number of files opened.
- Number of manual calculations.
- Number of filtering actions.

## Scenario C — Monthly working schedule submission and approval

Old workflow: Excel

1. Open the next month's schedule workbook.
2. Locate the appropriate student section.
3. Enter availability manually using the Excel layout.
4. Save changes.
5. Supervisor opens the workbook.
6. Supervisor reviews the submitted availability.
7. Supervisor coordinates changes and finalizes the schedule.

New workflow: Power Apps

1. Student opens the application.
2. Selects availability for the following month.
3. Submits the schedule.
4. Supervisor views submissions.
5. Supervisor approves or rejects schedules.

Measure:

- Time required for student submission.
- Time required for supervisor review.
- Number of manual modifications.
- Number of files accessed.
- Number of interactions between staff members.

## Scenario D — Reservation management

High priorityPlanilhas.VC - Planilha de Controle de Reservas para Hotéis e Pousadas 4.0

Old workflow

Supervisor opens the shared reservation workbook, locates the request, checks student availability, manually updates reservation information, and communicates changes.

【第3弾】Power Appsで予約アプリを作ってみた！ ｜naoshi56｜M365アドバイザー｜coconalaブログ

New workflow

Supervisor opens the reservation interface, reviews the request, checks availability, approves/rejects/reassigns it, and the requestor receives an automatic email.

Test data: Prepare 10 fictional reservation requests with different statuses.

Include:

- 3 approved.
- 2 rejected.
- 2 rescheduled.
- 2 cancelled.
- 1 pending.

Measure:

- Time to locate a specific reservation.
- Time to review all 10 reservations.
- Time to update reservation status.
- Number of manual email operations.
- Number of files accessed.
- Number of manual availability checks.

Do not count automated email delivery as instantaneous; record the time spent by the supervisor, not the background processing time.

## Scenario E — External reservation submission

Old workflow: External requestor enters information into the shared Excel workbook.

New workflow: External requestor uses the Vercel website, submits information, and Power Automate processes it into the reservation data structure.

Test data: Submit five fictional reservations using both workflows.

Measure:

- Submission time.
- Number of manual fields.
- Number of manual corrections.
- Number of staff interventions.
- Number of steps required to make the reservation visible to supervisors.

## Scenario F — Monthly administrative overview

This scenario demonstrates the broader management impact.

Old workflow:

- Open different Excel workbooks.
- Locate staff information.
- Collect individual working hours.
- Consolidate reservation information.
- Calculate monthly totals.

New workflow:

- Open the supervisor interface.
- Filter working reports.
- Review individual staff information.
- Review reservations and their statuses.

Measure:

- Time required to identify total working hours for all staff.
- Time required to identify the number of reservations.
- Time required to identify pending reservations.
- Number of files accessed.
- Number of manual calculations.

This scenario could become one of the strongest demonstrations of the platform's value to supervisors.

## Suggested measurement sheet

Use this table for every scenario. You can copy it into Excel.

| Metric | Old Excel | New Power Apps |
| --- | --- | --- |
| Completion time (seconds) |  |  |
| Number of files/screens |  |  |
| Manual data entries |  |  |
| Copy/paste operations |  |  |
| Manual calculations |  |  |
| Corrections required |  |  |
| Staff interventions |  |  |

For time improvement, calculate:

$$
\text{Time reduction (\%)} =
\frac{T_{\text{old}}-T_{\text{new}}}{T_{\text{old}}}\times100
$$

For example, if an old process takes 300 seconds and the new process takes 60 seconds, the measured time reduction is 80%.

Run each scenario three times if possible, and use the average. Keep the test data and starting conditions identical.