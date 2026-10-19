# SULEIMAN — Restaurante

Website de apresentação do restaurante **SULEIMAN**, localizado na Rua Sagrada Esperança, Cuito, Bié, Angola.

## O site inclui

- Página responsiva com identidade visual editorial e navegação adaptada a telemóveis.
- Secções de apresentação, sugestões de menu, experiência, galeria, reservas e localização.
- Filtros de categoria no menu.
- Formulário de pedido de reserva com validação dos campos.
- Ligação para localização através do Google Maps.
- Metadados SEO e Open Graph em português.

## Configuração antes da publicação final

As informações do restaurante estão centralizadas em `src/config/restaurant.ts`.

- Confirmar a morada exata.
- Adicionar o número oficial de WhatsApp em formato internacional, sem espaços, no campo `whatsappNumber`. Enquanto estiver vazio, o formulário informa o visitante de que o envio ainda não está configurado.
- Substituir as sugestões ilustrativas do menu pelos pratos reais, preços e disponibilidade confirmados.
- Substituir as fotografias ilustrativas por fotografias autorizadas do restaurante e dos seus pratos.
- Confirmar o horário de funcionamento e adicionar os contactos oficiais.

O formulário não armazena dados nem confirma automaticamente uma reserva. Quando o contacto de WhatsApp estiver configurado, prepara uma mensagem com os dados introduzidos para o visitante a enviar ao restaurante.

## Desenvolvimento local

Requisitos: Node.js e Bun (ou npm).

```sh
git clone https://github.com/fernandolussath-cmyk/hello-hub.git
cd hello-hub
bun install
bun run dev
```

Para validar a compilação:

```sh
bun run build
```

## Tecnologias

- React
- TypeScript
- TanStack Start / TanStack Router
- Tailwind CSS 4
- lucide-react
