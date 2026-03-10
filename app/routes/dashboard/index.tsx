import PageMeta from "../../dashboard/components/common/PageMeta";
import DashboardHome from "../../dashboard/pages/Dashboard/Home";

export default function DashboardIndexRoute() {
  const title = "Neta Coach Dashboard | Tổng quan";
  const description =
    "Theo dõi số liệu thương mại điện tử, đơn hàng và thông tin khách hàng trên bảng điều khiển Neta.";

  return (
    <>
      <PageMeta
        title={title}
        description={description}
        openGraph={{ title, description, type: "website" }}
      />
      <DashboardHome />
    </>
  );
}
