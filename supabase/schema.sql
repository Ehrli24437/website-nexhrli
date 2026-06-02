-- EliteTrades Supabase schema
-- Run in Supabase SQL editor after enabling the auth providers you want.

create extension if not exists "pgcrypto";

create type trade_side as enum ('Buy', 'Sell');
create type account_kind as enum ('Demo', 'Live', 'Live Prop');
create type connector_kind as enum ('MT4', 'MT5', 'Binance', 'Bybit');
create type notification_kind as enum ('trade_reminder', 'journal_reminder', 'drawdown_warning', 'streak_tracking', 'system');
create type subscription_status as enum ('trialing', 'active', 'past_due', 'cancelled');

create table public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique not null,
  full_name text,
  avatar_url text,
  public_handle text unique,
  bio text,
  timezone text default 'UTC',
  base_currency text default 'USD',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table public.accounts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  name text not null,
  broker text not null,
  account_type account_kind not null default 'Demo',
  balance numeric(18, 2) not null default 0,
  currency text not null default 'USD',
  leverage text,
  gain_pct numeric(10, 2) default 0,
  drawdown_pct numeric(10, 2) default 0,
  is_active boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table public.strategies (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  name text not null,
  color text default '#2ee8ff',
  description text,
  rules jsonb default '{}'::jsonb,
  created_at timestamptz default now(),
  unique (user_id, name)
);

create table public.trades (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  account_id uuid not null references public.accounts(id) on delete cascade,
  strategy_id uuid references public.strategies(id) on delete set null,
  broker_trade_id text,
  symbol text not null,
  side trade_side not null,
  entry numeric(18, 8) not null,
  exit numeric(18, 8),
  stop_loss numeric(18, 8),
  take_profit numeric(18, 8),
  lot_size numeric(18, 4) default 0,
  fees numeric(18, 2) default 0,
  open_time timestamptz not null,
  close_time timestamptz,
  pnl numeric(18, 2) default 0,
  risk_reward numeric(10, 3),
  duration_seconds integer,
  session text,
  mood text,
  emotions text[] default '{}',
  tags text[] default '{}',
  volume numeric(18, 2) default 0,
  screenshot_urls text[] default '{}',
  notes text,
  mistakes text,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  unique (account_id, broker_trade_id)
);

create table public.journals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  trade_id uuid references public.trades(id) on delete cascade,
  account_id uuid references public.accounts(id) on delete cascade,
  journal_date date not null default current_date,
  title text not null,
  body text,
  mood text,
  tags text[] default '{}',
  screenshots text[] default '{}',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table public.analytics (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  account_id uuid references public.accounts(id) on delete cascade,
  period_start date not null,
  period_end date not null,
  metrics jsonb not null default '{}'::jsonb,
  calendar jsonb not null default '{}'::jsonb,
  ai_insights jsonb not null default '[]'::jsonb,
  created_at timestamptz default now(),
  unique (user_id, account_id, period_start, period_end)
);

create table public.trade_sync_connections (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  account_id uuid references public.accounts(id) on delete cascade,
  connector connector_kind not null,
  label text,
  encrypted_api_key text,
  encrypted_api_secret text,
  status text default 'needs_api_key',
  last_synced_at timestamptz,
  metadata jsonb default '{}'::jsonb,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table public.import_history (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  connection_id uuid references public.trade_sync_connections(id) on delete set null,
  connector connector_kind not null,
  imported_count integer default 0,
  skipped_count integer default 0,
  status text default 'queued',
  error text,
  started_at timestamptz default now(),
  completed_at timestamptz
);

create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  account_id uuid references public.accounts(id) on delete cascade,
  type notification_kind not null,
  title text not null,
  body text,
  severity text default 'info',
  read_at timestamptz,
  scheduled_for timestamptz,
  created_at timestamptz default now()
);

create table public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  plan_name text not null default 'Elite Pro',
  status subscription_status not null default 'trialing',
  provider text default 'stripe',
  provider_customer_id text,
  provider_subscription_id text,
  current_period_start timestamptz,
  current_period_end timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table public.followers (
  follower_id uuid not null references public.users(id) on delete cascade,
  following_id uuid not null references public.users(id) on delete cascade,
  created_at timestamptz default now(),
  primary key (follower_id, following_id),
  check (follower_id <> following_id)
);

create table public.comments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  trade_id uuid references public.trades(id) on delete cascade,
  journal_id uuid references public.journals(id) on delete cascade,
  parent_id uuid references public.comments(id) on delete cascade,
  body text not null,
  likes_count integer default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  check (trade_id is not null or journal_id is not null)
);

create table public.public_profiles (
  user_id uuid primary key references public.users(id) on delete cascade,
  display_name text not null,
  handle text unique not null,
  avatar_url text,
  leaderboard_opt_in boolean default false,
  public_stats jsonb default '{}'::jsonb,
  updated_at timestamptz default now()
);

create index trades_user_close_time_idx on public.trades(user_id, close_time desc);
create index trades_account_close_time_idx on public.trades(account_id, close_time desc);
create index trades_symbol_idx on public.trades(symbol);
create index journals_user_date_idx on public.journals(user_id, journal_date desc);
create index analytics_user_period_idx on public.analytics(user_id, period_start, period_end);
create index notifications_user_created_idx on public.notifications(user_id, created_at desc);

alter table public.users enable row level security;
alter table public.accounts enable row level security;
alter table public.strategies enable row level security;
alter table public.trades enable row level security;
alter table public.journals enable row level security;
alter table public.analytics enable row level security;
alter table public.trade_sync_connections enable row level security;
alter table public.import_history enable row level security;
alter table public.notifications enable row level security;
alter table public.subscriptions enable row level security;
alter table public.followers enable row level security;
alter table public.comments enable row level security;
alter table public.public_profiles enable row level security;

create policy "users own profile" on public.users for all using (auth.uid() = id) with check (auth.uid() = id);
create policy "users own accounts" on public.accounts for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "users own strategies" on public.strategies for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "users own trades" on public.trades for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "users own journals" on public.journals for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "users own analytics" on public.analytics for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "users own sync connections" on public.trade_sync_connections for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "users own imports" on public.import_history for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "users own notifications" on public.notifications for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "users own subscriptions" on public.subscriptions for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "followers can manage follows" on public.followers for all using (auth.uid() = follower_id) with check (auth.uid() = follower_id);
create policy "comments visible to authenticated users" on public.comments for select using (auth.role() = 'authenticated');
create policy "users own comments" on public.comments for insert with check (auth.uid() = user_id);
create policy "public profiles readable" on public.public_profiles for select using (true);
create policy "users own public profile" on public.public_profiles for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.users (id, email, full_name, avatar_url)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name'),
    new.raw_user_meta_data ->> 'avatar_url'
  );
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
