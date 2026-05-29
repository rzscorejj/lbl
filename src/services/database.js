// local_database.js - Motor de Banco de Dados Local para LBL Piscinas
// Este serviço simula um banco de dados relacional completo no LocalStorage,
// contendo persistência real e dados simulados premium para apresentação do sistema.

const SEED_USERS = [
  { id: 'u-1', nome: 'LBLI Administrador', email: 'admin@lbl.com', senha: 'admin', perfil: 'admin' },
  { id: 'u-2', nome: 'Thiago Técnico', email: 'tech@lbl.com', senha: 'tech', perfil: 'tech', techId: 't-1' },
  { id: 'u-3', nome: 'Carlos Síndico', email: 'carlos@lbl.com', senha: 'carlos', perfil: 'client', clientId: 'c-1' },
  { id: 'u-4', nome: 'Ana Clinica', email: 'ana@lbl.com', senha: 'ana', perfil: 'client', clientId: 'c-3' },
  { id: 'u-5', nome: 'Morador Vista Verde', email: 'morador@lbl.com', senha: 'morador', perfil: 'resident', clientId: 'c-2' }
];

const SEED_CLIENTS = [
  { id: 'c-1', nome: 'Condomínio Mar Azul', responsavel: 'Carlos Oliveira (Síndico)', tipo: 'condominio', whatsapp: '5511999998888', endereco: 'Av. Atlântica, 1000 - Guarujá/SP' },
  { id: 'c-2', nome: 'Residencial Vista Verde', responsavel: 'Cláudia Mendes (Moradora)', tipo: 'casa', whatsapp: '5511988887777', endereco: 'Rua das Flores, 450 - Alphaville/SP' },
  { id: 'c-3', nome: 'Clínica Reab Hidro', responsavel: 'Dra. Ana Paula', tipo: 'clinica', whatsapp: '5511977776666', endereco: 'Al. Lorena, 1200 - Jardins/SP' }
];

// Imagens em SVG Data URL para representar fotos Antes e Depois realistas
const SVG_ANTES_SUJA = "data:image/svg+xml;utf8,<svg viewBox='0 0 400 300' xmlns='http://www.w3.org/2000/svg'><rect width='100%' height='100%' fill='%2352796F'/><circle cx='100' cy='150' r='40' fill='%23354F52' opacity='0.5'/><circle cx='280' cy='100' r='50' fill='%23354F52' opacity='0.4'/><circle cx='200' cy='220' r='30' fill='%232F3E46' opacity='0.6'/><text x='50%25' y='45%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='22' font-weight='bold' fill='%23cad2c5'>ESTADO INICIAL (ANTES)</text><text x='50%25' y='60%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='14' fill='%23e9c46a'>Água turva, folhas e resíduos no fundo</text></svg>";

const SVG_DEPOIS_LIMPA = "data:image/svg+xml;utf8,<svg viewBox='0 0 400 300' xmlns='http://www.w3.org/2000/svg'><defs><linearGradient id='g' x1='0%25' y1='0%25' x2='0%25' y2='100%25'><stop offset='0%25' stop-color='%2300b4d8'/><stop offset='100%25' stop-color='%230077b6'/></linearGradient></defs><rect width='100%' height='100%' fill='url(%23g)'/><path d='M 0 160 Q 100 140 200 160 T 400 160 L 400 300 L 0 300 Z' fill='%2390e0ef' opacity='0.3'/><path d='M 0 200 Q 80 180 160 200 T 320 200 T 400 200 L 400 300 L 0 300 Z' fill='%23ade8f4' opacity='0.2'/><circle cx='80' cy='220' r='5' fill='white' opacity='0.6'/><circle cx='280' cy='180' r='8' fill='white' opacity='0.5'/><circle cx='340' cy='250' r='4' fill='white' opacity='0.7'/><text x='50%25' y='45%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='22' font-weight='bold' fill='white'>TRATADA E FILTRADA (DEPOIS)</text><text x='50%25' y='60%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='14' fill='%2390e0ef'>Água cristalina, pH corrigido e cloro ativo</text></svg>";

const SEED_POOLS = [
  {
    id: 'p-1',
    clienteId: 'c-1',
    nome: 'Piscina Olímpica Principal',
    volumeLitros: 120000,
    tipoAgua: 'doce',
    tipoTratamento: 'cloro',
    status: 'liberada',
    ultimaManutencao: '2026-05-28T14:30:00.000Z',
    proximaVisita: '2026-06-01T09:00:00.000Z'
  },
  {
    id: 'p-2',
    clienteId: 'c-1',
    nome: 'Piscina Infantil Aquecida',
    volumeLitros: 25000,
    tipoAgua: 'doce',
    tipoTratamento: 'ozonio',
    status: 'atencao',
    ultimaManutencao: '2026-05-28T15:15:00.000Z',
    proximaVisita: '2026-06-01T10:30:00.000Z'
  },
  {
    id: 'p-3',
    clienteId: 'c-2',
    nome: 'Piscina Residencial Borda Infinita',
    volumeLitros: 45000,
    volumeLitros: 45000,
    tipoAgua: 'salgada',
    tipoTratamento: 'gerador_cloro',
    status: 'liberada',
    ultimaManutencao: '2026-05-27T10:00:00.000Z',
    proximaVisita: '2026-05-30T14:00:00.000Z'
  },
  {
    id: 'p-4',
    clienteId: 'c-3',
    nome: 'Piscina de Fisioterapia Climatizada',
    volumeLitros: 35000,
    tipoAgua: 'doce',
    tipoTratamento: 'ozonio',
    status: 'interditada',
    ultimaManutencao: '2026-05-26T16:00:00.000Z',
    proximaVisita: '2026-05-29T16:00:00.000Z'
  }
];

const SEED_TECHNICIANS = [
  { id: 't-1', nome: 'Thiago Silva', email: 'thiago@lbl.com', whatsapp: '5511955554444', status: 'ativo' },
  { id: 't-2', nome: 'Marcos Santos', email: 'marcos@lbl.com', whatsapp: '5511944443333', status: 'ativo' }
];

const SEED_REPORTS = [
  {
    id: 'r-1',
    piscinaId: 'p-1',
    tecnicoId: 't-1',
    dataManutencao: '2026-05-28T14:30:00.000Z',
    ph: 7.4,
    cloro: 2.0,
    alcalinidade: 100,
    temperatura: 26,
    checklist: {
      aspirado: true,
      peneirado: true,
      bordasLimpas: true,
      skimmerLimpo: true,
      retrolavado: true,
      filtrar: true
    },
    produtosUsados: {
      cloroPo: 0.5,
      clarificante: 200,
      algicida: 0,
      barrilha: 0
    },
    fotoAntes: SVG_ANTES_SUJA,
    fotoDepois: SVG_DEPOIS_LIMPA,
    observacoes: 'Piscina com água em estado perfeito. Filtragem ativada por 6 horas. Todos os parâmetros químicos em conformidade com o padrão.',
    statusFinal: 'liberada',
    proximaVisita: '2026-06-01T09:00:00.000Z'
  },
  {
    id: 'r-2',
    piscinaId: 'p-2',
    tecnicoId: 't-1',
    dataManutencao: '2026-05-28T15:15:00.000Z',
    ph: 7.8, // Alto
    cloro: 0.8, // Baixo
    alcalinidade: 140, // Alto
    temperatura: 31,
    checklist: {
      aspirado: false,
      peneirado: true,
      bordasLimpas: true,
      skimmerLimpo: true,
      retrolavado: false,
      filtrar: true
    },
    produtosUsados: {
      cloroPo: 0.2,
      clarificante: 0,
      algicida: 0,
      redutorPh: 150
    },
    fotoAntes: SVG_ANTES_SUJA,
    fotoDepois: SVG_DEPOIS_LIMPA,
    observacoes: 'pH e alcalinidade elevados. Adicionado redutor de pH. Cloro um pouco abaixo do ideal para piscina infantil aquecida, foi feita dosagem corretiva. Atenção para controle no próximo serviço.',
    statusFinal: 'atencao',
    proximaVisita: '2026-06-01T10:30:00.000Z'
  },
  {
    id: 'r-3',
    piscinaId: 'p-3',
    tecnicoId: 't-2',
    dataManutencao: '2026-05-27T10:00:00.000Z',
    ph: 7.3,
    cloro: 1.5,
    alcalinidade: 90,
    temperatura: 25,
    checklist: {
      aspirado: true,
      peneirado: true,
      bordasLimpas: true,
      skimmerLimpo: true,
      retrolavado: true,
      filtrar: true
    },
    produtosUsados: {
      cloroPo: 0,
      clarificante: 100,
      algicida: 0,
      barrilha: 0
    },
    fotoAntes: SVG_ANTES_SUJA,
    fotoDepois: SVG_DEPOIS_LIMPA,
    observacoes: 'Gerador de cloro salino funcionando perfeitamente. Salinidade adequada. Água muito cristalina.',
    statusFinal: 'liberada',
    proximaVisita: '2026-05-30T14:00:00.000Z'
  },
  {
    id: 'r-4',
    piscinaId: 'p-4',
    tecnicoId: 't-1',
    dataManutencao: '2026-05-26T16:00:00.000Z',
    ph: 6.8, // Muito ácido
    cloro: 0.2, // Sem cloro
    alcalinidade: 40, // Muito baixa
    temperatura: 29,
    checklist: {
      aspirado: true,
      peneirado: true,
      bordasLimpas: false,
      skimmerLimpo: true,
      retrolavado: true,
      filtrar: false
    },
    produtosUsados: {
      cloroPo: 0.8,
      clarificante: 300,
      algicida: 150,
      barrilha: 1.5
    },
    fotoAntes: SVG_ANTES_SUJA,
    fotoDepois: SVG_ANTES_SUJA, // Ainda suja
    observacoes: 'Piscina esverdeada e turva devido a falha no motor durante o final de semana. pH extremamente baixo. Adicionada dosagem de choque de cloro, algicida de choque e barrilha leve para elevar pH. Interditada para tratamento intensivo por 72h.',
    statusFinal: 'interditada',
    proximaVisita: '2026-05-29T16:00:00.000Z'
  }
];

// Helper para iniciar o LocalStorage caso esteja vazio
function initDatabase() {
  if (!localStorage.getItem('lbl_users')) {
    localStorage.setItem('lbl_users', JSON.stringify(SEED_USERS));
  }
  if (!localStorage.getItem('lbl_clients')) {
    localStorage.setItem('lbl_clients', JSON.stringify(SEED_CLIENTS));
  }
  if (!localStorage.getItem('lbl_pools')) {
    localStorage.setItem('lbl_pools', JSON.stringify(SEED_POOLS));
  }
  if (!localStorage.getItem('lbl_technicians')) {
    localStorage.setItem('lbl_technicians', JSON.stringify(SEED_TECHNICIANS));
  }
  if (!localStorage.getItem('lbl_reports')) {
    localStorage.setItem('lbl_reports', JSON.stringify(SEED_REPORTS));
  }
}

// Inicializar banco
initDatabase();

// Métodos de Acesso aos Dados
const Database = {
  // Autenticação
  login: (email, senha) => {
    const users = JSON.parse(localStorage.getItem('lbl_users'));
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.senha === senha);
    if (!user) return { success: false, message: 'E-mail ou senha incorretos.' };
    return { success: true, user: { id: user.id, nome: user.nome, email: user.email, perfil: user.perfil, clientId: user.clientId, techId: user.techId } };
  },

  // Usuários
  getUsers: () => JSON.parse(localStorage.getItem('lbl_users')),
  addUser: (user) => {
    const users = JSON.parse(localStorage.getItem('lbl_users'));
    const newId = `u-${Date.now()}`;
    const newUser = { id: newId, ...user };
    users.push(newUser);
    localStorage.setItem('lbl_users', JSON.stringify(users));
    return newUser;
  },

  // Clientes
  getClients: () => JSON.parse(localStorage.getItem('lbl_clients')),
  getClientById: (id) => {
    const clients = JSON.parse(localStorage.getItem('lbl_clients'));
    return clients.find(c => c.id === id);
  },
  addClient: (client) => {
    const clients = JSON.parse(localStorage.getItem('lbl_clients'));
    const newId = `c-${Date.now()}`;
    const newClient = { id: newId, ...client };
    clients.push(newClient);
    localStorage.setItem('lbl_clients', JSON.stringify(clients));
    
    // Auto-criar usuário correspondente do tipo Cliente para facilitar teste
    const email = `${client.nome.toLowerCase().replace(/\s+/g, '')}@lbl.com`;
    Database.addUser({
      nome: client.responsavel,
      email,
      senha: '123',
      perfil: 'client',
      clientId: newId
    });

    return newClient;
  },

  // Piscinas
  getPools: () => JSON.parse(localStorage.getItem('lbl_pools')),
  getPoolById: (id) => {
    const pools = JSON.parse(localStorage.getItem('lbl_pools'));
    return pools.find(p => p.id === id);
  },
  getPoolsByClient: (clientId) => {
    const pools = JSON.parse(localStorage.getItem('lbl_pools'));
    return pools.filter(p => p.clienteId === clientId);
  },
  addPool: (pool) => {
    const pools = JSON.parse(localStorage.getItem('lbl_pools'));
    const newId = `p-${Date.now()}`;
    const newPool = { id: newId, status: 'liberada', ...pool };
    pools.push(newPool);
    localStorage.setItem('lbl_pools', JSON.stringify(pools));
    return newPool;
  },
  updatePoolStatus: (poolId, status, lastMaint = null, nextVisit = null) => {
    const pools = JSON.parse(localStorage.getItem('lbl_pools'));
    const index = pools.findIndex(p => p.id === poolId);
    if (index !== -1) {
      pools[index].status = status;
      if (lastMaint) pools[index].ultimaManutencao = lastMaint;
      if (nextVisit) pools[index].proximaVisita = nextVisit;
      localStorage.setItem('lbl_pools', JSON.stringify(pools));
    }
  },

  // Técnicos
  getTechnicians: () => JSON.parse(localStorage.getItem('lbl_technicians')),
  getTechById: (id) => {
    const techs = JSON.parse(localStorage.getItem('lbl_technicians'));
    return techs.find(t => t.id === id);
  },
  addTechnician: (tech) => {
    const techs = JSON.parse(localStorage.getItem('lbl_technicians'));
    const newId = `t-${Date.now()}`;
    const newTech = { id: newId, status: 'ativo', ...tech };
    techs.push(newTech);
    localStorage.setItem('lbl_technicians', JSON.stringify(techs));

    // Auto-criar usuário correspondente do tipo Técnico
    const email = `${tech.nome.toLowerCase().replace(/\s+/g, '')}@lbl.com`;
    Database.addUser({
      nome: tech.nome,
      email,
      senha: '123',
      perfil: 'tech',
      techId: newId
    });

    return newTech;
  },

  // Relatórios
  getReports: () => JSON.parse(localStorage.getItem('lbl_reports')),
  getReportsByPool: (poolId) => {
    const reports = JSON.parse(localStorage.getItem('lbl_reports'));
    return reports
      .filter(r => r.piscinaId === poolId)
      .sort((a, b) => new Date(b.dataManutencao) - new Date(a.dataManutencao));
  },
  getReportById: (id) => {
    const reports = JSON.parse(localStorage.getItem('lbl_reports'));
    return reports.find(r => r.id === id);
  },
  addReport: (report) => {
    const reports = JSON.parse(localStorage.getItem('lbl_reports'));
    const newId = `r-${Date.now()}`;
    const newReport = {
      id: newId,
      dataManutencao: new Date().toISOString(),
      ...report
    };
    reports.push(newReport);
    localStorage.setItem('lbl_reports', JSON.stringify(reports));

    // Atualiza o status da piscina vinculada
    Database.updatePoolStatus(
      report.piscinaId,
      report.statusFinal,
      newReport.dataManutencao,
      report.proximaVisita
    );

    return newReport;
  },

  // Limpar/Redefinir Banco de Dados para demonstração
  resetDatabase: () => {
    localStorage.removeItem('lbl_users');
    localStorage.removeItem('lbl_clients');
    localStorage.removeItem('lbl_pools');
    localStorage.removeItem('lbl_technicians');
    localStorage.removeItem('lbl_reports');
    initDatabase();
  },

  // Imagens Padrão
  SVG_ANTES_SUJA,
  SVG_DEPOIS_LIMPA
};

export default Database;
