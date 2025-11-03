import React, { useState } from "react";
import { TextField, Button, Paper, Stack } from "@mui/material";
import API from "./api";
import jsPDF from "jspdf";
import jannaFont from "./assets/fonts/Janna-normal";

export default function Search(){
  const [q,setQ] = useState("");
  const [results,setResults] = useState([]);

  function doSearch(){ API.get(`/search?q=${encodeURIComponent(q)}`).then(r=>setResults(r.data)).catch(console.error); }

  function exportPdf(){
    const doc = new jsPDF();
    doc.setFontSize(14);
     // 🔹 إضافة الخط العربي
 doc.addFileToVFS("JannaBold.ttf", jannaFont);
doc.addFont("JannaBold.ttf", "JannaBold", "bold");
doc.setFont("JannaBold", "bold");

doc.addFileToVFS("Janna.ttf", jannaFont);
doc.addFont("Janna.ttf", "Janna", "normal");
doc.setFont("Janna", "normal");
    doc.text(`نتائج البحث عن: ${q}`, 10, 10);
    let y=20;
    results.forEach((r,i)=>{
      doc.setFontSize(12);
      doc.text(`${i+1}. ${r.title}`, 10, y); y+=6;
      const lines = doc.splitTextToSize(r.content, 180);
      doc.setFontSize(10);
      doc.text(lines, 10, y);
      y += lines.length*6 + 6;
      if (y > 270) { doc.addPage(); y = 10; }
    });
    doc.save(`مركز النهرين${Date.now()}.pdf`);
  }

  return (
    <Paper sx={{ p:2 }}>
      <Stack spacing={2}>
        <TextField label="بحث" value={q} onChange={e=>setQ(e.target.value)} />
        <Stack direction="row" spacing={2}>
          <Button variant="contained" onClick={doSearch}>بحث</Button>
          <Button variant="outlined" onClick={exportPdf} disabled={results.length===0}>تصدير PDF</Button>
        </Stack>

        <div>
          {results.map(r=>(
            <Paper key={r.id} sx={{p:1, mt:1}}>
              <div style={{fontWeight:700}}>{r.title}</div>
              <div style={{fontSize:12}}>{new Date(r.created_at).toLocaleString()}</div>
              <div style={{whiteSpace:"pre-wrap"}}>{r.content}</div>
            </Paper>
          ))}
        </div>
      </Stack>
    </Paper>
  );
}
