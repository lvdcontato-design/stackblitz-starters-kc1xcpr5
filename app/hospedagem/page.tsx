'use client';
import React from 'react';

export default function Hospedagem() {
  return (
    <div style={{ backgroundColor: '#F7F6F2', minHeight: '100vh', fontFamily: 'serif' }}>
      {/* O Header que criamos antes vai aqui */}
      <main style={{ maxWidth: '1000px', margin: '0 auto', padding: '60px 20px' }}>
        <h2 style={{ color: '#3E5641', fontSize: '32px' }}>Hospedagens no Território</h2>
        <p style={{ color: '#666' }}>Experiências de pernoite curadas para o slow travel.</p>
        
        {/* Aqui você listaria os locais futuramente */}
        <div style={{ marginTop: '40px', padding: '80px', border: '1px dashed #BC6C25', borderRadius: '20px', textAlign: 'center' }}>
          <p style={{ color: '#BC6C25', fontWeight: 'bold' }}>EM BREVE: CURADORIA DE POUSADAS E CAMPINGS</p>
        </div>
      </main>
    </div>
  );
}