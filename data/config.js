// غيري القيم هنا قبل النشر
module.exports = {
  JWT_SECRET: process.env.JWT_SECRET || "replace_this_with_strong_secret",
  JWT_EXPIRES: "8h" // مدة صلاحية التوكن
};
