// The front door's settings. None of these are secret: they ship to every phone that opens the app.
self.CALVARY_CONFIG = {
  // The web app link from Apps Script (Deploy > Manage deployments), ending in /exec.
  appUrl: 'https://script.google.com/macros/s/AKfycbyb-z9ycXus034MjUw1phJRTjOtGQnNczcu-hcGhMTgwI4hcNkYTtKj8Q0vFFW3cd84/exec',
  firebase: {
    apiKey: 'AIzaSyCW75vf3UuSZGjMO31tSmvOAu3ooRGWMu0',
    authDomain: 'what-s-our-aim.firebaseapp.com',
    projectId: 'what-s-our-aim',
    storageBucket: 'what-s-our-aim.firebasestorage.app',
    messagingSenderId: '277096809201',
    appId: '1:277096809201:web:6352fc924ac28a875a1f50'
  },
  // Firebase › Project settings › Cloud Messaging › Web Push certificates.
  vapidKey: 'BAA4GJuXGVxvyGMNZZP6voyDH_F0VtEuHhmycJc4rOxehdcd0MJG1Gg7aaLuadlu0YowBikfvnG0bpaMaH6FdQE'
};
