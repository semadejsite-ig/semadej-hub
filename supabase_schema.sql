-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Table: Congregations (84 locations)
create table congregations (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  sector text,
  region text,
  address text,
  members_count integer default 0,
  carnets_count integer default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Table: Registrations (Public Pre-enrollment for PAM/LIBRAS/ESPANHOL)
create table registrations (
  id uuid primary key default uuid_generate_v4(),
  full_name text not null,
  email text,
  phone text not null,
  course_type text not null check (course_type in ('PAM', 'LIBRAS', 'ESPANHOL')),
  status text default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Table: Profiles (Extends Supabase Auth for Agents)
-- This table should be linked to auth.users via triggers normally, 
-- but for simplicity we define the structure here.
create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  role text default 'agent' check (role in ('agent', 'coordinator', 'admin')),
  congregation_id uuid references congregations(id),
  is_first_agent boolean default false, -- Agent 1
  is_second_agent boolean default false, -- Agent 2
  phone text,
  last_access timestamp with time zone,
  status text default 'active' check (status in ('active', 'inactive')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Table: Monthly Reports (Relatórios Mensais)
create table monthly_reports (
  id uuid primary key default uuid_generate_v4(),
  agent_id uuid references profiles(id) not null,
  congregation_id uuid references congregations(id) not null,
  report_month integer not null check (report_month between 1 and 12),
  report_year integer not null,
  offering_value decimal(10, 2) default 0.00,
  people_baptized integer default 0,
  observations text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Table: Vacancies (For Turnover Management)
create table vacancies (
  id uuid primary key default uuid_generate_v4(),
  congregation_id uuid references congregations(id) not null,
  position_type text not null check (position_type in ('first_agent', 'second_agent')),
  status text default 'open' check (status in ('open', 'filled', 'urgent')),
  open_date timestamp with time zone default timezone('utc'::text, now()) not null,
  filled_date timestamp with time zone,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Table: Evangelism Records (Ações de Campo)
create table evangelism_records (
  id uuid primary key default uuid_generate_v4(),
  agent_id uuid references profiles(id) not null,
  congregation_id uuid references congregations(id) not null,
  title text not null,
  description text,
  event_date date not null default current_date,
  people_reached integer default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Table: Evangelism Leads (Contatos colhidos)
create table evangelism_leads (
  id uuid primary key default uuid_generate_v4(),
  record_id uuid references evangelism_records(id) on delete cascade not null,
  full_name text not null,
  contact_info text, -- telefone/email
  consent_verbal boolean default false, -- LGPD
  notes text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Table: Calendar Events (Automated Secretary Agenda)
create table calendar_events (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  event_type text not null default 'text' check (event_type in ('text', 'vacancies_report', 'treasury_report')),
  message text,
  start_time timestamp with time zone not null,
  recurrence text not null default 'none' check (recurrence in ('none', 'daily', 'weekly', 'monthly')),
  end_time timestamp with time zone,
  target_bot text not null default 'general' check (target_bot in ('general', 'treasury')),
  status text not null default 'active' check (status in ('active', 'inactive')),
  last_run timestamp with time zone,
  created_by uuid references profiles(id),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Security Policies (RLS) - Basic Setup (To be refined)
alter table registrations enable row level security;
alter table congregations enable row level security;
alter table profiles enable row level security;
alter table monthly_reports enable row level security;
alter table vacancies enable row level security;
alter table evangelism_records enable row level security;
alter table evangelism_leads enable row level security;

-- Policies
-- Registrations: Public insert, Admin view
create policy "Public can insert registrations" on registrations for insert with check (true);
create policy "Admins can view registrations" on registrations for select using (auth.uid() in (select id from profiles where role = 'admin'));

-- Congregations: Public read (for selection)
create policy "Public can view congregations" on congregations for select using (true);

-- Monthly Reports: Agents can insert, Admins view
create policy "Agents can insert reports" on monthly_reports for insert with check (auth.uid() = agent_id);
create policy "Agents can view own reports" on monthly_reports for select using (auth.uid() = agent_id);

-- Evangelism Records Policies
create policy "Agents can insert evangelism records" on evangelism_records for insert with check (auth.uid() = agent_id);
create policy "Agents can view own evangelism records" on evangelism_records for select using (auth.uid() = agent_id);
create policy "Admins can view all evangelism records" on evangelism_records for select using (auth.uid() in (select id from profiles where role = 'admin'));

-- Evangelism Leads Policies
create policy "Agents can manage own leads" on evangelism_leads for all using (
  exists (
    select 1 from evangelism_records 
    where evangelism_records.id = evangelism_leads.record_id 
    and evangelism_records.agent_id = auth.uid()
  )
);

-- Calendar Events Policies
alter table calendar_events enable row level security;
create policy "Admins can manage calendar events" on calendar_events for all using (auth.uid() in (select id from profiles where role = 'admin'));
create policy "Admins can view calendar events" on calendar_events for select using (auth.uid() in (select id from profiles where role = 'admin'));
