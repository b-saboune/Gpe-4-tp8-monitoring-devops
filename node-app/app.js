const express = require('express');
const promClient = require('prom-client');
const app = express();

// =============================================
// REGISTRE = liste de toutes nos métriques
// =============================================
const register = new promClient.Registry();

// Métriques automatiques : CPU, RAM, event loop, etc.
promClient.collectDefaultMetrics({ register });

// =============================================
// MÉTRIQUES PERSONNALISÉES
// =============================================

// 1. Compteur de requêtes HTTP (par méthode, route, statut)
const httpCounter = new promClient.Counter({
  name: 'http_requests_total',
  help: 'Nombre total de requetes HTTP',
  labelNames: ['method', 'route', 'status'],
  registers: [register]
});

// 2. Histogramme de durée des requêtes
const httpDuration = new promClient.Histogram({
  name: 'http_request_duration_seconds',
  help: 'Durée des requêtes HTTP en secondes',
  labelNames: ['method', 'route'],
  buckets: [0.01, 0.05, 0.1, 0.5, 1, 2, 5],
  registers: [register]
});

// 3. Jauge : nombre de requêtes en cours
const activeRequests = new promClient.Gauge({
  name: 'http_active_requests',
  help: 'Nombre de requêtes HTTP en cours de traitement',
  registers: [register]
});

// =============================================
// MIDDLEWARE : mesure automatique de chaque route
// =============================================
app.use((req, res, next) => {
  activeRequests.inc();
  const end = httpDuration.startTimer({ method: req.method, route: req.path });
  res.on('finish', () => {
    activeRequests.dec();
    end();
    httpCounter.inc({ method: req.method, route: req.path, status: res.statusCode });
  });
  next();
});

// =============================================
// ROUTES
// =============================================

// Route principale
app.get('/', (req, res) => {
  res.send(`
    <h1>🚀 App Node.js avec Monitoring</h1>
    <p>Métriques disponibles sur <a href="/metrics">/metrics</a></p>
    <p>Statut : <a href="/health">/health</a></p>
  `);
});

// Route /metrics : Prometheus vient lire ici
app.get('/metrics', async (req, res) => {
  res.set('Content-Type', register.contentType);
  res.end(await register.metrics());
});

// Route /health : vérification que l'app est vivante
app.get('/health', (req, res) => {
  res.json({ status: 'ok', uptime: process.uptime(), timestamp: new Date().toISOString() });
});

// Route /error : simule une erreur pour tester les alertes
app.get('/error', (req, res) => {
  res.status(500).json({ error: 'Erreur simulée pour les tests' });
});

// =============================================
// DÉMARRAGE
// =============================================
app.listen(3000, () =>
  console.log('✅ App démarrée sur le port 3000')
);
