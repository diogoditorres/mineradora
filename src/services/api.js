import supabase from './supabase';

export const equipamentoService = {
  listar: async () => {
    const { data } = await supabase.from('equipamentos').select('*');
    return { data: data || [] };
  },
  criar: async (dados) => {
    const { data } = await supabase.from('equipamentos').insert([dados]).select();
    return { data };
  }
};

export const api = {
  get: async (rota) => {
    const tabela = rota.replace('/', '');
    const { data } = await supabase.from(tabela).select('*');
    return { data: data || [] };
  },
  post: async (rota, dados) => {
    const tabela = rota.replace('/', '');
    const { data } = await supabase.from(tabela).insert([dados]).select();
    return { data };
  }
};