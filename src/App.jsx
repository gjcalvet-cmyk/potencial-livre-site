import logo from "./assets/logosite.png";

export default function PotencialLivreSite() {
  const colors = {
    bg: "#e3eacf",
    rust: "#a53010",
    olive: "#728653",
    lime: "#92aa4c",
    teal: "#6aac91",
    ink: "#243021",
    soft: "rgba(255,255,255,0.58)",
    line: "rgba(114,134,83,0.18)",
  };

  const services = [
    {
      title: "Recrutamento inclusivo",
      text: "Mapeamento, triagem e conexão entre empresas e talentos PcD com foco em aderência técnica, humana e cultural.",
    },
    {
      title: "Consultoria estratégica",
      text: "Estruturação de processos, cultura e posicionamento para inclusão corporativa com aplicação prática.",
    },
    {
      title: "Desenvolvimento de carreira",
      text: "Acompanhamento de trajetória profissional com fortalecimento de autonomia, clareza e evolução contínua.",
    },
    {
      title: "Impacto social aplicável",
      text: "Uma operação que gera oportunidade, produtividade, valor humano e estabilidade para famílias.",
    },
  ];

  const pillars = [
    "Desenvolvimento humano",
    "Crescimento do cliente",
    "Produtividade com inclusão",
    "Geração de renda para famílias",
    "Impacto social positivo",
  ];

  const stats = [
    { value: "Humano", label: "Centro da abordagem" },
    { value: "Estratégico", label: "Modelo de atuação" },
    { value: "Aplicável", label: "Foco em resultado" },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        background: `linear-gradient(180deg, ${colors.bg} 0%, #f4f6ea 100%)`,
        color: colors.ink,
        fontFamily:
          'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      }}
    >
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 20,
          backdropFilter: "blur(14px)",
          background: "rgba(227,234,207,0.78)",
          borderBottom: `1px solid ${colors.line}`,
        }}
      >
        <div
          style={{
            width: "100%",
            padding: "18px 48px",
            boxSizing: "border-box",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 20,
            flexWrap: "wrap",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                width: 58,
                height: 58,
                borderRadius: 20,
                background: `linear-gradient(135deg, ${colors.teal}, ${colors.lime})`,
                boxShadow: "0 12px 30px rgba(106,172,145,0.26)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "white",
                fontWeight: 800,
                fontSize: 22,
                letterSpacing: "0.06em",
                flexShrink: 0,
              }}
            >
              PL
            </div>

            <div>
              <div style={{ fontSize: 20, fontWeight: 700 }}>
                Potencial Livre
              </div>
              <div
                style={{
                  fontSize: 12,
                  opacity: 0.7,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                }}
              >
                Consultoria em carreira e desenvolvimento de PcD
              </div>
            </div>
          </div>

          <nav
            style={{
              display: "flex",
              gap: 28,
              fontSize: 14,
              fontWeight: 600,
              flexWrap: "wrap",
            }}
          >
            <a
              href="#servicos"
              style={{ color: colors.ink, textDecoration: "none" }}
            >
              Serviços
            </a>
            <a
              href="#sobre"
              style={{ color: colors.ink, textDecoration: "none" }}
            >
              Sobre
            </a>
            <a
              href="#impacto"
              style={{ color: colors.ink, textDecoration: "none" }}
            >
              Impacto
            </a>
            <a
              href="#contato"
              style={{ color: colors.ink, textDecoration: "none" }}
            >
              Contato
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section
          style={{
            position: "relative",
            overflow: "hidden",
            padding: "84px 0 72px",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                position: "absolute",
                width: 320,
                height: 320,
                borderRadius: 999,
                background: colors.teal,
                filter: "blur(90px)",
                opacity: 0.18,
                top: 30,
                left: -90,
              }}
            />
            <div
              style={{
                position: "absolute",
                width: 320,
                height: 320,
                borderRadius: 999,
                background: colors.rust,
                filter: "blur(90px)",
                opacity: 0.14,
                top: 0,
                right: -70,
              }}
            />
          </div>

          <div
            style={{
              width: "100%",
              padding: "0 48px",
              boxSizing: "border-box",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))",
              alignItems: "start",
              gap: 44,
              position: "relative",
            }}
          >
            <div>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "10px 16px",
                  borderRadius: 999,
                  background: "rgba(255,255,255,0.42)",
                  border: `1px solid ${colors.line}`,
                  fontSize: 12,
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.14em",
                }}
              >
                Inclusão com posicionamento premium
              </div>

              <h1
                style={{
                  fontSize: "clamp(36px, 5.5vw, 58px)",
                  lineHeight: 1.05,
                  margin: "20px 0 18px",
                  letterSpacing: "-0.04em",
                  color: "#243021",
                  maxWidth: 760,
                }}
              >
                Potencial humano,
                <br />
                estratégia real,
                <br />
                impacto estrutural.
              </h1>

              <p
                style={{
                  maxWidth: 760,
                  fontSize: 18,
                  lineHeight: 1.75,
                  opacity: 0.82,
                  margin: 0,
                }}
              >
                A Potencial Livre conecta empresas, profissionais PcD e famílias
                por meio de uma consultoria que transforma inclusão em
                estrutura, oportunidade e valor. Não é marketing social
                disfarçado. É construção séria de presença, processo e
                resultado.
              </p>

              <div
                style={{
                  display: "flex",
                  gap: 16,
                  flexWrap: "wrap",
                  marginTop: 34,
                }}
              >
                <a
                  href="#contato"
                  style={{
                    background: colors.rust,
                    color: "white",
                    textDecoration: "none",
                    padding: "14px 24px",
                    borderRadius: 16,
                    fontWeight: 700,
                    boxShadow: "0 18px 40px rgba(165,48,16,0.22)",
                  }}
                >
                  Falar com a consultoria
                </a>
                <a
                  href="#servicos"
                  style={{
                    color: colors.olive,
                    textDecoration: "none",
                    padding: "14px 24px",
                    borderRadius: 16,
                    fontWeight: 700,
                    border: `1px solid ${colors.olive}`,
                    background: "rgba(255,255,255,0.45)",
                  }}
                >
                  Ver soluções
                </a>
              </div>

              <div
                style={{
                  marginTop: 34,
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
                  gap: 16,
                  maxWidth: 760,
                }}
              >
                {stats.map((item) => (
                  <div
                    key={item.label}
                    style={{
                      padding: 20,
                      borderRadius: 22,
                      border: `1px solid ${colors.line}`,
                      background: colors.soft,
                      boxShadow: "0 20px 40px rgba(36,48,33,0.04)",
                    }}
                  >
                    <div
                      style={{
                        fontSize: 24,
                        fontWeight: 800,
                        letterSpacing: "-0.04em",
                      }}
                    >
                      {item.value}
                    </div>
                    <div style={{ marginTop: 6, fontSize: 14, opacity: 0.72 }}>
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div
                
              >
                <div
               
                >
                  <img
                    src={logo}
                    alt="Potencial Livre"
                    style={{
                      width: "96%",
                      maxWidth: 960,
                      height: "auto",
                      objectFit: "contain",
                      display: "block",
                      filter: "drop-shadow(0 30px 40px rgba(36,48,33,0.12))",
                      borderRadius: 8,
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="servicos"
          style={{
            width: "100%",
            padding: "20px 48px 80px",
            boxSizing: "border-box",
          }}
        >
          <div style={{ maxWidth: 760 }}>
            <div
              style={{
                color: colors.rust,
                fontSize: 13,
                fontWeight: 800,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
              }}
            >
              Serviços
            </div>
            <h2
              style={{
                fontSize: "clamp(30px, 4vw, 52px)",
                lineHeight: 1.08,
                letterSpacing: "-0.04em",
                margin: "14px 0 0",
                color: "#243021",
              }}
            >
              Soluções desenhadas para inclusão com nível institucional.
            </h2>
          </div>

          <div
            style={{
              marginTop: 32,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: 22,
            }}
          >
            {services.map((item, index) => (
              <div
                key={item.title}
                style={{
                  borderRadius: 28,
                  border: `1px solid ${colors.line}`,
                  background: colors.soft,
                  padding: 28,
                  boxShadow: "0 25px 55px rgba(36,48,33,0.05)",
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 16,
                    background: [
                      `linear-gradient(135deg, ${colors.lime}, ${colors.olive})`,
                      `linear-gradient(135deg, ${colors.teal}, ${colors.olive})`,
                      `linear-gradient(135deg, ${colors.bg}, ${colors.lime})`,
                      `linear-gradient(135deg, ${colors.rust}, #d46942)`,
                    ][index],
                    boxShadow: "0 14px 30px rgba(36,48,33,0.08)",
                  }}
                />
                <h3 style={{ margin: "18px 0 10px", fontSize: 20 }}>
                  {item.title}
                </h3>
                <p style={{ margin: 0, lineHeight: 1.7, opacity: 0.76 }}>
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section
          id="sobre"
          style={{
            width: "100%",
            padding: "0 48px 80px",
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: 24,
            }}
          >
            <div
              style={{
                borderRadius: 30,
                border: `1px solid ${colors.line}`,
                background: colors.soft,
                padding: 34,
                boxShadow: "0 25px 55px rgba(36,48,33,0.05)",
              }}
            >
              <div
                style={{
                  color: colors.rust,
                  fontSize: 13,
                  fontWeight: 800,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                }}
              >
                Sobre a marca
              </div>
              <h2
                style={{
                  fontSize: "clamp(30px, 4vw, 48px)",
                  lineHeight: 1.08,
                  letterSpacing: "-0.04em",
                  margin: "14px 0 0",
                  color: "#243021",
                }}
              >
                Inclusão tratada como potência, método e presença.
              </h2>
              <p
                style={{
                  marginTop: 20,
                  lineHeight: 1.82,
                  opacity: 0.8,
                  fontSize: 17,
                }}
              >
                A Potencial Livre nasce para apoiar empresas em decisões mais
                maduras de inclusão e, ao mesmo tempo, fortalecer trajetórias
                profissionais PcD com autonomia, desenvolvimento e
                posicionamento. O objetivo não é parecer inclusivo. É ser
                estruturalmente melhor.
              </p>
            </div>

            <div style={{ display: "grid", gap: 16 }}>
              {pillars.map((pillar, index) => (
                <div
                  key={pillar}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 16,
                    borderRadius: 24,
                    border: `1px solid ${colors.line}`,
                    background: colors.soft,
                    padding: "18px 22px",
                    boxShadow: "0 18px 35px rgba(36,48,33,0.04)",
                  }}
                >
                  <div
                    style={{
                      width: 42,
                      height: 42,
                      borderRadius: 14,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 800,
                      color: "white",
                      background: [
                        colors.olive,
                        colors.lime,
                        colors.teal,
                        colors.rust,
                        colors.olive,
                      ][index],
                    }}
                  >
                    0{index + 1}
                  </div>
                  <div style={{ fontWeight: 700 }}>{pillar}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="impacto"
          style={{
            width: "100%",
            padding: "0 48px 84px",
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              borderRadius: 34,
              border: `1px solid ${colors.line}`,
              padding: 34,
              background: "transparent",
            
              boxShadow: "0 35px 80px rgba(36,48,33,0.07)",
            }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                gap: 24,
                alignItems: "center",
              }}
            >
              <div>
                <div
                  style={{
                    color: colors.rust,
                    fontSize: 13,
                    fontWeight: 800,
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                  }}
                >
                  Impacto
                </div>
                <h2
                  style={{
                    fontSize: "clamp(30px, 4vw, 48px)",
                    lineHeight: 1.08,
                    letterSpacing: "-0.04em",
                    margin: "14px 0 0",
                    color: "#243021",
                  }}
                >
                  Um ciclo que gera valor para todos os lados certos.
                </h2>
                <p
                  style={{
                    marginTop: 20,
                    lineHeight: 1.82,
                    opacity: 0.8,
                    fontSize: 17,
                  }}
                >
                  Quando a empresa contrata melhor, o profissional cresce com
                  mais segurança. Quando a pessoa cresce, a família ganha
                  estabilidade. E quando o processo é bem desenhado, a inclusão
                  deixa de ser discurso e passa a operar como estrutura.
                </p>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
                  gap: 16,
                }}
              >
                {[
                  { label: "Consultoria", color: colors.teal },
                  { label: "Empresa", color: colors.olive },
                  { label: "PcD", color: colors.lime },
                  { label: "Família", color: colors.rust },
                ].map((item) => (
                  <div
                    key={item.label}
                    style={{
                      background: item.color,
                      color: "white",
                      borderRadius: 24,
                      padding: 24,
                      minHeight: 128,
                      boxShadow: "0 20px 40px rgba(36,48,33,0.10)",
                    }}
                  >
                    <div
                      style={{
                        fontSize: 12,
                        textTransform: "uppercase",
                        letterSpacing: "0.18em",
                        opacity: 0.72,
                      }}
                    >
                      Eixo
                    </div>
                    <div
                      style={{
                        marginTop: 16,
                        fontSize: 28,
                        fontWeight: 800,
                        letterSpacing: "-0.04em",
                      }}
                    >
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          id="contato"
          style={{
            width: "100%",
            padding: "0 48px 90px",
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              borderRadius: 34,
              border: `1px solid ${colors.line}`,
              background: colors.soft,
              padding: 34,
              boxShadow: "0 35px 80px rgba(36,48,33,0.07)",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: 26,
            }}
          >
            <div>
              <div
                style={{
                  color: colors.rust,
                  fontSize: 13,
                  fontWeight: 800,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                }}
              >
                Contato
              </div>
              <h2
                style={{
                  fontSize: "clamp(30px, 4vw, 48px)",
                  lineHeight: 1.08,
                  letterSpacing: "-0.04em",
                  margin: "14px 0 0",
                  color: "#243021",
                }}
              >
                Uma presença premium também precisa de entrada clara.
              </h2>
              <p
                style={{
                  marginTop: 20,
                  lineHeight: 1.82,
                  opacity: 0.8,
                  fontSize: 17,
                  maxWidth: 560,
                }}
              >
                Esse bloco já está pronto para receber WhatsApp, e-mail
                institucional, formulário, agenda comercial, LinkedIn da marca
                e CTA de captação. Estrutura boa vende melhor.
              </p>
            </div>

            <div
              style={{
                borderRadius: 28,
                border: `1px solid ${colors.line}`,
                background: "transparent",
                padding: 24,
              }}
            >
              {[
                "WhatsApp comercial",
                "E-mail institucional",
                "LinkedIn da marca",
                "Formulário de contato",
              ].map((item) => (
                <div key={item} style={{ marginBottom: 16 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 8 }}>
                    {item}
                  </div>
                  <div
                    style={{
                      borderRadius: 16,
                      border: `1px solid ${colors.line}`,
                      background: "transparent",
                      padding: "14px 16px",
                      opacity: 0.6,
                    }}
                  >
                    Preencher
                  </div>
                </div>
              ))}

              <button
                style={{
                  width: "100%",
                  marginTop: 10,
                  border: 0,
                  borderRadius: 16,
                  padding: "15px 18px",
                  background: colors.rust,
                  color: "white",
                  fontWeight: 800,
                  fontSize: 15,
                  cursor: "pointer",
                  boxShadow: "0 18px 40px rgba(165,48,16,0.22)",
                }}
              >
                Enviar contato
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer style={{ borderTop: `1px solid ${colors.line}`, padding: "24px 0" }}>
        <div
          style={{
            width: "100%",
            padding: "0 48px",
            boxSizing: "border-box",
            display: "flex",
            justifyContent: "space-between",
            gap: 16,
            flexWrap: "wrap",
            fontSize: 14,
            opacity: 0.72,
          }}
        >
          <div>© 2026 Potencial Livre. Inclusão com estratégia.</div>
          <div>Marca, presença e posicionamento institucional em construção.</div>
        </div>
      </footer>
    </div>
  );
}