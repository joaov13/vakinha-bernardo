"use client";

import { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";

type VaultData = {
  arrecadado: number;
  meta: number;
  pix: string; // Pix como string
};

export default function AdminPage() {
  const [data, setData] = useState<VaultData | null>(null);
  const [form, setForm] = useState<VaultData>({ arrecadado: 0, meta: 0, pix: "" });

  useEffect(() => {
    fetch("/api/vault")
      .then(res => res.json())
      .then((res) => {
        setData(res);
        setForm(res); // preencher o form com valores atuais
      });
  }, []);

  if (!data) return <div className="container"><p>Carregando...</p></div>;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: name === "pix" ? value : Number(value) // Pix como string
    }));
  };

  const handleSave = async () => {
    try {
      const updated = { ...data, ...form };
      const res = await fetch("/api/vault", {
        method: "PATCH", // alterado para PATCH
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updated),
      });
      if (!res.ok) throw new Error("Falha ao salvar");
      setData(updated);
      toast.success("Valores atualizados com sucesso!");
    } catch (err) {
      toast.error("Erro ao salvar valores!");
    }
  };

  return (
    <div className="container">
      <Toaster position="top-center" reverseOrder={false} />

      <h1>Admin - Vakinha do Bernardo</h1>

      {/* Colunas Meta / Arrecadado */}
      <div className="row">
        <div className="column">
          <p className="bold">Meta</p>
          <p className="value-large">R$ {form.meta}</p>
        </div>
        <div className="column">
          <p className="bold">Arrecadado</p>
          <p className="value-large">R$ {form.arrecadado}</p>
        </div>
      </div>

      {/* Inputs */}
      <div className="card">
        <label htmlFor="meta">Editar Meta</label>
        <input
          type="number"
          name="meta"
          id="meta"
          value={form.meta}
          onChange={handleChange}
          placeholder="Meta"
        />
      </div>

      <div className="card">
        <label htmlFor="arrecadado">Editar Arrecadado</label>
        <input
          type="number"
          name="arrecadado"
          id="arrecadado"
          value={form.arrecadado}
          onChange={handleChange}
          placeholder="Arrecadado"
        />
      </div>

      <div className="card">
        <label htmlFor="pix">Editar Pix</label>
        <input
          type="text" // Pix como texto
          name="pix"
          id="pix"
          value={form.pix}
          onChange={handleChange}
          placeholder="Pix"
        />
      </div>

      <button onClick={handleSave}>Salvar</button>
    </div>
  );
}
