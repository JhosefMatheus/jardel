"use client";
import { useState } from "react";
import Image from "next/image";

export default function Home() {
  const [showMessage, setShowMessage] = useState<boolean>(false);

  function toggleMessage(): void {
    setShowMessage(!showMessage);
  }

  return (
    <div className="font-sans flex flex-col items-center justify-center gap-2">
      <p>Aperta aí no botão para ver a mensagem escondida kkkkkkkkkkkk</p>
      <button
        onClick={toggleMessage}
        className="bg-gray-800 cursor-pointer p-2 rounded"
      >
        {showMessage ? "esconder" : "mostrar"}
      </button>
      {showMessage && (
        <div className="space-y-2">
          <p>
            Obrigado por ter me ouvido e sempre ter sido uma pessoa presente na
            minha vida.
          </p>
          <p>
            Não sei o que escrever aqui, só estou fazendo isso para agradecer
            porque não sei um jeito bom de agradecer e veio esse jeito pra ficar
            eternizado na internet.
          </p>
          <p>Nunca mais esse site vai sair daqui.</p>
          <p>
            Queria colocar algumas fotos que a gente tem juntos, só que eu não
            tenho nenhuma então vai ser as que eu achei aqui.
          </p>
          <p>
            A última eu coloquei só p zuar mesmo kkkkkkkkkkkkkkkkkkkk mas a
            primeira é pra você ver que você é especial na vida de um monte de
            gente.
          </p>
          <div className="relative w-full h-[1000px]">
            <Image
              src="/j1.jpg"
              fill
              alt="tu e teus amigos aqui."
              style={{ objectFit: "cover" }}
            />
          </div>
          <div className="relative w-full h-[1000px]">
            <Image
              src="/j2.jpg"
              alt="aqui é a foto da zueira kkkkkkkkkkkk."
              fill
              style={{ objectFit: "cover" }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
