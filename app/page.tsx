'use client';

import React, { useEffect, useState } from 'react';

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const experiencias = [
    { n: 'Selva SP', t: 'AVENTURAS', p: 'R$ 250', img: '/DSC_0205.jpg', link: '/selva-sp' },
    { n: 'Vivant SP', t: 'NÁUTICA', p: 'R$ 600', img: '/vivant1.jpg', link: '/vivant-sp' },
    { n: 'Abelha Mondury', t: 'SABERES', p: 'R$ 350', img: '/mondury.jpg', link: '/abelha-mondury' },
    { n: 'Resort Rincão', t: 'ESTADIA', p: 'R$ 800', img: '/rincao resort.webp', link: '/resort-rincao' }
  ];

  return (
    <div style={{ backgroundColor: '#FDFCFB', minHeight: '100vh', fontFamily: 'serif', color: '#2D3A3A', margin: 0, padding: 0 }}>
      
      {/* HEADER COM LINKS PARA AS PÁGINAS QUE VOCÊ CRIOU */}
      <header style={{ backgroundColor: 'white', padding: '15px 50px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 2px 15px rgba(0,0,0,0.05)', position: 'sticky', top: 0, zIndex: 100 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '30px' }}>
          <img src="/logo1.png" alt="Logo" style={{ height: '70px', width: 'auto', cursor: 'pointer' }} onClick={() => window.location.href = '/'} />
          
          {/* MENU DE NAVEGAÇÃO QUE ESTAVA FALTANDO */}
          <nav style={{ display: 'flex', gap: '20px', fontFamily: 'sans-serif', fontSize: '12px', fontWeight: 'bold', color: '#3E5641' }}>
            <span style={{ cursor: 'pointer' }} onClick={() => window.location.href = '/eventos'}>EVENTOS</span>
            <span style={{ cursor: 'pointer' }} onClick={() => window.location.href = '/resort-rincao'}>ESTADIA</span>
            <span style={{ cursor: 'pointer' }} onClick={() => window.location.href = '/selva-sp'}>EXPERIÊNCIAS</span>
          </nav>
        </div>

        <button 
          onClick={() => window.open('https://wa.me/seunumeroaqui', '_blank')}
          style={{ backgroundColor: '#BC6C25', color: 'white', border: 'none', padding: '12px 25px', borderRadius: '50px', fontSize: '13px', fontWeight: 'bold', cursor: 'pointer', fontFamily: 'sans-serif' }}>
          WhatsApp
        </button>
      </header>

      {/* HERO SECTION */}
      <section style={{ position: 'relative', height: '550px', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <img src="/Fundo site.jpg" style={{ position: 'absolute', width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.7)', zIndex: 0 }} alt="Fundo" />
        <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', color: 'white' }}>
          <h1 style={{ fontSize: '62px', margin: 0, fontWeight: 'bold' }}>São Paulo como você nunca viu.</h1>
          <p style={{ fontSize: '26px', fontStyle: 'italic', marginTop: '15px' }}>O seu refúgio, é aqui.</p>
        </div>
      </section>

      {/* CURADORIA */}
      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '80px 20px' }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h3 style={{ color: '#3E5641', fontSize: '38px', marginBottom: '10px' }}>Seleção</h3>
          <div style={{ width: '70px', height: '3px', backgroundColor: '#BC6C25', margin: '0 auto' }}></div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '40px' }}>
          {experiencias.map((item) => (
            <div 
              key={item.n} 
              onClick={() => window.location.href = item.link}
              style={{ backgroundColor: 'white', borderRadius: '24px', overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.08)', cursor: 'pointer', transition: '0.3s' }}
              onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-10px)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <div style={{ height: '260px', position: 'relative' }}>
                <img src={item.img} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt={item.n} />
                <span style={{ position: 'absolute', top: '20px', right: '20px', backgroundColor: 'rgba(255,255,255,0.95)', padding: '6px 16px', borderRadius: '50px', fontSize: '11px', fontWeight: 'bold', color: '#3E5641', fontFamily: 'sans-serif' }}>{item.t}</span>
              </div>
              <div style={{ padding: '30px', textAlign: 'center' }}>
                <h4 style={{ color: '#3E5641', fontSize: '24px', margin: '0 0 10px 0' }}>{item.n}</h4>
                <p style={{ fontSize: '28px', fontWeight: 'bold', margin: '0 0 25px 0' }}>{item.p}</p>
                <div style={{ width: '100%', backgroundColor: '#3E5641', color: 'white', padding: '15px', borderRadius: '15px', fontWeight: 'bold', fontSize: '14px', fontFamily: 'sans-serif', textAlign: 'center' }}>
                  VER DETALHES
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* FOOTER */}
      <footer style={{ backgroundColor: '#1B261D', color: 'rgba(255,255,255,0.6)', padding: '80px 20px', textAlign: 'center' }}>
        <p style={{ fontSize: '26px', color: 'white', fontStyle: 'italic', marginBottom: '10px' }}>Território Reserva SP</p>
        <p style={{ fontSize: '11px', letterSpacing: '4px', fontWeight: 'bold', fontFamily: 'sans-serif' }}>CURADORIA E VALIDAÇÃO HUMANA</p>
      </footer>
    </div>
  );
}