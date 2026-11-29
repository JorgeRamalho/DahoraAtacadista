# Dahora Atacadista

Site da rede Dahora Atacadista para quem compra no supermercado e no atacado, com cartão de vantagens, clube de fidelidade e atendimento no mesmo lugar.

🌐 **Site:** [https://dahora-atacadista.vercel.app/](https://dahora-atacadista.vercel.app/)  
📂 **Repositório:** [github.com/JorgeRamalho/DahoraAtacadista](https://github.com/JorgeRamalho/DahoraAtacadista)

## Sobre

O Dahora Atacadista apresenta a rede que junta supermercado e atacado. O site mostra a marca, o Dahora Card e o Dahora Club, recebe o cadastro do cliente e abre uma área restrita com cartão digital, pontos e histórico de atendimento. O diferencial é tratar a compra do dia a dia e a compra em volume no mesmo cadastro, com perguntas frequentes, canal de dúvidas e SAC 24 horas.

## Funcionalidades

- Página inicial com carrossel, benefícios da rede, jornada da marca e destaque do Dahora Card
- Cadastro do cliente com CPF, endereço e senha, gravado no PostgreSQL, com número de cartão
- Área do Cliente para entrar com e-mail e senha e consultar cartão digital, pontos, ofertas, perfil, chamados e dúvidas
- Páginas do Dahora Card e do Dahora Club, com pontos, milhas, ofertas e sorteios
- Perguntas frequentes, formulário Tire sua dúvida e SAC com número de protocolo
- Aplicativo instalável (PWA), com manifesto e service worker
- Site estático em HTML, CSS e JavaScript na pasta `frontend/`, além do aplicativo Next.js

## Tecnologias

- Next.js 15 e React 19
- TypeScript
- Tailwind CSS
- Node.js
- PostgreSQL e Prisma
- Zod e bcrypt (validação e senha)
- HTML, CSS e JavaScript no front-end estático

## Como executar

```bash
git clone https://github.com/JorgeRamalho/DahoraAtacadista.git
cd DahoraAtacadista
npm install
npm run db:up
npm run db:ready
npm run dev
```

O aplicativo abre em `http://localhost:3010`. Na primeira execução, `npm run dev` cria o `.env` a partir de `.env.example`. O comando `npm run db:up` sobe o PostgreSQL com Docker, quando o Docker está disponível, e `npm run db:ready` aplica as migrações e os dados iniciais. Sem Docker, use `npm run db:embed` no lugar de `npm run db:up`.

Para abrir só o site estático:

```bash
npm run serve:frontend
```

Esse servidor fica em `http://127.0.0.1:5510`. Os formulários dessa versão precisam da API do Next.js no ar.

## Estrutura do projeto

Há documentação extra em [`docs/`](docs/).

| Pasta ou arquivo | Função |
| --- | --- |
| `src/app/` | Páginas e rotas de API |
| `src/components/` | Interface do site, da área do cliente, do SAC e do PWA |
| `prisma/` | Modelo do banco, migrações e dados iniciais |
| `frontend/` | Site estático (HTML, CSS e JavaScript) |
| `docs/` | Arquitetura, histórico e auditoria |
| `public/` | Ícones, manifesto e service worker |

## Autor

**Jorge R. Barbosa**  
💼 LinkedIn: [jorge-ramalho-barbosa-aabb0417b](https://www.linkedin.com/in/jorge-ramalho-barbosa-aabb0417b/)  
👾 GitHub: [JorgeRamalho](https://github.com/JorgeRamalho)  
☎️ Contato: (41) 99143-4153

## Licença

Este projeto está sob a licença MIT.
