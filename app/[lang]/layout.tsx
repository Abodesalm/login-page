import "@/public/css/globals.css";
import "./index.css";
import "react-toastify/dist/ReactToastify.css";
import Nav from "@/components/sections/Nav";
import ToUp from "@/components/layout/ToUp";
import Providers from "./Providers";
import Footer from "@/components/sections/Footer";
import type { Metadata } from "next";
import { getLocale } from "next-intl/server";
import { ToastContainer } from "react-toastify";
import { NextIntlClientProvider } from 'next-intl';


export const metadata: Metadata = {
  title: "تسجيل الدخول",
  description: "جامعة جدة",
};



export default async function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
    const locale = await getLocale();

  return (
    <html
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      style={{ direction: locale === "ar" ? "rtl" : "ltr" }}
    >
      <body className="bg-[#f9fafb]">
          {/* <Nav /> */}

            <div className="w-full">{children}</div>
          {/* <Footer />
          <ToUp />
        <ToastContainer /> */}
      </body>
    </html>
  );
}
