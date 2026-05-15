// app/admin/page.tsx
// /admin root — redirect to dashboard if logged in, login if not

import { redirect } from 'next/navigation';

export default function AdminIndex() {
  redirect('/admin/dashboard');
}
