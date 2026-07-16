# Sessões Formativas/Informativas - Processo RVCC PRO TAS

Aplicação web de teste para gestão de sessões formativas/informativas do Processo RVCC PRO TAS.

## Funcionalidades

- Página pública sem login para escolha de horário disponível.
- Pedido de agendamento quando nenhum horário serve.
- Cartão para descarregar o Guia Digital RVCC PRO TAS.
- Login administrativo com Supabase Auth.
- Dashboard com indicadores.
- Gestão de vagas, reservas, pedidos e guia digital.
- RLS activa no Supabase.
- Funções iniciais para Google Calendar: `createCalendarEvent`, `updateCalendarEvent`, `cancelCalendarEvent`.
- Bloqueio transaccional de vagas para evitar reservas duplicadas.

## Arranque local

```bash
npm install
cp .env.example .env.local
npm run dev
```

Sem variáveis Supabase, a página pública apresenta dados fictícios. Para a área administrativa e submissões reais, configura o Supabase.

## Variáveis de ambiente

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
GOOGLE_REDIRECT_URI=
GOOGLE_REFRESH_TOKEN=
GOOGLE_CALENDAR_ID=
NEXT_PUBLIC_APP_URL=
```

Nunca coloques `SUPABASE_SERVICE_ROLE_KEY` no frontend nem em variáveis `NEXT_PUBLIC_`.

## Configuração Supabase

1. Criar um projecto Supabase de teste.
2. Abrir o SQL Editor.
3. Executar `supabase/schema.sql`.
4. Executar `supabase/seed.sql` apenas para testes.
5. Criar a utilizadora administrativa em Authentication.
6. Inserir o perfil da formadora:

```sql
insert into public.admin_profiles (id, email, name, role)
values ('AUTH_USER_ID', 'email@exemplo.pt', 'Sara Campos', 'admin');
```

Substitui `AUTH_USER_ID` pelo ID real da utilizadora criada no Supabase Auth.

## Google Calendar API

1. Criar projecto na Google Cloud.
2. Activar a Google Calendar API.
3. Criar credenciais OAuth Client.
4. Usar o scope mínimo:

```text
https://www.googleapis.com/auth/calendar.events
```

5. Gerar `GOOGLE_REFRESH_TOKEN`.
6. Definir `GOOGLE_CALENDAR_ID`.

A aplicação cria evento quando uma reserva é confirmada, inclui o email do formando como convidado e guarda o `calendar_event_id`.

## Deploy Vercel

1. Criar repositório GitHub.
2. Enviar o projecto para o repositório.
3. Importar o repositório na Vercel.
4. Configurar todas as variáveis de ambiente em Preview.
5. Fazer deploy de teste.
6. Só depois promover para Production.

## Dados fictícios

O ficheiro `supabase/seed.sql` cria três vagas e um recurso de teste. Não uses dados reais de formandos nesta fase.

## Próximos melhoramentos

- Upload directo do PDF para Supabase Storage.
- Emails transaccionais com template profissional.
- Actualização e cancelamento completo dos eventos Google Calendar a partir do dashboard.
- Exportação CSV de reservas e pedidos.
- Página de privacidade e consentimento RGPD.
- Testes end-to-end com Playwright.
