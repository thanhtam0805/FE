import PageMeta from "../dashboard/components/common/PageMeta";
import { ThemeProvider } from "../dashboard/context/ThemeContext";
import SignInPage from "../dashboard/pages/AuthPages/SignIn";

export default function SignInRoute() {
  const title = "Neta Admin | Đăng nhập";
  const description =
    "Truy cập bảng điều khiển dành cho coach và admin thông qua tài khoản Neta của bạn.";

  return (
    <ThemeProvider>
      <PageMeta
        title={title}
        description={description}
        openGraph={{ title, description, type: "website" }}
      />
      <SignInPage />
    </ThemeProvider>
  );
}
