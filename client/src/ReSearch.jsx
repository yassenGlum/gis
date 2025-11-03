import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Research() {
  const [news, setNews] = useState([]);
  const [open, setOpen] = useState(false);
  const [selectedResearch, setSelectedResearch] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/news")
      .then((res) => {
        setNews(res.data);
        console.log(res.data);
      })
      .catch((err) => console.log(err));
  }, []);

  const handleOpen = (r) => {
    setSelectedResearch(r);
    setOpen(true);
  };

  const handleClose = () => {
    setSelectedResearch(null);
    setOpen(false);
  };

  return (
    <div className="container mx-auto my-10 px-4" dir="rtl">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">البحوث</h2>

      {/* شبكة البطاقات */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {news.map((r, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
          >
            {r.image && (
              <img
                src={`http://localhost:5000/uploads/${r.image}`}
                alt={r.title}
                className="w-full h-48 object-cover"
              />
            )}

            <div className="p-4">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">{r.title}</h3>
              <p className="text-gray-600 text-sm mb-4">
                {r.content.length > 60 ? r.content.substring(0, 60) + "..." : r.content}
              </p>

              <button
                onClick={() => handleOpen(r)}
                className="bg-sky-600 text-white px-4 py-2 rounded-lg hover:bg-sky-700 transition duration-200"
              >
                عرض البحث
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* النافذة المنبثقة */}
      {open && selectedResearch && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl w-11/12 md:w-3/4 lg:w-2/3 xl:w-1/2 max-h-[90vh] overflow-y-auto text-right relative p-6 animate-fade-in">
            {/* زر الإغلاق */}
            <button
              onClick={handleClose}
              className="absolute top-4 left-4 text-gray-500 hover:text-red-500 text-2xl"
            >
              ✕
            </button>

            {/* المحتوى */}
            <h3 className="text-2xl font-bold mb-4 text-gray-800">
              {selectedResearch.title}
            </h3>

            <p className="text-gray-700 leading-relaxed mb-4 text-lg">
              {selectedResearch.content}
            </p>

            <p className="text-gray-500 text-sm mb-4">{selectedResearch.date}</p>

            {selectedResearch.pdf && (
              <iframe
                src={`http://localhost:5000/uploads/${selectedResearch.pdf}`}
                width="100%"
                height="600px"
                title="PDF Viewer"
                className="border-0 rounded-lg shadow-md"
              ></iframe>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
