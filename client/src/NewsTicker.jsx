import React from "react";
import { Box, Typography } from "@mui/material";

export default function NewsTicker({ items = [] }) {
  const text = items.map(i => i.title).join("  —  ");

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        bgcolor: "#b30000", // 🔴 أحمر غامق
        color: "white",
        p: 1,
        mb: 2,
        borderRadius: "8px",
        direction: "rtl", // ✅ لأن النص عربي
      }}
    >
      {/* الكلمة الثابتة */}
      <Typography
        variant="h6"
        sx={{
          fontWeight: "bold",
          mx: 2,
          flexShrink: 0,
        }}
      >
        الأخبار:
      </Typography>

      {/* النص المتحرك */}
      <Box
        sx={{
          overflow: "hidden",
          whiteSpace: "nowrap",
          flex: 1,
        }}
      >
        <Typography
          sx={{
            display: "inline-block",
            whiteSpace: "nowrap",
            animation: "ticker 18s linear infinite",
          }}
        >
          {text || "لا توجد أخبار حالياً"}
        </Typography>
      </Box>

      {/* حركة الشريط */}
      <style>
        {`@keyframes ticker {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }`}
      </style>
    </Box>
  );
}
