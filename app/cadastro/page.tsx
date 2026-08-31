"use client";

import {
  ChangeEvent,
  FormEvent,
  useState,
} from "react";

import Link from "next/link";

type Treino = {
  data: string;
  alvo: string;
  pontuacao: string;
};

type DadosFormulario = {
  nome: string;
  cpf: string;
  rg: string;
  orgaoExpedidor: string;
  inscricaoField: string;
  categoria: string;
  contato: string;
  email: string;
  equipamentos: string;
  dataEntrada: string;
  endereco: string;
  numero: string;
  bairro: string;
  cep: string;
  cidade: string;
  estado: string;
  observacoes: string;
};

const WHATSAPP_CENTAURO = "554498306782";

const treinosIniciais: Treino[] = Array.from(
  { length: 12 },
  () => ({
    data: "",
    alvo: "",
    pontuacao: "",
  })
);

const dadosIniciais: DadosFormulario = {
  nome: "",
  cpf: "",
  rg: "",
  orgaoExpedidor: "",
  inscricaoField: "",
  categoria: "",
  contato: "",
  email: "",
  equipamentos: "",
  dataEntrada: "",
  endereco: "",
  numero: "",
  bairro: "",
  cep: "",
  cidade: "",
  estado: "",
  observacoes: "",
};

export default function CadastroPage() {
  const [foto, setFoto] = useState<string | null>(null);

  const [treinos, setTreinos] =
    useState<Treino[]>(treinosIniciais);

  const [dados, setDados] =
    useState<DadosFormulario>(dadosIniciais);

  const [gerando, setGerando] =
    useState(false);

  const [mensagem, setMensagem] =
    useState("");

  function atualizarCampo(
    campo: keyof DadosFormulario,
    valor: string
  ) {
    setDados((atual) => ({
      ...atual,
      [campo]: valor,
    }));
  }

  function carregarFoto(
    event: ChangeEvent<HTMLInputElement>
  ) {
    const arquivo = event.target.files?.[0];

    if (!arquivo) return;

    if (!arquivo.type.startsWith("image/")) {
      setMensagem("Selecione uma imagem válida.");
      return;
    }

    const leitor = new FileReader();

    leitor.onload = () => {
      setFoto(leitor.result as string);
    };

    leitor.readAsDataURL(arquivo);
  }

  function atualizarTreino(
    index: number,
    campo: keyof Treino,
    valor: string
  ) {
    setTreinos((atual) =>
      atual.map((treino, i) =>
        i === index
          ? {
              ...treino,
              [campo]: valor,
            }
          : treino
      )
    );
  }

  function limparNomeArquivo(nome: string) {
    return (
      nome
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-zA-Z0-9]+/g, "-")
        .replace(/^-|-$/g, "")
        .toLowerCase() || "aluno"
    );
  }

  function formatarData(data: string) {
    if (!data) return "";

    const partes = data.split("-");

    if (partes.length !== 3) return data;

    return `${partes[2]}/${partes[1]}/${partes[0]}`;
  }

  async function gerarArquivoPDF() {
    const { jsPDF } = await import("jspdf");

    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
    });

    const largura = 210;
    const margem = 14;
    const larguraUtil = largura - margem * 2;

    let y = 15;

    // =====================================================
    // CABEÇALHO
    // =====================================================

    pdf.setFillColor(36, 35, 31);
    pdf.rect(0, 0, 210, 30, "F");

    pdf.setTextColor(192, 154, 75);
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(8);

    pdf.text(
      "CENTAURO ARQUEARIA",
      margem,
      11
    );

    pdf.setTextColor(255, 255, 255);
    pdf.setFontSize(16);

    pdf.text(
      "FICHA DE CADASTRO DO ALUNO",
      margem,
      21
    );

    y = 39;

    // =====================================================
    // FUNÇÕES AUXILIARES DO PDF
    // =====================================================

    function tituloSecao(
      numero: string,
      titulo: string
    ) {
      pdf.setTextColor(164, 125, 53);
      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(7);

      pdf.text(numero, margem, y);

      pdf.setDrawColor(164, 125, 53);
      pdf.line(
        margem + 7,
        y - 1,
        margem + 17,
        y - 1
      );

      pdf.setTextColor(40, 40, 40);

      pdf.text(
        titulo.toUpperCase(),
        margem + 21,
        y
      );

      y += 6;
    }

    function linhaCampo(
      label: string,
      valor: string,
      x: number,
      larguraCampo: number,
      posY: number
    ) {
      pdf.setFont(
        "helvetica",
        "bold"
      );

      pdf.setFontSize(6);
      pdf.setTextColor(115, 115, 115);

      pdf.text(
        label.toUpperCase(),
        x,
        posY
      );

      pdf.setFont(
        "helvetica",
        "normal"
      );

      pdf.setFontSize(9);
      pdf.setTextColor(30, 30, 30);

      const texto =
        valor?.trim() || "-";

      const linhas =
        pdf.splitTextToSize(
          texto,
          larguraCampo
        );

      pdf.text(
        linhas[0],
        x,
        posY + 5
      );

      pdf.setDrawColor(215, 215, 215);

      pdf.line(
        x,
        posY + 7,
        x + larguraCampo,
        posY + 7
      );
    }

    // =====================================================
    // INFORMAÇÕES DO ALUNO
    // =====================================================

    tituloSecao(
      "01",
      "Informações do aluno"
    );

    const larguraFoto = 30;
    const espacoFoto = 7;

    const larguraDados =
      larguraUtil -
      larguraFoto -
      espacoFoto;

    linhaCampo(
      "Nome",
      dados.nome,
      margem,
      larguraDados,
      y
    );

    y += 13;

    const metade =
      (larguraDados - 5) / 2;

    linhaCampo(
      "CPF",
      dados.cpf,
      margem,
      metade,
      y
    );

    linhaCampo(
      "RG",
      dados.rg,
      margem + metade + 5,
      metade,
      y
    );

    y += 13;

    linhaCampo(
      "Órgão Expedidor",
      dados.orgaoExpedidor,
      margem,
      metade,
      y
    );

    linhaCampo(
      "Categoria",
      dados.categoria,
      margem + metade + 5,
      metade,
      y
    );

    y += 13;

    linhaCampo(
      "Inscrição na Field",
      dados.inscricaoField,
      margem,
      metade,
      y
    );

    linhaCampo(
      "Data de entrada",
      formatarData(
        dados.dataEntrada
      ),
      margem + metade + 5,
      metade,
      y
    );

    y += 13;

    linhaCampo(
      "Telefone / WhatsApp",
      dados.contato,
      margem,
      metade,
      y
    );

    linhaCampo(
      "E-mail",
      dados.email,
      margem + metade + 5,
      metade,
      y
    );

    y += 13;

    linhaCampo(
      "Equipamentos",
      dados.equipamentos,
      margem,
      larguraDados,
      y
    );

    // =====================================================
    // FOTO
    // =====================================================

    const fotoX =
      margem +
      larguraDados +
      espacoFoto;

    const fotoY = 45;

    pdf.setFontSize(6);
    pdf.setFont(
      "helvetica",
      "bold"
    );

    pdf.setTextColor(
      115,
      115,
      115
    );

    pdf.text(
      "FOTO DO ALUNO",
      fotoX,
      fotoY - 2
    );

    pdf.setDrawColor(
      205,
      205,
      205
    );

    pdf.rect(
      fotoX,
      fotoY,
      larguraFoto,
      40
    );

    if (foto) {
      try {
        const formato =
          foto.startsWith(
            "data:image/png"
          )
            ? "PNG"
            : "JPEG";

        pdf.addImage(
          foto,
          formato,
          fotoX,
          fotoY,
          larguraFoto,
          40
        );
      } catch {
        // Caso a imagem não possa
        // ser inserida, mantém
        // somente o quadro.
      }
    }

    y += 15;

    // =====================================================
    // ENDEREÇO
    // =====================================================

    tituloSecao(
      "02",
      "Endereço"
    );

    linhaCampo(
      "Endereço",
      dados.endereco,
      margem,
      145,
      y
    );

    linhaCampo(
      "Nº",
      dados.numero,
      margem + 150,
      32,
      y
    );

    y += 13;

    const enderecoCol =
      (larguraUtil - 15) / 4;

    linhaCampo(
      "Bairro",
      dados.bairro,
      margem,
      enderecoCol,
      y
    );

    linhaCampo(
      "CEP",
      dados.cep,
      margem +
        enderecoCol +
        5,
      enderecoCol,
      y
    );

    linhaCampo(
      "Cidade",
      dados.cidade,
      margem +
        (enderecoCol + 5) * 2,
      enderecoCol,
      y
    );

    linhaCampo(
      "Estado",
      dados.estado,
      margem +
        (enderecoCol + 5) * 3,
      enderecoCol,
      y
    );

    y += 17;

    // =====================================================
    // PONTUAÇÃO
    // =====================================================

    tituloSecao(
      "03",
      "Pontuação de treino"
    );

    const tabelaX = margem;
    const alturaLinha = 7;

    const colNumero = 12;
    const colData = 48;
    const colAlvo = 57;

    const colPontos =
      larguraUtil -
      colNumero -
      colData -
      colAlvo;

    pdf.setFillColor(
      52,
      50,
      45
    );

    pdf.rect(
      tabelaX,
      y,
      larguraUtil,
      alturaLinha,
      "F"
    );

    pdf.setTextColor(
      255,
      255,
      255
    );

    pdf.setFont(
      "helvetica",
      "bold"
    );

    pdf.setFontSize(6);

    pdf.text(
      "Nº",
      tabelaX + 3,
      y + 4.5
    );

    pdf.text(
      "DATA",
      tabelaX +
        colNumero +
        3,
      y + 4.5
    );

    pdf.text(
      "ALVO",
      tabelaX +
        colNumero +
        colData +
        3,
      y + 4.5
    );

    pdf.text(
      "PONTUAÇÃO TOTAL",
      tabelaX +
        colNumero +
        colData +
        colAlvo +
        3,
      y + 4.5
    );

    y += alturaLinha;

    treinos.forEach(
      (treino, index) => {
        pdf.setDrawColor(
          220,
          220,
          220
        );

        pdf.rect(
          tabelaX,
          y,
          larguraUtil,
          alturaLinha
        );

        pdf.line(
          tabelaX + colNumero,
          y,
          tabelaX + colNumero,
          y + alturaLinha
        );

        pdf.line(
          tabelaX +
            colNumero +
            colData,
          y,
          tabelaX +
            colNumero +
            colData,
          y + alturaLinha
        );

        pdf.line(
          tabelaX +
            colNumero +
            colData +
            colAlvo,
          y,
          tabelaX +
            colNumero +
            colData +
            colAlvo,
          y + alturaLinha
        );

        pdf.setFont(
          "helvetica",
          "normal"
        );

        pdf.setFontSize(7);
        pdf.setTextColor(
          35,
          35,
          35
        );

        pdf.text(
          String(index + 1).padStart(
            2,
            "0"
          ),
          tabelaX + 3,
          y + 4.5
        );

        pdf.text(
          formatarData(
            treino.data
          ) || "-",
          tabelaX +
            colNumero +
            3,
          y + 4.5
        );

        pdf.text(
          treino.alvo || "-",
          tabelaX +
            colNumero +
            colData +
            3,
          y + 4.5
        );

        pdf.text(
          treino.pontuacao ||
            "-",
          tabelaX +
            colNumero +
            colData +
            colAlvo +
            3,
          y + 4.5
        );

        y += alturaLinha;
      }
    );

    y += 8;

    // =====================================================
    // OBSERVAÇÕES
    // =====================================================

    tituloSecao(
      "04",
      "Observações"
    );

    pdf.setDrawColor(
      215,
      215,
      215
    );

    pdf.rect(
      margem,
      y,
      larguraUtil,
      19
    );

    pdf.setFont(
      "helvetica",
      "normal"
    );

    pdf.setFontSize(7);
    pdf.setTextColor(
      50,
      50,
      50
    );

    const observacoes =
      pdf.splitTextToSize(
        dados.observacoes ||
          "Sem observações.",
        larguraUtil - 6
      );

    pdf.text(
      observacoes.slice(0, 3),
      margem + 3,
      y + 5
    );

    // =====================================================
    // RODAPÉ
    // =====================================================

    pdf.setDrawColor(
      220,
      220,
      220
    );

    pdf.line(
      margem,
      286,
      210 - margem,
      286
    );

    pdf.setFontSize(6);
    pdf.setTextColor(
      140,
      140,
      140
    );

    pdf.text(
      "CENTAURO ARQUEARIA",
      margem,
      290
    );

    pdf.text(
      "Ficha de Cadastro do Aluno",
      210 - margem,
      290,
      {
        align: "right",
      }
    );

    const nomeArquivo =
      `ficha-${limparNomeArquivo(
        dados.nome
      )}.pdf`;

    const blob =
      pdf.output("blob");

    return {
      blob,
      nomeArquivo,
    };
  }

  async function enviarFicha(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (!dados.nome.trim()) {
      setMensagem(
        "Preencha o nome do aluno antes de enviar."
      );
      return;
    }

    try {
      setGerando(true);

      setMensagem(
        "Gerando ficha..."
      );

      const {
        blob,
        nomeArquivo,
      } =
        await gerarArquivoPDF();

      const arquivo = new File(
        [blob],
        nomeArquivo,
        {
          type: "application/pdf",
        }
      );

      const textoWhatsApp =
        `Olá! Segue a ficha de cadastro de ${dados.nome} para a Centauro Arquearia.`;

      // ===================================================
      // CELULAR / DISPOSITIVOS COM COMPARTILHAMENTO
      // ===================================================

      if (
        navigator.share &&
        navigator.canShare?.({
          files: [arquivo],
        })
      ) {
        setMensagem(
          "Escolha o WhatsApp para enviar a ficha."
        );

        await navigator.share({
          title:
            "Ficha de Cadastro - Centauro Arquearia",
          text: textoWhatsApp,
          files: [arquivo],
        });

        setMensagem(
          "Ficha compartilhada."
        );

        return;
      }

      // ===================================================
      // FALLBACK PARA COMPUTADOR
      // ===================================================

      const url =
        URL.createObjectURL(blob);

      const link =
        document.createElement("a");

      link.href = url;
      link.download = nomeArquivo;

      document.body.appendChild(
        link
      );

      link.click();
      link.remove();

      setTimeout(() => {
        URL.revokeObjectURL(
          url
        );
      }, 1000);

      const whatsappURL =
        `https://wa.me/${WHATSAPP_CENTAURO}` +
        `?text=${encodeURIComponent(
          `${textoWhatsApp}\n\nO PDF foi gerado e baixado. Vou anexá-lo nesta conversa.`
        )}`;

      window.open(
        whatsappURL,
        "_blank",
        "noopener,noreferrer"
      );

      setMensagem(
        "PDF baixado. O WhatsApp da Centauro foi aberto; agora é só anexar o arquivo gerado."
      );
    } catch (erro) {
      console.error(erro);

      setMensagem(
        "Não foi possível compartilhar a ficha. Tente novamente."
      );
    } finally {
      setGerando(false);
    }
  }

  async function baixarPDF() {
    if (!dados.nome.trim()) {
      setMensagem(
        "Preencha o nome do aluno antes de gerar o PDF."
      );
      return;
    }

    try {
      setGerando(true);

      const {
        blob,
        nomeArquivo,
      } =
        await gerarArquivoPDF();

      const url =
        URL.createObjectURL(blob);

      const link =
        document.createElement("a");

      link.href = url;
      link.download = nomeArquivo;

      document.body.appendChild(
        link
      );

      link.click();
      link.remove();

      setTimeout(() => {
        URL.revokeObjectURL(
          url
        );
      }, 1000);

      setMensagem(
        "PDF gerado com sucesso."
      );
    } catch (erro) {
      console.error(erro);

      setMensagem(
        "Não foi possível gerar o PDF."
      );
    } finally {
      setGerando(false);
    }
  }

  return (
    <main
      className="
        min-h-screen
        bg-[#f3f1ec]
        text-[#181818]
      "
      style={{
        backgroundColor:
          "#f3f1ec",
        color: "#181818",
        minHeight: "100vh",
        colorScheme: "light",
      }}
    >
      {/* ===================================================
          CABEÇALHO
      ==================================================== */}

      <header
        className="
          border-b
          border-black/10
          bg-[#24231f]
          text-white
        "
      >
        <div
          className="
            mx-auto
            flex
            max-w-6xl
            items-center
            justify-between
            gap-6
            px-5
            py-5
            md:px-8
          "
        >
          <div>
            <p
              className="
                text-[9px]
                font-bold
                uppercase
                tracking-[0.35em]
                text-[#c09a4b]
              "
            >
              Centauro Arquearia
            </p>

            <h1
              className="
                mt-1
                text-lg
                font-black
                uppercase
                tracking-[0.08em]
              "
            >
              Ficha de Cadastro do Aluno
            </h1>
          </div>

          <Link
            href="/"
            className="
              text-[10px]
              font-bold
              uppercase
              tracking-[0.18em]
              text-zinc-300
              transition
              hover:text-[#c09a4b]
            "
          >
            ← Voltar ao site
          </Link>
        </div>
      </header>

      {/* ===================================================
          FORMULÁRIO
      ==================================================== */}

      <form
        onSubmit={enviarFicha}
        className="
          mx-auto
          w-full
          max-w-6xl
          px-5
          py-8
          md:px-8
          md:py-10
        "
      >
        {/* TÍTULO */}

        <div className="mb-6">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#a47d35]" />

            <p
              className="
                text-[9px]
                font-black
                uppercase
                tracking-[0.28em]
                text-[#8a682d]
              "
            >
              Centauro Arquearia
            </p>
          </div>

          <h2
            className="
              mt-3
              text-3xl
              font-black
              uppercase
              tracking-[-0.03em]
              md:text-4xl
            "
          >
            Ficha de Cadastro
          </h2>

          <p className="mt-2 text-sm text-zinc-500">
            Preencha os dados abaixo. Ao finalizar,
            você poderá enviar a ficha para a Centauro.
          </p>
        </div>

        {/* =================================================
            DADOS DO ALUNO
        ================================================== */}

        <section
          className="
            border
            border-black/10
            bg-white
            p-5
            md:p-7
          "
        >
          <TituloSecao
            numero="01"
            titulo="Informações do aluno"
          />

          <div
            className="
              mt-5
              grid
              gap-6
              md:grid-cols-[1fr_150px]
            "
          >
            <div
              className="
                grid
                grid-cols-2
                gap-x-4
                gap-y-4
                md:grid-cols-4
              "
            >
              <Campo
                label="Nome"
                value={dados.nome}
                onChange={(v) =>
                  atualizarCampo(
                    "nome",
                    v
                  )
                }
                required
                className="col-span-2 md:col-span-4"
              />

              <Campo
                label="CPF"
                value={dados.cpf}
                onChange={(v) =>
                  atualizarCampo(
                    "cpf",
                    v
                  )
                }
                className="md:col-span-2"
              />

              <Campo
                label="RG"
                value={dados.rg}
                onChange={(v) =>
                  atualizarCampo(
                    "rg",
                    v
                  )
                }
              />

              <Campo
                label="Órgão Expedidor"
                value={
                  dados.orgaoExpedidor
                }
                onChange={(v) =>
                  atualizarCampo(
                    "orgaoExpedidor",
                    v
                  )
                }
              />

              <Campo
                label="Inscrição na Field"
                value={
                  dados.inscricaoField
                }
                onChange={(v) =>
                  atualizarCampo(
                    "inscricaoField",
                    v
                  )
                }
                className="md:col-span-2"
              />

              <Campo
                label="Categoria"
                value={dados.categoria}
                onChange={(v) =>
                  atualizarCampo(
                    "categoria",
                    v
                  )
                }
                className="md:col-span-2"
              />

              <Campo
                label="Telefone / WhatsApp"
                value={dados.contato}
                onChange={(v) =>
                  atualizarCampo(
                    "contato",
                    v
                  )
                }
                className="md:col-span-2"
              />

              <Campo
                label="E-mail"
                type="email"
                value={dados.email}
                onChange={(v) =>
                  atualizarCampo(
                    "email",
                    v
                  )
                }
                className="md:col-span-2"
              />

              <Campo
                label="Equipamentos"
                value={
                  dados.equipamentos
                }
                onChange={(v) =>
                  atualizarCampo(
                    "equipamentos",
                    v
                  )
                }
                className="col-span-2 md:col-span-3"
              />

              <Campo
                label="Data de entrada"
                type="date"
                value={
                  dados.dataEntrada
                }
                onChange={(v) =>
                  atualizarCampo(
                    "dataEntrada",
                    v
                  )
                }
              />
            </div>

            {/* FOTO */}

            <div>
              <p
                className="
                  mb-2
                  text-[8px]
                  font-black
                  uppercase
                  tracking-[0.2em]
                  text-zinc-500
                "
              >
                Foto do aluno
              </p>

              <label
                className="
                  relative
                  flex
                  h-[180px]
                  w-[135px]
                  cursor-pointer
                  items-center
                  justify-center
                  overflow-hidden
                  border
                  border-dashed
                  border-black/25
                  bg-[#f4f2ed]
                  text-center
                  transition
                  hover:border-[#a47d35]
                "
              >
                {foto ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={foto}
                    alt="Foto do aluno"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className="px-2 text-[9px] leading-4 text-zinc-500">
                    Clique para
                    <br />
                    adicionar foto
                  </span>
                )}

                <input
                  type="file"
                  accept="image/*"
                  onChange={
                    carregarFoto
                  }
                  className="hidden"
                />
              </label>
            </div>
          </div>
        </section>

        {/* =================================================
            ENDEREÇO
        ================================================== */}

        <section
          className="
            mt-3
            border
            border-black/10
            bg-white
            p-5
            md:p-7
          "
        >
          <TituloSecao
            numero="02"
            titulo="Endereço"
          />

          <div
            className="
              mt-4
              grid
              grid-cols-2
              gap-x-4
              gap-y-4
              md:grid-cols-6
            "
          >
            <Campo
              label="Endereço"
              value={
                dados.endereco
              }
              onChange={(v) =>
                atualizarCampo(
                  "endereco",
                  v
                )
              }
              className="col-span-2 md:col-span-5"
            />

            <Campo
              label="Nº"
              value={dados.numero}
              onChange={(v) =>
                atualizarCampo(
                  "numero",
                  v
                )
              }
            />

            <Campo
              label="Bairro"
              value={dados.bairro}
              onChange={(v) =>
                atualizarCampo(
                  "bairro",
                  v
                )
              }
              className="md:col-span-2"
            />

            <Campo
              label="CEP"
              value={dados.cep}
              onChange={(v) =>
                atualizarCampo(
                  "cep",
                  v
                )
              }
            />

            <Campo
              label="Cidade"
              value={dados.cidade}
              onChange={(v) =>
                atualizarCampo(
                  "cidade",
                  v
                )
              }
              className="md:col-span-2"
            />

            <Campo
              label="Estado"
              value={dados.estado}
              onChange={(v) =>
                atualizarCampo(
                  "estado",
                  v
                )
              }
            />
          </div>
        </section>

        {/* =================================================
            TREINOS
        ================================================== */}

        <section
          className="
            mt-3
            border
            border-black/10
            bg-[#34322d]
            p-5
            text-white
            md:p-7
          "
        >
          <div
            className="
              flex
              items-end
              justify-between
              gap-4
            "
          >
            <TituloSecao
              numero="03"
              titulo="Pontuação de treino"
              escuro
            />

            <p className="text-[8px] uppercase tracking-[0.15em] text-zinc-400">
              12 registros
            </p>
          </div>

          <div
            className="
              mt-4
              grid
              grid-cols-[28px_1fr_1fr_1fr]
              gap-2
              border-b
              border-white/15
              pb-2
              text-[7px]
              font-black
              uppercase
              tracking-[0.16em]
              text-zinc-400
            "
          >
            <span>Nº</span>
            <span>Data</span>
            <span>Alvo</span>
            <span>Pontuação</span>
          </div>

          <div>
            {treinos.map(
              (treino, index) => (
                <div
                  key={index}
                  className="
                    grid
                    grid-cols-[28px_1fr_1fr_1fr]
                    gap-2
                    border-b
                    border-white/10
                    py-[5px]
                  "
                >
                  <span className="self-center text-[8px] font-black text-[#c09a4b]">
                    {String(
                      index + 1
                    ).padStart(
                      2,
                      "0"
                    )}
                  </span>

                  <InputTreino
                    type="date"
                    value={
                      treino.data
                    }
                    onChange={(v) =>
                      atualizarTreino(
                        index,
                        "data",
                        v
                      )
                    }
                  />

                  <InputTreino
                    value={
                      treino.alvo
                    }
                    placeholder="Alvo"
                    onChange={(v) =>
                      atualizarTreino(
                        index,
                        "alvo",
                        v
                      )
                    }
                  />

                  <InputTreino
                    value={
                      treino.pontuacao
                    }
                    placeholder="Pontuação"
                    onChange={(v) =>
                      atualizarTreino(
                        index,
                        "pontuacao",
                        v
                      )
                    }
                  />
                </div>
              )
            )}
          </div>
        </section>

        {/* =================================================
            OBSERVAÇÕES
        ================================================== */}

        <section
          className="
            mt-3
            border
            border-black/10
            bg-white
            p-5
            md:p-7
          "
        >
          <TituloSecao
            numero="04"
            titulo="Observações"
          />

          <textarea
            value={
              dados.observacoes
            }
            onChange={(event) =>
              atualizarCampo(
                "observacoes",
                event.target.value
              )
            }
            rows={3}
            placeholder="Observações sobre o aluno..."
            className="
              mt-3
              h-[80px]
              w-full
              resize-none
              border
              border-black/10
              bg-[#f7f5f0]
              p-3
              text-xs
              text-[#181818]
              outline-none
              transition
              placeholder:text-zinc-400
              focus:border-[#a47d35]
            "
          />
        </section>

        {/* =================================================
            STATUS
        ================================================== */}

        {mensagem && (
          <div
            className="
              mt-4
              border-l-2
              border-[#a47d35]
              bg-white
              px-4
              py-3
              text-xs
              text-zinc-600
            "
          >
            {mensagem}
          </div>
        )}

        {/* =================================================
            PRIVACIDADE
        ================================================== */}

        <div className="mt-5">
          <p className="max-w-2xl text-[10px] leading-5 text-zinc-500">
            Os dados preenchidos nesta página são utilizados
            apenas para gerar a ficha de cadastro. O PDF é
            criado diretamente no seu dispositivo.
          </p>
        </div>

        {/* =================================================
            BOTÕES
        ================================================== */}

        <div
          className="
            mt-7
            flex
            flex-col
            justify-end
            gap-3
            sm:flex-row
          "
        >
          <Link
            href="/"
            className="
              border
              border-black/20
              px-7
              py-4
              text-center
              text-[10px]
              font-black
              uppercase
              tracking-[0.2em]
              transition
              hover:border-black
            "
          >
            Cancelar
          </Link>

          <button
            type="button"
            disabled={gerando}
            onClick={
              baixarPDF
            }
            className="
              border
              border-[#24231f]
              px-7
              py-4
              text-[10px]
              font-black
              uppercase
              tracking-[0.2em]
              transition
              hover:bg-[#24231f]
              hover:text-white
              disabled:cursor-not-allowed
              disabled:opacity-50
            "
          >
            Baixar PDF
          </button>

          <button
            type="submit"
            disabled={gerando}
            className="
              bg-[#24231f]
              px-7
              py-4
              text-[10px]
              font-black
              uppercase
              tracking-[0.2em]
              text-white
              transition
              hover:bg-[#a47d35]
              disabled:cursor-not-allowed
              disabled:opacity-50
            "
          >
            {gerando
              ? "Gerando ficha..."
              : "Enviar ficha para a Centauro"}
          </button>
        </div>
      </form>
    </main>
  );
}

/* =========================================================
   TÍTULO
========================================================= */

function TituloSecao({
  numero,
  titulo,
  escuro = false,
}: {
  numero: string;
  titulo: string;
  escuro?: boolean;
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-[8px] font-black text-[#c09a4b]">
        {numero}
      </span>

      <span className="h-px w-5 bg-[#c09a4b]/70" />

      <h3
        className={`
          text-[9px]
          font-black
          uppercase
          tracking-[0.2em]
          ${
            escuro
              ? "text-white"
              : "text-[#181818]"
          }
        `}
      >
        {titulo}
      </h3>
    </div>
  );
}

/* =========================================================
   CAMPO
========================================================= */

function Campo({
  label,
  value,
  onChange,
  type = "text",
  className = "",
  required = false,
}: {
  label: string;
  value: string;
  onChange: (
    valor: string
  ) => void;
  type?: string;
  className?: string;
  required?: boolean;
}) {
  return (
    <label className={className}>
      <span
        className="
          block
          text-[8px]
          font-black
          uppercase
          tracking-[0.16em]
          text-zinc-500
        "
      >
        {label}
      </span>

      <input
        type={type}
        value={value}
        required={required}
        onChange={(event) =>
          onChange(
            event.target.value
          )
        }
        className="
          mt-1
          w-full
          border-b
          border-black/20
          bg-transparent
          px-1
          py-2
          text-xs
          text-[#181818]
          outline-none
          transition
          focus:border-[#a47d35]
        "
        style={{
          colorScheme: "light",
        }}
      />
    </label>
  );
}

/* =========================================================
   TREINO
========================================================= */

function InputTreino({
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  value: string;
  onChange: (
    valor: string
  ) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <input
      type={type}
      value={value}
      onChange={(event) =>
        onChange(
          event.target.value
        )
      }
      placeholder={
        placeholder
      }
      className="
        min-w-0
        border
        border-white/10
        bg-white/[0.04]
        px-2
        py-[6px]
        text-[9px]
        text-white
        outline-none
        transition
        placeholder:text-zinc-500
        focus:border-[#c09a4b]
      "
      style={{
        colorScheme: "dark",
      }}
    />
  );
}