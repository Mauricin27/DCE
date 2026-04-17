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

  return (
    <div className="chat-pagina">
      <SideBar setPagina={setPagina} />

      <div className="chat-conteudo">
        {!chatSelecionado ? (
          <>
            <ChatHeader />
            <ChatFilters />
            <ChatList onSelectChat={setChatSelecionado} />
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