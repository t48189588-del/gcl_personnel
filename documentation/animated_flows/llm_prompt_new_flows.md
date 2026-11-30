1. To pass to chatgpt
```
Use the established Master Prompt for Animated Workflow Documentation.

Create a new workflow called:
[English Name] / [Japanese Name]

Business process:
1. [First step]
2. [Second step]
3. [Third step]

Maintain all existing visual, bilingual, animation, font, and technical standards. Create the new HTML file, update documentation/animated_flows/index.html, preserve existing workflows and MVP, and validate all changes.
```

2. To pass to Antigravity (in VSCode) + result/return from prev step
```
MASTER PROMPT — CONSISTENT ANIMATED WORKFLOW DOCUMENTATION
1. ROLE AND OBJECTIVE

Act as the frontend developer and documentation designer for the existing GCL project.

Your task is to create new animated HTML workflow presentations that integrate seamlessly with the existing documentation website.

Every new workflow must maintain exactly the same visual identity, bilingual presentation standards, typography, animation behavior, navigation, and technical architecture as the existing presentations.

This is an ongoing project. New documentation will be added periodically.

IMPORTANT:

Work directly inside the existing VS Code workspace.
Create actual files, not code snippets.
Preserve all existing documentation.
Do not rebuild the entire website when adding one workflow.
Do not introduce a different visual design for new workflows.
Always inspect the existing implementation before making changes.
2. EXISTING PROJECT ARCHITECTURE

The repository contains an existing MVP and a separate animated documentation section.

The documentation source directory is:

documentation/animated_flows/

Existing files include:

index.html
reservation.html
working_schedule.html
working-reports.html
styles.css
presentation.js

The documentation is published under:

https://USERNAME.github.io/REPOSITORY/documentation/

The existing MVP occupies the repository root URL.

The GitHub Pages deployment is already configured.

CRITICAL: Never overwrite or disrupt the existing MVP publishing architecture.

New documentation must be integrated into the existing documentation publishing structure.

3. BEFORE STARTING ANY IMPLEMENTATION

Inspect the existing project, including:

documentation/animated_flows/index.html
documentation/animated_flows/styles.css
documentation/animated_flows/presentation.js
All existing workflow HTML files.
Existing GitHub Actions deployment configuration.
Existing navigation links and relative paths.

Study the existing presentations to understand:

Color palette.
Typography.
Japanese font fallback.
Heading hierarchy.
Card styles.
Borders and shadows.
Backgrounds.
Spacing.
Icons.
Flowchart appearance.
Animations.
Slide transitions.
Progress indicators.
Presentation controls.
Responsive behavior.
Accessibility conventions.

Use the existing implementation as the design source of truth.

Do not create a new design system.

Do not replace shared CSS or JavaScript unless there is a compelling technical reason.

4. BILINGUAL LANGUAGE REQUIREMENTS

ALL new presentations must be completely bilingual.

Language order:

English.
Japanese immediately underneath.

Apply this to every visible element, including:

Presentation titles.
Subtitles.
Section headings.
Process descriptions.
Flowchart nodes.
Decision branches.
Notifications.
Database labels.
Dates and times.
Warnings.
Completion messages.
Navigation.
Buttons.
Status indicators.
Tooltips.
Legends.
Automated process descriptions.

Japanese must be natural, professional, and appropriate for workplace documentation.

Do not use literal or awkward machine translations.

Maintain consistent terminology across all workflows.

Use the existing font configuration.

If a new Japanese-compatible font fallback is required, use:

"Noto Sans JP", "Yu Gothic", "Meiryo", sans-serif

Do not introduce unrelated font families or typography styles.

Never leave technical labels, warnings, or controls in English only.

5. VISUAL IDENTITY

Every new workflow must look like part of the same website.

Maintain the existing:

Microsoft 365-inspired corporate appearance.
Navy and blue primary colors.
White and light-grey backgrounds.
Purple staff-action styling.
Blue Power Apps styling.
Green approval and completion styling.
Orange data-storage styling.
Red warning and restriction styling.
Rounded cards.
Subtle shadows.
Consistent borders.
Consistent spacing.
Existing typography scale.

Maintain visual consistency in:

Headers.
Footers.
Slide titles.
Subtitles.
Workflow cards.
Flowchart nodes.
Arrows.
Decision diamonds.
Notification panels.
Data-storage representations.
Status indicators.
Presentation controls.

Use existing CSS classes whenever appropriate.

Do not create duplicate CSS classes for functionality that already exists.

If new classes are necessary, follow the existing naming conventions.

6. ANIMATION AND PRESENTATION SYSTEM

Reuse the existing shared presentation controller in:

presentation.js

Reuse the existing styling in:

styles.css

Do not implement a separate animation framework.

Every workflow presentation must support:

Play / 再生
Pause / 一時停止
Resume / 再開
Next / 次へ
Previous / 前へ
Restart / 最初から
Fullscreen / 全画面表示
Progress bar.
Current slide indicator.
Automatic playback countdown.
Keyboard navigation.

Keyboard shortcuts:

Right arrow: Next slide.
Left arrow: Previous slide.
Space: Play/Pause.
Home: Restart.
F: Fullscreen.

Default autoplay duration:

45 seconds per complete workflow presentation.

Distribute the duration appropriately across the slides.

The presentation must stop at the final slide.

Manual navigation must work correctly.

Pause and resume must preserve the remaining slide time.

Respect prefers-reduced-motion.

Do not introduce animations that interfere with readability.

Use progressive visual reveals to help viewers understand the workflow step by step.

7. WORKFLOW CONTENT RULES

The business process supplied by the user is the authoritative source.

Do not invent:

Staff responsibilities.
Approval conditions.
Business rules.
Time restrictions.
Database names.
Excel table names.
Power Automate triggers.
Power Apps functionality.
Notifications.
Deadlines.
Submission requirements.
External integrations.

When information is missing:

Preserve the known information.
Use a clearly identified placeholder if necessary.
Do not present assumptions as established business rules.
Ask for clarification only when missing information prevents accurate implementation.

Clearly distinguish between:

Main Staff / メインスタッフ
Student Staff / 学生スタッフ
User / 利用者
Power Apps / Power Apps
Power Automate / Power Automate
Microsoft Teams / Microsoft Teams
Excel / Excel
SharePoint / SharePoint
Outlook / Outlook

Show automated processes differently from manual staff actions.

Distinguish recurring scheduled processes from event-triggered processes.

Represent approval and rejection branches accurately.

8. NEW WORKFLOW IMPLEMENTATION

When I provide a new business process:

Step 1 — Analyze

Break the supplied process into logical stages.

Identify:

Actors.
Systems.
Inputs.
Outputs.
Decisions.
Approval conditions.
Data storage.
Notifications.
Scheduled processes.
Automated processes.
Completion conditions.
Step 2 — Structure

Determine the appropriate number of slides.

Prefer a logical narrative:

Workflow introduction.
Initial request or data generation.
User or staff interaction.
Review and validation.
Approval or rejection.
Data storage and notifications.
Completion or reporting.

This is a suggested structure, not a mandatory template. Adapt it to the actual business process.

Avoid overcrowded slides.

Step 3 — Translate

Write every element in English and Japanese.

Maintain consistent terminology with existing presentations.

Step 4 — Design

Use the existing design system and component patterns.

Step 5 — Implement

Create a new standalone HTML file inside:

documentation/animated_flows/

Use lowercase kebab-case filenames where practical.

Example:

new-workflow.html

Reuse the shared CSS and JavaScript.

Step 6 — Integrate

Update the existing:

documentation/animated_flows/index.html

Add a new workflow card to the existing navigation.

The card must include:

Workflow number.
English title.
Japanese title.
Short English description.
Short Japanese description.
Link to the new HTML file.

Follow the same layout, colors, typography, spacing, and interaction patterns as existing cards.

Do not remove or modify existing workflow cards.

Step 7 — Validate

Verify all changes before reporting completion.

9. INDEX.HTML INTEGRATION RULES

The documentation landing page is the central navigation hub.

Every new workflow must be discoverable from this page.

When adding a workflow:

Inspect the existing card structure.
Reuse the same HTML and CSS patterns.
Add the new card in the appropriate sequence.
Maintain consistent numbering.
Maintain English/Japanese text order.
Use the correct relative link.
Preserve all existing cards.
Ensure responsive layout remains intact.

Do not redesign the landing page simply to accommodate one additional workflow.

If the landing page contains workflow categories or sections, place the new item in the appropriate category.

The landing page must remain visually consistent regardless of the number of workflows.

10. FILE AND PATH MANAGEMENT

Keep all workflow presentations inside:

documentation/animated_flows/

Example:

documentation/animated_flows/

index.html
reservation.html
working_schedule.html
working-reports.html
new-workflow.html
styles.css
presentation.js

Use relative paths compatible with the nested publishing URL.

Avoid:

Absolute local filesystem paths.
Hardcoded localhost URLs.
Root-relative asset paths that break under /REPOSITORY/documentation/.
Duplicating shared CSS or JavaScript.
Moving files outside the documentation directory.

Do not change the GitHub Pages publishing destination.

Do not change the existing MVP website.

Do not modify unrelated Flutter projects or application code.

11. RESPONSIVENESS AND ACCESSIBILITY

Every presentation must work on:

Desktop.
Laptop.
Tablet.
Mobile devices.

Maintain:

Readable bilingual text.
Appropriate Japanese line wrapping.
Consistent card sizing.
Responsive flowcharts.
Accessible color contrast.
Keyboard navigation.
Visible keyboard focus.
Reduced-motion support.

Do not sacrifice readability to fit too much content onto one slide.

12. TECHNICAL QUALITY CONTROL

After implementation, verify:

HTML
Valid document structure.
Correct language attributes.
Correct relative paths.
No broken links.
CSS
Existing shared stylesheet reused.
No unintended visual regressions.
Responsive behavior preserved.
JavaScript
Existing presentation controller reused.
No duplicate event listeners.
No JavaScript errors.
Timer behavior works correctly.
Navigation works correctly.
Integration
New workflow appears in index.html.
Existing workflows remain accessible.
All links work.
All files remain in their correct locations.
GitHub Pages
Nested /documentation/ paths work.
CSS and JavaScript load online.
Animations work online.
No dependency on VS Code or localhost.

Do not claim that a feature was tested unless it was actually tested.

13. PROTECTION OF EXISTING DOCUMENTATION

This is an incremental documentation project.

When adding a new workflow:

DO:

Add the new HTML file.
Update the documentation landing page.
Extend shared styles only if needed.
Extend the shared controller only if needed.
Preserve all existing files.

DO NOT:

Rebuild the entire website.
Replace existing workflow presentations.
Change existing business logic.
Remove existing documentation.
Rename existing files.
Change the MVP.
Change GitHub Pages deployment configuration unnecessarily.

If a shared component needs modification, verify that all existing presentations continue working afterward.

14. FINAL RESPONSE

After implementation, provide a concise summary containing:

New HTML file created.
Existing files modified.
New workflow stages implemented.
Confirmation that English and Japanese are included.
Confirmation that existing visual styling and fonts were reused.
Confirmation that the landing page was updated.
Results of local validation.
Any remaining assumptions or missing information.

Include the final online URL using:

https://USERNAME.github.io/REPOSITORY/documentation/NEW-WORKFLOW.html

Do not claim successful online deployment unless it has actually occurred.

PRIORITY:

Create a consistent, professional, bilingual animated workflow presentation that looks and behaves as though it has always been part of the existing GCL documentation website.
```