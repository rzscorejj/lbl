/* 20240529120000_init.sql */
-- Users profile (extends Supabase auth.users)
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  phone text,
  role text check (role in ('admin','tech','sindico','morador','cliente')),
  status text default 'pending' check (status in ('pending','active','denied')),
  condominium_id uuid references public.condominios(id),
  residence_info jsonb
);

-- Condomínios
create table public.condominios (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  address text,
  created_at timestamp default now()
);

-- Piscinas
create table public.piscinas (
  id uuid default uuid_generate_v4() primary key,
  condominium_id uuid references public.condominios(id) not null,
  name text,
  volume_litros numeric,
  water_type text,
  treatment_type text,
  status text default 'active'
);

-- Solicitações de acesso (públicas)
create table public.solicitacoes_acesso (
  id uuid default uuid_generate_v4() primary key,
  full_name text not null,
  email text not null,
  phone text,
  user_type text check (user_type in ('morador','sindico','cliente','clinica')),
  condominium_name text,
  block_apartment text,
  notes text,
  status text default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamp default now()
);

-- Enable Row Level Security
alter table public.profiles enable row level security;
alter table public.condominios enable row level security;
alter table public.piscinas enable row level security;

-- Policies:
-- Profiles: user can see/modify own profile; admin can see all
create policy "owner_or_admin" on public.profiles for all
  using (auth.uid() = id or exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'));

-- Condomínios: admin can CRUD, others none
create policy "admin_only" on public.condominios for all
  using (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'));

-- Piscinas: admin can CRUD, tech can read within same condo
create policy "admin_all" on public.piscinas for all
  using (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'));
create policy "tech_read" on public.piscinas for select
  using (
    exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'tech' and p.condominium_id = condominium_id)
  );

-- Solicitações: public insert, admin can update status
create policy "public_insert" on public.solicitacoes_acesso for insert using (true);
create policy "admin_update" on public.solicitacoes_acesso for update using (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'));
