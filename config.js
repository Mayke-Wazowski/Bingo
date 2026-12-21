// =========================================================================
// CONFIGURAÇÃO DO FIREBASE — COLE SUAS CREDENCIAIS AQUI (ÚNICO ARQUIVO!)
// =========================================================================
// 1. Acesse https://console.firebase.google.com/ e abra seu projeto.
// 2. Vá em Configurações do Projeto (ícone de engrenagem) > Seus apps (Web).
// 3. Copie os valores do objeto firebaseConfig e substitua abaixo.
// 4. Certifique-se de que o "Realtime Database" está criado e copie a
//    "databaseURL" exata (ex: https://meu-bingo-default-rtdb.firebaseio.com).
// 5. Enquanto esses valores de exemplo não forem trocados, o sistema funciona
//    automaticamente em "Modo Teste Local" (entre abas do mesmo navegador).

window.FIREBASE_CONFIG = {
  apiKey: "COLE_SUA_API_KEY_AQUI",
  authDomain: "SEU_PROJETO.firebaseapp.com",
  databaseURL: "https://SEU_PROJETO-default-rtdb.firebaseio.com",
  projectId: "SEU_PROJETO",
  storageBucket: "SEU_PROJETO.firebasestorage.app",
  messagingSenderId: "000000000000",
  appId: "1:000000000000:web:0000000000000000"
};

// Caminho raiz no Realtime Database (pode manter assim)
window.BINGO_DB_PATH = "bingo_evento";
