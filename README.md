# JetFarma — Saúde que chega voando

Modelo de site de farmácia com delivery, da **Apps do Jota** (Tucuruí-PA).

Site demonstrativo para vender um similar a farmácias e drogarias: catálogo com busca, carrinho, pedido no WhatsApp e entrega por bairro.

## O que o modelo tem

- Catálogo com 52 produtos fictícios em categorias: Medicamentos, Uso Controlado, Suplementos, Materiais Técnicos, Vitaminas, Pele e Beleza, Bebê e Família, Higiene e Saúde em Casa
- Busca ao vivo, filtros por categoria e ordenação
- Carrinho com checkout no WhatsApp (pedido formatado, com nome e telefone do cliente; a sacola é limpa após o envio para não duplicar o pedido)
- Entrega por bairro: R$ 5,00 fixo para bairros de Tucuruí em pedidos até R$ 20,00; **frete grátis acima de R$ 20,00**; Vilas Permanente, Tropical e Vila Marabá com frete fixo de R$ 10,00
- Medicamentos de uso controlado e antibióticos com receita obrigatória passam pela pergunta **"Tem receita? Sim / Não"** por item: sem receita, só aquele item é bloqueado e o restante do pedido segue
- Envio de receita pelo WhatsApp após o pedido
- Modo claro/escuro

## Dados

Produtos, preços e endereço são **fictícios** (demonstração). O contato no modelo é o WhatsApp da Apps do Jota: (94) 98102-8614.

## Arquivos

- `index.html` — a loja (site público)
- `admin.html` — painel administrativo (login + cadastro de produtos)
- `firebase-config.js` — configuração do Firebase (com valores de exemplo; colar a config real do projeto)
- `firestore.rules` — regras do Firestore (leitura pública só de produtos ativos; escrita SOMENTE de administradores, com validação de esquema)
- `storage.rules` — regras do Storage (leitura pública das fotos; upload só de administradores, na pasta do próprio UID, imagens até 5 MB)
- `vercel.json` — cabeçalhos de segurança (CSP, `X-Frame-Options: SAMEORIGIN`)

## Como publicar

Site estático. Pode ser publicado no Vercel, Netlify ou GitHub Pages — basta servir os arquivos da raiz do repositório. O deploy atual é automático pela Vercel a cada push na branch `main` (https://jetfarma.vercel.app).

## Painel administrativo (Firebase)

O painel (`admin.html`) permite ao dono da farmácia cadastrar, editar e excluir produtos — nome, foto, descrição, preço, categoria, estoque, uso controlado e ativo — sem mexer no código. A loja passa a ler os produtos do Firestore automaticamente quando o Firebase está configurado.

### Passo a passo (fazer uma vez, no console do Firebase)

1. **Criar o projeto**
   - Acesse https://console.firebase.google.com e clique em **Adicionar projeto**.
   - Dê um nome (ex.: `jetfarma`) e conclua a criação (o Google Analytics é opcional).

2. **Ativar o Authentication (login do admin)**
   - No menu **Build > Authentication**, clique em **Começar**.
   - Na aba **Método de login**, ative **E-mail/senha**.
   - Na aba **Usuários**, clique em **Adicionar usuário** e crie o acesso do administrador (e-mail + senha forte). É com esse login que se entra no `admin.html`.
   - Anote o **UID** do usuário criado (clique no usuário para ver o UID).

   **Importante — liberar o admin para escrever:** as regras do Firestore e do Storage só permitem escrita a administradores, e o admin é identificado por um documento na coleção `admins`. Sem esse documento, o login funciona mas qualquer tentativa de salvar/excluir produto é negada.
   - Em **Build > Firestore Database**, crie a coleção `admins` e um documento com **ID igual ao UID** do usuário do passo anterior (campo pode ser só `email`, com o e-mail do admin).
   - **Não existe tela de cadastro no site/painel** — contas só são criadas no console. Uma conta criada por fora (pela API do Auth) não consegue escrever nada sem o documento em `admins`.
   - Para trocar a senha depois, use o botão **"Esqueci a senha"** na tela de login do painel.

3. **Criar o banco Firestore**
   - No menu **Build > Firestore Database**, clique em **Criar banco de dados**.
   - Escolha **Iniciar no modo de produção** e a localização mais próxima (ex.: `southamerica-east1` — São Paulo).
   - **Não é preciso criar índice composto:** a loja busca apenas os produtos ativos (`where("active", "==", true)`) e ordena por nome no JavaScript, então a consulta funciona sem nenhuma configuração extra.

4. **Ativar o Storage (fotos dos produtos)**
   - No menu **Build > Storage**, clique em **Começar** e conclua com as regras padrão (elas serão substituídas no passo 6).

5. **Copiar a configuração do app da Web**
   - Em **Configurações do projeto** (ícone de engrenagem) **> Seus apps**, clique no ícone `</>` (Web), registre o app (ex.: `jetfarma-web`) e copie o objeto `firebaseConfig`.
   - Abra o arquivo `firebase-config.js` neste repositório e cole os valores reais, substituindo os `SUA_...` / `SEU_PROJETO`.
   - Mude `JETFARMA_FIREBASE_CONFIGURED` para `true` e faça o commit.

6. **Publicar as regras**
   - **Pela CLI** (recomendado): instale o Firebase CLI (`npm install -g firebase-tools`), rode `firebase login` e `firebase init` (escolha Firestore e Storage, apontando para este projeto), depois `firebase deploy --only firestore:rules,storage`.
   - **Pelo console**: copie o conteúdo de `firestore.rules` em **Firestore Database > Regras > Editar regras > Publicar**, e o de `storage.rules` em **Storage > Regras**.

7. **Cadastrar os produtos**
   - Acesse `admin.html` (ex.: https://jetfarma.vercel.app/admin.html), entre com o e-mail e a senha do passo 2 e cadastre os produtos. Eles aparecem na loja na hora.
   - Enquanto o Firestore estiver vazio, a loja continua exibindo os 52 produtos de demonstração — ou seja, nada some até o primeiro cadastro.

### Modelo de dados (coleção `products`)

| Campo | Tipo | Descrição |
|---|---|---|
| `name` | string | Nome do produto |
| `description` | string | Descrição curta |
| `price` | number | Preço (R$) |
| `oldPrice` | number ou null | Preço antigo (mostra o desconto) |
| `category` | string | `dor`, `controlados`, `vitaminas`, `suplementos`, `tecnicos`, `pele`, `bebe`, `higiene` ou `casa` |
| `stock` | number ou null | Estoque; `0` mostra "Esgotado" na loja |
| `controlled` | boolean | Uso controlado (ativa a pergunta de receita por item) |
| `rx` | boolean | Exige receita (tarja vermelha) |
| `active` | boolean | `false` esconde o produto da loja |
| `photoUrl` | string ou null | URL da foto (upload para o Storage ou URL externa) |
| `icon` | string | Ícone usado quando não há foto |
| `tint` | number (1–6) | Cor do cartão do produto |
| `tag` | string ou null | Selo (ex.: "Oferta") |
| `rating` / `reviews` | number | Avaliação e nº de avaliações (opcionais) |

### Segurança

- A loja lê apenas produtos com `active == true`; o painel (usuário autenticado) lê todos.
- **Escrita só de administradores:** criar, editar ou excluir produtos e enviar fotos exige que o UID do usuário logado exista como documento em `admins/{uid}` (ver passo 2 acima). Contas comuns não escrevem nada.
- As regras validam o esquema do produto (`price` número > 0, `oldPrice` maior que `price` quando preenchido, tamanhos máximos etc.) e as fotos vão para a pasta do próprio UID (`products/{uid}/...`).
- Os scripts do Firebase são carregados com SRI (`integrity`) e o site envia cabeçalhos de segurança via `vercel.json` (CSP e `X-Frame-Options: SAMEORIGIN`).
- **Não compartilhe a senha do admin nem cole credenciais do Firebase em lugar público.** As regras de segurança estão em `firestore.rules` e `storage.rules` — publique-as antes de colocar produtos reais.

## Preço de um similar

- **Tabela: R$ 4.500** — site similar completo, com painel administrativo (Firebase).
- **Promocional à vista / lançamento: R$ 3.900.**
- **Piso de negociação: R$ 3.500** (nunca abaixo).
- O painel admin com Firebase **faz parte do pacote** — a configuração do projeto Firebase é parte da entrega.
- Portfólio: https://appsdojota.dev/jetfarma
