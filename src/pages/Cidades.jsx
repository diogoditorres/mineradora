import React, { useState, useEffect } from 'react';
import { api } from '../services/api';

export default function Cidades() {
  const [cidades, setCidades] = useState([]);
  const [nome, setNome] = useState("");

  useEffect(() => {
    carregarCidades();
  }, []);

  const carregarCidades = async () => {
    try {
      const response = await api.get('/cidades');
      setCidades(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const cadastrar = async () => {
    if (!nome) return alert("Preencha todos os campos!");
    try {
      await api.post('/cidades', { nome });
      setNome("");
      carregarCidades();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <h2>Gestão de Cidades</h2>
      <div style={{ marginBottom: '20px', border: '1px solid #ccc', padding: '10px' }}>
        <h3>Nova Cidade</h3>
        <input 
          type="text" 
          placeholder="Nome da Cidade" 
          value={nome}
          onChange={(e) => setNome(e.target.value)} 
          style={{ marginRight: '10px' }} 
        />
        <button onClick={cadastrar}>Cadastrar</button>
      </div>

      <h3>Cidades Cadastradas</h3>
      <ul>
        {cidades.map(cid => (
          <li key={cid.id}><strong>{cid.nome}</strong></li>
        ))}
      </ul>
    </div>
  );
}