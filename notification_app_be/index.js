const axios = require("axios");

const API_URL = "http://20.207.122.201/evaluation-service/notifications";

const priority = {
  Placement: 3,
  Result: 2,
  Event: 1,
};

async function main() {
  try {
    console.log("Fetching notifications...");

    const res = await axios.get(API_URL);

    const notifications = res.data.notifications;

    notifications.sort((a, b) => {
      if (priority[b.Type] !== priority[a.Type]) {
        return priority[b.Type] - priority[a.Type];
      }
      return new Date(b.Timestamp) - new Date(a.Timestamp);
    });

    const top10 = notifications.slice(0, 10);

    console.log("\nTop 10 Notifications:\n");
    console.log(top10);

  } catch (err) {
    console.log("Error:", err.message);
  }
}

main();