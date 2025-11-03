import React, { useState } from "react";
import { TextField, Button, Box, Paper, Typography } from "@mui/material";
import axios from "axios";

export default function Admin() {
  const [form, setForm] = useState({ title: "", content: "", date: "" });
  const [image, setImage] = useState(null);
  const [pdf, setPdf] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append("title", form.title);
    data.append("content", form.content);
    data.append("date", form.date);
    if (image) data.append("image", image);
    if (pdf) data.append("pdf", pdf);

    await axios.post("http://localhost:5000/api/news", data);
    alert("✅ تم إضافة الخبر بنجاح!");
    setForm({ title: "", content: "", date: "" });
    setImage(null);
    setPdf(null);
  };

  return (
    <Paper sx={{ p: 4 }}>
      <Typography variant="h6" gutterBottom>إضافة خبر جديد</Typography>
      <form onSubmit={handleSubmit}>
        <TextField fullWidth label="العنوان" margin="normal" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        <TextField fullWidth multiline rows={4} label="النص" margin="normal" value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} />
        <TextField fullWidth type="date" margin="normal" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
        <Box sx={{ mt: 2 }}>
          <Button variant="outlined" component="label">📸 اختر صورة
            <input type="file" hidden accept="image/*" onChange={(e) => setImage(e.target.files[0])} />
          </Button>
          <Button variant="outlined" sx={{ ml: 2 }} component="label">📄 اختر ملف PDF
            <input type="file" hidden accept="application/pdf" onChange={(e) => setPdf(e.target.files[0])} />
          </Button>
        </Box>
        <Button type="submit" variant="contained" color="primary" sx={{ mt: 3 }}>حفظ</Button>
      </form>
    </Paper>
  );
}
