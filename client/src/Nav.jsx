import React from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import  { useEffect, useState } from "react";
import logo from "./assets/GIS.png";
import './assets/tailwindcss'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBuilding, faContactCard, faHome, faHomeUser, faSearch, faSection, faTelevision, faWarehouse } from '@fortawesome/free-solid-svg-icons';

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

  return (
    <>
    <nav className="bg-white shadow-md fixed w-full z-20 top-0 start-0">
      <div className="max-w-screen-xl mx-auto p-4 flex justify-between items-center">
         
          <div className="flex items-center gap-2">
            <img
              src={logo}
              alt="شعار مركز النهرين"
              className="w-20 h-20 object-contain ml-2"
            />
            <span className="text-2xl font-bold text-sky-700">
              مركز النهرين
            </span>
          </div>

        <div className="hidden md:flex gap-6 text-gray-600">
          <a href="#hero" className="hover:text-sky-600">
             <span className="text-2xl font-bold text-sky-700">
        <FontAwesomeIcon icon={faHome} className="text-sky-700 text-3xl ml-2" />
           </span>

           الرئيسية </a>
        
          <a href="#about" className="hover:text-sky-600">
              <span className="text-2xl font-bold text-sky-700">
        <FontAwesomeIcon icon={faWarehouse} className="text-sky-700 text-3xl ml-2" />
           </span>
            من نحن</a>
          <a href="#search" className="hover:text-sky-600">
              <span className="text-2xl font-bold text-sky-700">
        <FontAwesomeIcon icon={faSearch} className="text-sky-700 text-3xl ml-2" />
           </span>
             البحوث </a>
          <a href="#services" className="hover:text-sky-600">
              <span className="text-2xl font-bold text-sky-700">
        <FontAwesomeIcon icon={faHomeUser} className="text-sky-700 text-3xl ml-2" />
           </span>
            جميع الأقسام</a>
          <a href="#contact" className="hover:text-sky-600">
              <span className="text-2xl font-bold text-sky-700">
        <FontAwesomeIcon icon={faTelevision} className="text-sky-700 text-3xl ml-2" />
           </span>
            تواصل معنا</a>
          

         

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
            <Link to="/login" className="hover:text-sky-600">
                <span className="text-2xl font-bold text-sky-700">
        <FontAwesomeIcon icon={faContactCard} className="text-sky-700 text-3xl ml-2" />
           </span>
              تسجيل دخول</Link>
          )}
        </div>
      </div>
        <div className="bg-red-600 text-white py-2 overflow-hidden shadow-inner">
            <div className="max-w-7xl mx-auto px-4 flex items-center">
                <span className="bg-red-800 text-sm font-bold px-3 py-1 rounded-full shrink-0 ml-4">
                    <i data-lucide="zap" className="w-4 h-4 inline-block align-middle ml-1"></i>
                    الاخبــار
                </span>
                <div className="overflow-hidden flex flex-row gap-8 ">
                      {news.map((n, i) => (
      

          <p key={i} className="marquee-content text-sm ">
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
