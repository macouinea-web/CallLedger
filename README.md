# Call Ledger · weekly booking reports for n8n

**A call is marked booked. Is there a matching appointment?** In this [fictional report](Calendar-East.pdf), East 042 has no matching slot. East 044 looks open but already has a confirmed appointment. Check the [call file](Example.csv) against the [calendar export](Calendar.csv) yourself. Repeated appointment A-106 counts once. [See all five checks](calendar-screen.png).

The optional desktop app below adds this comparison in version 1.1. It requires matching location and call IDs, plus a stable appointment ID and a final Confirmed or Cancelled state. It cannot verify who attended or whether a time was correct. The free n8n workflow below processes calls only.

[Watch the 39-second walkthrough](https://youtu.be/6v8kWVwWjyw) · [Convert a Retell v3 snapshot locally for free](Retell.md)

**Need a report without setting up n8n?** [Preview the PDF](East.pdf) · [See the full screen](desk.png) · [Get Call Ledger Desk for CHF 19](https://macouinea.gumroad.com/l/call-ledger-desk?utm_source=github&utm_medium=readme&utm_campaign=desk_launch)

Desk is our optional offline app for Chrome and Edge. Its [separate sample CSV](Example.csv) has 14 updates for 9 calls. Filter East to see why 044 and 048 remain open while 041 is booked. Map your own headers and status labels, then export a follow-up CSV or print a client PDF. Requires location, call ID, positive revision and outcome. One file per period, up to 20,000 updates and 5 MB. Built with AI assistance.

## Free n8n workflow

One customer called about a leaking roof. They booked. The phone system sent the booking twice, then delivered an older message saying the job was still open. Should the owner call them again?

**No.** This workflow keeps the latest version of each call per location. It sends ambiguous outcomes to a review list. Run it with nine fictional events, two locations and no account connections.

![Local example for East with two bookings, one open job and one record to check](example.png)

## Check the numbers

| Location | Booked | Open | Excluded | Verify | Booking rate |
|---|---:|---:|---:|---:|---:|
| East | 2 | 1 | 1 | 1 | 67% |
| West | 0 | 1 | 0 | 0 | 0% |

Rate = booked ÷ (booked + open), rounded to the nearest percent. An empty denominator returns null. The two calls numbered 042 belong to different locations. East 044 needs a follow-up. East 045 needs a result check.

## Try a CSV export

[CallLedger-CSV.json](CallLedger-CSV.json) is the six-step version with an HTTP download, a CSV reader and input validation. Import it into a new workflow, review the nodes and run manually. It sends one GET request to GitHub for [calls.csv](calls.csv), a fictional export. The sample has no real contacts. Open **Weekly owner reports** and compare both locations with the table above. The sample was tested using n8n 2.50.16.

For private files replace the download node with a trusted internal binary source. Never upload your own records to this repository. Keep identifiers as text and supply one week at a time. Scheduling and storage are outside this example.

## Try it offline

1. Download [Weekly-report.json](Weekly-report.json) using the raw download button. Inspect the four nodes before importing into a blank n8n workflow.
2. Execute manually. Open **Weekly owner reports** and compare its output with [expected.json](expected.json). The illustration above shows the same sample in a separate local viewer.
3. To test without n8n, download the JSON files and [check.cjs](check.cjs) into one directory and run `node check.cjs` using Node 24. The script runs the included code locally. No dependencies or service keys are needed.

The sample was executed in n8n 2.50.16. The separate Node checks exercise reordered messages, duplicates, conflicting revisions and empty denominators. AI-assisted development. No live phone calls, customer data or CRM credentials were used.

## Adapt the input

Feed one complete, prefiltered reporting week to the reconciliation node in a single batch. Map each item to these fields.

| Field | Input |
|---|---|
| site, id | Stable nonempty strings for the location and call. Preserve leading zeros. |
| rev | Positive integer that increases for each update to the same call. Arrival order is unreliable. |
| job, reason | Short non-sensitive labels. Keep personal details out of the report. |
| outcome | Booked, Open or Excluded. Other values go to review. |

Conflicting details at the same latest revision require review. A newer revision resolves that conflict. Counted units are calls, not unique customers. The workflow has no scheduler, storage across runs, phone integration or outbound messages. Set your own week boundary and check execution retention before using private data.

## Need a different call export?

[Request a private estimate · Demander un devis](https://docs.google.com/forms/d/e/1FAIpQLSeHPK9e9x90w0DXPV5r4Rs6PxlWtelJrTZ-rwm3_yTf-tQsVA/viewform?usp=header) · Select **CallLedger mapping · USD 95**. Only your email and service choice are required. No files, GitHub account or payment needed.

An indicative **USD 95** pilot covers one export schema, a field map, an adapted workflow and a checked example with synthetic records. Timing and scope are agreed in writing before work starts. Live deployment and account connections are separate. A quote request creates no order. **Never post recordings, actual call IDs, contact details, tokens or customer files.**

