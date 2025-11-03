import React, { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import {
  Box,
  TextField,
  Button,
  Typography,
  Paper,
  Stack,
} from "@mui/material";

export default function AdminAddNews() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [date, setDate] = useState("");
  const [image, setImage] = useState(null);
  const [pdf, setPdf] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", title);
    formData.append("content", content);
    formData.append("date", date);
    if (image) formData.append("image", image);
    if (pdf) formData.append("pdf", pdf);

    try {
      await axios.post("http://localhost:5000/api/news", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      Swal.fire("تم الحفظ ✅", "تمت إضافة الخبر بنجاح", "success");
      setTitle("");
      setContent("");
      setDate("");
      setImage(null);
      setPdf(null);
    } catch (err) {
      Swal.fire("خطأ ❌", "حدث خطأ أثناء الحفظ", "error");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "#f9f9f9",
        fontFamily: "Cairo",
      }}
    >
      <Paper elevation={3} sx={{ p: 4, width: 400, borderRadius: 3 }}>
        <Typography variant="h5" align="center" gutterBottom sx={{ mb: 3 }}>
          إضافة  جديد 📰
        </Typography>

        <form onSubmit={handleSubmit}>
          <Stack spacing={2}>
            <TextField
              label="العنوان"
              variant="outlined"
              fullWidth
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />

            <TextField
              label="النص"
              variant="outlined"
              fullWidth
              multiline
              rows={4}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
            />

            <TextField
              label="التاريخ"
              type="date"
              fullWidth
              InputLabelProps={{ shrink: true }}
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />

            <Button variant="contained" component="label" color="primary">
              تحميل الصورة 📷
              <input
                type="file"
                accept="image/*"
                hidden
                onChange={(e) => setImage(e.target.files[0])}
              />
            </Button>

            <Button variant="contained" component="label" color="secondary">
              تحميل ملف PDF 📄 (اختياري)
              <input
                type="file"
                accept="application/pdf"
                hidden
                onChange={(e) => setPdf(e.target.files[0])}
              />
            </Button>

            <Button
              type="submit"
              variant="contained"
              sx={{
                mt: 2,
                bgcolor: "#6b4f4f",
                "&:hover": { bgcolor: "#5c4242" },
              }}
            >
              حفظ 
            </Button>
          </Stack>
        </form>
      </Paper>
    </Box>
  );
}
