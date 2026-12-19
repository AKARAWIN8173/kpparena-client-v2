import "@fontsource/noto-sans-thai/400.css";
import "@fontsource/noto-sans-thai/500.css";
import "@fontsource/noto-sans-thai/600.css";
import "@fontsource/noto-sans-thai/700.css";
import "@fontsource/noto-sans-thai/800.css";
import "@fontsource/barlow-condensed/800-italic.css";
import "./style.css";
export const metadata = {
  title: "KPPARENA | ค้นหาทีมอีสปอร์ต",
  description: "สร้างทีม ค้นหาสมาชิก และติดตามตารางซ้อมอีสปอร์ต",
};
export default function Layout({ children }) {
  return (
    <html lang="th">
      <body style={{ "--arena-image": `url("${process.env.NEXT_PUBLIC_BASE_PATH}/arena.webp")` }}>
        {children}
      </body>
    </html>
  );
}
