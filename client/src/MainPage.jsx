import React, { useState, useEffect } from 'react';
import { 
    AppBar, Toolbar, Button, Typography, IconButton, Box, Container, 
    Grid, Card, CardContent, Divider, List, ListItem, ListItemText, 
    Menu, MenuItem, useMediaQuery, useTheme, Stack 
} from '@mui/material';
import { 
    Menu as MenuIcon, LayoutGrid, ChevronDown, Zap, TrendingUp, Database, 
    CheckCircle, BrainCircuit, ShieldHalf, ServerCog, Globe, Code, 
    MonitorDot, Eye, Target, ShieldCheck, Library, BookOpenCheck, Newspaper, 
    Archive, BookmarkPlus, UsersRound, MailCheck, Phone, LogOut, 
    Fingerprint, Scan, Wallet, FormInput, Network, PlugZap, Share2, 
    Ticket, Mail, ArchiveBox, ArchiveBoxUpload, MessageSquareText, 
    ClipboardCheck, MailPlus, FolderArchive, LayoutDashboard, GraduationCap, 
    Scale, Award, LineChart, GanttChart, Headset, MailOpen 
} from '@mui/icons-material';

// ----------------------------------------------------------------------
// 1. البيانات (لتجنب تكرار الكود)
// ----------------------------------------------------------------------

const navSections = [
    { title: 'I. إدارة المعرفة والمنشورات (4)', id: 'category-knowledge', color: '#0288d1', hoverBg: '#e3f2fd', icon: <Library /> },
    { title: 'II. الإجراءات الإدارية والموارد البشرية (7)', id: 'category-admin', color: '#388e3c', hoverBg: '#e8f5e9', icon: <UsersRound /> },
    { title: 'III. أنظمة الاتصال والدعم التقني (9)', id: 'category-it', color: '#6a1b9a', hoverBg: '#f3e5f5', icon: <Network /> },
    { title: 'IV. الأنظمة التخصصية والاستخبارية (5)', id: 'category-intel', color: '#d32f2f', hoverBg: '#ffebee', icon: <ShieldHalf /> },
    { title: 'V. التشريع والتطوير المؤسسي (5)', id: 'category-dev', color: '#ffa000', hoverBg: '#fff8e1', icon: <LayoutDashboard /> },
];

const allServices = [
    // إدارة المعرفة والمنشورات
    { catId: 'category-knowledge', num: 1, title: 'المجلة الطبية', desc: 'الوصول إلى الأبحاث والدوريات الطبية.', icon: <BookOpenCheck />, color: '#0288d1' },
    { catId: 'category-knowledge', num: 2, title: 'مجلة كل التقنيات', desc: 'المحتوى الإخباري والدوري العام للجهاز.', icon: <Newspaper />, color: '#0288d1' },
    { catId: 'category-knowledge', num: 20, title: 'المكتبة المركزية', desc: 'المراجع والمصادر العامة والخاصة.', icon: <Archive />, color: '#0288d1' },
    { catId: 'category-knowledge', num: 22, title: 'نظام ادارة المكتبة', desc: 'إدارة محتويات ومستودعات المكتبة.', icon: <BookmarkPlus />, color: '#0288d1' },
    // الإجراءات الإدارية والموارد البشرية
    { catId: 'category-admin', num: 4, title: 'إميل شؤون المراءاة', desc: 'منصة البريد لشؤون الموظفات.', icon: <MailCheck />, color: '#388e3c' },
    { catId: 'category-admin', num: 13, title: 'دليل الهاتف', desc: 'قائمة الاتصال الداخلية الموحدة.', icon: <Phone />, color: '#388e3c' },
    { catId: 'category-admin', num: 14, title: 'نظام تصريح الخروج', desc: 'إدارة طلبات وموافقات الخروج.', icon: <LogOut />, color: '#388e3c' },
    { catId: 'category-admin', num: 15, title: 'نظام البصمة فينكر', desc: 'تسجيل الحضور والانصراف بالبصمة.', icon: <Fingerprint />, color: '#388e3c' },
    { catId: 'category-admin', num: 16, title: 'نظام البصمة الالكتروني', desc: 'منصة البصمة الإلكترونية البديلة.', icon: <Scan />, color: '#388e3c' },
    { catId: 'category-admin', num: 26, title: 'نظام الذمم', desc: 'إدارة الذمم المالية والمستحقات للموظفين.', icon: <Wallet />, color: '#388e3c' },
    { catId: 'category-admin', num: 29, title: 'الاستمارات', desc: 'مكتبة النماذج والاستمارات الرسمية.', icon: <FormInput />, color: '#388e3c' },
    // أنظمة الاتصال والدعم التقني
    { catId: 'category-it', num: 3, title: 'التقنيات', desc: 'المستجدات والأخبار التقنية العامة.', icon: <PlugZap />, color: '#6a1b9a' },
    { catId: 'category-it', num: 6, title: 'شير بوينت (SharePoint)', desc: 'منصة التعاون ومشاركة الملفات.', icon: <Share2 />, color: '#6a1b9a' },
    { catId: 'category-it', num: 8, title: 'اي تيكت (E-Ticket)', desc: 'نظام تذاكر الدعم الفني وطلبات الخدمة.', icon: <Ticket />, color: '#6a1b9a' },
    { catId: 'category-it', num: 9, title: 'نظام البريد المركزي', desc: 'نظام استقبال وإرسال المراسلات الرسمية.', icon: <Mail />, color: '#6a1b9a' },
    { catId: 'category-it', num: 10, title: 'نظام ارشفة البريد/2016', desc: 'أرشيف البريد الخاص بعام 2016.', icon: <ArchiveBox />, color: '#6a1b9a' },
    { catId: 'category-it', num: 11, title: 'ARC نظام ارشفة البريد', desc: 'نظام الأرشفة المتقدم للبريد.', icon: <ArchiveBoxUpload />, color: '#6a1b9a' },
    { catId: 'category-it', num: 17, title: 'نظام الشكاوى والبالغات', desc: 'منصة لتقديم ومتابعة الشكاوى.', icon: <MessageSquareText />, color: '#6a1b9a' },
    { catId: 'category-it', num: 24, title: 'نظام المهام', desc: 'نظام متابعة سير وإنجاز المهام.', icon: <ClipboardCheck />, color: '#6a1b9a' },
    { catId: 'category-it', num: 30, title: 'مجموعه تواصل معنا', desc: 'نقاط التواصل والدعم الفني والإداري.', icon: <MailPlus />, color: '#6a1b9a' },
    // الأنظمة التخصصية والاستخبارية
    { catId: 'category-intel', num: 7, title: 'نظام السجلات والعمليات', desc: 'إدارة السجلات التشغيلية واليومية.', icon: <Database />, color: '#d32f2f' },
    { catId: 'category-intel', num: 18, title: 'نظام ارشفة الملفات', desc: 'منصة الأرشفة الإلكترونية للملفات.', icon: <ArchiveBox />, color: '#d32f2f' },
    { catId: 'category-intel', num: 19, title: 'نظام الأرشفة الموحد', desc: 'الأرشيف المركزي لجميع الوثائق.', icon: <FolderArchive />, color: '#d32f2f' },
    { catId: 'category-intel', num: 27, title: 'نظام متابعة العمليات', desc: 'المتابعة الآنية لسير العمليات.', icon: <MonitorDot />, color: '#d32f2f' },
    { catId: 'category-intel', num: 28, title: 'نظام المعلوماتية', desc: 'نظام المعلومات الاستخبارية الأساسي.', icon: <BrainCircuit />, color: '#d32f2f' },
    // التشريع والتطوير المؤسسي
    { catId: 'category-dev', num: 5, title: 'أكاديمية inis', desc: 'منصة التدريب والتعليم الإلكتروني.', icon: <GraduationCap />, color: '#ffa000' },
    { catId: 'category-dev', num: 12, title: 'اللوائح والأنظمة', desc: 'مستودع اللوائح والضوابط الداخلية.', icon: <Scale />, color: '#ffa000' },
    { catId: 'category-dev', num: 21, title: 'نظام إدارة الجودة', desc: 'إدارة معايير الجودة المؤسسية.', icon: <Award />, color: '#ffa000' },
    { catId: 'category-dev', num: 23, title: 'نظام التخطيط الإستراتيجي', desc: 'إدارة ومتابعة الخطط الإستراتيجية.', icon: <LineChart />, color: '#ffa000' },
    { catId: 'category-dev', num: 25, title: 'إدارة المشاريع', desc: 'منصة متكاملة لإدارة المشاريع.', icon: <GanttChart />, color: '#ffa000' },
];

const groupedServices = allServices.reduce((acc, service) => {
    acc[service.catId] = acc[service.catId] || [];
    acc[service.catId].push(service);
    return acc;
}, {});

// ----------------------------------------------------------------------
// 2. المكونات الفرعية (Sub-Components)
// ----------------------------------------------------------------------

const Marquee = () => (
    <Box sx={{ 
        bgcolor: 'error.main', 
        color: 'white', 
        py: 1, 
        overflow: 'hidden', 
        boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.1)' 
    }}>
        <Container maxWidth="lg" sx={{ display: 'flex', alignItems: 'center' }}>
            <Box 
                sx={{ 
                    bgcolor: 'error.dark', 
                    fontSize: '0.875rem', 
                    fontWeight: 'bold', 
                    px: 1.5, 
                    py: 0.5, 
                    borderRadius: 999, 
                    flexShrink: 0, 
                    ml: 2, 
                    display: 'flex', 
                    alignItems: 'center' 
                }}
            >
                <Zap sx={{ width: 16, height: 16, ml: 1, verticalAlign: 'middle' }} />
                عاجل
            </Box>
            <Box sx={{ overflow: 'hidden', flexGrow: 1 }}>
                <Typography 
                    variant="body2" 
                    component="p" 
                    sx={{ 
                        whiteSpace: 'nowrap',
                        animation: 'marquee 15s linear infinite', // يُرجى نقل الـkeyframes إلى ملف CSS إذا كنت تستخدم CSS خارجي
                        '@keyframes marquee': {
                            '0%': { transform: 'translateX(100%)' },
                            '100%': { transform: 'translateX(-100%)' },
                        }
                    }}
                >
                    * تم تحديث نظام البصمة الإلكتروني بنجاح، يرجى مسح الكاش قبل تسجيل الدخول. * إطلاق نظام إدارة الجودة الجديد V2.0 اعتباراً من الأحد القادم.
                </Typography>
            </Box>
        </Container>
    </Box>
);

const ServiceCard = ({ title, desc, icon, color }) => (
    <Card 
        component="a" 
        href="#" 
        elevation={3} 
        sx={{ 
            height: '100%', 
            borderRight: 4, 
            borderColor: color, 
            transition: 'all 0.3s', 
            '&:hover': { 
                transform: 'translateY(-5px)', 
                boxShadow: 6, 
                bgcolor: `${color}0A` 
            } 
        }}
    >
        <CardContent>
            {React.cloneElement(icon, { sx: { width: 24, height: 24, color: color, mb: 1.5 } })}
            <Typography variant="h6" component="h4" sx={{ fontWeight: 600, color: 'text.primary', mb: 0.5 }}>
                {title}
            </Typography>
            <Typography variant="caption" color="text.secondary">
                {desc}
            </Typography>
        </CardContent>
    </Card>
);

const TechCard = ({ title, desc, icon: IconComponent, bgColor, bgPattern }) => (
    <Box 
        sx={{
            width: { xs: '90vw', md: '45vw', lg: '30vw' },
            height: 256,
            borderRadius: '12px',
            boxShadow: 8,
            flexShrink: 0,
            ring: 4,
            ringColor: 'primary.light',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            p: 3,
            color: 'white',
            position: 'relative',
            overflow: 'hidden',
            background: bgColor, // استخدام التدرج
            '&::before': {
                content: '""',
                position: 'absolute',
                top: 0, left: 0, right: 0, bottom: 0,
                backgroundImage: bgPattern, // استخدام نمط SVG
                backgroundSize: 'cover',
                opacity: 0.5,
            }
        }}
    >
        <IconComponent sx={{ width: 48, height: 48, mb: 2, color: 'white', zIndex: 10 }} />
        <Typography variant="h5" component="h3" sx={{ fontWeight: 700, textShadow: '0 2px 4px rgba(0,0,0,0.5)', zIndex: 10 }}>
            {title}
        </Typography>
        <Typography variant="body2" component="p" sx={{ mt: 0.5, zIndex: 10 }}>
            {desc}
        </Typography>
    </Box>
);

// ----------------------------------------------------------------------
// 3. المكون الرئيسي (Main Component)
// ----------------------------------------------------------------------

const InisPortal = () => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const [mobileOpen, setMobileOpen] = useState(false);
    const [anchorEl, setAnchorEl] = useState(null);
    const openMenu = Boolean(anchorEl);

    const handleMenuClick = (event) => setAnchorEl(event.currentTarget);
    const handleMenuClose = () => setAnchorEl(null);

    const handleMobileToggle = () => setMobileOpen(!mobileOpen);

    const NavItems = (
        <>
            <Button color="inherit" href="#hero">الرئيسية</Button>
            <Button color="inherit" href="#about">من نحن</Button>
            
            <Button
                color="inherit"
                onClick={handleMenuClick}
                endIcon={<ChevronDown sx={{ transform: openMenu ? 'rotate(180deg)' : 'none', transition: 'transform 0.3s' }} />}
            >
                أقسام الموقع (30)
            </Button>
            <Menu
                anchorEl={anchorEl}
                open={openMenu}
                onClose={handleMenuClose}
                MenuListProps={{
                    sx: { width: 300, maxHeight: 400, overflowY: 'auto', p: 1 }
                }}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                transformOrigin={{ vertical: 'top', horizontal: 'right' }}
            >
                {navSections.map((section) => (
                    <MenuItem 
                        key={section.id} 
                        onClick={() => { handleMenuClose(); document.getElementById(section.id)?.scrollIntoView({ behavior: 'smooth' }); }}
                        sx={{ 
                            fontWeight: 'bold', 
                            color: section.color, 
                            borderBottom: 1, 
                            borderColor: section.hoverBg,
                            bgcolor: section.hoverBg,
                            borderRadius: '8px',
                            mb: 0.5,
                            '&:hover': { opacity: 0.9 }
                        }}
                    >
                        {section.title}
                    </MenuItem>
                ))}
            </Menu>

            <Button color="inherit" href="#all-services">جميع الأقسام</Button>
        </>
    );

    return (
        <Box sx={{ direction: 'rtl', fontFamily: 'Cairo, sans-serif' }}>
            {/* الشريط العلوي والملاحة */}
            <AppBar position="sticky" sx={{ bgcolor: 'white', boxShadow: 3 }}>
                <Container maxWidth="lg">
                    <Toolbar disableGutters sx={{ height: 80, justifyContent: 'space-between' }}>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <LayoutGrid sx={{ color: 'primary.main', mr: 1, width: 32, height: 32 }} />
                            <Typography variant="h5" component="span" sx={{ fontWeight: 'extrabold', color: 'text.primary' }}>
                                الموقع الرسمي <Box component="span" sx={{ color: 'primary.main' }}>inis</Box>
                            </Typography>
                        </Box>

                        {isMobile ? (
                            <IconButton color="inherit" onClick={handleMobileToggle} sx={{ color: 'text.secondary' }}>
                                <MenuIcon sx={{ width: 28, height: 28 }} />
                            </IconButton>
                        ) : (
                            <Stack direction="row" spacing={3} sx={{ flexGrow: 1, justifyContent: 'center', color: 'text.secondary' }}>
                                {NavItems}
                            </Stack>
                        )}
                        
                        {!isMobile && (
                             <Button 
                                variant="contained" 
                                href="#contact" 
                                sx={{ 
                                    bgcolor: 'primary.main', 
                                    color: 'white', 
                                    fontWeight: 'semibold', 
                                    borderRadius: 999, 
                                    px: 3, 
                                    py: 1, 
                                    boxShadow: '0 4px 15px rgba(14, 165, 233, 0.4)',
                                    '&:hover': {
                                        bgcolor: 'primary.dark',
                                        boxShadow: '0 6px 20px rgba(14, 165, 233, 0.6)',
                                        transform: 'translateY(-2px)'
                                    }
                                }}
                            >
                                تواصل معنا
                            </Button>
                        )}
                    </Toolbar>
                </Container>
            </AppBar>

            {/* قائمة الجوال المنسدلة */}
            {isMobile && mobileOpen && (
                <Box sx={{ borderTop: 1, borderColor: 'grey.200', position: 'absolute', top: 80, width: '100%', bgcolor: 'white', zIndex: 40 }}>
                    <List sx={{ p: 1 }}>
                        <ListItem button component="a" href="#hero"><ListItemText primary="الرئيسية" /></ListItem>
                        <ListItem button component="a" href="#about"><ListItemText primary="من نحن" /></ListItem>
                        <ListItem button component="a" href="#all-services"><ListItemText primary="جميع الأقسام (30+)" /></ListItem>
                        <ListItem sx={{ mt: 1 }}>
                            <Button 
                                fullWidth 
                                variant="contained" 
                                href="#contact" 
                                onClick={handleMobileToggle}
                                sx={{ bgcolor: 'primary.main', '&:hover': { bgcolor: 'primary.dark' } }}
                            >
                                تواصل معنا
                            </Button>
                        </ListItem>
                    </List>
                </Box>
            )}

            {/* شريط الخبر العاجل */}
            <Marquee />

            {/* قسم Hero */}
            <Box 
                id="hero" 
                sx={{ 
                    minHeight: '50vh', 
                    display: 'flex', 
                    flexDirection: 'column', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    p: 4, 
                    bgcolor: 'primary.light', 
                    bgcolor: 'rgba(14, 165, 233, 0.05)', // Tailwind bg-sky-600/10
                    textAlign: 'center', 
                    boxShadow: 2 
                }}
            >
                <Container maxWidth="lg">
                    <Typography 
                        variant="h3" 
                        component="h1" 
                        sx={{ 
                            fontSize: { xs: '3rem', md: '3.75rem' }, 
                            fontWeight: 'extrabold', 
                            mb: 2, 
                            color: 'primary.dark' 
                        }}
                    >
                        الموقع الرسمي <Box component="span" sx={{ color: 'primary.main' }}>inis</Box>
                    </Typography>
                    <Typography variant="h6" color="text.secondary" sx={{ mb: 5, maxWidth: 900, mx: 'auto' }}>
                        بوابة موحدة للأنظمة الإدارية والمعلوماتية والاستخبارية الخاصة بالجهاز.
                    </Typography>
                    <Button 
                        variant="contained" 
                        href="#all-services" 
                        size="large"
                        sx={{ 
                            bgcolor: 'primary.main', 
                            color: 'white', 
                            fontWeight: 'semibold', 
                            borderRadius: 999, 
                            px: 5, 
                            py: 1.5,
                            mt: 2,
                            boxShadow: '0 4px 15px rgba(14, 165, 233, 0.4)',
                            transition: 'all 0.3s',
                            '&:hover': {
                                bgcolor: 'primary.dark',
                                boxShadow: '0 6px 20px rgba(14, 165, 233, 0.6)',
                                transform: 'scale(1.05)'
                            }
                        }}
                    >
                        استعراض الأقسام المصنفة
                    </Button>
                </Container>
            </Box>

            {/* قسم الإحصائيات */}
            <Box id="stats" sx={{ py: 8, px: 2, bgcolor: 'background.paper', bgcolor: '#f0f4f8' /* Tailwind bg-sky-50 */ }}>
                <Container maxWidth="lg" sx={{ textAlign: 'center' }}>
                    <Typography variant="h4" component="h2" sx={{ fontWeight: 'extrabold', color: 'text.primary', mb: 1 }}>
                        إحصائيات وبيانات النظام
                    </Typography>
                    <Typography variant="h6" color="text.secondary" sx={{ mb: 6, maxWidth: 700, mx: 'auto' }}>
                        نظرة سريعة على معدلات الاستخدام وكفاءة الأنظمة.
                    </Typography>

                    <Grid container spacing={4} justifyContent="center">
                        {/* بطاقة الزائرين */}
                        <Grid item xs={12} sm={6} md={4}>
                            <Card elevation={10} sx={{ p: 4, borderRadius: '16px', borderTop: 4, borderColor: 'primary.main' }}>
                                <TrendingUp sx={{ width: 40, height: 40, color: 'primary.main', mb: 2, mx: 'auto' }} />
                                <Typography variant="h3" component="h3" sx={{ fontWeight: 'extrabold', color: 'primary.dark', mb: 0.5 }}>14,879</Typography>
                                <Typography variant="body1" color="text.primary" sx={{ fontWeight: 'semibold' }}>عدد الزائرين (خلال آخر 30 يوم)</Typography>
                                <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>معدل نمو 12% عن الشهر الماضي.</Typography>
                            </Card>
                        </Grid>

                        {/* بطاقة حجم البيانات */}
                        <Grid item xs={12} sm={6} md={4}>
                            <Card elevation={10} sx={{ p: 4, borderRadius: '16px', borderTop: 4, borderColor: 'success.main' }}>
                                <Database sx={{ width: 40, height: 40, color: 'success.main', mb: 2, mx: 'auto' }} />
                                <Typography variant="h3" component="h3" sx={{ fontWeight: 'extrabold', color: 'success.dark', mb: 0.5 }}>4.7 TB</Typography>
                                <Typography variant="body1" color="text.primary" sx={{ fontWeight: 'semibold' }}>حجم البيانات المُحللة يومياً</Typography>
                                <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>تخزين ومعالجة متقدمة للبيانات الاستخبارية.</Typography>
                            </Card>
                        </Grid>
                        
                        {/* بطاقة التوافر */}
                        <Grid item xs={12} sm={6} md={4}>
                            <Card elevation={10} sx={{ p: 4, borderRadius: '16px', borderTop: 4, borderColor: 'secondary.main' }}>
                                <CheckCircle sx={{ width: 40, height: 40, color: 'secondary.main', mb: 2, mx: 'auto' }} />
                                <Typography variant="h3" component="h3" sx={{ fontWeight: 'extrabold', color: 'secondary.dark', mb: 0.5 }}>99.99%</Typography>
                                <Typography variant="body1" color="text.primary" sx={{ fontWeight: 'semibold' }}>معدل توافر الأنظمة (Uptime)</Typography>
                                <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>أعلى مستويات الاستمرارية والكفاءة التشغيلية.</Typography>
                            </Card>
                        </Grid>
                    </Grid>
                </Container>
            </Box>

            {/* معرض التقنيات (Scroll Slider) */}
            <Box id="image-slider" sx={{ py: 6, px: { xs: 2, md: 4, lg: 6 }, bgcolor: 'white', borderBottom: 1, borderColor: 'grey.100', overflow: 'hidden' }}>
                <Typography variant="h5" component="h2" sx={{ fontWeight: 'extrabold', color: 'text.primary', mb: 4, textAlign: 'center' }}>
                    معرض تقنياتنا: الذكاء الاصطناعي والأمن السيبراني والشبكات
                </Typography>

                <Stack 
                    direction="row" 
                    spacing={3} 
                    sx={{ 
                        overflowX: 'scroll', 
                        pb: 2,
                        scrollSnapType: 'x mandatory',
                        '&::-webkit-scrollbar': { display: 'none' }, // إخفاء شريط التمرير
                        scrollbarWidth: 'none', // إخفاء شريط التمرير (Firefox)
                    }}
                >
                    <Box sx={{ scrollSnapAlign: 'start' }}>
                        <TechCard 
                            title="الذكاء الاصطناعي وتعلم الآلة" 
                            desc="أحدث أدوات الذكاء الاصطناعي لتحليل البيانات المعقدة." 
                            icon={BrainCircuit} 
                            bgColor="linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)" 
                            bgPattern="url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='25' cy='25' r='5' fill='%2360a5fa' opacity='0.5'/%3E%3Ccircle cx='75' cy='75' r='5' fill='%2360a5fa' opacity='0.5'/%3E%3Cline x1='25' y1='25' x2='75' y2='75' stroke='%2360a5fa' stroke-width='1' opacity='0.3'/%3E%3C/svg%3E\")"
                        />
                    </Box>
                    <Box sx={{ scrollSnapAlign: 'start' }}>
                        <TechCard 
                            title="الأمن السيبراني وحماية البيانات" 
                            desc="نظم دفاع متقدمة ضد التهديدات الإلكترونية." 
                            icon={ShieldHalf} 
                            bgColor="linear-gradient(135deg, #059669 0%, #10b981 100%)" 
                            bgPattern="url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpath d='M50 0 L100 30 L100 70 L50 100 L0 70 L0 30 Z' fill='%2334d399' opacity='0.3'/%3E%3C/svg%3E\")"
                        />
                    </Box>
                    <Box sx={{ scrollSnapAlign: 'start' }}>
                        <TechCard 
                            title="البنية التحتية لتكنولوجيا المعلومات" 
                            desc="إدارة السيرفرات ومراكز البيانات بكفاءة عالية." 
                            icon={ServerCog} 
                            bgColor="linear-gradient(135deg, #7c3aed 0%, #a78bfa 100%)" 
                            bgPattern="url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect x='10' y='10' width='80' height='20' rx='5' fill='%23c4b5fd' opacity='0.4'/%3E%3Crect x='10' y='40' width='80' height='20' rx='5' fill='%23c4b5fd' opacity='0.4'/%3E%3Crect x='10' y='70' width='80' height='20' rx='5' fill='%23c4b5fd' opacity='0.4'/%3E%3C/svg%3E\")"
                        />
                    </Box>
                    <Box sx={{ scrollSnapAlign: 'start' }}>
                         <TechCard 
                            title="شبكات البيانات والاتصالات" 
                            desc="منصات الاتصال الآمنة والمشفرة للمراسلات." 
                            icon={Globe} 
                            bgColor="linear-gradient(135deg, #f59e0b 0%, #fcd34d 100%)" 
                            bgPattern="url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='10' cy='10' r='5' fill='%23fde68a' opacity='0.5'/%3E%3Ccircle cx='90' cy='50' r='5' fill='%23fde68a' opacity='0.5'/%3E%3Ccircle cx='50' cy='90' r='5' fill='%23fde68a' opacity='0.5'/%3E%3Cpath d='M10 10 L90 50 L50 90 Z' stroke='%23fde68a' stroke-width='1' opacity='0.3'/%3E%3C/svg%3E\")"
                        />
                    </Box>
                    <Box sx={{ scrollSnapAlign: 'start' }}>
                        <TechCard 
                            title="تطوير البرمجيات والأكواد" 
                            desc="بناء وتحديث الأنظمة الداخلية باستمرار." 
                            icon={Code} 
                            bgColor="linear-gradient(135deg, #ef4444 0%, #f87171 100%)" 
                            bgPattern="url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpolyline points='30 20 10 50 30 80' fill='none' stroke='%23fca5a5' stroke-width='3' opacity='0.4'/%3E%3Cpolyline points='70 20 90 50 70 80' fill='none' stroke='%23fca5a5' stroke-width='3' opacity='0.4'/%3E%3C/svg%3E\")"
                        />
                    </Box>
                    <Box sx={{ scrollSnapAlign: 'start' }}>
                        <TechCard 
                            title="غرف العمليات والمراقبة" 
                            desc="متابعة ورصد الأداء والنظام على مدار الساعة." 
                            icon={MonitorDot} 
                            bgColor="linear-gradient(135deg, #14b8a6 0%, #2dd4bf 100%)" 
                            bgPattern="url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect x='10' y='10' width='30' height='30' fill='%2367e8f9' opacity='0.4'/%3E%3Crect x='60' y='10' width='30' height='30' fill='%2367e8f9' opacity='0.4'/%3E%3Crect x='35' y='55' width='30' height='30' fill='%2367e8f9' opacity='0.4'/%3E%3C/svg%3E\")"
                        />
                    </Box>
                </Stack>
                <Typography variant="caption" color="text.secondary" sx={{ mt: 2, textAlign: 'center', display: 'block' }}>
                    اسحب (Scroll) لليسار أو اليمين لتصفح الرسوم البيانية الرمزية.
                </Typography>
            </Box>


            {/* قسم من نحن (About) */}
            <Box id="about" sx={{ py: 8, px: 2, bgcolor: 'white' }}>
                <Container maxWidth="lg" sx={{ textAlign: 'center' }}>
                    <Typography variant="h4" component="h2" sx={{ fontWeight: 'extrabold', color: 'text.primary', mb: 1 }}>
                        قصتنا ورؤيتنا
                    </Typography>
                    <Typography variant="h6" color="text.secondary" sx={{ mb: 6, maxWidth: 700, mx: 'auto' }}>
                        نحن هنا لتوفير منصة موحدة تخدم جميع الاحتياجات الإدارية والتقنية للجهاز.
                    </Typography>

                    <Grid container spacing={4} justifyContent="center">
                        {/* الرؤية */}
                        <Grid item xs={12} md={4}>
                            <Card 
                                elevation={5} 
                                sx={{ 
                                    p: 4, 
                                    borderRadius: '16px', 
                                    borderBottom: 4, 
                                    borderColor: 'primary.main',
                                    bgcolor: '#f0f4f8', /* Tailwind bg-sky-50 */
                                    transition: 'all 0.3s', 
                                    '&:hover': { transform: 'scale(1.02)' } 
                                }}
                            >
                                <Eye sx={{ width: 40, height: 40, color: 'primary.main', mb: 2 }} />
                                <Typography variant="h5" component="h3" sx={{ fontWeight: 'bold', mb: 1.5, color: 'text.secondary' }}>الرؤية</Typography>
                                <Typography variant="body2" color="text.primary">أن نكون البوابة الرقمية الأكثر كفاءة وموثوقية لجميع منسوبي الجهاز.</Typography>
                            </Card>
                        </Grid>

                        {/* المهمة */}
                        <Grid item xs={12} md={4}>
                            <Card 
                                elevation={5} 
                                sx={{ 
                                    p: 4, 
                                    borderRadius: '16px', 
                                    borderBottom: 4, 
                                    borderColor: 'success.main',
                                    bgcolor: '#e8f5e9', /* Tailwind bg-green-50 */
                                    transition: 'all 0.3s', 
                                    '&:hover': { transform: 'scale(1.02)' } 
                                }}
                            >
                                <Target sx={{ width: 40, height: 40, color: 'success.main', mb: 2 }} />
                                <Typography variant="h5" component="h3" sx={{ fontWeight: 'bold', mb: 1.5, color: 'text.secondary' }}>المهمة</Typography>
                                <Typography variant="body2" color="text.primary">تسهيل الوصول إلى المعلومات والأنظمة المتخصصة لرفع مستوى الأداء المؤسسي.</Typography>
                            </Card>
                        </Grid>
                        
                        {/* القيم */}
                        <Grid item xs={12} md={4}>
                            <Card 
                                elevation={5} 
                                sx={{ 
                                    p: 4, 
                                    borderRadius: '16px', 
                                    borderBottom: 4, 
                                    borderColor: 'warning.main',
                                    bgcolor: '#fff8e1', /* Tailwind bg-amber-50 */
                                    transition: 'all 0.3s', 
                                    '&:hover': { transform: 'scale(1.02)' } 
                                }}
                            >
                                <ShieldCheck sx={{ width: 40, height: 40, color: 'warning.main', mb: 2 }} />
                                <Typography variant="h5" component="h3" sx={{ fontWeight: 'bold', mb: 1.5, color: 'text.secondary' }}>القيم</Typography>
                                <Typography variant="body2" color="text.primary">السرية، الدقة، الكفاءة، الالتزام بأعلى معايير الجودة التقنية والإدارية.</Typography>
                            </Card>
                        </Grid>
                    </Grid>
                </Container>
            </Box>

            {/* قسم فيديو توضيحي */}
            <Box id="video-intro" sx={{ py: 6, px: 2, bgcolor: 'rgba(14, 165, 233, 0.05)', textAlign: 'center', boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.05)' }}>
                <Container maxWidth="lg">
                    <Typography variant="h5" component="h2" sx={{ fontWeight: 'extrabold', color: 'primary.dark', mb: 4 }}>
                        فيديو توضيحي عن ألية تنزيل وعمل تطبيق كي كارت
                    </Typography>
                    <Box 
                        sx={{ 
                            maxWidth: 900, 
                            mx: 'auto', 
                            width: '100%', 
                            aspectRatio: '16/9', 
                            borderRadius: '12px', 
                            boxShadow: 8, 
                            overflow: 'hidden', 
                            ring: 4, 
                            ringColor: 'primary.light' 
                        }}
                    >
                        <iframe 
                            title="فيديو تعريفي بالموقع" 
                            src="https://www.youtube.com/embed/H37w6I-5c0I" 
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                            style={{ width: '100%', height: '100%', border: 'none' }}
                            allowFullScreen>
                        </iframe>
                    </Box>
                </Container>
            </Box>

            {/* قسم جميع الأقسام والأنظمة */}
            <Box id="all-services" sx={{ py: 8, px: 2, bgcolor: 'grey.50' }}>
                <Container maxWidth="lg" sx={{ textAlign: 'center' }}>
                    <Typography variant="h4" component="h2" sx={{ fontWeight: 'extrabold', color: 'text.primary', mb: 1 }}>
                        جميع الأقسام والأنظمة المتوفرة (30)
                    </Typography>
                    <Typography variant="h6" color="text.secondary" sx={{ mb: 6, maxWidth: 700, mx: 'auto' }}>
                        تصفح مجموعتنا الكاملة من المنصات والأنظمة المتخصصة، مصنفة لسهولة الاستخدام.
                    </Typography>

                    <Stack spacing={8}>
                        {navSections.map((category) => (
                            <Box key={category.id} id={category.id}>
                                <Typography 
                                    variant="h5" 
                                    component="h3" 
                                    sx={{ 
                                        fontWeight: 'bold', 
                                        color: category.color, 
                                        borderRight: 4, 
                                        borderColor: category.color, 
                                        pr: 1.5, 
                                        mb: 4, 
                                        display: 'flex', 
                                        alignItems: 'center',
                                        textAlign: 'right'
                                    }}
                                >
                                    {React.cloneElement(category.icon, { sx: { width: 28, height: 28, ml: 1.5 } })}
                                    {category.title}
                                </Typography>
                                <Grid container spacing={3}>
                                    {groupedServices[category.id]?.map((service) => (
                                        <Grid item xs={12} sm={6} md={4} lg={3} key={service.num}>
                                            <ServiceCard {...service} />
                                        </Grid>
                                    ))}
                                </Grid>
                            </Box>
                        ))}
                    </Stack>
                </Container>
            </Box>

            {/* قسم تواصل معنا */}
            <Box id="contact" sx={{ py: 6, px: 2, bgcolor: 'primary.dark', color: 'white', textAlign: 'center' }}>
                <Container maxWidth="lg">
                    <Typography variant="h4" component="h2" sx={{ fontWeight: 'extrabold', mb: 1 }}>
                        تواصل معنا الآن
                    </Typography>
                    <Typography variant="h6" sx={{ color: 'primary.light', mb: 4, maxWidth: 600, mx: 'auto' }}>
                        للدعم الفني أو الاستفسارات الإدارية، فريقنا جاهز لخدمتك على مدار الساعة.
                    </Typography>
                    
                    <Stack 
                        direction={{ xs: 'column', md: 'row' }} 
                        spacing={3} 
                        justifyContent="center" 
                        alignItems="center"
                    >
                        <Button 
                            variant="contained" 
                            href="#" 
                            size="large" 
                            sx={{ 
                                bgcolor: 'white', 
                                color: 'primary.dark', 
                                fontWeight: 'semibold', 
                                borderRadius: 999, 
                                px: 4, 
                                py: 1.5,
                                boxShadow: 3,
                                '&:hover': { bgcolor: 'grey.100' } 
                            }}
                            startIcon={<Headset />}
                        >
                            طلب الدعم الفني
                        </Button>
                        <Button 
                            variant="contained" 
                            href="#" 
                            size="large" 
                            sx={{ 
                                bgcolor: 'primary.main', 
                                color: 'white', 
                                fontWeight: 'semibold', 
                                borderRadius: 999, 
                                px: 4, 
                                py: 1.5,
                                boxShadow: 3,
                                border: '1px solid white',
                                '&:hover': { bgcolor: 'primary.dark' } 
                            }}
                            startIcon={<MailOpen />}
                        >
                            إرسال استفسار إداري
                        </Button>
                    </Stack>
                </Container>
            </Box>

            {/* الفوتر (Footer) */}
            <Box component="footer" sx={{ bgcolor: 'grey.900', color: 'white', py: 4, px: 2 }}>
                <Container maxWidth="lg" sx={{ textAlign: 'center', borderTop: 1, borderColor: 'grey.700', pt: 3 }}>
                    <Stack direction="row" spacing={3} justifyContent="center" mb={2}>
                        <Typography component="a" href="#hero" sx={{ color: 'grey.400', '&:hover': { color: 'primary.light' }, textDecoration: 'none', fontSize: '0.875rem' }}>الرئيسية</Typography>
                        <Typography component="a" href="#about" sx={{ color: 'grey.400', '&:hover': { color: 'primary.light' }, textDecoration: 'none', fontSize: '0.875rem' }}>من نحن</Typography>
                        <Typography component="a" href="#all-services" sx={{ color: 'grey.400', '&:hover': { color: 'primary.light' }, textDecoration: 'none', fontSize: '0.875rem' }}>الأقسام</Typography>
                        <Typography component="a" href="#contact" sx={{ color: 'grey.400', '&:hover': { color: 'primary.light' }, textDecoration: 'none', fontSize: '0.875rem' }}>تواصل</Typography>
                    </Stack>
                    <Typography variant="caption" color="grey.500">
                        &copy; 2025 الموقع الرسمي inis. جميع الحقوق محفوظة.
                    </Typography>
                </Container>
            </Box>
        </Box>
    );
};

export default InisPortal;