---
title: "Administrator"
who: "The team that runs the reporting"
description: "Set up {name}, open a campaign, track the completion rate, send reminders, and export."
summary: "Set up the tool, run the campaign, remind people, and export."
order: 1
---

## Set up the tool

At first launch, the setup wizard guides you step by step: identity, levels of the organisation tree,
frameworks, and first campaign. Each step shows what contributors will see, and you can skip a step that has a default.

- **Frameworks**: install a template from the library (the voluntary standard VS, pay transparency, or the ESRS), compose a framework from existing KPIs, or import a file.
- **Organisations**: choose your levels and their names, and add your organisations.
- For a site that opens during the year, enter its opening date in **Open since**. The site counts in the totals from that date.
- **Accounts**: you create the accounts in the tool and give each person a role. If a space manager turns on sign-in with the company account, people sign in with it, but their accounts and roles still come from here. In **Administration › Accounts**, a **Space manager** label shows next to the role: an administrator sets up their space, a space manager sets up the whole installation.
- **Start from a backup**: you have a backup made by another server or by the all-in-one version? On an empty installation, create your account, then choose **Start from a backup** from step 2 of the wizard. On an installation in service, a space manager restores it in **Administration › Settings › Hosting**. You keep your password; the other accounts get a temporary password that you give them in **Accounts**.

## Run a campaign

1. Open a campaign for a framework and a period. Set the end date of data entry.
2. Assign the KPIs to the contributors.
3. Check the **Dashboard**. It tells you if you're on track, and where to act.
4. Send reminders to the people who have the most left to do, or turn on automatic reminders.
5. Work through the **To be handled** list: variances and unexpected values.
6. Close the campaign. Its values become the N-1 of the next one. A closed year stays as it was published. If you reopen it, you choose whether to keep the figures of the time or to recalculate with today's organisation.

## Export

Export readable tables for Excel, or CSV files, from **Import / Export**. For the voluntary standard VS, you can export the values to EFRAG's official workbook, under **Official formats**.

## Check that all is well

Go to **Administration › Settings › Health**. Each line shows **Good**, **To check** or **Failure**, and what to do. At the bottom of the page, a space manager turns on the **Email alerts**: the tool then sends an email when a backup fails, the disk is almost full or a background task stops. On a new installation, they are on as soon as the emails are set. On an installation that existed before them, they stay off until a space manager turns them on. When the server is off, the tool cannot warn anyone.

To check what a person sees, open their account in **Administration › Accounts** and click **View as this person**. You see their menus, organisations and KPIs, with their rights, and you cannot change anything. **Back to my account** ends the view, and the log records it.

## Connect AI assistants

The MCP server is off by default. Turn it on in **Administration › Settings › Assistants**. Each person then connects their own assistant, for example Claude, with a personal token from **My account**. An assistant has the rights of that person, never more. Readers and auditors only read. The history records every call.
