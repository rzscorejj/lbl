-- SCHEMA DDL - LBL PISCINAS (POSTGRESQL / SUPABASE)
-- Este arquivo descreve as tabelas necessárias para implantação no banco de dados Supabase.

-- Habilitar extensão para gerar UUIDs
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Tabela de Usuários (Gerenciamento de Login e Perfis)
CREATE TABLE usuarios (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    senha VARCHAR(255) NOT NULL, -- Em produção, utilize hash bcrypt ou auth do Supabase
    perfil VARCHAR(20) NOT NULL CHECK (perfil IN ('admin', 'tech', 'client', 'resident')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. Tabela de Clientes
CREATE TABLE clientes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    nome VARCHAR(150) NOT NULL,
    responsavel VARCHAR(100) NOT NULL,
    tipo VARCHAR(20) NOT NULL CHECK (tipo IN ('condominio', 'casa', 'clinica')),
    whatsapp VARCHAR(20) NOT NULL,
    endereco TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. Tabela de Piscinas
CREATE TABLE piscinas (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    cliente_id UUID REFERENCES clientes(id) ON DELETE CASCADE,
    nome VARCHAR(100) NOT NULL, -- Ex: "Piscina Principal", "Piscina Infantil", "Piscina Aquecida"
    volume_litros INT NOT NULL DEFAULT 0,
    tipo_agua VARCHAR(30) NOT NULL DEFAULT 'doce' CHECK (tipo_agua IN ('doce', 'salgada')),
    tipo_tratamento VARCHAR(30) NOT NULL DEFAULT 'cloro' CHECK (tipo_tratamento IN ('cloro', 'gerador_cloro', 'ozonio', 'outros')),
    status VARCHAR(20) NOT NULL DEFAULT 'liberada' CHECK (status IN ('liberada', 'atencao', 'interditada')),
    ultima_manutencao TIMESTAMP WITH TIME ZONE,
    proxima_visita TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 4. Tabela de Técnicos
CREATE TABLE tecnicos (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    whatsapp VARCHAR(20) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'ativo' CHECK (status IN ('ativo', 'inativo')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 5. Tabela de Relatórios de Manutenção
CREATE TABLE relatorios (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    piscina_id UUID REFERENCES piscinas(id) ON DELETE CASCADE,
    tecnico_id UUID REFERENCES tecnicos(id) ON DELETE SET NULL,
    data_manutencao TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Parâmetros Químicos
    ph DECIMAL(3, 1) NOT NULL,
    cloro DECIMAL(3, 1) NOT NULL,
    alcalinidade INT NOT NULL,
    temperatura DECIMAL(3, 1),
    
    -- Checklists (Armazenado como JSONB para flexibilidade)
    -- Ex: {"aspirado": true, "peneirado": true, "bordas_limpas": true, "skimmer_limpo": true, "retrolavado": true}
    checklist TEXT NOT NULL, 
    
    -- Produtos Utilizados (JSONB ou Texto)
    -- Ex: {"cloro_kg": 0.5, "clarificante_ml": 200, "barrilha_kg": 0}
    produtos_usados TEXT NOT NULL,
    
    -- Armazenamento das Imagens (URLs das fotos no Supabase Storage)
    foto_antes TEXT,
    foto_depois TEXT,
    
    -- Observações e Notas
    observacoes TEXT,
    status_final VARCHAR(20) NOT NULL CHECK (status_final IN ('liberada', 'atencao', 'interditada')),
    proxima_visita TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Inserir Usuários Padrão para Demonstração (Se necessário)
-- OBS: As senhas estão em texto claro para fins de exemplo, mas devem ser protegidas em produção.
INSERT INTO usuarios (nome, email, senha, perfil) VALUES
('LBLI Administrador', 'admin@lblpiscinas.com.br', 'admin123', 'admin'),
('Técnico Thiago', 'thiago@lblpiscinas.com.br', 'tech123', 'tech'),
('Síndico Carlos - Cond. Mar Azul', 'carlos@marazul.com', 'cliente123', 'client'),
('Morador Residencial Vista Verde', 'morador@vistaverde.com', 'morador123', 'resident');
