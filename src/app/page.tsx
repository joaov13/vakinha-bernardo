"use client";

import { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";

type VaultData = {
  arrecadado: number;
  meta: number;
  pix: string;
};

export default function HomePage() {
  const [data, setData] = useState<VaultData | null>(null);

  useEffect(() => {
    fetch("/api/vault")
      .then(res => res.json())
      .then(setData);
  }, []);

  if (!data) return <div className="container"><p>Carregando...</p></div>;

  const percentual = ((data.arrecadado / data.meta) * 100).toFixed(1);

  const handleCopyPix = () => {
    navigator.clipboard.writeText(data.pix);
    toast.success("Pix copiado!");
  };

  return (
    <div className="container">
      <Toaster position="top-center" reverseOrder={false} />

      {/* Título */}
      <h1>Vakinha do Bernardo</h1>

      {/* Texto Bernardo */}
{/* Texto Bernardo com fundo verde */}
<p className="bernardo-text">
  Bernardo precisa juntar dinheiro para competir!
</p>

{/* Colunas Meta / Arrecadado */}
<div className="row">
  <div className="column">
    <p className="bold">Meta</p>
    <p className="value-large">R$ {data.meta}</p>
  </div>
  <div className="column">
    <p className="bold">Arrecadado</p>
    <p className="value-large">R$ {data.arrecadado}</p>
  </div>
</div>

      {/* Barra de progresso e % */}
      <progress value={data.arrecadado} max={data.meta}></progress>
      <p>{percentual}%</p>

     {/* Pix */}
<div className="card">
  <p className="bold">Pix</p>
  <p>Você pode copiar o Pix e enviar o valor para ajudar.</p>
  <p className="pix-value">{data.pix}</p>
  <button onClick={handleCopyPix}>Copiar Pix</button>
</div>

      {/* QR Code */}
      <div className="card">
        <p className="bold">QR Code</p>
        <p>Você pode ler o QR Code com seu celular para pagar rapidamente.</p>
        <img src="/qr_code_be.png" alt="QR Code" />
      </div>

      {/* Instagram */}
      <p>Siga o Instagram para acompanhar melhor o progresso de Bernardo:</p>
      <a
        href="https://www.instagram.com/p/DOJxZuGAUNK/?igsh=MnlieDhpNGlnNTVh"
        target="_blank"
        className="instagram-btn"
      >
        Instagram
      </a>
    </div>
  );
}
