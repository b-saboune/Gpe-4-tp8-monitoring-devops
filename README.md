# 🚀 Monitoring Stack - TP DevOps Séance 8

## Architecture

```
[Mon App Node.js :8080] ──expose /metrics──►
[Node Exporter :9100]   ──expose /metrics──►  [Prometheus :9090] ──► [Grafana :3001]
[Prometheus :9090]      ──expose /metrics──►              │
                                                          ▼
                                                  [Alertmanager :9093]
```

## Services

| Service        | URL                       | Credentials     |
|---------------|---------------------------|-----------------|
| Application   | http://localhost:8080      | -               |
| Prometheus    | http://localhost:9090      | -               |
| Grafana       | http://localhost:3001      | admin / admin123|
| Alertmanager  | http://localhost:9093      | -               |
| Node Exporter | http://localhost:9100      | -               |

## Démarrage rapide

```bash
# 1. Cloner / se placer dans le dossier
cd monitoring-stack

# 2. Démarrer tous les services
docker-compose up -d

# 3. Vérifier que tout tourne
docker-compose ps

# 4. Voir les logs
docker-compose logs -f
```

## Structure du projet

```
monitoring-stack/
├── docker-compose.yml              # Orchestration des 5 services
├── prometheus.yml                  # Config Prometheus (scrape + alerting)
├── alert_rules.yml                 # Règles d'alertes Prometheus
├── node-app/
│   ├── Dockerfile                  # Build de l'app Node.js
│   ├── app.js                      # Code de l'application
│   └── package.json                # Dépendances Node.js
├── alertmanager/
│   └── alertmanager.yml            # Config Alertmanager
└── grafana/
    └── provisioning/
        ├── datasources/
        │   └── prometheus.yml      # Datasource auto-configurée
        └── dashboards/
            ├── dashboard-provider.yml
            └── nodejs-dashboard.json  # Dashboard pré-configuré
```
