const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJhZzY3NzBAc3JtaXN0LmVkdS5pbiIsImV4cCI6MTc3NzcwMzYwOSwiaWF0IjoxNzc3NzAyNzA5LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiMjgxM2RkYzktYzkwOC00ZjViLTg4NDgtNzA3NjhmZGEyYWI4IiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoiYXl1c2ggZ2F1dGFtIiwic3ViIjoiMWM3M2JkZGEtNjY0YS00NTdiLThjNmUtMzZmYjY0ZjJjMzNmIn0sImVtYWlsIjoiYWc2NzcwQHNybWlzdC5lZHUuaW4iLCJuYW1lIjoiYXl1c2ggZ2F1dGFtIiwicm9sbE5vIjoicmEyMzExMDAzMDEwMDI5IiwiYWNjZXNzQ29kZSI6IlFrYnB4SCIsImNsaWVudElEIjoiMWM3M2JkZGEtNjY0YS00NTdiLThjNmUtMzZmYjY0ZjJjMzNmIiwiY2xpZW50U2VjcmV0IjoidktEWXJ4Zm5kSEVCd0FWZSJ9.GJkkX1ZHG3iRC7AEYb1NbglCphnEDPkM06v4KAC6jrc";
const API_URL = "http://20.207.122.201/evaluation-service/notifications";

app.get("/api/notifications", async (req, res) => {
  try {
    const { page, limit, notification_type } = req.query;
    let url = `${API_URL}?`;
    if (page) url += `page=${page}&`;
    if (limit) url += `limit=${limit}&`;
    if (notification_type) url += `notification_type=${notification_type}`;
    const response = await fetch(url, { headers: { Authorization: `Bearer ${TOKEN}` } });
    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(5000, () => console.log("Proxy running on http://localhost:5000"));