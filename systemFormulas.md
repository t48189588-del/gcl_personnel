# Power apps
## App OnStart property

```
With(
    {
        CurrentNow: Now(),
        TargetEmail: User().Email
    },
    Set(
        varCurrentUserRecord,
        LookUp(
            スタッフ,
            メール = TargetEmail
        )
    );
    Set(
        varCleanLanguageCode,
        Trim(
            Mid(
                varCurrentUserRecord.UI_language,
                Find(
                    "-",
                    varCurrentUserRecord.UI_language
                ) + 1
            )
        )
    );
    Set(
        varCurrentDecimalHour,
        Hour(CurrentNow) + (Minute(CurrentNow) / 60)
    );
    With(
        {
            CurrentMinutes: Minute(CurrentNow),
            CurrentSeconds: Second(CurrentNow)
        },
        Set(
            varDynamicDuration,
            ((If(
                CurrentMinutes < 30,
                30 - CurrentMinutes,
                60 - CurrentMinutes
            ) * 60) - CurrentSeconds) * 1000
        )
    )
);
With(
    {
        OffsetMin: TimeZoneOffset(),
        BaseDate: Today()
    },
    Set(
        varTokyoToday,
        DateAdd(
            BaseDate,
            -OffsetMin,
            TimeUnit.Minutes
        )
    );
    ClearCollect(
        schedules,
        // Step 1: Pull all official working schedule records (normalized to your 6 fields)
        ForAll(
            workingSchedules,
            {
                id: Id,
                staff: staff,
                date: date,
                localStartDateTime: DateAdd(
                    DateTimeValue(startDateTime),
                    -540,
                    TimeUnit.Minutes
                ),
                localEndDateTime: DateAdd(
                    DateTimeValue(endDateTime),
                    -540,
                    TimeUnit.Minutes
                ),
                shiftHours: Round(
                    calculatedHours,
                    2
                ),
                location: location,
                status: status
            }
        ),
    // Step 2: Append availability records ONLY if a matching staff + date does NOT exist in the working schedule
        ForAll(
            Filter(
                availabilitySchedule As addio,
                IsBlank(
                    LookUp(
                        workingSchedules,
                        staff = addio.staff && Text(
                            date,
                            "yyyy-mm-dd"
                        ) = Text(
                            addio.date,
                            "yyyy-mm-dd"
                        )
                    )
                )
            ),
            {
                staff: staff,
                date: date,
                localStartDateTime: DateAdd(
                    DateTimeValue(startDateTime),
                    -540,
                    TimeUnit.Minutes
                ),
                localEndDateTime: DateAdd(
                    DateTimeValue(endDateTime),
                    -540,
                    TimeUnit.Minutes
                ),
                location: location,
                shiftHours: Round(
                    hours,
                    2
                ),
                status: status
            }
        )
    );
    ClearCollect(
        col30MinScheduleSlots,
        Ungroup(
            ForAll(
                schedules,
                With(
                    {
                        totalSlots: RoundUp(
                            (Value(localEndDateTime) - Value(localStartDateTime)) / (1000 * 60 * 30),
                            0
                        )
                    },
                    ForAll(
                        Sequence(totalSlots),
                        {
                            id: id,
                            staff: staff,
                            change: false,
                            date: DateValue(date),
                            // Exactly 30 min window calculation
                            localStartDateTime: DateAdd(
                                localStartDateTime,
                                (Value - 1) * 30,
                                TimeUnit.Minutes
                            ),
                            localEndDateTime: DateAdd(
                                localStartDateTime,
                                Value * 30,
                                TimeUnit.Minutes
                            ),
                            location: location,
                            status: status,
                            turn: If(
                                TimeValue(localStartDateTime) < Time(
                                    15,
                                    0,
                                    0
                                ),
                                1,
                                2
                            )
                        }
                    )
                )
            ),
            Value
        )
    );
    
);
With(
    {
        FirstDayOfMonth: Date(
            Year(Now()),
            Month(Now()),
            1
        ),
        LastDayOfMonth: DateAdd(
            Date(
                Year(Now()),
                Month(Now()) + 1,
                1
            ),
            -1,
            TimeUnit.Days
        ),
        CalcCurrentMonthStart: Date(
            Year(Today()),
            Month(Today()),
            1
        )
    },
    ClearCollect(
        reports,
        Filter(
            workingReports,
            scheduledStart >= FirstDayOfMonth And scheduledStart <= LastDayOfMonth
        )
    );
    Set(
        gblCurrentMonthStart,
        CalcCurrentMonthStart
    );
    Set(
        gblNextMonthStart,
        DateAdd(
            CalcCurrentMonthStart,
            1,
            TimeUnit.Months
        )
    );
    Set(
        gblNextMonthEnd,
        DateAdd(
            DateAdd(
                CalcCurrentMonthStart,
                2,
                TimeUnit.Months
            ),
            -1,
            TimeUnit.Days
        )
    );
    If(
        IsBlank(lblSelectedMonthStart),
        Set(
            lblSelectedMonthStart,
            DateAdd(
                CalcCurrentMonthStart,
                1,
                TimeUnit.Months
            )
        )
    )
);
Set(
    varShowAllSchedules,
    false
);
Set(
    actualStart,
    ""
);
Set(
    activityStatus,
    "existing"
);
Set(
    SelectedDate,
    Today()
);
Concurrent(
    Set(
        varWelcomeText,
        MicrosoftTranslatorV2.Translate(
            varCleanLanguageCode,
            "Welcome, "
        )
    ),
    Set(
        vartodayDate,
        MicrosoftTranslatorV2.Translate(
            varCleanLanguageCode,
            Text(
                varTokyoToday,
                "mmmm dd, (ddd)"
            )
        )
    ),
    Set(
        screenHeader,
        MicrosoftTranslatorV2.Translate(
            varCleanLanguageCode,
            varCurrentUserRecord.スタッフ.Value & " - Main screen"
        )
    ),
    Set(
        varShowAll,
        MicrosoftTranslatorV2.Translate(
            varCleanLanguageCode,
            "Show all schedules"
        )
    ),
    Set(
        varReservation,
        MicrosoftTranslatorV2.Translate(
            varCleanLanguageCode,
            "Assigned Reservations"
        )
    ),
    Set(
        emptyReservations,
        MicrosoftTranslatorV2.Translate(
            varCleanLanguageCode,
            "No assigned reservation for now"
        )
    ),
    Set(
        emptyActivities,
        MicrosoftTranslatorV2.Translate(
            varCleanLanguageCode,
            "No upcoming events"
        )
    ),
    Set(
        proposedStart,
        MicrosoftTranslatorV2.Translate(
            varCleanLanguageCode,
            "所定の勤務時間始業時刻"
        )
    ),
    Set(
        proposedEnd,
        IfError(
            MicrosoftTranslatorV2.Translate(
                varCleanLanguageCode,
                "所定の勤務時間終業時刻"
            ),
            "Proposed End: "
        )
    ),
    Set(
        varActualStart,
        MicrosoftTranslatorV2.Translate(
            varCleanLanguageCode,
            "実勤務時間始業時刻"
        )
    ),
    Set(
        varActualEnd,
        MicrosoftTranslatorV2.Translate(
            varCleanLanguageCode,
            "実勤務時間終業時刻"
        )
    ),
    Set(
        varCurrentTimeOnly,
        MicrosoftTranslatorV2.Translate(
            varCleanLanguageCode,
            "Show current time block only"
        )
    ),
    Set(
        varCompleted,
        MicrosoftTranslatorV2.Translate(
            varCleanLanguageCode,
            "Completed"
        )
    ),
    Set(
        varUncompleted,
        MicrosoftTranslatorV2.Translate(
            varCleanLanguageCode,
            "available"
        )
    ),
    Set(
        varHintText,
        MicrosoftTranslatorV2.Translate(
            varCleanLanguageCode,
            "Please type your end-of-shift report summary"
        )
    ),
    Set(
        staffScheduleReminder,
        MicrosoftTranslatorV2.Translate(
            varCleanLanguageCode,
            "Shifts are set at the end of every month. Please enter your available time slots by the 25th of each month"
        )
    ),
    Set(
        upcomingAgenda,
        MicrosoftTranslatorV2.Translate(
            varCleanLanguageCode,
            "Upcoming Agenda"
        )
    ),
    Set(
        dateString,
        MicrosoftTranslatorV2.Translate(
            varCleanLanguageCode,
            "date"
        )
    ),
    Set(
        submitTime,
        MicrosoftTranslatorV2.Translate(
            varCleanLanguageCode,
            "Total available submission time (hh:mm): "
        )
    ),
    Set(
        expectedPay,
        MicrosoftTranslatorV2.Translate(
            varCleanLanguageCode,
            "Expected Pay: "
        )
    ),
    Set(
        prev,
        MicrosoftTranslatorV2.Translate(
            varCleanLanguageCode,
            "Previous"
        )
    ),
    Set(
        next,
        MicrosoftTranslatorV2.Translate(
            varCleanLanguageCode,
            "Next"
        )
    ),
    Set(
        varMonthText,
        MicrosoftTranslatorV2.Translate(
            varCleanLanguageCode,
            "週"
        )
    ),
    Set(
        varDayText,
        MicrosoftTranslatorV2.Translate(
            varCleanLanguageCode,
            "Day"
        )
    ),
    Set(
        submit,
        MicrosoftTranslatorV2.Translate(
            varCleanLanguageCode,
            "Submit"
        )
    ),
    Set(
        back2change,
        MicrosoftTranslatorV2.Translate(
            varCleanLanguageCode,
            "変更"
        )
    ),
    Set(
        confirmation,
        MicrosoftTranslatorV2.Translate(
            varCleanLanguageCode,
            "確認"
        )
    ),
    Set(
        exportCalendar,
        MicrosoftTranslatorV2.Translate(
            varCleanLanguageCode,
            "Export to calendar"
        )
    ),
    Set(
        rate,
        MicrosoftTranslatorV2.Translate(
            varCleanLanguageCode,
            "Hourly rate: "
        )
    ),
    Set(
        pendingReport,
        MicrosoftTranslatorV2.Translate(
            varCleanLanguageCode,
            Concatenate(
                Text(
                    Today(),
                    "mmmm",
                    varCleanLanguageCode
                ),
                "未記入の報告書: "
            )
        )
    ),
    Set(
        totalReport,
        MicrosoftTranslatorV2.Translate(
            varCleanLanguageCode,
            Concatenate(
                Text(
                    Today(),
                    "mmmm",
                    varCleanLanguageCode
                ),
                "記入済みの数: "
            )
        )
    ),
    Set(
        totalWorkedHours,
        MicrosoftTranslatorV2.Translate(
            varCleanLanguageCode,
            Concatenate(
                "Total worked hours for ",
                Text(
                    Today(),
                    "mmmm",
                    varCleanLanguageCode
                ),
                ": "
            )
        )
    ),
    Set(
        varfullName,
        MicrosoftTranslatorV2.Translate(
            varCleanLanguageCode,
            "氏名: "
        )
    ),
    Set(
        varnickname,
        MicrosoftTranslatorV2.Translate(
            varCleanLanguageCode,
            "nickname: "
        )
    ),
    Set(
        systemLanguage,
        MicrosoftTranslatorV2.Translate(
            varCleanLanguageCode,
            "System language"
        )
    );
    Set(
        varEmail,
        MicrosoftTranslatorV2.Translate(
            varCleanLanguageCode,
            "Email: "
        )
    ),
    Set(
        varCountry,
        MicrosoftTranslatorV2.Translate(
            varCleanLanguageCode,
            "Country: "
        )
    ),
    Set(
        varmotherLanguage,
        MicrosoftTranslatorV2.Translate(
            varCleanLanguageCode,
            "母語: "
        )
    ),
    Set(
        varOtherLanguages,
        MicrosoftTranslatorV2.Translate(
            varCleanLanguageCode,
            "他の言語: "
        )
    ),
    Set(
        varCampus,
        MicrosoftTranslatorV2.Translate(
            varCleanLanguageCode,
            "キャンパス: "
        )
    ),
    Set(
        varStaffType,
        MicrosoftTranslatorV2.Translate(
            varCleanLanguageCode,
            "Staff type: "
        )
    ),
    Set(
        varAboutMe,
        MicrosoftTranslatorV2.Translate(
            varCleanLanguageCode,
            "私について: "
        )
    ),
    Set(
        varAcademicLevel,
        MicrosoftTranslatorV2.Translate(
            varCleanLanguageCode,
            "Academic Label: "
        )
    ),
    Set(
        varWeekStart,
        DateAdd(
            Today(),
            1 - Weekday(
                Today(),
                StartOfWeek.Monday
            ),
            TimeUnit.Days
        )
    ),
    Set(
        selectedNameReports,
        First(workingReports).staff
    );
    
);
If(
    varCurrentUserRecord.スタッフ.Value <> "Main staff",
    ClearCollect(
        colNavigation,
        {
            ID: 1,
            ScreenName: MicrosoftTranslatorV2.Translate(
                varCleanLanguageCode,
                "Calendar"
            ),
            displayIcon: Icon.CalendarBlank
        },
        {
            ID: 2,
            ScreenName: MicrosoftTranslatorV2.Translate(
                varCleanLanguageCode,
                "Reports"
            ),
            displayIcon: Icon.Document
        },
        {
            ID: 3,
            ScreenName: MicrosoftTranslatorV2.Translate(
                varCleanLanguageCode,
                "Scheduling"
            ),
            displayIcon: Icon.AddToCalendar
        },
        {
            ID: 4,
            ScreenName: MicrosoftTranslatorV2.Translate(
                varCleanLanguageCode,
                "Profile"
            ),
            displayIcon: Icon.Person
        }
    );
    ClearCollect(
        tempReports,
        AddColumns(
            workingReports,
            change,
            false
        )
    );
    ,
    ClearCollect(
        colNavigation,
        {
            ID: 1,
            ScreenName: "スケジュール",
            displayIcon: Icon.CalendarBlank
        },
        {
            ID: 2,
            ScreenName: "報告書",
            displayIcon: Icon.Document
        },
        {
            ID: 3,
            ScreenName: "予約",
            displayIcon: Icon.ListScrollWatchlist
        },
        {
            ID: 4,
            ScreenName: "スタッフ",
            displayIcon: Icon.People
        },
        {
            ID: 5,
            ScreenName: "イベント",
            displayIcon: Icon.BookmarkFilled
        }
        //{ID: 6, ScreenName: MicrosoftTranslatorV2.Translate(varCleanLanguageCode, "Information"), displayIcon: Icon.Information}
    );
    
);
Set(
    varViewMode,
    "Week"
);
ClearCollect(
    colTimeAxis,
    {
        SortOrder: 1,
        DisplayTime: "11:00-11:30",
        StartTimeValue: Time(
            11,
            0,
            0
        ),
        EndTimeValue: Time(
            11,
            30,
            0
        )
    },
    {
        SortOrder: 2,
        DisplayTime: "11:30-12:00",
        StartTimeValue: Time(
            11,
            30,
            0
        ),
        EndTimeValue: Time(
            12,
            00,
            0
        )
    },
    {
        SortOrder: 3,
        DisplayTime: "12:00-12:30",
        StartTimeValue: Time(
            12,
            0,
            0
        ),
        EndTimeValue: Time(
            12,
            30,
            0
        )
    },
    {
        SortOrder: 4,
        DisplayTime: "12:30-13:00",
        StartTimeValue: Time(
            12,
            30,
            0
        ),
        EndTimeValue: Time(
            13,
            00,
            0
        )
    },
    {
        SortOrder: 5,
        DisplayTime: "13:00-13:30",
        StartTimeValue: Time(
            13,
            0,
            0
        ),
        EndTimeValue: Time(
            13,
            30,
            0
        )
    },
    {
        SortOrder: 6,
        DisplayTime: "13:30-14:00",
        StartTimeValue: Time(
            13,
            30,
            0
        ),
        EndTimeValue: Time(
            14,
            00,
            0
        )
    },
    {
        SortOrder: 7,
        DisplayTime: "14:00-14:30",
        StartTimeValue: Time(
            14,
            00,
            0
        ),
        EndTimeValue: Time(
            14,
            30,
            0
        )
    },
    {
        SortOrder: 8,
        DisplayTime: "16:00-16:30",
        StartTimeValue: Time(
            16,
            0,
            0
        ),
        EndTimeValue: Time(
            16,
            30,
            0
        )
    },
    {
        SortOrder: 9,
        DisplayTime: "16:30-17:00",
        StartTimeValue: Time(
            16,
            30,
            0
        ),
        EndTimeValue: Time(
            17,
            00,
            0
        )
    },
    {
        SortOrder: 10,
        DisplayTime: "17:00-17:30",
        StartTimeValue: Time(
            17,
            0,
            0
        ),
        EndTimeValue: Time(
            17,
            30,
            0
        )
    },
    {
        SortOrder: 11,
        DisplayTime: "17:30-18:00",
        StartTimeValue: Time(
            17,
            30,
            0
        ),
        EndTimeValue: Time(
            18,
            00,
            0
        )
    },
    {
        SortOrder: 12,
        DisplayTime: "18:00-18:30",
        StartTimeValue: Time(
            18,
            0,
            0
        ),
        EndTimeValue: Time(
            18,
            30,
            0
        )
    },
    {
        SortOrder: 13,
        DisplayTime: "18:30-19:00",
        StartTimeValue: Time(
            18,
            30,
            0
        ),
        EndTimeValue: Time(
            19,
            00,
            0
        )
    },
    {
        SortOrder: 14,
        DisplayTime: "19:00-19:30",
        StartTimeValue: Time(
            19,
            0,
            0
        ),
        EndTimeValue: Time(
            19,
            30,
            0
        )
    },
    {
        SortOrder: 15,
        DisplayTime: "19:30-20:00",
        StartTimeValue: Time(
            19,
            30,
            0
        ),
        EndTimeValue: Time(
            20,
            00,
            0
        )
    }
);
ClearCollect(
    colStaffList,
    Sort(
        Distinct(
            ShowColumns(
                Filter(
                    スタッフ,
                    スタッフ.Value <> "Main staff"
                ),
                nickname
            ),
            nickname
        ),
        Value
    )
);
ClearCollect(
    monthSelector,
    {
        text: "1月",
        value: 1
    },
    {
        text: "2月",
        value: 2
    },
    {
        text: "3月",
        value: 3
    },
    {
        text: "4月",
        value: 4
    },
    {
        text: "5月",
        value: 5
    },
    {
        text: "6月",
        value: 6
    },
    {
        text: "7月",
        value: 7
    },
    {
        text: "8月",
        value: 8
    },
    {
        text: "9月",
        value: 9
    },
    {
        text: "10月",
        value: 10
    },
    {
        text: "11月",
        value: 11
    },
    {
        text: "12月",
        value: 12
    }
)
```
# Power automate

# Excel

Run inside GCL Data excel book
## Working schedule
### Days count
```excel
=COUNTA(UNIQUE(CHOOSECOLS(FILTER(テーブル58,テーブル58[staff]=[@ID]),2)))
```
### Worked hours
```excel
=IFERROR(SUM(CHOOSECOLS(FILTER(テーブル58,(テーブル58[staff]=[@ID])*(テーブル58[year]=YEAR(TODAY()))),11)),0)
```
## Working reports
### report hours
```excel
=IFERROR(SUM(CHOOSECOLS(FILTER(テーブル4,(テーブル4[nickname]=[@ID])*(テーブル4[year]=YEAR(TODAY()))),15)),0)
```
### submitted reports
```excel
=IFERROR(COUNTA(CHOOSECOLS(FILTER(テーブル4,(テーブル4[nickname]=[@ID])*(テーブル4[year]=YEAR(TODAY()))),16)),0)
```