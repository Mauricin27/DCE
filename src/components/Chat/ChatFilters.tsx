type Props = {
  filtro: string;
  setFiltro: (value: string) => void;
};

export default function ChatFilters({ filtro, setFiltro }: Props) {
  return (
    <div className="chat-filtros-container">

      <button
        className={`chat-filtro-btn ${filtro === "recentes" ? "active" : ""}`}
        onClick={() => setFiltro("recentes")}
      >
        Mais recentes
      </button>

      <button
        className={`chat-filtro-btn ${filtro === "nao-vistos" ? "active" : ""}`}
        onClick={() => setFiltro("nao-vistos")}
      >
        Não vistos
      </button>

      <button
        className={`chat-filtro-btn ${filtro === "aguardando" ? "active" : ""}`}
        onClick={() => setFiltro("aguardando")}
      >
        Aguardando
      </button>

      <button
        className={`chat-filtro-btn ${filtro === "lidos" ? "active" : ""}`}
        onClick={() => setFiltro("lidos")}
      >
        Lidos
      </button>

      <button
        className={`chat-filtro-btn ${filtro === "todos" ? "active" : ""}`}
        onClick={() => setFiltro("todos")}
      >
        Todos
      </button>

    </div>
  );
}