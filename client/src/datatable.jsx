import * as React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Stack,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import PictureAsPdfTwoToneIcon from "@mui/icons-material/PictureAsPdfTwoTone";
import { db } from "../firebase";
import { collection, getDocs, doc, updateDoc } from "firebase/firestore";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import * as XLSX from "xlsx";

import jannaFont  from "../assets/fonts/Janna-normal"; // ملف font محول Base64




export default function MedicinesTable() {
  const [medicines, setMedicines] = React.useState([]);
  const [filters, setFilters] = React.useState({ name: "", expiry: "" });
  const [open, setOpen] = React.useState(false);
  const [selected, setSelected] = React.useState(null);

  // 🔹 تحميل الأدوية من Firebase
  const fetchData = async () => {
    const querySnapshot = await getDocs(collection(db, "medicines"));
    const data = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    setMedicines(data);
  };

  React.useEffect(() => {
    fetchData();
  }, []);

  // 🔍 الفلترة
  const filteredRows = medicines.filter(
    (row) =>
      row.name.toLowerCase().includes(filters.name.toLowerCase()) &&
      row.expiry.toLowerCase().includes(filters.expiry.toLowerCase())
  );

  // ✏️ فتح نافذة التعديل
  const handleEditClick = (medicine) => {
    setSelected({ ...medicine });
    setOpen(true);
  };

  // 💾 حفظ التعديلات
  const handleSave = async () => {
    if (!selected) return;
    const docRef = doc(db, "medicines", selected.id);

    await updateDoc(docRef, {
      name: selected.name,
      expiry: selected.expiry,
      price: Number(selected.price),
      quantity: Number(selected.quantity),
    });

    setOpen(false);
    fetchData();
  };

  // 📤 تصدير PDF
  const exportPDF222 = () => {
    const doc = new jsPDF();
    const tableColumn = ["اسم الدواء", "الكمية", "السعر", "تاريخ الصلاحية"];
    const tableRows = filteredRows.map((row) => [
      row.name,
      row.quantity,
      row.price,
      row.expiry,
    ]);

    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
    });

    doc.save("بيانات_الأدوية.pdf");
  };

 const exportPDF = () => {
  const doc = new jsPDF();

  // 🔹 إضافة الخط العربي
 doc.addFileToVFS("JannaBold.ttf", jannaFont);
doc.addFont("JannaBold.ttf", "JannaBold", "bold");
doc.setFont("JannaBold", "bold");

doc.addFileToVFS("Janna.ttf", jannaFont);
doc.addFont("Janna.ttf", "Janna", "normal");
doc.setFont("Janna", "normal");

  // 🔹 ضبط الاتجاه (يمين → يسار)
  doc.setFontSize(16);
doc.setFont("JannaBold", "bold");
  doc.text("📋 حسين زهير بيانات الأدوية", doc.internal.pageSize.getWidth() / 2, 40, { align: "center" });
      // 🔹 إضافة الخلفية المائية
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();

 doc.setFontSize(60);
  doc.setTextColor(150, 150, 150); // رمادي

  doc.text(" صيدلية حسين زهير محمد علي", pageWidth / 2, pageHeight / 2, {
    align: "center",
    angle: 15, // ميلان النص
  });
  const tableColumn = ["اسم الدواء", "الكمية", "السعر", "تاريخ الصلاحية"];

const tableRows = filteredRows.map((row) => [
      row.name,
      row.quantity,
      row.price,
      row.expiry,
    ]);


autoTable(doc, {
  head: [tableColumn],
  body: tableRows,
  styles: { font: "Janna", halign: "right" },
  headStyles: { font: "Janna", fontStyle: "normal" }
});


  doc.save("بيانات_الأدوية.pdf");
};



  // 📤 تصدير Excel
  const exportExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(filteredRows);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Medicines");
    XLSX.writeFile(workbook, "بيانات_الأدوية.xlsx");
  };

  return (
    <>
      {/* 🔍 البحث + التصدير */}
      <Stack direction="row" spacing={2} sx={{ my: 2 }}>
        <TextField
          label="بحث بالاسم"
          size="small"
          value={filters.name}
          onChange={(e) =>
            setFilters({ ...filters, name: e.target.value })
          }
        />
        <TextField
          label="بحث بالتاريخ"
          size="small"
          value={filters.expiry}
          onChange={(e) =>
            setFilters({ ...filters, expiry: e.target.value })
          }
        />
        <Button
          variant="contained"
          color="primary"
          startIcon={<PictureAsPdfTwoToneIcon />}
          onClick={exportPDF}
        >
          تصدير PDF
        </Button>
        <Button variant="contained" color="success" onClick={exportExcel}>
          تصدير Excel
        </Button>
      </Stack>

      {/* 📝 الجدول */}
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>اسم الدواء</TableCell>
              <TableCell>الكمية</TableCell>
              <TableCell>السعر</TableCell>
              <TableCell>تاريخ الصلاحية</TableCell>
              <TableCell>إجراءات</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredRows.map((med) => (
              <TableRow key={med.id}>
                <TableCell>{med.name}</TableCell>
                <TableCell>{med.quantity}</TableCell>
                <TableCell>{med.price}</TableCell>
                <TableCell>{med.expiry}</TableCell>
                <TableCell>
                  <IconButton
                    color="primary"
                    onClick={() => handleEditClick(med)}
                  >
                    <EditIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* ✏️ نافذة التعديل */}
      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>✏️ تعديل بيانات الدواء</DialogTitle>
        <DialogContent>
          <TextField
            margin="dense"
            label="اسم الدواء"
            fullWidth
            value={selected?.name || ""}
            onChange={(e) =>
              setSelected({ ...selected, name: e.target.value })
            }
          />
          <TextField
            margin="dense"
            label="الكمية"
            type="number"
            fullWidth
            value={selected?.quantity || ""}
            onChange={(e) =>
              setSelected({ ...selected, quantity: e.target.value })
            }
          />
          <TextField
            margin="dense"
            label="السعر"
            type="number"
            fullWidth
            value={selected?.price || ""}
            onChange={(e) =>
              setSelected({ ...selected, price: e.target.value })
            }
          />
          <TextField
            margin="dense"
            label="تاريخ الصلاحية"
            fullWidth
            value={selected?.expiry || ""}
            onChange={(e) =>
              setSelected({ ...selected, expiry: e.target.value })
            }
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>إلغاء</Button>
          <Button onClick={handleSave} variant="contained" color="primary">
            حفظ
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
