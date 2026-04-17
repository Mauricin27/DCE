import type { PaginaType } from "../../App";

type Props = {
  setPagina: React.Dispatch<React.SetStateAction<PaginaType>>;
};

export default function SideBar({ setPagina }: Props) {
  return (
    <div className="menu-lateral-chat">
      <h2>DCE</h2>

      <nav>
        <button onClick={() => setPagina("chat")}>
          CHAT
        </button>

        <button onClick={() => setPagina("carteirinha")}>
          Carteirinha
        </button>
      </nav>
    </div>
  );
}