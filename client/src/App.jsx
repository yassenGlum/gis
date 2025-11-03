
import React, { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import Resreach from './ReSearch'
import './App.css';
import "./assets/tailwindcss"
import axios from "axios";
import NewsTicker from "./NewsTicker";
import {
  Box,
  Grid ,
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  CssBaseline,
  Switch,
  ThemeProvider,

  Drawer,
  List,
  ListItem,
  ListItemText,
  IconButton,
} from "@mui/material";
import Admin from "./AdminAddNews";
import Login from "./Login";
import Search from "./ReSearch";
import logo from "./assets/logo.png";
import Navbar from "./Nav";


export default function App() {

  const [isAdmin, setIsAdmin] = useState(!!localStorage.getItem("token"));

   

return(<div id="app" className="min-h-screen" dir="rtl" >
    <Navbar/>
<Routes>
          
          <Route path="/login" element={<Login onLogin={() => setIsAdmin(true)} />} />
          <Route
            path="/add-reshearch"
            element={isAdmin ? <Admin /> : <Navbar to="/login" />}
          />
            <Route path="/search" element={<Search />} />
          
          <Route path="/AAA" element={<Admin />} />
 </Routes>

       

      


        <section id="hero" className="relative w-full min-h-[50vh] flex flex-col items-center justify-center p-8 bg-sky-600/10 text-center shadow-lg mt-[100px]">
        
            <div className="max-w-7xl mx-auto">
                 <h1 className="text-5xl md:text-6xl font-extrabold mb-4 text-sky-800">مركز النهرين<span className="text-sky-600">  NCNG</span></h1>
                 <p className="text-xl text-gray-600 mb-10 max-w-4xl mx-auto">بوابة موحدة للأنظمة الإدارية والمعلوماتية والجغرافية الخاصة بالمركز.</p>
                
                 <a href="#all-services" className="inline-block mt-4 bg-sky-600 text-white font-semibold py-3 px-10 rounded-full transition duration-300 transform hover:scale-105 main-cta hover:bg-sky-700 shadow-xl">
                      استعراض الأقسام المصنفة
                 </a>
            </div>
        </section>
       
        <section id="stats" className="py-16 px-4 sm:px-6 lg:px-8 bg-sky-50">
            <div className="max-w-7xl mx-auto text-center">
                <h2 className="text-4xl font-extrabold text-gray-800 mb-4">إحصائيات وبيانات النظام</h2>
                <p className="text-xl text-gray-500 mb-12 max-w-3xl mx-auto">نظرة سريعة على معدلات الاستخدام وكفاءة الأنظمة.</p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    
                    <div className="bg-white p-8 rounded-2xl shadow-xl border-t-4 border-sky-600">
                        <i data-lucide="trending-up" className="w-10 h-10 text-sky-600 mb-4 mx-auto"></i>
                        <h3 className="text-4xl font-extrabold text-sky-800 mb-1">14,879</h3>
                        <p className="text-lg text-gray-600 font-semibold">عدد الزائرين (خلال آخر 30 يوم)</p>
                        <p className="text-sm text-gray-400 mt-2">معدل نمو 12% عن الشهر الماضي.</p>
                    </div>

                    <div className="bg-white p-8 rounded-2xl shadow-xl border-t-4 border-green-600">
                        <i data-lucide="database" className="w-10 h-10 text-green-600 mb-4 mx-auto"></i>
                        <h3 className="text-4xl font-extrabold text-green-800 mb-1">4.7 TB</h3>
                        <p className="text-lg text-gray-600 font-semibold">حجم البيانات المُحللة يومياً</p>
                        <p className="text-sm text-gray-400 mt-2">تخزين ومعالجة متقدمة للبيانات  الجغرافية.</p>
                    </div>

                    <div className="bg-white p-8 rounded-2xl shadow-xl border-t-4 border-purple-600">
                        <i data-lucide="check-circle" className="w-10 h-10 text-purple-600 mb-4 mx-auto"></i>
                        <h3 className="text-4xl font-extrabold text-purple-800 mb-1">99.99%</h3>
                        <p className="text-lg text-gray-600 font-semibold">معدل توافر الأنظمة (Uptime)</p>
                        <p className="text-sm text-gray-400 mt-2">أعلى مستويات الاستمرارية والكفاءة التشغيلية.</p>
                    </div>
                    
                </div>
            </div>
        </section>
        <section id="image-slider" className="py-12 bg-white border-b border-gray-100 overflow-hidden">
            <h2 className="text-3xl font-extrabold text-center text-gray-800 mb-8">معرض تقنياتنا: الذكاء الاصطناعي والأمن السيبراني </h2>

            <div className="relative w-full overflow-hidden">
                <div className="flex space-x-6 px-4 md:px-8 lg:px-12 w-full overflow-x-scroll scroll-slider">
                    
                    <div className="w-[90vw] md:w-[45vw] lg:w-[30vw] h-64 rounded-xl shadow-xl flex-shrink-0 ring-4 ring-sky-300 scroll-item">
                        <div className="tech-card ai-bg">
                            <i data-lucide="brain-circuit" className="w-12 h-12 mb-2 text-white"></i>
                            <h3>الذكاء الاصطناعي وتعلم الآلة</h3>
                            <p>أحدث أدوات الذكاء الاصطناعي لتحليل البيانات المعقدة.</p>
                        </div>
                    </div>
                    
                    <div className="w-[90vw] md:w-[45vw] lg:w-[30vw] h-64 rounded-xl shadow-xl flex-shrink-0 ring-4 ring-sky-300 scroll-item">
                        <div className="tech-card cyber-bg">
                            <i data-lucide="shield-half" className="w-12 h-12 mb-2 text-white"></i>
                            <h3>الأمن السيبراني وحماية البيانات</h3>
                            <p>نظم دفاع متقدمة ضد التهديدات الإلكترونية.</p>
                        </div>
                    </div>

                    <div className="w-[90vw] md:w-[45vw] lg:w-[30vw] h-64 rounded-xl shadow-xl flex-shrink-0 ring-4 ring-sky-300 scroll-item">
                        <div className="tech-card data-bg">
                            <i data-lucide="server-cog" className="w-12 h-12 mb-2 text-white"></i>
                            <h3>البنية التحتية لتكنولوجيا المعلومات</h3>
                            <p>إدارة الازمات ومراكز البيانات بكفاءة عالية.</p>
                        </div>
                    </div>
                    
                    <div className="w-[90vw] md:w-[45vw] lg:w-[30vw] h-64 rounded-xl shadow-xl flex-shrink-0 ring-4 ring-sky-300 scroll-item">
                        <div className="tech-card network-bg">
                            <i data-lucide="globe" className="w-12 h-12 mb-2 text-white"></i>
                            <h3>شبكات البيانات والاتصالات</h3>
                            <p>منصات الاتصال الآمنة والمشفرة للمراسلات.</p>
                        </div>
                    </div>

                    <div className="w-[90vw] md:w-[45vw] lg:w-[30vw] h-64 rounded-xl shadow-xl flex-shrink-0 ring-4 ring-sky-300 scroll-item">
                        <div className="tech-card code-bg">
                            <i data-lucide="code" className="w-12 h-12 mb-2 text-white"></i>
                            <h3>تطوير البرمجيات والأكواد</h3>
                            <p>بناء وتحديث الأنظمة الداخلية باستمرار.</p>
                        </div>
                    </div>

                    <div className="w-[90vw] md:w-[45vw] lg:w-[30vw] h-64 rounded-xl shadow-xl flex-shrink-0 ring-4 ring-sky-300 scroll-item">
                        <div className="tech-card control-bg">
                            <i data-lucide="monitor-dot" className="w-12 h-12 mb-2 text-white"></i>
                            <h3>غرف العمليات والمراقبة</h3>
                            <p>متابعة ورصد الأداء والنظام على مدار الساعة.</p>
                        </div>
                    </div>

                </div>
            </div>
            <p className="text-center text-sm text-gray-500 mt-4">اسحب (Scroll) لليسار أو اليمين لتصفح الرسوم البيانية الرمزية.</p>
        </section>
        
        
        <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-4xl font-extrabold text-center text-gray-800 mb-4">قصتنا ورؤيتنا</h2>
                <p className="text-xl text-center text-gray-500 mb-16 max-w-3xl mx-auto">الجغرافية نحن هنا لتوفير منصة موحدة تخدم جميع الاحتياجات الإدارية والتقنية .</p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:justify-center md:items-center">
                    <div className="bg-sky-50 p-8 rounded-2xl shadow-lg border-b-4 border-sky-500 transform hover:scale-[1.02] transition duration-300">
                        <i data-lucide="eye" className="w-10 h-10 text-sky-600 mb-4"></i>
                        <h3 className="text-2xl font-bold mb-3 text-gray-700">الرؤية</h3>
                        <p className="text-gray-600">أن نكون البوابة الرقمية الأكثر كفاءة وموثوقية للنظم المعلومات الجغرافية .</p>
                    </div>
                    <div className="bg-green-50 p-8 rounded-2xl shadow-lg border-b-4 border-green-500 transform hover:scale-[1.02] transition duration-300">
                        <i data-lucide="target" className="w-10 h-10 text-green-600 mb-4"></i>
                        <h3 className="text-2xl font-bold mb-3 text-gray-700">المهمة</h3>
                        <p className="text-gray-600">تسهيل الوصول إلى المعلومات والأنظمة المتخصصة لرفع مستوى الأداء المؤسسي.</p>
                    </div>
                    <div className="bg-amber-50 p-8 rounded-2xl shadow-lg border-b-4 border-amber-500 transform hover:scale-[1.02] transition duration-300">
                        <i data-lucide="shield-check" className="w-10 h-10 text-amber-600 mb-4"></i>
                        <h3 className="text-2xl font-bold mb-3 text-gray-700">القيم</h3>
                        <p className="text-gray-600">السرية، الدقة، الكفاءة، الالتزام بأعلى معايير الجودة التقنية والإدارية.</p>
                    </div>
                </div>
            </div>
        </section>
        
         <section id="search" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
          <Search/>
        </section>
        
        <section id="video-intro" className="relative w-full py-12 px-4 sm:px-6 lg:px-8 bg-sky-600/5 text-center shadow-inner">
            <div className="max-w-7xl mx-auto w-full">
                <h2 className="text-3xl font-extrabold text-sky-700 mb-8">فيديو توضيحي عن ألية   الذكاء الاصطناعي معGIS </h2>

                <div className="video-container mx-auto w-full aspect-video rounded-xl shadow-2xl overflow-hidden ring-4 ring-sky-300">
                 <iframe
     src="https://www.youtube.com/embed/zHDHDC6dWS4"
    title="فيديو تعريفي بالموقع"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
  allowFullScreen
  className="w-full h-[500px] rounded-lg shadow-lg"
/>

                </div>
            </div>
        </section>


        <section id="all-services" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-4xl font-extrabold text-center text-gray-800 mb-4">جميع الأقسام والأنظمة المتوفرة (30)</h2>
                <p className="text-xl text-center text-gray-500 mb-12 max-w-3xl mx-auto">تصفح مجموعتنا الكاملة من المنصات والأنظمة المتخصصة، مصنفة لسهولة الاستخدام.</p>

                <div className="space-y-16">

                    <div id="category-knowledge">
                        <h3 className="text-3xl font-bold text-sky-600 border-r-4 border-sky-600 pr-3 mb-8 flex items-center">
                            <i data-lucide="library" className="w-7 h-7 ml-3"></i>
                            I. إدارة المعرفة والمنشورات
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                            <a href="#" className="section-card-item block bg-white p-6 rounded-xl shadow-md border-r-4 border-sky-500 hover:border-sky-700 hover:bg-sky-50">
                                <i data-lucide="book-open-check" className="w-6 h-6 text-sky-600 mb-3"></i>
                                <h4 className="text-lg font-semibold text-gray-800">1. الموضوع الالكتروني</h4>
                                <p className="text-xs text-gray-500 mt-1">الوصول إلى الأبحاث والدوريات الطبية.</p>
                            </a>
                            <a href="#" className="section-card-item block bg-white p-6 rounded-xl shadow-md border-r-4 border-sky-500 hover:border-sky-700 hover:bg-sky-50">
                                <i data-lucide="newspaper" className="w-6 h-6 text-sky-600 mb-3"></i>
                                <h4 className="text-lg font-semibold text-gray-800">2. موضوع الثانت</h4>
                                <p className="text-xs text-gray-500 mt-1">المحتوى الإخباري والدوري  .</p>
                            </a>
                            <a href="#" className="section-card-item block bg-white p-6 rounded-xl shadow-md border-r-4 border-sky-500 hover:border-sky-700 hover:bg-sky-50">
                                <i data-lucide="archive" className="w-6 h-6 text-sky-600 mb-3"></i>
                                <h4 className="text-lg font-semibold text-gray-800">20. المكتبة </h4>
                                <p className="text-xs text-gray-500 mt-1">المراجع والمصادر العامة والخاصة.</p>
                            </a>
                            <a href="#" className="section-card-item block bg-white p-6 rounded-xl shadow-md border-r-4 border-sky-500 hover:border-sky-700 hover:bg-sky-50">
                                <i data-lucide="bookmark-plus" className="w-6 h-6 text-sky-600 mb-3"></i>
                                <h4 className="text-lg font-semibold text-gray-800">22.  ادارة </h4>
                                <p className="text-xs text-gray-500 mt-1">إدارة محتويات ومستودعات .</p>
                            </a>
                        </div>
                    </div>
                    
                    ---

                    <div id="category-admin">
                        <h3 className="text-3xl font-bold text-green-600 border-r-4 border-green-600 pr-3 mb-8 flex items-center">
                            <i data-lucide="users-round" className="w-7 h-7 ml-3"></i>
                            II. الإجراءات الإدارية والموارد البشرية
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                            <a href="#" className="section-card-item block bg-white p-6 rounded-xl shadow-md border-r-4 border-green-500 hover:border-green-700 hover:bg-green-50">
                                <i data-lucide="mail-check" className="w-6 h-6 text-green-600 mb-3"></i>
                                <h4 className="text-lg font-semibold text-gray-800">4. إميل شؤون المراءاة</h4>
                                <p className="text-xs text-gray-500 mt-1">منصة البريد لشؤون الموظفات.</p>
                            </a>
                            <a href="#" className="section-card-item block bg-white p-6 rounded-xl shadow-md border-r-4 border-green-500 hover:border-green-700 hover:bg-green-50">
                                <i data-lucide="phone" className="w-6 h-6 text-green-600 mb-3"></i>
                                <h4 className="text-lg font-semibold text-gray-800">13. دليل الهاتف</h4>
                                <p className="text-xs text-gray-500 mt-1">قائمة الاتصال الداخلية الموحدة.</p>
                            </a>
                            <a href="#" className="section-card-item block bg-white p-6 rounded-xl shadow-md border-r-4 border-green-500 hover:border-green-700 hover:bg-green-50">
                                <i data-lucide="log-out" className="w-6 h-6 text-green-600 mb-3"></i>
                                <h4 className="text-lg font-semibold text-gray-800">1. كتب</h4>
                                <p className="text-xs text-gray-500 mt-1">إدارة طلبات وموافقات الخروج.</p>
                            </a>
                            <a href="#" className="section-card-item block bg-white p-6 rounded-xl shadow-md border-r-4 border-green-500 hover:border-green-700 hover:bg-green-50">
                                <i data-lucide="fingerprint" className="w-6 h-6 text-green-600 mb-3"></i>
                                <h4 className="text-lg font-semibold text-gray-800">15. نظام البصمة فينكر</h4>
                                <p className="text-xs text-gray-500 mt-1">تسجيل الحضور والانصراف .</p>
                            </a>
                            <a href="#" className="section-card-item block bg-white p-6 rounded-xl shadow-md border-r-4 border-green-500 hover:border-green-700 hover:bg-green-50">
                                <i data-lucide="scan" className="w-6 h-6 text-green-600 mb-3"></i>
                                <h4 className="text-lg font-semibold text-gray-800">16. نظام  الالكتروني</h4>
                                <p className="text-xs text-gray-500 mt-1">منصة  الإلكترونية البديلة.</p>
                            </a>
                            <a href="#" className="section-card-item block bg-white p-6 rounded-xl shadow-md border-r-4 border-green-500 hover:border-green-700 hover:bg-green-50">
                                <i data-lucide="wallet" className="w-6 h-6 text-green-600 mb-3"></i>
                                <h4 className="text-lg font-semibold text-gray-800">26. موقوع </h4>
                                <p className="text-xs text-gray-500 mt-1">إدارة  المالية والمستحقات للموظفين.</p>
                            </a>
                            <a href="#" className="section-card-item block bg-white p-6 rounded-xl shadow-md border-r-4 border-green-500 hover:border-green-700 hover:bg-green-50">
                                <i data-lucide="form-input" className="w-6 h-6 text-green-600 mb-3"></i>
                                <h4 className="text-lg font-semibold text-gray-800">29. نماذج</h4>
                                <p className="text-xs text-gray-500 mt-1">مكتبة النماذج والاستمارات الرسمية.</p>
                            </a>
                        </div>
                    </div>

                    ---

                    <div id="category-it">
                        <h3 className="text-3xl font-bold text-purple-600 border-r-4 border-purple-600 pr-3 mb-8 flex items-center">
                            <i data-lucide="network" className="w-7 h-7 ml-3"></i>
                            III. أنظمة الاتصال والدعم التقني
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                            <a href="#" className="section-card-item block bg-white p-6 rounded-xl shadow-md border-r-4 border-purple-500 hover:border-purple-700 hover:bg-purple-50">
                                <i data-lucide="plug-zap" className="w-6 h-6 text-purple-600 mb-3"></i>
                                <h4 className="text-lg font-semibold text-gray-800">3. التقنيات</h4>
                                <p className="text-xs text-gray-500 mt-1">المستجدات والأخبار التقنية العامة.</p>
                            </a>
                            <a href="#" className="section-card-item block bg-white p-6 rounded-xl shadow-md border-r-4 border-purple-500 hover:border-purple-700 hover:bg-purple-50">
                                <i data-lucide="share-2" className="w-6 h-6 text-purple-600 mb-3"></i>
                                <h4 className="text-lg font-semibold text-gray-800">6. موضوع  (SUjectB)</h4>
                                <p className="text-xs text-gray-500 mt-1">منصة التعاون ومشاركة الملفات.</p>
                            </a>
                            <a href="#" className="section-card-item block bg-white p-6 rounded-xl shadow-md border-r-4 border-purple-500 hover:border-purple-700 hover:bg-purple-50">
                                <i data-lucide="ticket" className="w-6 h-6 text-purple-600 mb-3"></i>
                                <h4 className="text-lg font-semibold text-gray-800">8. دعم  (E-elect)</h4>
                                <p className="text-xs text-gray-500 mt-1">نظام تذاكر الدعم الفني وطلبات الخدمة.</p>
                            </a>
                            <a href="#" className="section-card-item block bg-white p-6 rounded-xl shadow-md border-r-4 border-purple-500 hover:border-purple-700 hover:bg-purple-50">
                                <i data-lucide="mail" className="w-6 h-6 text-purple-600 mb-3"></i>
                                <h4 className="text-lg font-semibold text-gray-800">9. نظام  </h4>
                                <p className="text-xs text-gray-500 mt-1">نظام استقبال وإرسال المراسلات الرسمية.</p>
                            </a>
                            <a href="#" className="section-card-item block bg-white p-6 rounded-xl shadow-md border-r-4 border-purple-500 hover:border-purple-700 hover:bg-purple-50">
                                <i data-lucide="archive-box" className="w-6 h-6 text-purple-600 mb-3"></i>
                                <h4 className="text-lg font-semibold text-gray-800">10. نظام ارشفة /</h4>
                                <p className="text-xs text-gray-500 mt-1">أرشيف البريد   .</p>
                            </a>
                            <a href="#" className="section-card-item block bg-white p-6 rounded-xl shadow-md border-r-4 border-purple-500 hover:border-purple-700 hover:bg-purple-50">
                                <i data-lucide="archive-box-upload" className="w-6 h-6 text-purple-600 mb-3"></i>
                                <h4 className="text-lg font-semibold text-gray-800">11.   ارشفة </h4>
                                <p className="text-xs text-gray-500 mt-1">نظام الأرشفة المتقدم للبريد.</p>
                            </a>
                            <a href="#" className="section-card-item block bg-white p-6 rounded-xl shadow-md border-r-4 border-purple-500 hover:border-purple-700 hover:bg-purple-50">
                                <i data-lucide="message-square-text" className="w-6 h-6 text-purple-600 mb-3"></i>
                                <h4 className="text-lg font-semibold text-gray-800">17.  الشكاوى والبالغات</h4>
                                <p className="text-xs text-gray-500 mt-1">منصة لتقديم ومتابعة الشكاوى.</p>
                            </a>
    
                            <a href="#" className="section-card-item block bg-white p-6 rounded-xl shadow-md border-r-4 border-purple-500 hover:border-purple-700 hover:bg-purple-50">
                                <i data-lucide="mail-plus" className="w-6 h-6 text-purple-600 mb-3"></i>
                                <h4 className="text-lg font-semibold text-gray-800">30. مجموعه تواصل معنا</h4>
                                <p className="text-xs text-gray-500 mt-1">نقاط التواصل والدعم الفني والإداري.</p>
                            </a>
                        </div>
                    </div>

                    ---

                    <div id="category-intel">
                        <h3 className="text-3xl font-bold text-red-600 border-r-4 border-red-600 pr-3 mb-8 flex items-center">
                            <i data-lucide="shield-half" className="w-7 h-7 ml-3"></i>
                            IV.  موضوع  
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                            <a href="#" className="section-card-item block bg-white p-6 rounded-xl shadow-md border-r-4 border-red-500 hover:border-red-700 hover:bg-red-50">
                                <i data-lucide="database" className="w-6 h-6 text-red-600 mb-3"></i>
                                <h4 className="text-lg font-semibold text-gray-800">7. نظام السجلات والعمليات</h4>
                                <p className="text-xs text-gray-500 mt-1">إدارة السجلات التشغيلية واليومية.</p>
                            </a>
                            <a href="#" className="section-card-item block bg-white p-6 rounded-xl shadow-md border-r-4 border-red-500 hover:border-red-700 hover:bg-red-50">
                                <i data-lucide="archive-box" className="w-6 h-6 text-red-600 mb-3"></i>
                                <h4 className="text-lg font-semibold text-gray-800">18. نظام ارشفة الملفات</h4>
                                <p className="text-xs text-gray-500 mt-1">منصة الأرشفة الإلكترونية للملفات.</p>
                            </a>
                            <a href="#" className="section-card-item block bg-white p-6 rounded-xl shadow-md border-r-4 border-red-500 hover:border-red-700 hover:bg-red-50">
                                <i data-lucide="folder-archive" className="w-6 h-6 text-red-600 mb-3"></i>
                                <h4 className="text-lg font-semibold text-gray-800">19. نظام الأرشفة الموحد</h4>
                                <p className="text-xs text-gray-500 mt-1">الأرشيف المركزي لجميع الوثائق.</p>
                            </a>
                            <a href="#" className="section-card-item block bg-white p-6 rounded-xl shadow-md border-r-4 border-red-500 hover:border-red-700 hover:bg-red-50">
                                <i data-lucide="monitor-dot" className="w-6 h-6 text-red-600 mb-3"></i>
                                <h4 className="text-lg font-semibold text-gray-800">27. نظام متابعة </h4>
                                <p className="text-xs text-gray-500 mt-1">المتابعة الآنية لسير .</p>
                            </a>
                            <a href="#" className="section-card-item block bg-white p-6 rounded-xl shadow-md border-r-4 border-red-500 hover:border-red-700 hover:bg-red-50">
                                <i data-lucide="brain-circuit" className="w-6 h-6 text-red-600 mb-3"></i>
                                <h4 className="text-lg font-semibold text-gray-800">28. موضوع </h4>
                                <p className="text-xs text-gray-500 mt-1">نظام المعلومات  الأساسي.</p>
                            </a>
                        </div>
                    </div>

                    ---

                    <div id="category-dev">
                        <h3 className="text-3xl font-bold text-amber-600 border-r-4 border-amber-600 pr-3 mb-8 flex items-center">
                            <i data-lucide="layout-dashboard" className="w-7 h-7 ml-3"></i>
                            V. التشريع والتطوير المؤسسي
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                            <a href="#" className="section-card-item block bg-white p-6 rounded-xl shadow-md border-r-4 border-amber-500 hover:border-amber-700 hover:bg-amber-50">
                                <i data-lucide="graduation-cap" className="w-6 h-6 text-amber-600 mb-3"></i>
                                <h4 className="text-lg font-semibold text-gray-800">5. موضوع التدريب </h4>
                                <p className="text-xs text-gray-500 mt-1">منصة التدريب والتعليم الإلكتروني.</p>
                            </a>
                            <a href="#" className="section-card-item block bg-white p-6 rounded-xl shadow-md border-r-4 border-amber-500 hover:border-amber-700 hover:bg-amber-50">
                                <i data-lucide="scale" className="w-6 h-6 text-amber-600 mb-3"></i>
                                <h4 className="text-lg font-semibold text-gray-800">12. اللوائح والأنظمة</h4>
                                <p className="text-xs text-gray-500 mt-1">مستودع اللوائح والضوابط الداخلية.</p>
                            </a>
                            <a href="#" className="section-card-item block bg-white p-6 rounded-xl shadow-md border-r-4 border-amber-500 hover:border-amber-700 hover:bg-amber-50">
                                <i data-lucide="award" className="w-6 h-6 text-amber-600 mb-3"></i>
                                <h4 className="text-lg font-semibold text-gray-800">21. نظام إدارة الجودة</h4>
                                <p className="text-xs text-gray-500 mt-1">إدارة معايير الجودة المؤسسية.</p>
                            </a>
                            <a href="#" className="section-card-item block bg-white p-6 rounded-xl shadow-md border-r-4 border-amber-500 hover:border-amber-700 hover:bg-amber-50">
                                <i data-lucide="line-chart" className="w-6 h-6 text-amber-600 mb-3"></i>
                                <h4 className="text-lg font-semibold text-gray-800">23. نظام التخطيط الإستراتيجي</h4>
                                <p className="text-xs text-gray-500 mt-1">إدارة ومتابعة الخطط الإستراتيجية.</p>
                            </a>
                            <a href="#" className="section-card-item block bg-white p-6 rounded-xl shadow-md border-r-4 border-amber-500 hover:border-amber-700 hover:bg-amber-50">
                                <i data-lucide="gantt-chart" className="w-6 h-6 text-amber-600 mb-3"></i>
                                <h4 className="text-lg font-semibold text-gray-800">25. إدارة المشاريع</h4>
                                <p className="text-xs text-gray-500 mt-1">منصة متكاملة لإدارة المشاريع.</p>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section id="contact" className="py-16 px-4 sm:px-6 lg:px-8 bg-sky-800 text-white">
            <div className="max-w-7xl mx-auto text-center">
                <h2 className="text-4xl font-extrabold mb-4">تواصل معنا الآن</h2>
                <p className="text-xl text-sky-200 mb-8 max-w-2xl mx-auto">للدعم الفني أو الاستفسارات الإدارية، فريقنا جاهز لخدمتك على مدار الساعة.</p>
                
                <div className="flex flex-col md:flex-row justify-center items-center gap-6">
                    <a href="#" className="bg-white text-sky-800 font-semibold py-3 px-8 rounded-full transition duration-300 hover:bg-gray-100 shadow-lg flex items-center">
                        <i data-lucide="headset" className="w-5 h-5 ml-2"></i>
                        طلب الدعم الفني
                    </a>
                    <a href="#" className="bg-sky-600 text-white font-semibold py-3 px-8 rounded-full transition duration-300 hover:bg-sky-700 shadow-lg flex items-center border border-white">
                        <i data-lucide="mail-open" className="w-5 h-5 ml-2"></i>
                        إرسال استفسار إداري
                    </a>
                </div>
            </div>
        </section>

        <footer className="bg-gray-900 text-white py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto text-center border-t border-gray-700 pt-6">
                <div className="flex justify-center space-x-4 space-x-reverse mb-4">
                    <a href="#hero" className="text-gray-400 hover:text-sky-400 text-sm">الرئيسية</a>
                    <a href="#about" className="text-gray-400 hover:text-sky-400 text-sm">من نحن</a>
                    <a href="#all-services" className="text-gray-400 hover:text-sky-400 text-sm">الأقسام</a>
                    <a href="#contact" className="text-gray-400 hover:text-sky-400 text-sm">تواصل</a>
                </div>
                <p className="text-sm text-gray-500">&copy; 2025 مركز النهرين للنظم  المعلومات الجغرافية. جميع الحقوق محفوظة.</p>
            </div>
        </footer>

    </div>)



}