'use client';
import React, { useEffect, useState } from 'react';

export default function Eventos() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  if (!mounted) return null;

  return (
    <div style={{ backgroundColor: '#FDFCFB', minHeight: '100vh', fontFamily: 'serif', color: '#2D3A3A', margin: 0, padding: 0 }}>
      {/* HEADER */}
      <header style={{ backgroundColor: 'white', padding: '15px 50px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 2px 15px rgba(0,0,0,0.05)', position: 'sticky', top: 0, zIndex: 100 }}>
        <img src="/logo1.png" alt="Logo" style={{ height: '80px', width: 'auto' }} />
        <button onClick={() => window.open('https://wa.me/seunumeroaqui', '_blank')} style={{ backgroundColor: '#BC6C25', color: 'white', border: 'none', padding: '12px 25px', borderRadius: '50px', fontWeight: 'bold', cursor: 'pointer', fontFamily: 'sans-serif' }}>WhatsApp</button>
      </header>

      {/* HERO EVENTOS */}
      <section style={{ position: 'relative', height: '400px', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <img src="/Fundo site.jpg" style={{ position: 'absolute', width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.6)' }} alt="Eventos Território" />
        <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', color: 'white' }}>
          <h1 style={{ fontSize: '52px', margin: 0 }}>Eventos & Celebrações</h1>
          <p style={{ fontSize: '20px', fontStyle: 'italic', opacity: 0.9 }}>Transforme momentos em memórias inesquecíveis.</p>
        </div>
      </section>

      <main style={{ maxWidth: '1000px', margin: '0 auto', padding: '80px 20px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}>
          <div>
            <h2 style={{ color: '#3E5641', fontSize: '32px' }}>Curadoria para Momentos Únicos</h2>
            <p style={{ lineHeight: '1.8', color: '#555', fontSize: '18px' }}>
              Seja um treinamento corporativo ao ar livre, um aniversário íntimo ou um workshop de saberes ancestrais, cuidamos de toda a logística e curadoria de experiências para que você e seus convidados se conectem com o que realmente importa.
            </p>
            <ul style={{ padding: 0, listStyle: 'none', marginTop: '30px' }}>
              {['Workshops Corporativos', 'Catering com Gastronomia Local', 'Equipamentos e Infraestrutura', 'Atividades de Integração'].map((item) => (
                <li key={item} style={{ marginBottom: '15px', display: 'flex', alignItems: 'center', fontWeight: 'bold', color: '#3E5641' }}>
                  <span style={{ color: '#BC6C25', marginRight: '10px' }}>✓</span> {item}
                </li>
              ))}
            </ul>
          </div>

          <div style={{ backgroundColor: 'white', padding: '40px', borderRadius: '30px', boxShadow: '0 30px 60px rgba(0,0,0,0.1)', textAlign: 'center', border: '1px solid #eee' }}>
            <h3 style={{ marginBottom: '20px' }}>Solicitar Orçamento</h3>
            <p style={{ color: '#666', marginBottom: '30px' }}>Fale com nosso curador para desenhar um evento sob medida.</p>
            <button 
              onClick={() => window.open('https://wa.me/seunumeroaqui', '_blank')}
              style={{ width: '100%', backgroundColor: '#3E5641', color: 'white', border: 'none', padding: '20px', borderRadius: '15px', fontWeight: 'bold', cursor: 'pointer', fontSize: '16px' }}>
              CHAMAR NO WHATSAPP
            </button>
          </div>
        </div>
      </main>

      <footer style={{ backgroundColor: '#1B261D', color: 'white', padding: '40px', textAlign: 'center' }}>
        <button onClick={() => window.location.href = '/'} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', fontWeight: 'bold', textDecoration: 'underline' }}>
          VOLTAR PARA A HOME
        </button>
      </footer>
    </div>
  );
}