import type { PaginaType } from "../../App";

type Props = {
  setPagina: React.Dispatch<React.SetStateAction<PaginaType>>;
};

export default function SideBar({ setPagina }: Props) {
  return (
    <div className="chat-sidebar-container">
      <h2>DCE</h2>

      <nav className="chat-sidebar-nav">
        <button
          className="chat-sidebar-btn"
          onClick={() => setPagina("chat")}
        >
          CHAT
        </button>

        <button
          className="chat-sidebar-btn"
          onClick={() => setPagina("carteirinha")}
        >
          Carteirinha
        </button>
      </nav>
    </div>
  );
}