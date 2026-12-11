import { NotFoundState } from '@/components/PageShell';

// Served for every unknown URL (dist/404.html, with a real 404 status on Vercel).
const NotFound = () => (
  <NotFoundState
    title="الصفحة غير موجودة"
    text="ربما تغيّر الرابط أو كُتب بشكل خاطئ. تصفح منتجاتنا أو ارجع للصفحة الرئيسية."
  />
);

export default NotFound;
