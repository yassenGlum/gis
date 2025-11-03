import React, { useEffect, useState } from "react";
import { Card, CardContent, Typography, CardMedia, Box, Paper } from "@mui/material";
import axios from "axios";

export default function Home() {
  const [news, setNews] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/news").then((res) => setNews(res.data));
  }, []);

  return (
    <Box>
      {/* شريط الأخبار المتحرك */}
      <Paper
        sx={{
          overflow: "hidden",
          whiteSpace: "nowrap",
          bgcolor: "#47aaebff",
          color: "#fff",
          px: 2,
          py: 1,
          mb: 3,
        }}
      >
        <div
          style={{
            display: "inline-block",
            paddingLeft: "100%",
            animation: "ticker 20s linear infinite",
          }}
        >
          {news.map((n, index) => (
            <span key={n.id} style={{ margin: "0 30px" }}>
              {n.title}
            </span>
          ))}
        </div>

        {/* CSS للتحريك */}
        <style>
          {`
            @keyframes ticker {
              0% { transform: translateX(0); }
              100% { transform: translateX(-100%); }
            }
          `}
        </style>
      </Paper>

      {/* عرض الأخبار كـبطاقات */}
      {news.map((n) => (
        <Card key={n.id} sx={{ mb: 3 }}>
          {n.image && <CardMedia component="img" height="100" image={`http://localhost:5000/uploads/${n.image}`} />}
          <CardContent>
            <Typography variant="h6">{n.title}</Typography>
            <Typography variant="body2" color="text.secondary">{n.content}</Typography>
            <Typography variant="caption" display="block" sx={{ mt: 1 }}>{n.date}</Typography>
            {n.pdf && (
              <iframe
                src={`http://localhost:5000/uploads/${n.pdf}`}
                width="100%"
                height="400px"
                style={{ border: "none", marginTop: "10px" }}
                title="PDF Viewer"
              />
            )}
          </CardContent>
        </Card>
      ))}
    </Box>
  );
}
