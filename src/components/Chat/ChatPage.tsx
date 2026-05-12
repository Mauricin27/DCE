import SideBar from "../Chat/Sidebar";
import ChatHeader from "../Chat/ChatHeader";
import ChatFilters from "../Chat/ChatFilters";
import ChatList from "../Chat/ChatList";
import ChatWindow from "../Chat/ChatWindow";
import "../../css/chat.css";
import { useState } from "react";
import type { PaginaType } from "../../App";

type Props = {
  setPagina: React.Dispatch<React.SetStateAction<PaginaType>>;
};

export default function ChatPage({ setPagina }: Props) {
  const [chatSelecionado, setChatSelecionado] = useState<any>(null);
  const [busca, setBusca] = useState("");
  const [filtro, setFiltro] = useState("todos");

  return (
    <div className="chat-page-container">
      <SideBar setPagina={setPagina} />

      <div className="chat-main-content">
        {!chatSelecionado ? (
          <>
            <ChatHeader busca={busca} setBusca={setBusca} />
            <ChatFilters filtro={filtro} setFiltro={setFiltro} />
            <ChatList
              onSelectChat={setChatSelecionado}
              busca={busca}
              filtro={filtro}
            />
          </>
        ) : (
          <ChatWindow
            chat={chatSelecionado}
            onBack={() => setChatSelecionado(null)}
          />
        )}
      </div>
    </div>
  );
}
//
//