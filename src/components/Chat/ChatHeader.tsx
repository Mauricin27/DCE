import LUPA from "../../assets/lupa.png";

type Props = {
  busca: string;
  setBusca: (value: string) => void;
};

export default function ChatHeader({ busca, setBusca }: Props) {
  return (
    <div className="chat-header-container">
      <div className="chat-search-wrapper">

        <input
          type="text"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          placeholder="Pesquisar conversas..."
          className="chat-search-input"
        />

        <button className="chat-search-btn">
          <img src={LUPA} className="chat-search-icon" alt="lupa" />
        </button>

      </div>
    </div>
  );
}