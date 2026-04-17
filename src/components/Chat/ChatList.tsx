import { useState } from "react";

type Chat = {
  id: number;
  assunto: string;
  ultimaMensagem: string;
};

type FilterType = "aberto" | "encerrado";

type Props = {
  onSelectChat: (chat: Chat) => void;
};

export default function ChatList({ onSelectChat }: Props) {
  const [filter, setFilter] = useState<FilterType>("aberto");

  const conversas: Chat[] = [
    {
      id: 1,
      assunto: "Segunda via da carteirinha",
      ultimaMensagem: "Olá, preciso de ajuda..."
    },
    {
      id: 2,
      assunto: "Envio de documentos",
      ultimaMensagem: "Já enviei os arquivos"
    },
    {
      id: 3,
      assunto: "Perda da carteirinha",
      ultimaMensagem: "Sumiu..."
    },
    {
      id: 4,
      assunto: "Atraso na emissão da carteirinha",
      ultimaMensagem: "Cadê??"
    },
    {
      id: 5,
      assunto: "Onde encontro o DCE?",
      ultimaMensagem: "Tô perdido"
    },
    {
      id: 6,
      assunto: "Horário de funcionamento",
      ultimaMensagem: "Trabalha não?"
    },
  ];

  return (
    <div className="lista-chat-container">

      {/* FILTROS */}
      <div className="chat-opcoes-filtrar">
        <button
          className={filter === "aberto" ? "active" : ""}
          onClick={() => setFilter("aberto")}
        >
          Em aberto
        </button>

        <button
          className={filter === "encerrado" ? "active" : ""}
          onClick={() => setFilter("encerrado")}
        >
          Encerrado
        </button>
      </div>

      {/* LISTA */}
      <div className="chats-listas-dce">
        {conversas.map(chat => (
          <div
            className="chat-item-dce"
            key={chat.id}
            onClick={() => onSelectChat(chat)}
          >
            {/* AVATAR */}
            <img
              src={`https://i.pravatar.cc/40?img=${chat.id}`}
              alt="avatar"
              className="chat-avatar"
            />

            {/* INFO */}
            <div className="chat-info">
              <strong>{chat.assunto}</strong>
              <p>{chat.ultimaMensagem}</p>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}