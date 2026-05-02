import React, { useState, useEffect } from "react";
import { Box, Typography, Select, MenuItem, FormControl, InputLabel, Pagination, Chip, CircularProgress, Alert, Button, Stack } from "@mui/material";
import NotificationCard from "../components/NotificationCard";
import { useNotifications } from "../context/NotificationContext";
import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";

const TYPES = ["", "Placement", "Result", "Event"];

export default function AllNotifications() {
  const { notifications, loading, error, loadNotifications, markAllAsRead, isRead } = useNotifications();
  const [type, setType] = useState("");
  const [page, setPage] = useState(1);
  const limit = 5;

  useEffect(() => {
    loadNotifications({ page, limit, notification_type: type });
  }, [page, type]);

  const unreadCount = notifications.filter((n) => !isRead(n.ID)).length;

  return (
    <Box>
      <Stack direction="row" justifyContent="space-between" alignItems="flex-start" mb={4}>
        <Box>
          <Stack direction="row" alignItems="center" spacing={1} mb={0.5}>
            <NotificationsNoneIcon sx={{ color: "#6C63FF" }} />
            <Typography variant="h4">All Notifications</Typography>
          </Stack>
          <Stack direction="row" spacing={1} mt={1}>
            {unreadCount > 0 && <Chip label={`${unreadCount} unread`} size="small" sx={{ background: "rgba(255,101,132,0.15)", color: "#FF6584", border: "1px solid rgba(255,101,132,0.3)" }} />}
            <Chip label={`${notifications.length} total`} size="small" sx={{ background: "rgba(108,99,255,0.15)", color: "#6C63FF" }} />
          </Stack>
        </Box>
        <Button variant="outlined" onClick={markAllAsRead} size="small"
          sx={{ borderColor: "rgba(108,99,255,0.4)", color: "#6C63FF", "&:hover": { borderColor: "#6C63FF", background: "rgba(108,99,255,0.1)" } }}>
          Mark all read
        </Button>
      </Stack>

      <FormControl size="small" sx={{ mb: 3, minWidth: 180 }}>
        <InputLabel sx={{ color: "rgba(255,255,255,0.4)" }}>Filter by Type</InputLabel>
        <Select value={type} label="Filter by Type"
          onChange={(e) => { setType(e.target.value); setPage(1); }}
          sx={{ borderRadius: 3, "& .MuiOutlinedInput-notchedOutline": { borderColor: "rgba(255,255,255,0.1)" } }}>
          {TYPES.map((t) => <MenuItem key={t} value={t}>{t || "All Types"}</MenuItem>)}
        </Select>
      </FormControl>

      {loading && <Box display="flex" justifyContent="center" mt={6}><CircularProgress sx={{ color: "#6C63FF" }} /></Box>}
      {error && <Alert severity="error" sx={{ borderRadius: 3 }}>{error}</Alert>}
      {!loading && !error && notifications.length === 0 && (
        <Box textAlign="center" mt={6} sx={{ color: "rgba(255,255,255,0.3)" }}>
          <NotificationsNoneIcon sx={{ fontSize: 48, mb: 1 }} />
          <Typography>No notifications found</Typography>
        </Box>
      )}
      {!loading && !error && notifications.map((n) => <NotificationCard key={n.ID} notification={n} />)}

      <Box display="flex" justifyContent="center" mt={4}>
        <Pagination count={10} page={page} onChange={(_, val) => setPage(val)} color="primary"
          sx={{ "& .MuiPaginationItem-root": { borderRadius: 2, color: "rgba(255,255,255,0.5)" } }} />
      </Box>
    </Box>
  );
}