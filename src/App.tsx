import { useState } from "react";
import ChatPage from "./components/Chat/ChatPage";
import CarteirinhaPage from "./components/Carteirinha/CarteirinhaPage";

export type PaginaType = "chat" | "carteirinha";

function App() {
  const [pagina, setPagina] = useState<PaginaType>("chat");

  return (
    <>
      {pagina === "chat" && (
        <ChatPage setPagina={setPagina} />
      )}

      {pagina === "carteirinha" && (
        <CarteirinhaPage setPagina={setPagina} />
      )}
    </>
  );
}

export default App;