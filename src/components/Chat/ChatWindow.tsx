import { useState, useRef, useEffect } from "react";
import "../../css/ChatWindow.css";
import avatarUsuario from "../../assets/avatar.png";
import Plane from "../../assets/PLANE1.png";

type Chat = {
  id: number;
  assunto: string;
  ultimaMensagem: string;
};

type Props = {
  chat: Chat;
  onBack: () => void;
};

type Mensagem = {
  id: number;
  texto: string;
  remetente: "aluno" | "atendente";
  hora: string;
};

export default function ChatWindow({ chat, onBack }: Props) {

  const [mensagens, setMensagens] = useState<Mensagem[]>([
    { id: 1, texto: "Olá", remetente: "aluno", hora: "10:30" },
    { id: 2, texto: "Como posso ajudar?", remetente: "atendente", hora: "10:31" }
  ]);

  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);
  const [tipoUsuario, setTipoUsuario] = useState<"gustavo" | "anonimo">("anonimo");
  const [abrirMenu, setAbrirMenu] = useState(false);

  const enviarMensagem = () => {
    const textoLimpo = input.trim();
    if (!textoLimpo) return;

    const horaAtual = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit"
    });

    setMensagens(prev => [
      ...prev,
      {
        id: Date.now() + Math.random(),
        texto: textoLimpo,
        remetente: "aluno",
        hora: horaAtual
      }
    ]);

    setInput("");
  };

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [mensagens]);

  return (
    <div className="chat-container">

      <div className="chat-topo-container">
        <div className="chat-topo">

          <button className="btn-voltar" onClick={onBack}>
            🡨
          </button>

          <div className="usuario-info">
            <img src={avatarUsuario} className="avatar-usuario" />

            <span>
              {tipoUsuario === "gustavo" ? "Gustavo" : "Anônimo"}
            </span>

            <button
              className={`btn-toggle ${abrirMenu ? "open" : ""}`}
              onClick={() => setAbrirMenu(!abrirMenu)}
            >
              ▼
            </button>

            {abrirMenu && (
              <div className="menu-identificacao">
                <button onClick={() => {
                  setTipoUsuario("gustavo");
                  setAbrirMenu(false);
                }}>
                  Gustavo
                </button>

                <button onClick={() => {
                  setTipoUsuario("anonimo");
                  setAbrirMenu(false);
                }}>
                  Anônimo
                </button>
              </div>
            )}
          </div>

        </div>
      </div>

      <div className="chat-area">

        <div className="chat-header-atendente">
          <div className="avatar"></div>

          <div>
            <strong className="nome-atendente-chat">
              {chat.assunto}
            </strong>

            <div className="status online">
              <span className="dot"></span>
              Online
            </div>
          </div>
        </div>

        <div className="chat-mensagens">
          {mensagens.map(msg => (
            <div key={msg.id} className={`chat-info-quem ${msg.remetente}`}>
              
              <span className="nome-msg">
                {msg.remetente === "atendente"
                  ? "Atendente"
                  : tipoUsuario === "gustavo"
                  ? "Gustavo"
                  : "Anônimo"}
              </span>

              <div>{msg.texto}</div>

              <span className="hora-msg">{msg.hora}</span>
            </div>
          ))}

          <div ref={bottomRef}></div>
        </div>

      </div>

      <div className="chat-input">
        <div className="input-wrapper">

          <input
            className="input-chat-conversa-dce"
            value={input}
            onChange={(e) => setInput(e.target.value)}

            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                enviarMensagem();
              }
            }}

            placeholder="Digite uma mensagem..."
          />

          <button className="btn-send" onClick={enviarMensagem}>
            <img src={Plane} alt="plane" className="enviar-msg-chat-btn" />
          </button>
        </div>
      </div>
    </div>
  );
}