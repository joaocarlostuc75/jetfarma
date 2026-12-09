/* ============================================================================
   JetFarma — Configuração do Firebase
   ----------------------------------------------------------------------------
   COMO ATIVAR (passo a passo completo no README.md, seção
   "Painel administrativo (Firebase)"):

   1. Crie um projeto no console do Firebase (https://console.firebase.google.com)
      e ative Authentication (e-mail/senha), Cloud Firestore e Storage.
   2. No console, vá em Configurações do projeto > Seus apps > app da Web
      e copie o objeto firebaseConfig.
   3. Cole os valores abaixo, substituindo os "SUA_..." / "SEU_PROJETO".
   4. Mude JETFARMA_FIREBASE_CONFIGURED para true.

   Enquanto a configuração estiver com os valores de exemplo (ou
   CONFIGURED = false), o site continua funcionando exatamente como hoje,
   com os 52 produtos de demonstração embutidos no código. Nada quebra.
   ========================================================================== */

window.JETFARMA_FIREBASE_CONFIG = {
  apiKey: "SUA_API_KEY",
  authDomain: "SEU_PROJETO.firebaseapp.com",
  projectId: "SEU_PROJETO",
  storageBucket: "SEU_PROJETO.appspot.com",
  messagingSenderId: "SEU_SENDER_ID",
  appId: "SEU_APP_ID"
};

/* Mude para true somente depois de colar a configuração real acima. */
window.JETFARMA_FIREBASE_CONFIGURED = false;
