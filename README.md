# echolink-front

## Description 📋

**Résumé** 📝 : **Echolink-front** est un projet réalisé seul qui permet de compléter le projet Back-end
[echolink-back](https://github.com/Diginamic-Echolink/echolink-back), par conséquent, d'exploiter les données côté back
et de les consommer ensuite côté front.

Ce dépôt regroupe l'ensemble du code source et de la documentation du projet front.

## Prérequis ✅

- **Environnement d'exécution** : Node.js 22.18.0.
- **Gestionnaire de dépendances** : npm 10.9.3 (version relevée à l'initialisation).
- **Framework** : Angular 21.
- **Outil de développement** : Angular CLI 21.1.1.
- **Dépendances principales** ⚙️ :
  - `@angular/router` : navigation entre les pages.
  - `@angular/forms` : gestion et validation des formulaires.
  - `@angular/common` : client HTTP via `@angular/common/http`.
  - `rxjs` : gestion des échanges asynchrones.

## Installation et lancement du projet 🚀

Initialisation du projet Angular (styles SCSS) :

```shell
ng new echolink-front
```

Depuis le répertoire du projet :

```shell
npm install
ng serve
```

L'application est accessible à l'adresse `http://localhost:4200`.

## Détails des fonctionnalités implémentées 📌

<details>
  <summary><strong>Navigation</strong> 🧭</summary>

Répertoires : `src/app/layouts/` et `src/app/features/`

- Navigation entre les pages Accueil, Météo, Forum et Contact.
- Identification de la page active.
- Affichage d'un menu utilisateur adapté à l'état de connexion (connexion, profil et déconnexion).

Exemple de référence : utilisation de `RouterLink` et `RouterLinkActive`.

  ```html
  <a routerLink="/weather" routerLinkActive="lien-actif">Météo</a>
  ```

</details>

<details>
  <summary><strong>Authentification</strong> 🔐</summary>

- Connexion et inscription à partir de formulaires réactifs (Reactive Forms).
- Validation des champs et de la confirmation du mot de passe.
- Gestion des messages d'erreur liés à la validation des champs et aux réponses de l'API.
- Possibilité d'afficher ou masquer le mot de passe.
- Déconnexion par suppression du JWT stocké côté navigateur.

</details>

<details>
  <summary><strong>Gestion des messages d'erreur</strong> 🚨</summary>

Les formulaires distinguent les erreurs de validation (champs obligatoires, format, confirmation du mot de passe)
des erreurs retournées lors d'une requête de connexion ou d'inscription.

Exemple de référence (à confirmer avec le code des formulaires) :

  ```typescript
  errorMessage = signal('');

  clearErrorMessage(): void {
    this.errorMessage.set('');
  }
  ```

Dans cet exemple, le callback `error` de `subscribe()` renseigne le signal (par exemple,
`this.errorMessage.set('Échec de la connexion.')`). Le message peut être réinitialisé lors de la
modification d'un champ et le template l'affiche conditionnellement :

  ```html
  @if (errorMessage()) {
    <span role="alert">{{ errorMessage() }}</span>
  }
  ```

</details>

## Architecture du projet 🏗️

<details>
  <summary><strong>Organisation des composants</strong> 🏛️</summary>

Répertoire : `src/app/`

- `layouts/` : structure commune de l'application (Header, navigation et Footer).
- `features/` : composants propres aux pages et fonctionnalités.
- `core/` : services et mécanismes applicatifs transversaux.

Le composant racine assemble la structure commune et affiche les pages au moyen de `RouterOutlet`.

Exemple de référence : *app.html*.

  ```html
  <app-header></app-header>
  <app-nav></app-nav>
  <main>
    <router-outlet></router-outlet>
  </main>
  <app-footer></app-footer>
  ```

</details>

## Composants techniques 🧩

<details>
  <summary><strong>Services</strong> 🔧</summary>

Répertoire : `src/app/core/services/`

- `AuthService`
  - Centralise les requêtes de connexion et d'inscription à l'aide de `HttpClient`.
  - Est fourni à la racine (`providedIn: 'root'`) pour partager l'état d'authentification entre les composants et les Guards.
  - Initialise le token à partir du `localStorage`, puis synchronise le signal lors de la connexion ou de la déconnexion.

<u>Exemple</u> : état d'authentification réactif dans le service.

  ```typescript
  private readonly token = signal<string | null>(localStorage.getItem(this.TOKEN_KEY));
  public readonly tokenRead = this.token.asReadonly();
  public readonly isAuthenticated = computed(() => Boolean(this.token()));
  ```

- `signal()` : permet de stocker une valeur réactive. Celle-ci est lue en appelant le signal (`this.token()`)
  et modifiée à l'aide de `set()`. Angular suit les dépendances à cette valeur afin d'actualiser notamment
  les templates qui la consomment, sans rechargement de la page.
  Dans le service, le signal `token` est initialisé à partir du `localStorage` pour conserver l'état
  d'authentification après un rechargement.

- `asReadonly()` : expose le signal en lecture seule (`tokenRead`) afin que seul le service puisse
  modifier sa valeur à travers les méthodes prévues.

- `computed()` : permet de définir un signal en lecture seule dont la valeur est calculée à partir
  d'un ou de plusieurs autres signaux. Angular mémorise le résultat et le recalcule à la prochaine lecture
  si une dépendance a changé. Ici, `isAuthenticated` dépend de `token` et retourne un booléen grâce à `Boolean()`.
  Il n'est donc pas nécessaire de maintenir manuellement une seconde variable d'état.

Le fonctionnement est le suivant :

- **Connexion ou inscription** : `setToken()` enregistre le JWT dans le `localStorage` et met à jour le signal via `this.token.set(token)`.
  `isAuthenticated()` retourne alors `true`.
- **Déconnexion** : `logout()` appelle `clearToken()`, qui supprime le JWT du `localStorage` et exécute `this.token.set(null)`.
  `isAuthenticated()` retourne alors `false`.

Le Header peut ainsi afficher le menu correspondant à l'état de connexion sans appel HTTP supplémentaire.
`getToken()` retourne le JWT courant, notamment pour les requêtes vers l'API.

Cet état indique la présence du JWT, et non sa validité côté serveur.

</details>

<details>
  <summary><strong>Contrats d'authentification</strong> 📦</summary>

Les interfaces TypeScript définissent les données échangées entre le service d'authentification et l'API REST.
Elles permettent de typer les requêtes envoyées et la réponse attendue.

- `AuthRequestLogin` : email et mot de passe.
- `AuthRequestRegister` : email, mot de passe, code postal et champs facultatifs (`firstName`, `lastName`, `pseudo`) représentés par des valeurs de type `string | null`.
- `AuthResponse` : réponse contenant le JWT généré par le Back-end.

<u>Exemple</u> : contrat de réponse.

  ```typescript
  interface AuthResponse {
    token: string;
  }
  ```

</details>

<details>
  <summary><strong>Guards</strong> 🛡️</summary>

Les Guards permettent de contrôler l'accès aux routes Angular à l'aide de la propriété `canActivate`.

- `authGuard` : réserve l'accès aux utilisateurs authentifiés.
- `guestGuard` : réserve l'accès aux utilisateurs non authentifiés.
- Sans `canActivate` : la route est accessible dans les deux cas, en l'absence d'une autre restriction.

Exemple de référence : configuration dans *app.routes.ts*.

  ```typescript
  { path: 'profile', component: ProfileComponent, canActivate: [authGuard] },
  { path: 'login', component: LoginComponent, canActivate: [guestGuard] },
  { path: '', component: HomeComponent }
  ```

Les Guards contrôlent la navigation côté Front-end.
La sécurisation des ressources reste assurée par le Back-end.

</details>

## Configuration technique ⚙️

- `app.config.ts` : configuration du routeur et du client HTTP.
- `app.routes.ts` : déclaration des routes et association des Guards.
- `src/styles.scss` : styles globaux de l'application.

## Raccordement au Back-end 🔗

Le service d'authentification communique avec l'API REST Spring Boot.

- **URL de base** : `http://localhost:8080/api/v1/auth`
- **Endpoints consommés** :
  - `POST /login` : authentification de l'utilisateur.
  - `POST /register` : création d'un compte utilisateur.
- **Réponse** : JWT retourné dans le champ `token`, puis stocké dans le `localStorage` sous la clé `access_token`.

<u>Exemple</u> : méthode de connexion du `AuthService`.

```typescript
login(request: AuthRequestLogin): Observable<AuthResponse> {
  return this.http.post<AuthResponse>(`${this.apiUrl}/login`, request).pipe(
    tap((response) => {
      this.setToken(response.token);
    }),
  );
}
```

- `HttpClient.post<AuthResponse>()` : envoie les données de connexion et type la réponse attendue.
- `Observable<AuthResponse>` : représente le résultat asynchrone de la requête ; celle-ci est déclenchée par la souscription du composant.
- `pipe()` : permet de composer un ou plusieurs opérateurs RxJS appliqués à un `Observable`. Il retourne un nouvel `Observable` et ne déclenche pas la requête ; les opérateurs sont exécutés lors de la souscription et de l'émission des valeurs.
- `tap()` : opérateur RxJS permettant d'exécuter un effet secondaire sans transformer les valeurs émises. Dans ce service, il appelle `setToken(response.token)` afin d'enregistrer le JWT dans le `localStorage` et de mettre à jour le signal `token`. La réponse d'origine reste ensuite accessible au composant dans `subscribe()`.

Ainsi, `pipe()` organise les opérateurs à appliquer, tandis que `tap()` définit l'action à effectuer lors de la réception de la réponse.

La méthode `register()` applique le même mécanisme pour l'inscription.

La transmission du JWT repose sur un intercepteur HTTP (`Authorization: Bearer <token>`).
Son implémentation finale et son fonctionnement sur une requête protégée restent à vérifier.

## Contributeurs 👥
