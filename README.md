# Dany Pisos — Rascunho do Site

> **Este projeto é um rascunho/protótipo** criado para apresentar à cliente uma ideia visual e funcional do site da **Dany Pisos**. O objetivo é validar o conceito, o layout e a experiência de navegação. Se a cliente gostar do resultado, este material serve como **base para evoluir** — textos, imagens, produtos e funcionalidades podem ser ajustados e expandidos em cima desta estrutura.

Site institucional para a loja **Dany Pisos**, especializada em pisos vinílicos, laminados, porcelanatos e rodapés em **Campinas/SP**.

---

## Sobre o projeto

O site foi pensado para uma loja de revestimentos com atendimento consultivo e foco em conversão via **WhatsApp**. A navegação é simples e direta, com três seções principais:

| Página | Descrição |
|--------|-----------|
| **Início** | Hero com chamada para orçamento, benefícios da loja, categorias de produtos, galeria antes/depois e depoimentos |
| **Catálogo** | Grade de produtos com filtros por categoria, modal de especificações técnicas e botão de orçamento via WhatsApp |
| **Contato** | Formulário de simulação de orçamento (envia dados formatados para o WhatsApp), informações da loja e mapa |

### Funcionalidades implementadas

- Navegação entre páginas sem recarregar o site
- Menu responsivo (desktop e mobile)
- Catálogo com **9 produtos** de exemplo (vinílicos, laminados, porcelanatos e rodapés)
- Filtro por categoria, com atalho a partir da home
- Modal com ficha técnica de cada produto
- Formulário de orçamento que redireciona para o WhatsApp com mensagem pré-preenchida
- Botão flutuante de WhatsApp em todas as páginas
- Layout responsivo e animações de entrada

### Dados de contato (protótipo)

- **Telefone/WhatsApp:** (19) 3397-3244
- **Endereço:** Jardim Carlos Lourenço, Campinas - SP
- **E-mail:** contato@danypisos.com.br
- **Horário:** Seg a Sex 8h–18h | Sáb 8h–13h

> Os dados acima são exemplos do rascunho. Podem ser alterados conforme a necessidade da cliente.

---

## Tecnologias

- [React 19](https://react.dev/)
- [Vite 8](https://vitejs.dev/)
- [Lucide React](https://lucide.dev/) (ícones)
- CSS customizado (sem framework de UI)

---

## Como rodar localmente

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev
```

O site ficará disponível em `http://localhost:5173` (ou outra porta indicada no terminal).

### Outros comandos

```bash
npm run build    # Gera a versão de produção na pasta dist/
npm run preview  # Visualiza o build de produção localmente
npm run lint     # Executa o ESLint
```

---

## Estrutura do projeto

```
src/
├── components/       # Header, Footer, botão WhatsApp
├── pages/            # Home, Catálogo, Contato
├── data/
│   └── products.js   # Categorias e produtos do catálogo
├── styles/           # Estilos globais e por página
├── assets/           # Imagens dos produtos e hero
├── App.jsx           # Roteamento simples entre páginas
└── main.jsx          # Ponto de entrada
```

---

## Próximos passos (se a cliente aprovar)

Este rascunho cobre a estrutura essencial. A partir daqui, é possível evoluir com:

- [ ] Substituir textos, fotos e produtos pelos dados reais da loja
- [ ] Incluir fotos reais de obras e instalações
- [ ] Integrar mapa do Google Maps na página de contato
- [ ] Adicionar mais produtos ao catálogo
- [ ] Publicar o site (Vercel, Netlify, hospedagem própria, etc.)
- [ ] Configurar domínio personalizado (ex: `danypisos.com.br`)
- [ ] SEO avançado, Google Analytics e pixel de conversão
- [ ] Painel administrativo para gerenciar produtos (opcional)

---

## Observações

- Os **depoimentos** e parte do **conteúdo** são fictícios, usados apenas para demonstração visual.
- As **imagens** dos produtos são placeholders para ilustrar o layout.
- O **formulário de contato** não salva dados em banco — apenas formata e envia a mensagem para o WhatsApp.
- Este repositório é um ponto de partida. Tudo pode ser refinado com o feedback da cliente.

---

Desenvolvido por **Lucas**.
