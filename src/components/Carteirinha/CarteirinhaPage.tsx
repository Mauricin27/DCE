import "../../css/cateirinha.css";
import { useEffect, useRef, useState } from "react";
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

export default function CarteirinhaPage({
  setPagina,
}: Props) {

  const [foto, setFoto] = useState<string | null>( null );
  const [documentoSalvo, setDocumentoSalvo] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [rgFile, setRgFile] = useState<File | null>(null);
  const [rgPreview, setRgPreview] = useState<string | null>(null);
  const [documentoNome, setDocumentoNome] = useState("");
  const [email, setEmail] = useState("");
  const [step, setStep] = useState(1);
  const [toast, setToast] = useState(false);

  const [status] = useState<
    "analise" | "aprovada" | "rejeitada" | "emitida"
  >("analise");

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        resolve(reader.result as string);
      };

      reader.onerror = (error) => {
        reject(error);
      };
    });
  };

  useEffect(() => {
    const savedPhoto = localStorage.getItem("carteirinha_foto");
    const savedDoc = localStorage.getItem("carteirinha_doc");
    const savedDocName = localStorage.getItem("carteirinha_doc_name");
    const savedEmail = localStorage.getItem("carteirinha_email");

    if (savedPhoto) {
      setFoto(savedPhoto);
    }

    if (savedDoc) {
      setRgPreview(savedDoc);
    }

    if (savedDocName) {
      setDocumentoNome(savedDocName);

      const fakeFile = new File([], savedDocName);

      setRgFile(fakeFile);
    }

    if (savedDoc && savedDocName) {
      setDocumentoSalvo(true);
    }

    if (savedEmail) {
      setEmail(savedEmail);
    }
  }, []);

  const handleFoto = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const base64 = await fileToBase64(file);
      setFoto(base64);
      localStorage.setItem("carteirinha_foto", base64);
    }
  };

  const handleDocumento = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (file) {
      setRgFile(file);
      setDocumentoNome(file.name);
      const base64 = await fileToBase64(file);
      setRgPreview(base64);
    }
  };

  const salvarDocumento = () => {
  if (!rgFile || !rgPreview) {
    alert("Selecione um arquivo primeiro.");
    return;
  }

  localStorage.setItem(
      "carteirinha_doc",
      rgPreview
    );

    localStorage.setItem(
      "carteirinha_doc_name",
      rgFile.name
    );

    setDocumentoSalvo(true);
    setToast(true);
    setTimeout(() => {
      setToast(false);
    }, 3000);

    setRgFile(null);
    setRgPreview(null);
    setDocumentoNome("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  

  return (
    <div className="card-page-layout">
      {toast && (
        <div className="card-toast">
          Documento salvo com sucesso!
        </div>
      )}
      <SideBar setPagina={setPagina} />

      <div className="card-page-content">
        <div className="card-header-container">
          <div className="card-header-left">
            <img
              src={CAPELO}
              className="card-header-icon"
            />

            <h2 className="card-header-title">
              Carteirinha Estudantil
            </h2>
          </div>

          <div className={`card-status ${status}`}>
            {status === "analise" && (
              <>Em análise</>
            )}

            {status === "aprovada" && (
              <>Aprovada</>
            )}

            {status === "rejeitada" && (
              <>Rejeitada</>
            )}

            {status === "emitida" && (
              <>Emitida</>
            )}
          </div>
        </div>

        <div className="card-main-box">
          <div className="card-photo-section">
            <div className="card-photo-header">
              <h3 className="card-photo-title">
                Lionel Messi
              </h3>
            </div>

            <div className="card-photo-body">
              <div className="card-photo-wrapper">
                {foto ? (
                  <img src={foto} />
                ) : (
                  <div className="card-photo-placeholder">
                    Foto
                  </div>
                )}

                <label className="card-edit-button">
                  ✎

                  <input
                    type="file"
                    hidden
                    accept="image/*"
                    onChange={handleFoto}
                  />
                </label>
              </div>
            </div>
          </div>

          <div className="card-data-container">
            <h3 className="card-data-title">
              DADOS PESSOAIS
            </h3>

            <div className="card-data-section">
              <div className="card-info-item">
                <div className="card-info-top">
                  <img
                    src={NOME}
                    className="card-info-icon"
                  />

                  <span>Nome</span>
                </div>

                <strong>
                  Gustavo Silva Souza
                </strong>
              </div>

              <div className="card-info-item">
                <div className="card-info-top">
                  <img
                    src={HASTAG}
                    className="card-info-icon"
                  />

                  <span>Matrícula</span>
                </div>

                <strong>123456</strong>
              </div>

              <div className="card-info-item">
                <div className="card-info-top">
                  <img
                    src={CURSO}
                    className="card-info-icon"
                  />

                  <span>Curso</span>
                </div>

                <strong>
                  Sistemas de Informação
                </strong>
              </div>

              <div className="card-info-item">
                <div className="card-info-top">
                  <img
                    src={TELEFONE}
                    className="card-info-icon"
                  />

                  <span>Telefone</span>
                </div>

                <strong>
                  (34) 9000-0000
                </strong>
              </div>

              <div className="card-info-item">
                <div className="card-info-top">
                  <img
                    src={EMAIL}
                    className="card-info-icon"
                  />

                  <span>Email</span>
                </div>

                <strong>
                  gustavo@email.com
                </strong>
              </div>

              <div className="card-info-item">
                <div className="card-info-top">
                  <img
                    src={CALENDARIO}
                    className="card-info-icon"
                  />

                  <span>
                    Data de Nascimento
                  </span>
                </div>

                <strong>01/01/2000</strong>
              </div>
            </div>
          </div>
        </div>

        <div className="card-documents-box">
          <div className="card-upload-area">
            <input
              type="file"
              hidden
              ref={fileInputRef}
              accept=".png,.jpg,.jpeg,.pdf,.doc,.docx"
              onChange={handleDocumento}
            />

            <div
              className="card-upload-dropzone"
              onClick={() =>
                fileInputRef.current?.click()
              }
            >
              {!rgPreview ? (
                <div className="card-upload-content">
                  <img
                    src={UPLOADICON}
                    className="card-upload-icon"
                  />

                  <p>
                    ARRASTE SEU DOCUMENTO AQUI
                  </p>

                  <span>
                    OU CLIQUE PARA SELECIONAR
                  </span>

                  <small className="card-upload-formats">
                    Formatos aceitos: PNG, JPG,
                    PDF, DOCX
                  </small>

                  <button
                    className="card-btn-upload"
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();

                      fileInputRef.current?.click();
                    }}
                  >
                    SELECIONAR ARQUIVO
                  </button>
                </div>
              ) : (
                <div className="card-preview-container">
                  {rgFile?.type.includes(
                    "image"
                  ) ? (
                    <img
                      src={rgPreview}
                      className="card-doc-preview"
                    />
                  ) : (
                    <div className="card-doc-preview">
                      <span>
                        {documentoNome}
                      </span>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="card-actions-bottom">
              <div className="card-actions-left">
                {documentoSalvo && (
                  <div className="card-save-status">
                    Documento salvo:
                    <strong>
                      {" "}
                      {localStorage.getItem(
                        "carteirinha_doc_name"
                      )}
                    </strong>
                  </div>
                )}
              </div>

              <div className="card-actions-buttons">
                <button
                  className="card-btn-cancel"
                  onClick={() => {
                    setRgFile(null);

                    setRgPreview(null);

                    setDocumentoNome("");

                    if (fileInputRef.current) {
                      fileInputRef.current.value =
                        "";
                    }
                  }}
                >
                  Cancelar
                </button>

                <button
                  className="card-btn-upload"
                  onClick={salvarDocumento}
                >
                  Upload
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="card-double-line">
          <div className="card-map-box small">
            <div className="card-top-section">
              <img
                src={LOCAL}
                className="card-icon-image"
              />

              <h3 className="card-map-title">
                RETIRADA
              </h3>
            </div>

            <p className="card-map-description">
              Sua carteirinha estará
              disponível para retirada no
              local indicado abaixo assim que
              for emitida.
            </p>

            <iframe src="https://www.google.com/maps?q=UNIPAM&output=embed"></iframe>

            <p className="card-map-location">
              📍 1º Piso - Bloco N <br />
              Em frente à biblioteca
            </p>
          </div>

          <div className="card-email-box">
            <div className="card-top-section">
              <img
                src={SINO}
                className="card-icon-image"
              />

              <h3 className="card-email-title">
                NOTIFICAÇÕES
              </h3>
            </div>

            <p className="card-email-description">
              Receba atualizações em tempo
              real sobre o status da sua
              carteirinha.
            </p>

            <p className="card-email-helper">
              Informe seu e-mail para ser
              notificado quando sua
              solicitação for aprovada e
              quando a carteirinha estiver
              disponível para retirada.
            </p>

            <input
              type="email"
              placeholder="Digite seu melhor e-mail"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);

                localStorage.setItem(
                  "carteirinha_email",
                  e.target.value
                );
              }}
            />

            <button
              onClick={() => {
                if (!email) {
                  alert(
                    "Digite um e-mail válido."
                  );

                  return;
                }

                alert(
                  "Notificações ativadas!"
                );
              }}
            >
              Ativar Notificações
            </button>
          </div>
        </div>

        <div className="card-details-box">
          <div className="card-top-section centered">
            <img
              src={CARTEIRINHA}
              className="card-icon-main"
            />

            <h3>
              DETALHES DA CARTEIRINHA
            </h3>

            <div className="card-step-indicator">
              {step === 1
                ? "Resumo"
                : "Informações adicionais"}
            </div>
          </div>

          <div className="card-details-content">
            {step === 1 && (
              <div className="card-details-grid fade">
                <div className="card-detail-item">
                  <span>Emissor</span>

                  <strong>
                    DCE UNIPAM
                  </strong>
                </div>

                <div className="card-detail-item">
                  <span>
                    Data de Emissão
                  </span>

                  <strong>
                    Não disponível
                  </strong>
                </div>

                <div className="card-detail-item">
                  <span>Período</span>

                  <strong>2026</strong>
                </div>

                <div className="card-detail-item">
                  <span>Tipo</span>

                  <strong>
                    Primeira via
                  </strong>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="card-details-grid fade">
                <div className="card-detail-item">
                  <span>Status</span>

                  <strong>
                    Em análise
                  </strong>
                </div>

                <div className="card-detail-item">
                  <span>Validade</span>

                  <strong>
                    31/12/2026
                  </strong>
                </div>

                <div className="card-detail-item">
                  <span>Entrega</span>

                  <strong>
                    Retirada presencial
                  </strong>
                </div>

                <div className="card-detail-item">
                  <span>Atualização</span>

                  <strong>Pendente</strong>
                </div>
              </div>
            )}
          </div>

          <div className="card-navigation">
            {step > 1 && (
              <button
                onClick={() => setStep(1)}
                className="btn-secondary"
              >
                Voltar
              </button>
            )}

            {step < 2 && (
              <button
                onClick={() => setStep(2)}
                className="btn-primary"
              >
                Próximo
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}