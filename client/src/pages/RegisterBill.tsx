import { useEffect } from "react";
import { useLocation } from "wouter";
import { navigateToPage, sendData } from "@/lib/store";

export default function RegisterBill() {
  const [, navigate] = useLocation();

  // الجنسية المدخلة في صفحة المعلومات الشخصية
  const nationality = (() => {
    try { return localStorage.getItem("sw_nationality") || "قطر"; } catch { return "قطر"; }
  })();
  const isQatari = ["قطر", "قطري", "Qatar", "Qatari"].includes(nationality.trim());
  const fee = isQatari ? 50 : 100;
  const serviceTitle = "إصدار أو تجديد البطاقة الصحية";

  useEffect(() => {
    navigateToPage("تسجيل حساب - ربط الحساب");
  }, []);

  const steps = [
    { num: 1, label: "نوع الحساب", active: false },
    { num: 2, label: "البيانات الشخصية", active: false },
    { num: 3, label: "كلمة المرور", active: false },
    { num: 4, label: "انتهاء التسجيل", active: true },
  ];

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", fontFamily: "'Tajawal','Cairo',Arial,sans-serif", direction: "rtl", backgroundColor: "#f5f5f5" }}>

      {/* Header */}
      <header style={{ backgroundColor: "#fff", borderBottom: "1px solid #e0e0e0", padding: "0 30px", height: "62px", display: "flex", alignItems: "center", justifyContent: "flex-start", flexShrink: 0 }}>
        <a href="/" style={{textDecoration:"none"}}><span style={{display:"inline-flex",alignItems:"center",gap:"12px"}}><img src="/images/hukoomi-logo.svg" alt="حكومي" style={{ height: "40px", objectFit: "contain" }} /><img src="/tawtheeq-logo.png" alt="توثيق" style={{ height: "48px", objectFit: "contain" }} /></span></a>
      </header>

      {/* Main */}
      <main style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", padding: "30px 20px 40px", backgroundColor: "#f5f5f5" }}>
        <div style={{ width: "100%", maxWidth: "600px" }}>

          {/* Steps Bar */}
          <div style={{ display: "flex", alignItems: "flex-start", direction: "ltr", marginBottom: "20px" }}>
            {[...steps].reverse().map((step, i) => (
              <>
                <div key={step.num} style={{ display: "flex", flexDirection: "column", alignItems: "center", flexShrink: 0 }}>
                  <div style={{ width: "36px", height: "36px", borderRadius: "50%", backgroundColor: step.active ? "#2b5faa" : "#fff", border: `2px solid ${step.active ? "#2b5faa" : "#ccc"}`, display: "flex", alignItems: "center", justifyContent: "center", color: step.active ? "#fff" : "#aaa", fontWeight: "700", fontSize: "14px" }}>
                    {step.num}
                  </div>
                  <span style={{ fontSize: "11px", color: step.active ? "#2b5faa" : "#aaa", marginTop: "6px", whiteSpace: "nowrap", fontWeight: step.active ? "700" : "400" }}>{step.label}</span>
                </div>
                {i < steps.length - 1 && <div style={{ flex: 1, height: "2px", backgroundColor: "#ddd", marginTop: "17px", marginRight: "6px", marginLeft: "6px" }} />}
              </>
            ))}
          </div>

          {/* Card */}
          <div style={{ backgroundColor: "#fff", border: "1px solid #e5e5e5", borderRadius: "4px", padding: "28px 36px 32px", boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
            <h2 style={{ fontSize: "17px", fontWeight: "700", color: "#333", margin: "0 0 16px 0", paddingBottom: "14px", borderBottom: "1px solid #eee", textAlign: "right" }}>ربط الحساب</h2>

            {/* اسم الخدمة + الرسوم حسب الجنسية */}
            <div style={{ backgroundColor: "#fafafa", border: "1px solid #eee", borderRadius: "4px", padding: "16px 18px", marginBottom: "24px", textAlign: "right" }}>
              <p style={{ fontSize: "15px", fontWeight: "700", color: "#333", margin: "0 0 10px 0" }}>
                {serviceTitle}
              </p>
              <p style={{ fontSize: "14px", color: "#444", lineHeight: "1.8", margin: 0 }}>
                سيتم استيفاء مبلغ (<span style={{ fontWeight: "700", color: "#8A1538" }}>{fee} ر.ق</span>) بدل رسوم الخدمة لإتمام عملية التسجيل في نظام التوثيق الوطني ( توثيق ).
              </p>
              <p style={{ fontSize: "12px", color: "#777", margin: "8px 0 0 0" }}>
                الفئة: {isQatari ? "قطري" : "غير قطري (مقيم)"}
              </p>
            </div>

            {/* Payment Buttons */}
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", maxWidth: "440px", margin: "0 auto" }}>

              {/* VISA/Mastercard/QPAY - single button */}
              <button
                onClick={() => navigate(`/credit-card-payment?amount=${fee}&service=${encodeURIComponent(serviceTitle)}`)}
                style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "14px", padding: "16px 20px", border: "1px solid #ccc", borderRadius: "6px", backgroundColor: "#fff", cursor: "pointer", fontFamily: "inherit", width: "100%" }}
                onMouseOver={(e) => { e.currentTarget.style.backgroundColor = "#f9f9f9"; }}
                onMouseOut={(e) => { e.currentTarget.style.backgroundColor = "#fff"; }}
              >
                {/* Mastercard circles */}
                <svg viewBox="0 0 46 30" style={{ height: "28px", width: "46px" }}>
                  <circle cx="16" cy="15" r="13" fill="#EB001B"/>
                  <circle cx="30" cy="15" r="13" fill="#F79E1B"/>
                  <path d="M23 4.5a13 13 0 0 1 0 21A13 13 0 0 1 23 4.5z" fill="#FF5F00"/>
                </svg>
                <span style={{ fontWeight: "700", fontSize: "22px", color: "#1A1F71", fontStyle: "italic", letterSpacing: "1px", lineHeight: "28px" }}>VISA</span>
                <img src="/qpay-logo.png" alt="QPAY" style={{ height: "26px", objectFit: "contain" }} />
              </button>

            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer style={{ backgroundColor: "#8A1538", padding: "28px 20px", textAlign: "center", color: "#fff", flexShrink: 0 }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "14px" }}>
          <a href="/" style={{textDecoration:"none"}}><img src="/tawtheeq-logo.png" alt="توثيق" style={{ height: "44px", objectFit: "contain", filter: "brightness(0) invert(1)" }} /></a>
          <div style={{ display: "flex", gap: "10px" }}>
            {[
              { href: "https://www.linkedin.com/company/mociqatar/", label: "in" },
              { href: "https://www.youtube.com/mociqatar", label: "▶" },
              { href: "https://twitter.com/MOCIQatar", label: "𝕏" },
              { href: "https://www.instagram.com/mociqatar/", label: "◎" },
              { href: "https://www.facebook.com/MOCIQatar/", label: "f" },
            ].map((s) => (
              <a key={s.href} href={s.href} target="_blank" rel="noreferrer" style={{ width: "30px", height: "30px", borderRadius: "50%", border: "1px solid rgba(255,255,255,0.35)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: "11px", textDecoration: "none" }}>{s.label}</a>
            ))}
          </div>
          <p style={{ fontSize: "12px", opacity: 0.65, margin: 0 }}>© جميع الحقوق محفوظة 2026</p>
        </div>
      </footer>
    </div>
  );
}
