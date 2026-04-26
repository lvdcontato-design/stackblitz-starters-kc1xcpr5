'use client';
import React, { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';

function ConfirmacaoContent() {
  const searchParams = useSearchParams();
  const expNome = searchParams.get('exp') || "Experiência Território Reserva";
  const expData = searchParams.get('date') || "Abril, 2026";

  return (
    <div style={{ backgroundColor: '#F7F6F2', minHeight: '100vh', color: '#2D3A3A', margin: 0, padding: 0, fontFamily: 'serif' }}>
      
<header style={{ 
  backgroundColor: 'white', 
  padding: '15px 60px', 
  display: 'flex', 
  justifyContent: 'space-between', 
  alignItems: 'center', 
  borderBottom: '1px solid #E5E2DA',
  position: 'sticky',
  top: 0,
  zIndex: 1000 
}}>
  {/* LOGO OFICIAL */}
  <div 
    style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }} 
    onClick={() => window.location.href = '/'}
  >
    <img 
      src="/logo1.png" 
      alt="Território Reserva SP" 
      style={{ height: '70px', width: 'auto' }} 
    />
  </div>

  {/* NAVEGAÇÃO ESTRATÉGICA */}
  <nav style={{ 
    display: 'flex', 
    gap: '25px', 
    fontSize: '12px', 
    fontWeight: '600', 
    color: '#3E5641', 
    textTransform: 'uppercase', 
    letterSpacing: '1px' 
  }}>
    <span style={{ cursor: 'pointer' }} onClick={() => window.location.href = '/#experiencias'}>Experiências Privativas</span>
    <span style={{ cursor: 'pointer' }} onClick={() => window.location.href = '/#eventos'}>Eventos com Data</span>
    <span style={{ cursor: 'pointer' }}>Hospedagem</span>
    <span style={{ cursor: 'pointer' }}>Sobre o Polo</span>
  </nav>

  {/* AÇÕES DE USUÁRIO */}
  <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '5px', cursor: 'pointer' }}>
      <span style={{ fontSize: '18px' }}>🛒</span>
      <span style={{ fontSize: '12px', fontWeight: 'bold', backgroundColor: '#BC6C25', color: 'white', padding: '2px 6px', borderRadius: '50%' }}>0</span>
    </div>
    <div style={{ fontSize: '12px', fontWeight: 'bold', color: '#3E5641', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}>
      <span>👤</span> LOGIN
    </div>
  </div>
</header>

      <main style={{ maxWidth: '800px', margin: '0 auto', padding: '80px 20px', textAlign: 'center' }}>
        
        {/* ÍCONE DE SUCESSO */}
        <div style={{ marginBottom: '40px' }}>
          <div style={{ 
            width: '100px', 
            height: '100px', 
            backgroundColor: '#3E5641', 
            borderRadius: '50%', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            margin: '0 auto',
            boxShadow: '0 10px 30px rgba(62, 86, 65, 0.3)' 
          }}>
            <span style={{ color: 'white', fontSize: '50px' }}>✓</span>
          </div>
        </div>

        <h2 style={{ fontSize: '38px', color: '#3E5641', marginBottom: '10px' }}>Solicitação Enviada!</h2>
        <p style={{ fontSize: '18px', color: '#666', marginBottom: '50px' }}>Sua reserva está em fase de validação pela nossa curadoria.</p>

        {/* CARD DE RESUMO DO PEDIDO */}
        <div style={{ backgroundColor: 'white', padding: '40px', borderRadius: '24px', boxShadow: '0 20px 50px rgba(0,0,0,0.05)', textAlign: 'left', position: 'relative' }}>
          
          {/* MINI SELO DOURADO DE GARANTIA (CURADORIA ATIVA) */}
          <div style={{ position: 'absolute', top: '-20px', right: '30px', width: '80px', height: '80px', backgroundColor: '#BC6C25', borderRadius: '50%', border: '3px double white', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'white', textAlign: 'center', boxShadow: '0 5px 15px rgba(0,0,0,0.1)' }}>
            <span style={{ fontSize: '7px', fontWeight: 'bold' }}>CURADORIA</span>
            <span style={{ fontSize: '12px', fontWeight: 'bold' }}>ATIVA</span>
          </div>

          <h3 style={{ borderBottom: '1px solid #EEE', paddingBottom: '15px', marginBottom: '20px', fontSize: '14px', letterSpacing: '1px' }}>RESUMO DA RESERVA</h3>
          
          <div style={{ display: 'flex', gap: '20px', marginBottom: '30px' }}>
            <div style={{ width: '100px', height: '100px', borderRadius: '12px', backgroundColor: '#EEE', overflow: 'hidden' }}>
                <img src="/Fundo site.jpg" style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="Experiência" />
            </div>
            <div>
              <p style={{ margin: '0 0 5px 0', fontWeight: 'bold', fontSize: '18px', color: '#3E5641' }}>{expNome}</p>
              <p style={{ margin: 0, color: '#888', fontSize: '14px' }}>Data selecionada: {expData}</p>
              <p style={{ margin: '5px 0 0 0', fontWeight: 'bold', color: '#BC6C25' }}>Status: Concierge Aguardando</p>
            </div>
          </div>

          {/* O QUE ACONTECE AGORA - FRASE ATUALIZADA */}
          <div style={{ backgroundColor: '#F9F9F9', padding: '20px', borderRadius: '12px', fontSize: '14px', lineHeight: '1.6' }}>
            <p style={{ margin: 0 }}><strong>O que acontece agora?</strong></p>
            <p style={{ margin: '5px 0 0 0', color: '#666' }}>
              Nosso concierge entrará em contato via WhatsApp em algumas horas, o mais breve possível, para finalizar os detalhes de acesso e segurança.
            </p>
          </div>
        </div>

        <button 
          onClick={() => window.location.href = '/'}
          style={{ marginTop: '50px', background: 'none', border: '1px solid #3E5641', color: '#3E5641', padding: '15px 40px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', fontSize: '12px', letterSpacing: '2px' }}>
          VOLTAR PARA EXPLORAR
        </button>

      </main>

      <footer style={{ padding: '40px', textAlign: 'center', borderTop: '1px solid #E5E2DA', marginTop: '40px' }}>
        <p style={{ fontSize: '10px', letterSpacing: '3px', color: '#999' }}>© 2026 TERRITÓRIO RESERVA SP | OPERAÇÃO CONFIÁVEL</p>
      </footer>
    </div>
  );
}

export default function Confirmacao() {
  return (
    <Suspense fallback={<div>Carregando confirmação...</div>}>
      <ConfirmacaoContent />
    </Suspense>
  );
}