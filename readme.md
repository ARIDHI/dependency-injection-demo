## Architecture 

dependency-injection-demo/
├── services/
├── pages/
├── interfaces/
├── specs/
├── test-data/
├── wdio.conf.ts
└── tsconfig.json

## Framework
![alt text](image.png)

## Context 
La Dependency Injection (DI) est particulièrement utile dans les frameworks QA Automation de taille moyenne à grande, lorsqu'on veut réduire le couplage entre les composants et faciliter leur évolution.

Voici les principaux contextes dans lesquels tu peux l'utiliser.
1. Changer de technologie sans modifier la logique métier
Exemple : ton framework doit supporter plusieurs modes d'authentification.
- UIAuthentication : connexion via l'interface.
- APIAuthentication : connexion via API.
- MockAuthentication : authentification simulée.
Le LoginService reste identique. Tu changes uniquement la dépendance injectée.
2. Automatisation Web et Mobile
C'est particulièrement intéressant dans un environnement Android + iOS + Web.

Par exemple :
Composant	Implémentation
Web	Selenium / WebdriverIO
Android	Appium Android
iOS	Appium iOS
API	Axios / client HTTP

Tu peux injecter l'adaptateur correspondant à la plateforme sans modifier les scénarios métier.
3. Tests unitaires et Mocking
Tu veux tester un service sans lancer Chrome ni appeler une vraie API.

Tu injectes un Mock à la place de l'implémentation réelle.

Avantages :
- Tests plus rapides.
- Moins de dépendances externes.
- Tests plus isolés et prévisibles.
4. Gestion des environnements
Tu peux injecter différentes configurations selon l'environnement :
- DEV
- QA
- STAGING
- PRODUCTION
Par exemple, un client API différent selon l'URL de l'environnement, sans modifier la logique des tests.
5. Gestion des données de test
Tu peux injecter différents fournisseurs de données :
- JSON local.
- API de test.
- Base de données.
- Générateur de données fictives.
Cela facilite la maintenance et la réutilisation.