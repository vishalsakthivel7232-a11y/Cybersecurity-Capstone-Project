# Testing Report

## Test environment
- Browser: ____________________
- Operating system: ____________________
- Test date: ____________________
- Tester: ____________________

## Manual test cases

| Test | Steps | Expected result | Actual result |
|---|---|---|---|
| Dashboard loads | Open `index.html` | Dashboard and summary cards appear | Fill in after testing |
| Summary metrics | Compare cards with sample records | Counts match the sample dataset | Fill in after testing |
| Repeated failures | Review `j.smith` records | Repeated failed sign-in alert appears | Fill in after testing |
| Unknown account | Review `unknown` record | Unknown-account alert appears | Fill in after testing |
| Privileged action | Review `admin-demo` record | Privileged-action review alert appears | Fill in after testing |
| Search | Search for `j.smith` | Matching rows are displayed | Fill in after testing |
| Empty search result | Search for text not present | No rows and zero records shown | Fill in after testing |
| Refresh | Click Refresh sample data | Search clears and all sample rows return | Fill in after testing |
| Responsive layout | Resize to mobile width | Layout adapts without losing key content | Fill in after testing |

## Results
Run each test yourself and replace the placeholders with the actual outcome. Do not report a test as passed unless you performed it.

## Known limitations
- Uses a small, fixed fictional dataset.
- Detection is based on simple demonstration rules.
- No live log collection, authentication, or real-time monitoring.
