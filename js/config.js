/* =========================================================
   LinguaFlow Configuration — js/config.js
   Author: SV1 Đoàn Văn Tuấn Anh
   Note: Set DEMO_MODE = false before deploying to public users
   to hide test credentials on login.html.
   ========================================================= */

window.LINGUAFLOW_CONFIG = {
  APP_NAME: 'LinguaFlow',
  CURRICULUM: 'CEFR (A1–C1) • Oxford 3000™ & Cambridge English',
  DEMO_MODE: true,
  STORAGE_KEYS: {
    THEME: 'lf_theme',
    SESSION: 'lf_session',
    DATA: 'lf_store_v1'
  },
  ROLE_HOME: {
    student: 'student-dashboard.html',
    teacher: 'teacher-dashboard.html',
    admin: 'admin-dashboard.html'
  }
};
