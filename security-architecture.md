# Security Architecture

## Purpose
Sentinel is a front-end demonstration of a defensive log-review workflow. It is intentionally limited to fictional records.

## High-level flow
1. The browser loads the HTML page and CSS.
2. JavaScript loads the demonstration log records defined in `script.js`.
3. The analyzer counts event types and failed sign-in events by user.
4. Simple rules create review indicators.
5. The dashboard renders summary cards, alerts, category bars, and a searchable table.

## Components
- **Presentation layer:** `index.html` and `style.css`.
- **Analysis layer:** `analyzeLogs()` in `script.js`.
- **Data layer:** fictional in-code sample records; `sample-logs.json` is provided as a separate example dataset.
- **Output:** summary metrics and human-readable review alerts.

## Demonstration detection rules
- Three or more failed sign-in records for the same user create a repeated-failure alert.
- A failed sign-in associated with the `unknown` demo user creates an unknown-account alert.
- A `PRIVILEGED_ACTION` record creates a reminder to review the administrative activity.

## Security considerations
- No real user credentials or personal information are included.
- No live network or host is contacted.
- Text inserted into the table and alert area is HTML-escaped.
- The project is a learning prototype. A production system would need authenticated access, protected log ingestion, server-side validation, access controls, secure storage, monitoring, and carefully tested detection logic.
