# Manda Brasa — roteiro GitHub (VS Code)

Este pacote contém a versão inicial, cinco patches cumulativos e a versão final de referência. Não copie a versão final por cima da inicial: isso impediria a construção do histórico de branches.

## 1. Preparação
Instale Git, Node.js 18+ e VS Code. Extraia o ZIP completo. Abra **somente** a pasta `manda-brasa-base` no VS Code (Arquivo > Abrir Pasta). A pasta `etapas` precisa permanecer ao lado dela.
Crie um repositório vazio chamado `manda-brasa` em https://github.com/new (sem README, .gitignore ou licença).
Abra Terminal > Novo Terminal e execute:

```sh
git init -b main
git add .
git commit -m "chore: criar estrutura inicial do delivery"
git remote add origin https://github.com/SEU-USUARIO/manda-brasa.git
git push -u origin main
```
Troque SEU-USUARIO pelo login real. Se o Git pedir identidade, configure `git config --global user.name "Seu nome"` e `git config --global user.email "Seu e-mail do GitHub"`. Autentique-se caso solicitado. Se o PowerShell bloquear npm, use `node server.js`.

## 2. Testar localmente
`npm start` e abra http://localhost:3000. Após a branch da API, confira também http://localhost:3000/api/cardapio. Pare o servidor com Ctrl+C antes de executar comandos Git ou use outro terminal.

## 3. Branches
Execute cada bloco na ordem. Cada branch parte da main já atualizada pela anterior. O comando `git apply` aplica os arquivos de alteração incluídos neste pacote; `git diff` permite revisar as mudanças antes de confirmar. Depois de testar, faça commit, push e merge. Os comandos abaixo fazem merge local; se preferir Pull Request pelo GitHub, não execute o merge local: abra o PR, faça merge pelo site, então use `git switch main` e `git pull origin main` antes da próxima branch. Não apague as branches se quiser demonstrá-las.

### 1. feature/api-cardapio
```sh
git switch main
git pull origin main
git switch -c feature/api-cardapio
git apply --check ../etapas/01-api.patch
git apply ../etapas/01-api.patch
git diff
```
Teste: Abra a página sem clicar; confira os 9 produtos e o endpoint /api/cardapio.

```sh
git add -A
git commit -m "fix: carregar cardapio pela API ao abrir a pagina"
git push -u origin feature/api-cardapio
git switch main
git merge --no-ff feature/api-cardapio -m "merge: feature/api-cardapio"
git push origin main
```

### 2. feature/moeda-brasileira
```sh
git switch main
git pull origin main
git switch -c feature/moeda-brasileira
git apply --check ../etapas/02-moeda.patch
git apply ../etapas/02-moeda.patch
git diff
```
Teste: Confira R$ 24,90 no Brasa Clássico e o subtotal da sacola.

```sh
git add -A
git commit -m "feat: formatar precos em reais"
git push -u origin feature/moeda-brasileira
git switch main
git merge --no-ff feature/moeda-brasileira -m "merge: feature/moeda-brasileira"
git push origin main
```

### 3. feature/descricoes-portugues
```sh
git switch main
git pull origin main
git switch -c feature/descricoes-portugues
git apply --check ../etapas/03-traducao.patch
git apply ../etapas/03-traducao.patch
git diff
```
Teste: Confira as descrições do cardápio em português.

```sh
git add -A
git commit -m "feat: traduzir descricoes para portugues"
git push -u origin feature/descricoes-portugues
git switch main
git merge --no-ff feature/descricoes-portugues -m "merge: feature/descricoes-portugues"
git push origin main
```

### 4. feature/filtros-pilulas
```sh
git switch main
git pull origin main
git switch -c feature/filtros-pilulas
git apply --check ../etapas/04-filtros.patch
git apply ../etapas/04-filtros.patch
git diff
```
Teste: Clique em Combos, busque duplo e confira que aparece apenas Combo Duplo.

```sh
git add -A
git commit -m "feat: adicionar filtros por categoria"
git push -u origin feature/filtros-pilulas
git switch main
git merge --no-ff feature/filtros-pilulas -m "merge: feature/filtros-pilulas"
git push origin main
```

### 5. refactor/organizacao-codigo
```sh
git switch main
git pull origin main
git switch -c refactor/organizacao-codigo
git apply --check ../etapas/05-organizacao.patch
git apply ../etapas/05-organizacao.patch
git diff
```
Teste: Confira os módulos separados e teste novamente todas as funções.

```sh
git add -A
git commit -m "refactor: organizar modulos e documentacao"
git push -u origin refactor/organizacao-codigo
git switch main
git merge --no-ff refactor/organizacao-codigo -m "merge: refactor/organizacao-codigo"
git push origin main
```

## 4. Conferir
```sh
git branch -a
git log --oneline --graph --all
```

## Limites
API própria com dados de demonstração, sem banco de dados. Checkout simulado, sem pagamento ou envio real de pedidos. Preços fictícios, ilustrações vetoriais. Configuração básica para Vercel incluída, mas publicação não realizada.
