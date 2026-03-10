import PageMeta from "../../dashboard/components/common/PageMeta";
import { Welcome } from "../../welcome/welcome";

export default function Home() {
  const title = "Neta Health | Giải pháp dinh dưỡng cá nhân hóa";
  const description =
    "Ứng dụng tư vấn dinh dưỡng và theo dõi sức khỏe giúp bạn quản lý bữa ăn, calories, tập luyện và kết nối chuyên gia mọi lúc.";

  return (
    <>
      <PageMeta
        title={title}
        description={description}
        openGraph={{ title, description, type: "website" }}
      />
      <Welcome />
    </>
  );
}
