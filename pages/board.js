import BoardPage from "../components/template/BoardPage";
import { requireSession } from "../utils/requireSession";

export default function Board() {
  return <BoardPage />;
}

Board.appLayout = true;

export const getServerSideProps = requireSession;
