import type { ComponentType } from "react";
import CalendarPage from "../../dashboard/pages/Calendar";
import UserProfiles from "../../dashboard/pages/UserProfiles";
import FormElements from "../../dashboard/pages/Forms/FormElements";
import BasicTables from "../../dashboard/pages/Tables/BasicTables";
import BlankPage from "../../dashboard/pages/Blank";
import NotFoundPage from "../../dashboard/pages/OtherPage/NotFound";
import LineChartPage from "../../dashboard/pages/Charts/LineChart";
import BarChartPage from "../../dashboard/pages/Charts/BarChart";
import AlertsPage from "../../dashboard/pages/UiElements/Alerts";
import AvatarsPage from "../../dashboard/pages/UiElements/Avatars";
import BadgesPage from "../../dashboard/pages/UiElements/Badges";
import ButtonsPage from "../../dashboard/pages/UiElements/Buttons";
import ImagesPage from "../../dashboard/pages/UiElements/Images";
import VideosPage from "../../dashboard/pages/UiElements/Videos";

const pageComponents: Record<string, ComponentType> = {
  calendar: CalendarPage,
  profile: UserProfiles,
  "form-elements": FormElements,
  "basic-tables": BasicTables,
  blank: BlankPage,
  "error-404": NotFoundPage,
  "line-chart": LineChartPage,
  "bar-chart": BarChartPage,
  alerts: AlertsPage,
  avatars: AvatarsPage,
  badge: BadgesPage,
  buttons: ButtonsPage,
  images: ImagesPage,
  videos: VideosPage,
};

type DashboardSubPageRouteProps = {
  params: {
    page?: string;
  };
};

export default function DashboardSubPageRoute({
  params,
}: DashboardSubPageRouteProps) {
  const slug = params.page ?? "";
  const PageComponent = pageComponents[slug];

  if (!PageComponent) {
    return <NotFoundPage />;
  }

  return <PageComponent />;
}
