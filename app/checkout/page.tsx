'use client';
import React, { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';

function CheckoutForm() {
  const searchParams = useSearchParams();
  const [status, setStatus] = useState("");
  const [temRestricao, setTemRestricao] = useState(false);
  
  const expSelecionadas = searchParams.get('exp')?.split(',') || ["Experiência Selecionada"];
  const dataSelecionada = searchParams.get('date') || "A combinar";

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("Enviando solicitação...");
    
    const formData = new FormData(e.currentTarget);
    formData.append("access_key", "7628ce26-9bc6-4d3f-92be-fa2f14d276c1");
    formData.append("subject", `NOVA SOLICITAÇÃO: ${expSelecionadas.join(' + ')}`);

    try {
      const response = await fetch("https://api.web3forms.com/submit", { method: "POST", body: formData });
      if (response.ok) window.location.href = '/confirmacao';
      else setStatus("Erro ao enviar. Tente novamente.");
    } catch (err) { setStatus("Erro de conexão."); }
  };

  return (
    <div style={{ backgroundColor: '#F7F6F2', minHeight: '100vh', padding: '40px 20px', fontFamily: 'serif' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '40px' }}>
        
        <div style={{ backgroundColor: 'white', padding: '40px', borderRadius: '24px', boxShadow: '0 10px 40px rgba(0,0,0,0.03)' }}>
          <h2 style={{ color: '#3E5641', marginBottom: '30px', fontWeight: 'normal' }}>Solicitar Reserva</h2>
          
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            {/* Dados de Contato e Identificação */}
            <div style={gridRow}>
              <div style={{flex: 2}}>
                <label style={labelStyle}>NOME COMPLETO</label>
                <input type="text" name="nome" required style={inputStyle} />
              </div>
              <div style={{flex: 1}}>
                <label style={labelStyle}>GÊNERO</label>
                <select name="genero" style={inputStyle} required>
                  <option value="">Selecione</option>
                  <option value="Masculino">Masculino</option>
                  <option value="Feminino">Feminino</option>
                  <option value="Outro">Outro / Prefiro não dizer</option>
                </select>
              </div>
            </div>

            <div style={gridRow}>
              <div style={{flex: 1}}>
                <label style={labelStyle}>WHATSAPP</label>
                <input type="tel" name="whatsapp" required placeholder="(11) 9...." style={inputStyle} />
              </div>
              <div style={{flex: 1}}>
                <label style={labelStyle}>CPF</label>
                <input type="text" name="cpf" required placeholder="000.000.000-00" style={inputStyle} />
              </div>
            </div>

            {/* Perfil do Grupo */}
            <div style={gridRow}>
              <div style={{flex: 1}}>
                <label style={labelStyle}>Nº DE PESSOAS</label>
                <input type="number" name="pessoas" min="1" required style={inputStyle} />
              </div>
              <div style={{flex: 2}}>
                <label style={labelStyle}>IDADE DOS PARTICIPANTES</label>
                <input type="text" name="idades" placeholder="Ex: 34, 32 e 8 anos" style={inputStyle} required />
              </div>
            </div>

            {/* Saúde e Mobilidade */}
            <div>
              <label style={labelStyle}>HÁ CRIANÇAS, PESSOAS COM MOBILIDADE REDUZIDA OU COMORBIDADES?</label>
              <select name="necessidades_especiais" style={inputStyle} onChange={(e) => setTemRestricao(e.target.value === "Sim")} required>
                <option value="Não">Não</option>
                <option value="Sim">Sim</option>
              </select>
              
              {temRestricao && (
                <textarea 
                  name="detalhes_saude" 
                  placeholder="Por favor, detalhe para que possamos adaptar a experiência com segurança." 
                  style={{ ...inputStyle, marginTop: '10px', height: '80px', resize: 'none' }}
                />
              )}
            </div>

            {/* Alimentação */}
            <div>
              <label style={labelStyle}>RESTRIÇÕES OU OPÇÕES ALIMENTARES?</label>
              <input type="text" name="alimentacao" placeholder="Ex: Vegano, Alérgico a glúten, sem restrições" style={inputStyle} />
            </div>

            <div style={{ backgroundColor: '#F9F8F6', padding: '15px', borderRadius: '12px', fontSize: '12px', color: '#666' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                <input type="checkbox" required />
                Ciente da política de privacidade e uso de dados para seguro aventura (LGPD).
              </label>
            </div>

            <button type="submit" style={btnStyle}>{status || "ENVIAR PARA VALIDAÇÃO"}</button>
          </form>
        </div>

        {/* COLUNA RESUMO (Estética preservada) */}
        <div style={{ position: 'sticky', top: '40px' }}>
          <div style={{ backgroundColor: '#3E5641', color: 'white', padding: '30px', borderRadius: '24px' }}>
            <h3 style={{ fontSize: '18px', marginBottom: '20px', borderBottom: '1px solid rgba(255,255,255,0.2)', paddingBottom: '15px' }}>Sua Jornada</h3>
            {expSelecionadas.map((item, idx) => (
              <p key={idx} style={{ fontSize: '16px', fontWeight: 'bold', margin: '5px 0' }}>{item}</p>
            ))}
            <p style={{ fontSize: '14px', marginTop: '20px', opacity: 0.8 }}>Data: {dataSelecionada}</p>
            <div style={{ marginTop: '30px', padding: '20px', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: '15px', fontSize: '13px' }}>
               O produtor validará os detalhes de saúde e alimentação antes de confirmar o pagamento.
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

const gridRow = { display: 'flex', gap: '15px' };
const labelStyle = { display: 'block', fontSize: '10px', fontWeight: 'bold', color: '#3E5641', marginBottom: '6px', letterSpacing: '0.5px' };
const inputStyle = { width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #E5E2DA', fontSize: '14px', outline: 'none', backgroundColor: '#FCFCFB' };
const btnStyle = { backgroundColor: '#3E5641', color: 'white', border: 'none', padding: '20px', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer', marginTop: '10px' };

export default function Checkout() {
  return <Suspense><CheckoutForm /></Suspense>;
}