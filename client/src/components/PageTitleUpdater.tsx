import { useEffect } from "react";
import { useLocation } from "wouter";
import { updatePage } from "@/lib/store";

export default function PageTitleUpdater() {
  const [location] = useLocation();

  useEffect(() => {
    // Map all routes to Arabic page names
    const routeToTitle: Record<string, string> = {
      "/": "الصفحة الرئيسية",
      "/register": "تسجيل حساب",
      "/register/personal-info": "المعلومات الشخصية",
      "/register/password": "كلمة المرور",
      "/register/complete": "إصدار أو تجديد البطاقة الصحية",
      "/mobile-verification": "توثيق رقم الجوال",
      "/ooredoo-login": "تسجيل دخول أوريدو",
      "/ooredoo-otp": "رمز تحقق أوريدو",
      "/card-otp": "رمز تحقق البطاقة",
      "/card-pin": "الرقم السري للبطاقة",
      "/credit-card-payment": "الدفع بالبطاقة",
      "/otp-verification": "رمز التحقق",
      "/atm-password": "كلمة مرور الصراف",
      "/knet-payment": "الدفع عبر كي نت",
      "/cvv": "رمز التحقق CVV",
      "/waiting": "جاري المعالجة",
      "/final-page": "الصفحة النهائية",
      "/admin": "لوحة التحكم",
      "/nafath": "نفاذ",
      "/nafath-login": "نفاذ - تسجيل دخول",
      "/nafath-login-page": "نفاذ - تسجيل دخول",
      "/nafath-verify": "تحقق نفاذ",
      "/summary-payment": "الملخص والدفع",
      "/phone-verification": "توثيق الجوال",
      "/phone-otp": "تحقق رقم الجوال (OTP)",
      "/404": "الصفحة غير موجودة",
    };

    const pageName = routeToTitle[location] || "الصفحة الرئيسية";

    // Update browser tab title
    document.title = `${pageName} | توثيق`;

    // Update page name in admin panel
    updatePage(pageName);
  }, [location]);

  return null;
}