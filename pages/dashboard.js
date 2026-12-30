import DashboardPage from "../components/template/DashboardPage";
import { requireSession } from "../utils/requireSession";

export default function Dashboard() {
  return <DashboardPage />;
}

Dashboard.appLayout = true;

export const getServerSideProps = requireSession;
