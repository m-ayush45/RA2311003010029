const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJhZzY3NzBAc3JtaXN0LmVkdS5pbiIsImV4cCI6MTc3NzcwMDc3NywiaWF0IjoxNzc3Njk5ODc3LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiNjQ4YTUxODMtODAzNy00YzU3LWFhYjgtOTYzODFiMTdmYmY1IiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoiYXl1c2ggZ2F1dGFtIiwic3ViIjoiMWM3M2JkZGEtNjY0YS00NTdiLThjNmUtMzZmYjY0ZjJjMzNmIn0sImVtYWlsIjoiYWc2NzcwQHNybWlzdC5lZHUuaW4iLCJuYW1lIjoiYXl1c2ggZ2F1dGFtIiwicm9sbE5vIjoicmEyMzExMDAzMDEwMDI5IiwiYWNjZXNzQ29kZSI6IlFrYnB4SCIsImNsaWVudElEIjoiMWM3M2JkZGEtNjY0YS00NTdiLThjNmUtMzZmYjY0ZjJjMzNmIiwiY2xpZW50U2VjcmV0IjoidktEWXJ4Zm5kSEVCd0FWZSJ9.ZCYf1UrTVTyP2SCSUCCz4LF1EzTcaioQ5ICqd4HYOiw";
const API_URL = "http://20.207.122.201/evaluation-service/notifications";
const TOP_N = 10;
const PRIORITY_WEIGHT = { Placement: 3, Result: 2, Event: 1 };

async function fetchNotifications() {
  const response = await fetch(API_URL, { headers: { Authorization: `Bearer ${TOKEN}` } });
  if (!response.ok) throw new Error(`Failed to fetch: ${response.status}`);
  const data = await response.json();
  return data.notifications;
}

function getTopN(notifications, n = TOP_N) {
  return notifications.slice().sort((a, b) => {
    const wA = PRIORITY_WEIGHT[a.Type] || 0;
    const wB = PRIORITY_WEIGHT[b.Type] || 0;
    if (wB !== wA) return wB - wA;
    return new Date(b.Timestamp) - new Date(a.Timestamp);
  }).slice(0, n);
}

async function main() {
  console.log("Fetching notifications...\n");
  const notifications = await fetchNotifications();
  console.log(`Total fetched: ${notifications.length}\n`);
  const top10 = getTopN(notifications);
  console.log("Top 10 Priority Notifications:");
  console.log("=".repeat(60));
  top10.forEach((n, i) => {
    console.log(`${i + 1}. [${n.Type}] ${n.Message}`);
    console.log(`   Timestamp: ${n.Timestamp}`);
    console.log(`   Weight: ${PRIORITY_WEIGHT[n.Type]}\n`);
  });
}

main().catch((err) => { console.error("Error:", err.message); process.exit(1); });
