import React, { useState } from "react";
import { Box, Typography, Slider, Chip, CircularProgress, Alert, Stack, Paper } from "@mui/material";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import NotificationCard from "../components/NotificationCard";
import { useNotifications } from "../context/NotificationContext";
import { getPriorityNotifications } from "../services/notificationService";

export default function PriorityInbox() {
  const { notifications, loading, error } = useNotifications();
  const [topN, setTopN] = useState(10);
  const priority = getPriorityNotifications(notifications, topN);

  return (
    <Box>
      <Stack direction="row" alignItems="center" spacing={1} mb={1}>
        <StarRoundedIcon sx={{ color: "#FFB703" }} />
        <Typography variant="h4">Priority Inbox</Typography>
      </Stack>
      <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.4)", mb: 3 }}>
        Ranked by importance: Placement → Result → Event, then recency
      </Typography>

      <Paper sx={{ p: 2.5, mb: 3, background: "rgba(108,99,255,0.08)", border: "1px solid rgba(108,99,255,0.2)", borderRadius: 3 }}>
        <Stack direction="row" alignItems="center" spacing={3}>
          <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.6)", whiteSpace: "nowrap" }}>
            Show top
          </Typography>
          <Slider value={topN} min={5} max={20} step={5} marks
            onChange={(_, val) => setTopN(val)}
            sx={{ color: "#6C63FF", "& .MuiSlider-markLabel": { color: "rgba(255,255,255,0.4)" } }} />
          <Chip label={`${topN} notifications`} sx={{ background: "rgba(108,99,255,0.2)", color: "#6C63FF", fontWeight: 700, whiteSpace: "nowrap" }} />
        </Stack>
      </Paper>

      <Stack direction="row" spacing={1} mb={3}>
        {[{ label: "Placement", color: "#00E5A0" }, { label: "Result", color: "#6C63FF" }, { label: "Event", color: "#FFB703" }].map((t) => (
          <Chip key={t.label} label={t.label} size="small"
            sx={{ background: `${t.color}15`, color: t.color, border: `1px solid ${t.color}33` }} />
        ))}
        <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.3)", alignSelf: "center", ml: 1 }}>Priority order →</Typography>
      </Stack>

      {loading && <Box display="flex" justifyContent="center" mt={6}><CircularProgress sx={{ color: "#6C63FF" }} /></Box>}
      {error && <Alert severity="error" sx={{ borderRadius: 3 }}>{error}</Alert>}
      {!loading && !error && priority.map((n, i) => <NotificationCard key={n.ID} notification={n} rank={i + 1} />)}
    </Box>
  );
}