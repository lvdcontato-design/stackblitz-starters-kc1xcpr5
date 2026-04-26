'use client';
import React, { useState, useEffect } from 'react';

export default function VivantSP() {
  const [mounted, setMounted] = useState(false);
  const [diaSelecionado, setDiaSelecionado] = useState<number | null>(null);
  const nomeExp = "VIVANT SP | EXPERIÊNCIA NÁUTICA EXCLUSIVA";
  const whatsappLink = "https://wa.me/5511911488324";

  useEffect(() => { setMounted(true); }, []);
  if (!mounted) return null;

  const irParaCheckout = () => {
    if (!diaSelecionado) return alert("Por favor, selecione um dia no calendário.");
    
    // Convertendo para String de forma segura para o TypeScript
    const diaStr = String(diaSelecionado).padStart(2, '0');
    const dataFormatada = `2026-04-${diaStr}`;
    
    window.location.href = `/checkout?exp=${encodeURIComponent(nomeExp)}&date=${dataFormatada}`;
  };
  return (
    <div style={{ backgroundColor: '#F7F6F2', minHeight: '100vh', fontFamily: 'serif', color: '#2D3A3A' }}>
      
      {/* 1. CABEÇALHO PADRONIZADO (LOGO 80PX / MENU 13PX) */}
      <header style={{ backgroundColor: 'white', padding: '15px 60px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #E5E2DA' }}>
        <div style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }} onClick={() => window.location.href = '/'}>
          <img src="/logo1.png" alt="Logo" style={{ height: '80px', marginRight: '15px' }} />
        </div>
        <nav style={{ display: 'flex', gap: '30px', fontSize: '13px', fontWeight: 'bold', color: '#3E5641', textTransform: 'uppercase', letterSpacing: '1px' }}>
          <span>Experiências Privativas</span>
          <span>Eventos com Data</span>
          <span>Hospedagem</span>
          <span>Sobre o Polo</span>
        </nav>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
              <button style={{ backgroundColor: '#BC6C25', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '20px', fontSize: '14px', fontWeight: 'bold', cursor: 'pointer' }}>WHATSAPP</button>
            </a>
            <span style={{ fontSize: '14px' }}>🛒<small>0</small></span>
            <span style={{ fontSize: '14px', fontWeight: 'bold' }}>LOGIN</span>
        </div>
      </header>

      {/* 2. ÁREA PRINCIPAL */}
      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '50px 20px' }}>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', alignItems: 'start' }}>
          
          {/* Coluna Esquerda: Imagem de Capa */}
          <div style={{ position: 'relative' }}>
            <div style={{ borderRadius: '20px', overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}>
              <img src="/vivant1.jpg" style={{ width: '100%', height: '600px', objectFit: 'cover' }} alt="Vivant Capa" />
            </div>
          </div>

          {/* Coluna Direita: Título, Descrição e Calendário */}
          <div>
            <h2 style={{ fontSize: '42px', lineHeight: '1.1', color: '#3E5641', marginBottom: '20px', fontWeight: 'normal' }}>{nomeExp}</h2>
            <p style={{ fontSize: '18px', marginBottom: '30px', color: '#444' }}>
              Navegação premium na Represa Billings. Desfrute de um pôr do sol inesquecível com serviço de bordo exclusivo e conforto absoluto.
            </p>

            <div style={{ display: 'flex', gap: '20px', alignItems: 'start' }}>
              <img src="/vivant1.jpg" style={{ width: '180px', height: '220px', objectFit: 'cover', borderRadius: '15px' }} alt="Detalhe Vivant" />
              
              {/* Calendário Premium */}
              <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '20px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)', flex: 1, border: '1px solid #EEE' }}>
                <h3 style={{ textAlign: 'center', fontSize: '13px', letterSpacing: '2px', color: '#3E5641', marginBottom: '20px' }}>CALENDÁRIO 2026</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '8px', textAlign: 'center' }}>
                  {['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map(d => <span key={d} style={{ fontSize: '9px', color: '#CCC' }}>{d}</span>)}
                  {Array.from({ length: 30 }, (_, i) => i + 1).map(dia => (
                    <div key={dia} onClick={() => setDiaSelecionado(dia)} style={{ 
                        fontSize: '11px', padding: '8px 0', cursor: 'pointer', borderRadius: '6px',
                        backgroundColor: diaSelecionado === dia ? '#3E5641' : 'transparent',
                        color: diaSelecionado === dia ? 'white' : '#666'
                    }}>{dia}</div>
                  ))}
                </div>
                <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '14px', fontWeight: 'bold' }}>R$ 1.200,00</span>
                    <button onClick={irParaCheckout} style={{ backgroundColor: '#3E5641', color: 'white', border: 'none', padding: '12px 20px', borderRadius: '8px', fontSize: '15px', fontWeight: 'bold', cursor: 'pointer' }}>RESERVAR AGORA</button>
                </div>
              </div>
            </div>
            
            <ul style={{ marginTop: '30px', fontSize: '14px', listStyle: 'none', padding: 0, color: '#3E5641', fontWeight: 'bold' }}>
              <li>Inclui: Marinheiro, Combustível e Cooler com Gelo.</li>
              <li>Duração: Locação mínima de 2 horas.</li>
              <li>Capacidade: Até 8 pessoas.</li>
            </ul>
          </div>
        </div>

        {/* 3. GALERIA DA EXPERIÊNCIA (Adicionada para padronizar) */}
        <section style={{ marginTop: '80px' }}>
          <h3 style={{ fontSize: '24px', color: '#3E5641', marginBottom: '30px', textAlign: 'center' }}>GALERIA DA EXPERIÊNCIA</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '15px' }}>
            {[1,2,3,4,5].map(i => (
              <div key={i} style={{ borderRadius: '15px', overflow: 'hidden', height: '200px', boxShadow: '0 5px 15px rgba(0,0,0,0.1)' }}>
                <img src={`/vivant-galeria${i}.jpg`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="Galeria Vivant" />
              </div>
            ))}
          </div>
          {/* Indicador de Carrossel */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '20px' }}>
            {[1,2,3,4,5].map(i => <div key={i} style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: i === 1 ? '#3E5641' : '#CCC' }}></div>)}
          </div>
        </section>

      </main>
    </div>
  );
}