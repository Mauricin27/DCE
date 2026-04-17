import "../../css/cateirinha.css";
import { useRef, useState } from "react";
import SideBar from "../Chat/Sidebar";
import type { PaginaType } from "../../App";

import CAPELO from "../../assets/capelo2.png";
import UPLOADICON from "../../assets/upload.png";

import NOME from "../../assets/CARTEIRINHAIMG/NOME.png";
import TELEFONE from "../../assets/CARTEIRINHAIMG/TEL.png";
import HASTAG from "../../assets/CARTEIRINHAIMG/HASTAGICONE.png";
import CALENDARIO from "../../assets/CARTEIRINHAIMG/DATAICONE.png";
import CURSO from "../../assets/CARTEIRINHAIMG/CURSOICONE.png";
import EMAIL from "../../assets/CARTEIRINHAIMG/EMAILICONE.png";

import SINO from "../../assets/CARTEIRINHAIMG/SINO.png";
import LOCAL from "../../assets/CARTEIRINHAIMG/LOCAL.png";
import CARTEIRINHA from "../../assets/CARTEIRINHAIMG/CARTEIRA.png";

type Props = {
  setPagina: React.Dispatch<React.SetStateAction<PaginaType>>;
};

export default function CarteirinhaPage({ setPagina }: Props) {
  const [foto, setFoto] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [rgFile, setRgFile] = useState<File | null>(null);
  const [rgPreview, setRgPreview] = useState<string | null>(null);
  const [email, setEmail] = useState("");

  const [status] = useState<"analise" | "aprovada" | "rejeitada" | "emitida">("analise");
  const handleFoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (file) {
      setFoto(URL.createObjectURL(file));
    }
  };

  const handleDocumento = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (file) {
      setRgFile(file);
      setRgPreview(URL.createObjectURL(file));
    }
  };

  return (
    <div className="page-layout">
      <SideBar setPagina={setPagina} />

      <div className="page-content">
        <div className="carteirinha-header">
          <div className="header-left">
            <img src={CAPELO} className="header-capelo-carteira" />
            <h2 className="header-carteirinha-title">Carteirinha Estudantil</h2>
          </div>

          <div className={`status ${status}`}>
            {status === "analise" && <> Em análise</>}
            {status === "aprovada" && <> Aprovada</>}
            {status === "rejeitada" && <> Rejeitada</>}
            {status === "emitida" && <> Emitida</>}
          </div>
        </div>

        <div className="carteirinha-box">

          <div className="foto-section">
            <div className="foto-header">
              <h3 className="foto-secao-titulo">Lionel messi</h3>
            </div>

            <div className="foto-body">
              <div className="foto-wrapper">
                {foto ? (
                  <img src={foto} />
                ) : (
                  <div className="foto-placeholder">Foto</div>
                )}

                <label className="btn-editar">
                  ✎
                  <input type="file" hidden onChange={handleFoto} />
                </label>
              </div>
            </div>
          </div>

          <div className="dados-container">
            <h3 className="dados-titulo">DADOS PESSOAIS</h3>

            <div className="dados-section">

              <div className="info">
                <div className="info-top">
                  <img src={NOME} className="info-icone-atributo" />
                  <span>Nome</span>
                </div>
                <strong>Gustavo Silva Souza</strong>
              </div>

              <div className="info">
                <div className="info-top">
                  <img src={HASTAG} className="info-icone-atributo" />
                  <span>Matrícula</span>
                </div>
                <strong>123456</strong>
              </div>

              <div className="info">
                <div className="info-top">
                  <img src={CURSO} className="info-icone-atributo" />
                  <span>Curso</span>
                </div>
                <strong>Sistemas de Informação</strong>
              </div>

              <div className="info">
                <div className="info-top">
                  <img src={TELEFONE} className="info-icone-atributo" />
                  <span>Telefone</span>
                </div>
                <strong>(34) 9000-0000</strong>
              </div>

              <div className="info">
                <div className="info-top">
                  <img src={EMAIL} className="info-icone-atributo" />
                  <span>Email</span>
                </div>
                <strong>gustavo@email.com</strong>
              </div>

              <div className="info">
                <div className="info-top">
                  <img src={CALENDARIO} className="info-icone-atributo" />
                  <span>Data de Nascimento</span>
                </div>
                <strong>01/01/2000</strong>
              </div>

            </div>
          </div>
        </div>

        <div className="documentos-box">
          <div className="doc-upload-area">

            <input
              type="file"
              hidden
              ref={fileInputRef}
              accept=".png,.jpg,.jpeg,.pdf,.doc,.docx"
              onChange={handleDocumento}
            />

            <div
              className="upload-dropzone"
              onClick={() => fileInputRef.current?.click()}
            >
              {!rgPreview ? (
                <div className="upload-content">
                  <img src={UPLOADICON} className="upload-icon" />

                  <p>ARRASTE SEU DOCUMENTO AQUI</p>
                  <span>OU CLIQUE PARA SELECIONAR</span>

                  <small className="upload-formatos">
                    Formatos aceitos: PNG, JPG, PDF, DOCX
                  </small>

                  <button
                    type="button"
                    className="btn-abrir-arquivo"
                    onClick={(e) => {
                      e.stopPropagation();
                      fileInputRef.current?.click();
                    }}
                  >
                    Abrir do dispositivo
                  </button>
                </div>
              ) : (
                <div className="preview-inside">
                  {rgFile?.type.includes("image") ? (
                    <img src={rgPreview} className="doc-preview" />
                  ) : (
                    <div className="doc-preview">
                      <span>{rgFile?.name}</span>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="doc-bottom-actions">

              <button
                className="btn-cancelar"
                onClick={() => {
                  setRgFile(null);
                  setRgPreview(null);
                  if (fileInputRef.current) fileInputRef.current.value = "";
                }}
              >
                Cancelar
              </button>

              <button
                className="btn-upload"
                onClick={() => {
                  if (!rgFile) {
                    alert("Selecione um arquivo primeiro.");
                    return;
                  }

                  alert("Upload realizado com sucesso!");
                }}
              >
                Upload
              </button>

            </div>
          </div>
        </div>

        <div className="linha-dupla">

          <div className="mapa-box pequeno">
            <div className="card-top">
              <img src={LOCAL} className="card-icon" />
              <h3 className="mapa-retirada-h3">RETIRADA</h3>
            </div>

            <iframe src="https://www.google.com/maps?q=UNIPAM&output=embed"></iframe>
            <p>1 PISO BLOCO N - EM FRENTE A BIBLIOTECA</p>
          </div>

          <div className="email-box">
            <div className="card-top">
              <img src={SINO} className="card-icon" />
              <h3 className="email-box-titulo">NOTIFICAÇÕES</h3>
            </div>

            <p className="email-box-descricao">
              Receba atualizações sobre o status da sua carteirinha diretamente no seu e-mail.
            </p>

            <input
              type="email"
              placeholder="Seu email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <button>Salvar Email</button>
          </div>
        </div>

        <div className="detalhes-box">
          <div className="card-top centralizado">
            <img src={CARTEIRINHA} className="card-icon-carteirinha" />
            <h3>DETALHES DA CARTEIRINHA</h3>
          </div>

          <div className="detalhes-grid">

            <div className="detalhe-item">
              <span>Emissor</span>
              <strong>DCE UNIPAM</strong>
            </div>

            <div className="detalhe-item">
              <span>Data</span>
              <strong>--/--/----</strong>
            </div>

            <div className="detalhe-item">
              <span>Período</span>
              <strong>2026</strong>
            </div>

            <div className="detalhe-item">
              <span>Tipo</span>
              <strong>Primeira via</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}