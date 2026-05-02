# Notification System Design

## Stage 1 — Priority Inbox

### Problem
Users lose track of important notifications due to high volume.

### Solution
A Priority Inbox that shows top 10 most important notifications first.

### Priority Weights
| Type      | Weight |
|-----------|--------|
| Placement | 3      |
| Result    | 2      |
| Event     | 1      |

### Sorting Logic
1. Primary: Priority weight (descending)
2. Secondary: Recency (newest first) for same-type ties

### How new notifications are handled
Re-fetch and re-sort on every call — always reflects latest state without any DB.

### Run
node priority_inbox.js
