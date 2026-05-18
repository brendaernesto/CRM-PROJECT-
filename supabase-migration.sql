-- Create Leads Table
CREATE TABLE IF NOT EXISTS public.leads (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    company TEXT,
    value NUMERIC DEFAULT 0,
    status TEXT DEFAULT 'Novo Lead',
    last_interaction TIMESTAMPTZ DEFAULT NOW(),
    avatar TEXT,
    owner_id UUID REFERENCES auth.users(id),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create Tasks Table
CREATE TABLE IF NOT EXISTS public.tasks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    description TEXT,
    type TEXT NOT NULL,
    status TEXT DEFAULT 'Pendente',
    time TEXT,
    date DATE DEFAULT CURRENT_DATE,
    related_id UUID,
    owner_id UUID REFERENCES auth.users(id),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create Clients Table
CREATE TABLE IF NOT EXISTS public.clients (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    company TEXT,
    role TEXT,
    value NUMERIC DEFAULT 0,
    expected_date TEXT,
    status TEXT,
    avatar TEXT,
    email TEXT,
    owner_id UUID REFERENCES auth.users(id),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create Interactions Table
CREATE TABLE IF NOT EXISTS public.interactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    client_id UUID REFERENCES public.clients(id) ON DELETE CASCADE,
    type TEXT NOT NULL,
    content TEXT,
    date TEXT,
    time TEXT,
    owner_id UUID REFERENCES auth.users(id),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Active Security (RLS)
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.interactions ENABLE ROW LEVEL SECURITY;

-- Policies (Basic: users can only see their own data)
CREATE POLICY "Users can only access their own leads" ON public.leads 
    FOR ALL USING (auth.uid() = owner_id);

CREATE POLICY "Users can only access their own tasks" ON public.tasks 
    FOR ALL USING (auth.uid() = owner_id);

CREATE POLICY "Users can only access their own clients" ON public.clients 
    FOR ALL USING (auth.uid() = owner_id);

CREATE POLICY "Users can only access their own interactions" ON public.interactions 
    FOR ALL USING (auth.uid() = owner_id);
