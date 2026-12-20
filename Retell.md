# From Retell call results to a weekly booking report

A successful voice call can be a cancellation. Using the general success flag as a booking would inflate the report. This free offline adapter reads one already-exported, sanitized [List Calls v3 response](https://docs.retellai.com/api-references/list-calls) for a single location and period. No API access, credentials or cloud setup. Independent project, tested with fictional fixtures only.

## Try the example

Download [retell-report.cjs](retell-report.cjs) and run it locally with Node.js 20 or newer. No extra packages.

    node retell-report.cjs

The built-in checks should print six fictional records. One booked, one open, one excluded, three to review. The rate is 50% of the two eligible calls. A missing selector, an unrecognized label and an unfinished call stay outside that denominator.

## Use an authorized export

1. Filter a single location and period upstream. Use a complete snapshot with one final row per call. Do not use just the last page of a multi-page result. Verify your source count before and after conversion. A final-page flag alone cannot prove completeness.
2. In your approved environment, keep only the example fields below. Remove personal data, private links and credentials. Use pseudonymous IDs and never share exports publicly. A selector such as booking_status must already exist in [post-call extraction](https://docs.retellai.com/features/post-call-analysis). The name is configurable. A general call success flag is ignored. Validate extraction results against the diary.
3. Save as week.json. Replace East and booking_status with your non-sensitive site label and exact selector name. Use a new output filename.

    node retell-report.cjs week.json East booking_status East-week.csv

Example input

~~~json
{"has_more":false,"items":[
  {"call_id":"demo_001","call_status":"ended","call_analysis":{"custom_analysis_data":{"booking_status":"Booked"}}},
  {"call_id":"demo_002","call_status":"ended","call_analysis":{"custom_analysis_data":{"booking_status":"Open"}}}
]}
~~~

Only ended calls with exact Booked, Open or Excluded labels receive that outcome. Other values require review. Output includes location, ID, constant revision 1, a blank job, outcome and a generic review reason. Repeated IDs, invalid identifiers, empty results, incomplete pages and overwrites are rejected. Do not merge snapshots as revisions. For multiple updates use the original revisioned CSV format.

## Check the result

Use the [free n8n workflow](CallLedger-CSV.json) with a trusted local CSV source in place of the sample download. For an optional desktop workflow, [see the sample PDF](East.pdf) or [get Call Ledger Desk for CHF 19](https://macouinea.gumroad.com/l/call-ledger-desk?utm_source=github&utm_medium=adapter&utm_campaign=retell_report). The PDF uses the separate 14-event example. Desk imports the converted CSV and does not connect to Retell. AI-assisted development. No affiliation with Retell.


## Does your CSV use different booking labels?

If the file already has a site, call ID, increasing revision and outcome, Desk can map headers and labels. **Try that before paying for custom work.** If you only have a success flag, ask your provider for an explicit booking field first. A mapping cannot recover missing evidence.

For a different schema, [request a written estimate in English or French](https://docs.google.com/forms/d/e/1FAIpQLSeHPK9e9x90w0DXPV5r4Rs6PxlWtelJrTZ-rwm3_yTf-tQsVA/viewform?usp=header). Select **$95 USD · CallLedger CSV mapping** and enter your business email. No file or payment is required. Please keep real call data, recordings and credentials out of the form.

The indicative USD 95 pilot covers one CSV format, a field map, an adapted n8n workflow and a checked fictional example. We agree scope, timing and price in writing first. No live setup or subscription. This service is separate from the optional desktop app.
