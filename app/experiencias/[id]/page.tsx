'use client';
import React, { useState, useEffect } from 'react';

// 1. SIMULAÇÃO DO BANCO DE DADOS
const bancoDeDadosSimulado: Record<string, any> = {
  "abelhamondury": {
    nome: "MONDURY BEE (SABERES LOCAIS) | ROTEIRO JACEGUAVA",
    descricao: "Café da Manhã Rural, Vivência com Abelhas Nativas e Degustação de Mel Orgânico. Uma experiência autêntica de saberes locais.",
    preco: "R$ 350,00",
    imagemCapa: "/mondury-galeria (6).jpg",
    imagemDetalhe: "/mondury-galeria3.jpg",
    galeria: [1, 2, 3, 4, 5],
    prefixoGaleria: "/mondury-galeria"
  },
  "selva-sp": {
    nome: "TRILHA SELVA SP | ECOTURISMO ADRENALINA",
    descricao: "Caminhada ecológica em mata fechada, banho de cachoeira e observação de fauna silvestre no coração de São Paulo.",
    preco: "R$ 280,00",
    imagemCapa: "/selva-capa.jpg",
    imagemDetalhe: "/selva-detalhe.jpg",
    galeria: [1, 2, 3],
    prefixoGaleria: "/selva-galeria"
  }
};

interface PageProps {
  params: {
    id: string;
  };
}

export default function Page({ params }: PageProps) {
  const [mounted, setMounted] = useState(false);
  const [diaSelecionado, setDiaSelecionado] = useState<number | null>(null);
  
  // Captura o ID da URL de forma segura e busca no banco
  const idDaExperiencia = params?.id;
  const dados = bancoDeDadosSimulado[idDaExperiencia];

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  // Se o cliente digitar uma rota que não existe no banco (Erro 404 customizado)
  if (!dados) {
    return (
      <div style={{ textAlign: 'center', padding: '100px 20px', fontFamily: 'serif' }}>
        <h2>Experiência não encontrada</h2>
        <p>O roteiro solicitado não existe ou foi desativado.</p>
        <button onClick={() => window.location.href = '/'} style={{ backgroundColor: '#3E5641', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '50px', cursor: 'pointer' }}>Voltar au Início</button>
      </div>
    );
  }

  const irParaCheckout = () => {
    if (!diaSelecionado) return alert("Por favor, selecione um dia no calendário.");
    const diaStr = String(diaSelecionado).padStart(2, '0');
    const dataFormatada = `2026-04-${diaStr}`;
    window.location.href = `/checkout?exp=${encodeURIComponent(dados.nome)}&date=${dataFormatada}`;
  };

  return (
    <div style={{ backgroundColor: '#F7F6F2', minHeight: '100vh', fontFamily: 'serif', color: '#2D3A3A' }}>
      
      {/* CABEÇALHO RESPONSIVO */}
      <header style={{ backgroundColor: 'white', padding: '15px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #E5E2DA', flexWrap: 'wrap', gap: '10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }} onClick={() => window.location.href = '/'}>
          <img src="/logo1.png" alt="Logo" style={{ height: '60px', marginRight: '15px' }} />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <button onClick={() => window.open('https://wa.me/5511911488324')} style={{ backgroundColor: '#BC6C25', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '20px', fontSize: '13px', fontWeight: 'bold', cursor: 'pointer' }}>
            WHATSAPP
          </button>
        </div>
      </header>

      {/* ÁREA PRINCIPAL RESPONSIVA */}
      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '30px 15px' }}>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
          
          {/* Capa Principal */}
          <div style={{ width: '100%', borderRadius: '20px', overflow: 'hidden', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}>
            <img src={dados.imagemCapa} style={{ width: '100%', height: 'auto', maxHeight: '500px', objectFit: 'cover' }} alt="Capa" />
          </div>

          {/* Conteúdo Lateral e Calendário em Flexbox Responsivo */}
          <div style={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap', gap: '30px' }}>
            
            {/* Informações da Experiência */}
            <div style={{ flex: '1 1 450px' }}>
              <h2 style={{ fontSize: '32px', color: '#3E5641', marginBottom: '15px', fontWeight: 'normal', lineHeight: '1.2' }}>{dados.nome}</h2>
              <p style={{ fontSize: '16px', marginBottom: '20px', color: '#444', lineHeight: '1.5' }}>{dados.descricao}</p>
              
              <div style={{ display: 'flex', gap: '15px', alignItems: 'center', marginTop: '20px' }}>
                <img src={dados.imagemDetalhe} style={{ width: '120px', height: '150px', objectFit: 'cover', borderRadius: '15px' }} alt="Detalhe" />
                <ul style={{ fontSize: '13px', listStyle: 'none', padding: 0, color: '#3E5641', fontWeight: 'bold', lineHeight: '1.8' }}>
                  <li>✓ Incluso: Visita Guiada e Degustação</li>
                  <li>✓ Duração aproximada: 5h</li>
                  <li>✓ Antecedência Mínima: 48h</li>
                </ul>
              </div>
            </div>

            {/* Calendário Box */}
            <div style={{ flex: '1 1 350px', backgroundColor: 'white', padding: '25px', borderRadius: '20px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)', border: '1px solid #EEE' }}>
              <h3 style={{ textAlign: 'center', fontSize: '12px', letterSpacing: '2px', color: '#3E5641', marginBottom: '15px' }}>CALENDÁRIO 2026</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '6px', textAlign: 'center' }}>
                {['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map(d => <span key={d} style={{ fontSize: '10px', color: '#CCC', fontWeight: 'bold' }}>{d}</span>)}
                {Array.from({ length: 30 }, (_, i) => i + 1).map(dia => (
                  <div key={dia} onClick={() => setDiaSelecionado(dia)} style={{ 
                      fontSize: '11px', padding: '8px 0', cursor: 'pointer', borderRadius: '6px',
                      backgroundColor: diaSelecionado === dia ? '#3E5641' : 'transparent',
                      color: diaSelecionado === dia ? 'white' : '#666',
                      fontWeight: diaSelecionado === dia ? 'bold' : 'normal'
                  }}>{dia}</div>
                ))}
              </div>
              <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
                  <span style={{ fontSize: '16px', fontWeight: 'bold', color: '#2D3A3A' }}>{dados.preco}</span>
                  <button onClick={irParaCheckout} style={{ backgroundColor: '#3E5641', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '8px', fontSize: '14px', fontWeight: 'bold', cursor: 'pointer' }}>
                    RESERVAR
                  </button>
              </div>
            </div>

          </div>
        </div>

        {/* GALERIA DINÂMICA */}
        <section style={{ marginTop: '50px' }}>
          <h3 style={{ fontSize: '20px', color: '#3E5641', marginBottom: '20px', textAlign: 'center' }}>GALERIA DA EXPERIÊNCIA</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '12px' }}>
            {dados.galeria.map((i: number) => (
              <div key={i} style={{ borderRadius: '15px', overflow: 'hidden', height: '140px', boxShadow: '0 5px 15px rgba(0,0,0,0.05)' }}>
                <img src={`${dados.prefixoGaleria}${i}.jpg`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="Galeria" />
              </div>
            ))}
          </div>
        </section>

      </main>
    </div>
  );
}