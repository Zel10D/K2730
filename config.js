// ====== CONFIGURATION DU SITE K2730 ======
// 1) Colle ici la configuration de ton application web Firebase
//    (Console Firebase > Paramètres du projet > Vos applications > SDK setup and configuration > Config).
// 2) Mets les adresses Gmail des admins dans la liste "admins".
//    Les mêmes adresses doivent être dans les règles Firestore (fichier firestore.rules).
window.K2730_CONFIG = {
  firebase: {
    apiKey: "AIzaSyC29BpbDwWp2MrJREE6ZQcQ0gkZEA4L1Ck",
    authDomain: "k2730-tracker.firebaseapp.com",
    projectId: "k2730-tracker",
    storageBucket: "k2730-tracker.firebasestorage.app",
    messagingSenderId: "606262808950",
    appId: "1:606262808950:web:9f5e5ca9b4762ec253ea57"
  },
  admins: [
    "charlesfortier19@gmail.com","30direwolves@gmail.com"
  ]
};
