# Bingo 75 Bolas — Controle, Telão e Desempate (GitHub Pages + Firebase)

Sistema web completo e leve para rodar um Bingo de 75 bolas sincronizado em tempo real entre um **tablet (apresentador)** e um **projetor / Android TV Box**.

## Arquivos incluídos

- **`index.html`** — Página inicial com links para abrir o Controle, o Telão e a tela de Desempate avulsa (mostra também se o `config.js` já está configurado).
- **`config.js`** — **Único arquivo onde você cola o `firebaseConfig`!** Todas as páginas leem deste arquivo automaticamente.
- **`controle.html`** — Painel do apresentador com:
  - **Trava Antifraude** (ao sortear na pré-visualização, bloqueia novo sorteio até enviar para o telão e abre modal visual bonito com botão **"Entendi"** se tentarem sortear de novo);
  - **M.Ganhadores** (Desempate / Pedra Maior com 2, 3, 4 ou mais participantes, botões **"Preparar Desempate no Telão"**, **"Iniciar Contagem (5s)"** e **"Voltar ao Bingo Normal"**);
  - Grade de conferência (1 a 75), som com mute e botão de reiniciar jogo com confirmação.
- **`telao.html`** — Tela principal escura de alto contraste para projetor/TV Box com bola gigante colorida, grade B-I-N-G-O iluminada, som de roleta, botão discreto **"Tela Cheia"** e **tela de desempate embutida automaticamente** (muda sozinha ao preparar o desempate e volta sozinha ao clicar em **"Voltar ao Bingo Normal"**).
- **`desempate.html`** — Tela de desempate avulsa opcional, com o mesmo visual festivo, contagem regressiva de 5 segundos, revelação simultânea com confetes/troféu dourado e botão discreto **"Tela Cheia"**.

## 1. Onde colar o `firebaseConfig`

1. Abra o arquivo **`config.js`**.
2. Substitua os valores de exemplo dentro de `window.FIREBASE_CONFIG` pelos dados do seu projeto no **Firebase Console** (*Configurações do Projeto > Seus apps > Web*).
3. Confirme que o campo **`databaseURL`** está preenchido com a URL exata do seu **Realtime Database** (ex: `https://meu-projeto-default-rtdb.firebaseio.com`).
4. No Firebase Console, em **Realtime Database > Regras**, deixe em modo de teste para o evento (e depois feche as regras quando encerrar):
```json
{
  "rules": {
    "bingo_evento": {
      ".read": true,
      ".write": true
    }
  }
}
```
> **Dica:** Enquanto você não editar `config.js`, o sistema funciona automaticamente em **Modo Teste Local** entre duas ou mais abas do mesmo navegador (Chrome).

## 2. Como fazer deploy no GitHub Pages

1. Crie um repositório público no GitHub (ex: `bingo-ao-vivo`).
2. Clique em **Add file > Upload files** e envie todos os arquivos desta pasta (`index.html`, `config.js`, `controle.html`, `telao.html`, `desempate.html` e `README.md`) direto na raiz do repositório.
3. Clique em **Commit changes**.
4. Vá em **Settings > Pages**.
5. Em **Build and deployment > Source**, escolha **Deploy from a branch**.
6. Selecione a branch **`main`** (ou `master`), pasta **`/ (root)`**, e clique em **Save**.
7. Em 1–2 minutos seu sistema estará no ar em:
   `https://SEU_USUARIO.github.io/bingo-ao-vivo/`
   - No **tablet**: abra `/controle.html`
   - Na **Android TV Box / projetor**: abra `/telao.html` (e clique uma vez na tela para liberar o som + **Tela Cheia**)
   - Se quiser abrir o desempate em outra aba/tela separada: abra `/desempate.html`
