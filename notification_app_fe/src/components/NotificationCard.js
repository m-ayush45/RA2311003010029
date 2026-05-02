import React from "react";
import { Card, CardContent, Typography, Chip, Box, Stack } from "@mui/material";
import WorkRoundedIcon from "@mui/icons-material/WorkRounded";
import SchoolRoundedIcon from "@mui/icons-material/SchoolRounded";
import CelebrationRoundedIcon from "@mui/icons-material/CelebrationRounded";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";
import { useNotifications } from "../context/NotificationContext";

const TYPE_CONFIG = {
  Placement: { color: "#00E5A0", bg: "rgba(0,229,160,0.08)", icon: <WorkRoundedIcon fontSize="small" />, label: "success" },
  Result: { color: "#6C63FF", bg: "rgba(108,99,255,0.08)", icon: <SchoolRoundedIcon fontSize="small" />, label: "primary" },
  Event: { color: "#FFB703", bg: "rgba(255,183,3,0.08)", icon: <CelebrationRoundedIcon fontSize="small" />, label: "warning" },
};

export default function NotificationCard({ notification, rank }) {
  const { isRead, markAsRead } = useNotifications();
  const read = isRead(notification.ID);
  const config = TYPE_CONFIG[notification.Type] || { color: "#aaa", bg: "rgba(255,255,255,0.05)", icon: null };

  return (
    <Card
      onClick={() => markAsRead(notification.ID)}
      sx={{
        mb: 2, cursor: "pointer",
        background: read ? "rgba(255,255,255,0.03)" : config.bg,
        border: "1px solid",
        borderColor: read ? "rgba(255,255,255,0.06)" : `${config.color}33`,
        borderLeft: "4px solid",
        borderLeftColor: read ? "rgba(255,255,255,0.1)" : config.color,
        opacity: read ? 0.6 : 1,
      }}
    >
      <CardContent sx={{ py: "14px !important" }}>
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
          <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" gap={0.5}>
            {rank && (
              <Box sx={{ width: 28, height: 28, borderRadius: "50%", background: "rgba(108,99,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Typography fontSize={11} fontWeight={800} color="primary.main">#{rank}</Typography>
              </Box>
            )}
            <Chip
              icon={config.icon}
              label={notification.Type}
              size="small"
              sx={{ background: `${config.color}22`, color: config.color, border: `1px solid ${config.color}44` }}
            />
            {!read && (
              <Chip
                icon={<FiberManualRecordIcon sx={{ fontSize: "8px !important" }} />}
                label="New"
                size="small"
                sx={{ background: "rgba(255,101,132,0.15)", color: "#FF6584", border: "1px solid rgba(255,101,132,0.3)" }}
              />
            )}
          </Stack>
          <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.35)", whiteSpace: "nowrap", ml: 1, mt: 0.3 }}>
            {new Date(notification.Timestamp).toLocaleString()}
          </Typography>
        </Stack>
        <Typography variant="body1" fontWeight={read ? 400 : 600} mt={1.2} sx={{ color: read ? "rgba(255,255,255,0.5)" : "rgba(255,255,255,0.9)" }}>
          {notification.Message}
        </Typography>
        <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.2)", fontSize: 10 }}>
          {notification.ID}
        </Typography>
      </CardContent>
    </Card>
  );
}