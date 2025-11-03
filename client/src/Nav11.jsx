import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

export default function Nav() {
  const navigate = useNavigate();
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/");
  };

  const [news, setNews] = useState([]);
  
  useEffect(() => {
    axios.get("http://localhost:5000/api/news").then((res) => setNews(res.data));
  }, []);

  // تكرار قائمة الأخبار لضمان الانتقال السلس
  const repeatedNews = [...news, ...news];

  return (
    <>
      <nav className="bg-white shadow-md fixed w-full z-20 top-0 start-0">
        <div className="max-w-screen-xl mx-auto p-4 flex justify-between items-center">
          <span className="text-2xl font-bold text-sky-700">مركز النهرين</span>
          <div className="hidden md:flex gap-6 text-gray-600">
            <a href="#hero" className="hover:text-sky-600">الرئيسية</a>
            <a href="#about" className="hover:text-sky-600">من نحن</a>
            <a href="#search" className="hover:text-sky-600">البحوث</a>
            <a href="#services" className="hover:text-sky-600">جميع الأقسام</a>
            <a href="#contact" className="hover:text-sky-600">تواصل معنا</a>
            {isLoggedIn ? (
              <>
                <Link to="/add-reshearch" className="hover:text-sky-600">إضافة خبر</Link>
                <button
                  onClick={handleLogout}
                  className="text-red-600 font-semibold"
                >
                  تسجيل خروج
                </button>
              </>
            ) : (
              <Link to="/login" className="hover:text-sky-600">تسجيل دخول</Link>
            )}
          </div>
        </div>

        <div className="bg-red-600 text-white py-2 overflow-hidden shadow-inner">
          <div className="max-w-7xl mx-auto px-4 flex items-center">
            <span className="bg-red-800 text-sm font-bold px-3 py-1 rounded-full shrink-0 ml-4">
              <i data-lucide="zap" className="w-4 h-4 inline-block align-middle ml-1"></i>
              الاخبــار
            </span>
            {/* الحاوية الداخلية لتأثير الشريط المتحرك */}
            <div className="flex animate-marquee whitespace-nowrap">
              {repeatedNews.map((n, i) => (
                <p key={i} className="text-sm px-8">
                  {n.title}
                </p>
              ))}
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}

