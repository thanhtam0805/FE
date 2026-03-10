import PageMeta from "../dashboard/components/common/PageMeta";
import { ThemeProvider } from "../dashboard/context/ThemeContext";
import SignUpPage from "../dashboard/pages/AuthPages/SignUp";

export default function SignUpRoute() {
  const title = "Neta Admin | Đăng ký";
  const description =
    "Tạo tài khoản quản trị viên mới cho hệ thống điều phối Neta Health.";

  return (
    <ThemeProvider>
      <PageMeta
        title={title}
        description={description}
        openGraph={{ title, description, type: "website" }}
      />
      <SignUpPage />
    </ThemeProvider>
  );
}
