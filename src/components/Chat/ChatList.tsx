import { useState } from "react";

type Chat = {
  id: number;
  assunto: string;
  ultimaMensagem: string;
  status: "aberto" | "encerrado";
};

type Props = {
  onSelectChat: (chat: Chat) => void;
  busca: string;
  filtro: string;
};

export default function ChatList({ onSelectChat, busca, filtro }: Props) {

  const [statusFiltro, setStatusFiltro] = useState<"aberto" | "encerrado">("aberto");

  const conversas: Chat[] = [
    { id: 1, assunto: "Segunda via da carteirinha", ultimaMensagem: "Olá, preciso de ajuda...", status: "aberto" },
    { id: 2, assunto: "Envio de documentos", ultimaMensagem: "Já enviei os arquivos", status: "encerrado" },
    { id: 3, assunto: "Perda da carteirinha", ultimaMensagem: "Sumiu...", status: "aberto" },
    { id: 4, assunto: "Atraso na emissão da carteirinha", ultimaMensagem: "Cadê??", status: "aberto" },
    { id: 5, assunto: "Onde encontro o DCE?", ultimaMensagem: "Tô perdido", status: "encerrado" },
    { id: 6, assunto: "Horário de funcionamento", ultimaMensagem: "Trabalha não?", status: "aberto" },
  ];

  const chatsFiltrados = conversas
    .filter(chat =>
      chat.assunto.toLowerCase().includes(busca.toLowerCase()) ||
      chat.ultimaMensagem.toLowerCase().includes(busca.toLowerCase())
    )
    .filter(chat => chat.status === statusFiltro)
    .filter(chat => {
      if (filtro === "todos") return true;
      if (filtro === "recentes") return chat.id >= 4;
      if (filtro === "nao-vistos") return chat.id % 2 === 0;
      if (filtro === "aguardando") return chat.id % 3 === 0;
      if (filtro === "lidos") return chat.id % 2 !== 0;
      return true;
    });

  return (
    <div className="chat-list-container">

      <div className="chat-status-filter">
        <button
          className={statusFiltro === "aberto" ? "active" : ""}
          onClick={() => setStatusFiltro("aberto")}
        >
          Em aberto
        </button>

        <button
          className={statusFiltro === "encerrado" ? "active" : ""}
          onClick={() => setStatusFiltro("encerrado")}
        >
          Encerrado
        </button>
      </div>

      <div className="chat-list-wrapper">
        {chatsFiltrados.map(chat => (
          <div
            className="chat-list-item"
            key={chat.id}
            onClick={() => onSelectChat(chat)}
          >
            <img
              src={`https://i.pravatar.cc/40?img=${chat.id}`}
              alt="avatar"
              className="chat-item-avatar"
            />

            <div className="chat-item-info">
              <strong>{chat.assunto}</strong>
              <p>{chat.ultimaMensagem}</p>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}