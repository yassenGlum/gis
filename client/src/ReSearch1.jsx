// pages/Research.jsx

import React, { useEffect, useState } from "react";
import { Card, CardContent, Typography, CardMedia, Box, Paper } from "@mui/material";
import axios from "axios";
import { 
  Container, Grid,  CardActions, Button, Dialog, DialogTitle, DialogContent, DialogContentText 
} from "@mui/material";
import {

  

  IconButton,


} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
export default function Research() {

 const [news, setNews] = useState([]);
useEffect(() => {
    axios.get("http://localhost:5000/api/news")
      .then((res) => {
        setNews(res.data);
        console.log(res.data); // هيطبع البيانات صح
      })
      .catch(err => console.log(err));
}, []);


  const [open, setOpen] = useState(false);
  const [selectedResearch, setSelectedResearch] = useState(null);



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


  // بيانات البحوث
  const researches = [
    { title: "بحث 1", content: "تفاصيل البحث 1: تأثير التكنولوجيا على التعليم بشكل مفصل." },
    { title: "بحث 2", content: "تفاصيل البحث 2: الابتكار في المجال الطبي." },
    { title: "بحث 3", content: "تفاصيل البحث 3: تطوير البرمجيات الحديثة." },
  ];

  const handleOpen = (selectedResearch) => {
    setSelectedResearch(selectedResearch);
    setOpen(true);
    console.log(selectedResearch);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedResearch(null);
  };

  return (
    <Container sx={{ my: 4 }}>
      <Typography variant="h4" gutterBottom>البحوث</Typography>
      <Grid container spacing={3}>
        {news.map((r, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Card>
              <CardContent>
                <Typography variant="h6">{r.title}</Typography>
        
                <Typography variant="body2" color="text.secondary">
                  {r.content.substring(0, 50)}...
                </Typography>
              </CardContent>
              <CardActions>
                <Button size="small" onClick={() => handleOpen(r)}>عرض البحث </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
 <Dialog
      open={open}
      onClose={handleClose}
      fullWidth
      maxWidth="lg"

       dir="rtl" 
      sx={{
        "& .MuiDialog-paper": {
          borderRadius: "16px",
          padding: "10px",
           textAlign: "right",    
        },
      }}
    >
      {selectedResearch && (
        <>
          {/* ===== العنوان مع زر الإغلاق ===== */}
          <DialogTitle
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontWeight: "bold",
              fontSize: "1.5rem",
            }}
          >
            {selectedResearch.title}
            <IconButton onClick={handleClose}>
              <CloseIcon />
            </IconButton>
          </DialogTitle>

          {/* ===== المحتوى ===== */}
          <DialogContent>
            <Box sx={{ mt: 1 }}>
              <Typography
                variant="body1"
                sx={{
                  mb: 2,
                  fontSize: "18px",
                  lineHeight: 1.6,
                }}
              >
                {selectedResearch.content}
              </Typography>

              <Typography
                variant="caption"
                display="block"
                sx={{ fontSize: "16px", color: "gray", mb: 2 }}
              >
                {selectedResearch.date}
              </Typography>

              {/* ===== عرض PDF ===== */}
              {selectedResearch.pdf && (
                <iframe
                  src={`http://localhost:5000/uploads/${selectedResearch.pdf}`}
                  width="100%"
                  height="900vh"
                  title="PDF Viewer"
                  allow="fullscreen"
                  style={{
                    border: "none",
                    borderRadius: "12px",
                    boxShadow: "0px 4px 15px rgba(0,0,0,0.2)",
                  }}
                />
              )}
            </Box>
          </DialogContent>
        </>
      )}
    </Dialog>





    </Container>
  );
}
