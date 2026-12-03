/* =====================================================================
   بيان — الإعدادات. هذا الملف الوحيد الذي تعدّله عند الربط بـ Firebase.
   اتركه null للوضع التجريبي (البيانات في المتصفح فقط).
   ===================================================================== */
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyAlXHsOwjK0RlWSALOBYoFZvWRtH9ULWzY",
  authDomain: "bayan-4e7fb.firebaseapp.com",
  projectId: "bayan-4e7fb",
  storageBucket: "bayan-4e7fb.firebasestorage.app",
  messagingSenderId: "597234145719",
  appId: "1:597234145719:web:0a3a60f3fb0e461303b032",
  measurementId: "G-N9NNTFRKPD"
};
/* مثال:
const FIREBASE_CONFIG = {
  apiKey: "....",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "....",
  appId: "...."
};
*/
const EMAIL_DOMAIN = 'bayan-students.app'; // يُضاف لاسم المستخدم داخلياً في Firebase
// منطقة Cloud Functions (بدء الامتحانات وتصحيحها على السيرفر) — يجب أن تطابق REGION في functions/index.js
// وأن تطابق موقع قاعدة Firestore: nam5 ← us-central1 · eur3 ← europe-west1 · منطقة مفردة (مثل me-central1) ← نفس الاسم
const FUNCTIONS_REGION = 'us-central1';
// App Check (حماية من السكربتات والإغراق): مفتاح «Fraud Defense» (reCAPTCHA Enterprise، نوع Website، بالنقاط Score)
// من Google Cloud لمشروع bayan-4e7fb، ومسجّل في Firebase ← App Check ← Apps بنفس المزوّد. reCAPTCHA v3 الكلاسيكي لم يعد مقبولاً.
// ضع «مفتاح الموقع» (site key) هنا. فارغ = غير مفعّل. التفاصيل في PROJECT.md ← «الأمان»
const APPCHECK_SITE_KEY = '6LcOHD4uAAAAAFjPwo9Kc-BOAgrzLlF_ltYddzqg';
