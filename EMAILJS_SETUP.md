# Integração EmailJS - MangoTech

## Passo 1: Criar Conta no EmailJS

1. Acesse [emailjs.com](https://www.emailjs.com/)
2. Clique em "Sign Up" e crie uma conta gratuita
3. Confirme seu email

## Passo 2: Configurar Serviço de Email

1. No dashboard do EmailJS, clique em **"Email Services"**
2. Clique em **"Add New Service"**
3. Escolha seu provedor de email (Gmail, Outlook, etc.)
4. Para Gmail:
   - Selecione "Gmail"
   - Clique em "Connect Account"
   - Autorize o acesso
   - Clique em "Create Service"
5. Copie o **Service ID** (exemplo: `service_abc123xyz`)

## Passo 3: Criar Template de Email

1. No dashboard, clique em **"Email Templates"**
2. Clique em **"Create New Template"**
3. Configure o template com os seguintes campos:

**Template Name:** `budget_calculator_form`

**Email Content:**
```
Novo Orçamento Solicitado

Nome: {{name}}
Empresa: {{company}}
Email: {{email}}
WhatsApp: {{whatsapp}}

Tipo de Serviço: {{serviceType}}
Complexidade: {{complexity}}
Urgência: {{urgency}}

Valor Estimado: R$ {{totalPrice}}
Prazo Estimado: {{totalDays}} dias

---
Enviado via MangoTech - Calculadora de Orçamento
```

4. Clique em **"Save"**
5. Copie o **Template ID** (exemplo: `template_abc123xyz`)

## Passo 4: Obter Chaves de API

1. No dashboard, clique em **"Account"** (ícone de engrenagem)
2. Clique em **"API Keys"**
3. Copie sua **Public Key** (exemplo: `abc123xyz`)

## Passo 5: Adicionar Variáveis de Ambiente

No arquivo `.env.local` (ou na configuração do seu projeto):

```
VITE_EMAILJS_SERVICE_ID=service_abc123xyz
VITE_EMAILJS_TEMPLATE_ID=template_abc123xyz
VITE_EMAILJS_PUBLIC_KEY=abc123xyz
VITE_EMAILJS_TO_EMAIL=mangotechcontact@gmail.com
```

## Passo 6: Instalar EmailJS

```bash
npm install @emailjs/browser
```

## Passo 7: Usar no Componente

O componente `BudgetCalculator.tsx` já está configurado para usar EmailJS. Quando o usuário preenche o formulário e clica em "Enviar Orçamento", os dados serão enviados automaticamente para o email configurado.

## Variáveis de Template Disponíveis

- `name` - Nome do cliente
- `company` - Nome da empresa
- `email` - Email do cliente
- `whatsapp` - Número de WhatsApp
- `serviceType` - Tipo de serviço selecionado
- `complexity` - Nível de complexidade
- `urgency` - Urgência do projeto
- `totalPrice` - Valor total estimado
- `totalDays` - Prazo estimado em dias

## Teste

1. Preencha o formulário da calculadora
2. Clique em "Enviar Orçamento"
3. Verifique seu email para confirmar que o email foi recebido

## Troubleshooting

### Email não está sendo enviado
- Verifique se as variáveis de ambiente estão corretas
- Confirme que o Service ID e Template ID estão corretos
- Verifique o console do navegador para erros

### Erro de autenticação
- Verifique se a Public Key está correta
- Confirme que a conta do EmailJS está ativa

### Template não encontrado
- Verifique se o Template ID está correto
- Confirme que o template foi salvo no EmailJS
