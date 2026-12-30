import ProfilePage from "../components/template/ProfilePage";
import { requireSession } from "../utils/requireSession";

export default function Profile() {
  return <ProfilePage />;
}

Profile.appLayout = true;

export const getServerSideProps = requireSession;
