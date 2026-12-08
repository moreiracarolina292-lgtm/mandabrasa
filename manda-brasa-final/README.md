# Manda Brasa 🍔
Delivery demonstrativo feito em HTML, CSS, JavaScript e Node.js.

## Executar
Requer Node.js 18 ou superior. Não há dependências externas.

```bash
npm start
```
Abra http://localhost:3000. A API está em http://localhost:3000/api/cardapio.

## Organização
- `api/cardapio.js`: endpoint GET do cardápio, também utilizado na Vercel.
- `data/menu.js`: dados em português e valores numéricos em reais.
- `public/index.html`: estrutura da interface.
- `public/css/style.css`: identidade visual e responsividade.
- `public/js/app.js`: inicialização e coordenação.
- `public/js/api.js`: consulta HTTP.
- `public/js/catalog.js`: busca, categorias e cartões.
- `public/js/cart.js`: sacola e persistência local.
- `public/js/utils.js`: formatação, categorias e normalização de busca.
- `public/images/`: ilustrações vetoriais originais.
- `server.js`: servidor de desenvolvimento local.

## Funcionalidades
Carregamento imediato da API, mensagens de erro e nova tentativa, preços em BRL, descrições em português, busca sem acentos, filtros combinados com busca, sacola persistente e layout responsivo.

## Limites
Cardápio, preços e marca demonstrativos. Não há checkout real, pagamento, cálculo de frete, banco de dados ou envio de pedido. Ilustrações são vetoriais, não fotografias. Não abra o HTML diretamente: use o servidor.
