import "@/public/css/globals.css";
import "./index.css";
import type { Metadata } from "next";



export const metadata: Metadata = {
  title: "تسجيل الدخول",
  description: "جامعة جدة",
};

export const dynamic = 'force-static';
export function generateStaticParams() {
  return [
    { lang: 'en' },
    { lang: 'ar' }
  ];
}


export default async function Layout({
  children, params
}) {

  return (
    <html
      lang={params.lang}
      dir={params.lang === "ar" ? "rtl" : "ltr"}
      style={{ direction: params.lang === "ar" ? "rtl" : "ltr" }}
    >
      <body className="bg-[#f9fafb]">
            <div className="w-full">{children}</div>
      </body>
    </html>
  );
}
