import React, { useEffect, useRef, useState } from "react";

// Coloque seu MP3 na pasta public e use:
const MUSIC_URL = "/FAIXA (1).mp3";

export default function App() {
  const [showLetter, setShowLetter] = useState(false);
  const [typedText, setTypedText] = useState("");
  const [showButtonSecret, setShowButtonSecret] = useState(false);
  const audioRef = useRef(null);

  const fullLetter = `
Juh,

Desde que a gente voltou a se falar, eu senti uma coisa boa voltando também.  
Uma calma, um carinho, uma luz. Como se a vida estivesse mostrando pra mim que algumas conexões simplesmente não passam… elas ficam.

Eu gosto de você de um jeito simples, bonito e sincero.  
Gosto da sua voz, das nossas conversas, das risadas bobas e dos momentos que parecem pequenos, mas deixam marca.  
Gosto da sua presença. Da sua energia. Do seu jeito verdadeiro.

Eu não tô aqui pra te pressionar, nem pra apressar nada.  
Eu tô aqui pra ser sincero: eu quero caminhar com você. Quero construir algo leve, bonito e real.  
E se seu coração também sente isso… então talvez seja hora de dar o próximo passo.

Juh…  
Deixa a gente viver essa história com calma, carinho e verdade?

Com afeto,  
Lucas.
`;

  // Música ao abrir
  useEffect(() => {
    if (audioRef.current) {
      const play = audioRef.current.play();
      if (play) play.catch(() => {});
    }
  }, []);

  // Efeito máquina de escrever
  useEffect(() => {
    if (!showLetter) return;

    let i = 0;
    setTypedText("");

    const interval = setInterval(() => {
      setTypedText(fullLetter.slice(0, i));
      i++;

      if (i > fullLetter.length) {
        clearInterval(interval);
        setTimeout(() => setShowButtonSecret(true), 1200);
      }
    }, 32); // velocidade perfeita (rápida, mas romântica)

    return () => clearInterval(interval);
  }, [showLetter]);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(180deg, #090016, #1a0033)",
        color: "white",
        fontFamily: "'Inter', sans-serif",
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* Música */}
      <audio ref={audioRef} src={MUSIC_URL} loop />

      {/* Brilhos suaves no fundo */}
      <BackgroundSparkles />

      {/* Conteúdo central */}
      <div
        style={{
          maxWidth: 800,
          margin: "0 auto",
          paddingTop: 140,
          textAlign: "center",
        }}
      >
        {!showLetter && (
          <>
            <h1 style={{ fontSize: 38, marginBottom: 20, opacity: 0.9 }}>
              Tenho algo pra te dizer…
            </h1>

            <button
              onClick={() => setShowLetter(true)}
              style={{
                padding: "14px 24px",
                borderRadius: 14,
                border: "none",
                fontSize: 18,
                fontWeight: 600,
                background: "linear-gradient(90deg,#ff99d9,#c7a4ff)",
                color: "#20001f",
                cursor: "pointer",
                boxShadow: "0 0 22px rgba(255,170,255,0.4)",
              }}
            >
              Ler carta
            </button>
          </>
        )}

        {/* Carta com efeito máquina de escrever */}
        {showLetter && (
          <div
            style={{
              marginTop: 30,
              padding: 26,
              background: "rgba(255,255,255,0.07)",
              borderRadius: 16,
              backdropFilter: "blur(4px)",
              textAlign: "left",
              whiteSpace: "pre-line",
              fontSize: 18,
              lineHeight: 1.65,
              boxShadow: "0 0 40px rgba(255,255,255,0.08)",
              animation: "fadeIn 1s ease-out",
            }}
          >
            {typedText}
          </div>
        )}

        {/* Botão secreto + frase especial */}
        {showButtonSecret && (
          <div style={{ marginTop: 40, animation: "fadeIn 1.6s" }}>
            <button
              onClick={() => triggerLightRain()}
              style={{
                padding: "14px 28px",
                borderRadius: 14,
                background: "linear-gradient(90deg,#ffd6ff,#e6b3ff)",
                border: "none",
                color: "#180018",
                fontWeight: 700,
                cursor: "pointer",
                fontSize: 18,
                boxShadow: "0 0 25px rgba(255,200,255,0.4)",
              }}
            >
              Clique aqui 💜
            </button>

            <div
              id="special-text"
              style={{
                marginTop: 28,
                fontSize: 28,
                opacity: 0,
                transition: "opacity 2s",
                fontStyle: "italic",
              }}
            >
              Você é meu melhor capítulo.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------
   CHUVA DE LUZ + BRILHOS SECRETOS
--------------------------------------------------------- */
function triggerLightRain() {
  const text = document.getElementById("special-text");
  if (text) text.style.opacity = 1;

  for (let i = 0; i < 60; i++) {
    const spark = document.createElement("div");
    spark.className = "light-spark";
    spark.style.left = Math.random() * 100 + "vw";
    spark.style.top = "-20px";
    spark.style.animationDuration = 2 + Math.random() * 2 + "s";
    document.body.appendChild(spark);

    setTimeout(() => spark.remove(), 5000);
  }
}

/* ---------------------------------------------------------
   FUNDO DE BRILHOS SUAVES
--------------------------------------------------------- */
function BackgroundSparkles() {
  return (
    <div>
      {[...Array(40)].map((_, i) => (
        <div
          key={i}
          className="sparkle"
          style={{
            position: "absolute",
            width: 3,
            height: 3,
            background: "white",
            opacity: 0.6,
            borderRadius: "50%",
            top: Math.random() * 100 + "vh",
            left: Math.random() * 100 + "vw",
            filter: "blur(1px)",
            animation: `blink ${3 + Math.random() * 3}s infinite`,
          }}
        />
      ))}
    </div>
  );
}
