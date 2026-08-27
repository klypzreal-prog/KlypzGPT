# KlypzGPT

Bot Discord AI & Security completo, pronto per il deploy su Render.

Leggi il file `.env.example` per le variabili necessarie.

## Struttura

```
KlypzGPT/
├── src/
├── .env.example
├── .gitignore
├── package.json
├── render.yaml
└── README.md
```

## Installazione locale

1. Copia `.env.example` in `.env` e imposta le variabili.
2. Installa dipendenze:

```bash
npm install
```

3. Registra i comandi (se stai sviluppando in un server):

```bash
npm run register-commands
```

4. Avvia il bot:

```bash
npm start
```

## Variabili d'ambiente necessarie

- `DISCORD_TOKEN` - token del bot (non committare mai)
- `CLIENT_ID` - ID dell'app nel Developer Portal
- `GUILD_ID` - ID del server di sviluppo (opzionale, per registrare comandi velocemente)
- `AI_API_KEY` - API key per il provider LLM
- `AI_MODEL` - modello da utilizzare (es. `gpt-4o`)
- `DATABASE_URL` - URL PostgreSQL (compatibile con Render Postgres)
- `LOG_CHANNEL_ID` - canale dove inviare log
- `MAX_HISTORY_MESSAGES` - numero massimo di messaggi memorizzati per conversazione

## Deploy su Render

1. Crea un nuovo servizio su Render e collega il repository GitHub.
2. Imposta `Build Command` a `npm install` e `Start Command` a `npm start`.
3. Aggiungi le environment variables richieste (`DISCORD_TOKEN`, `DATABASE_URL`, ecc.).
4. Avvia il deploy.

## Gateway Intents richiesti

Abilita nel Developer Portal almeno:

- `GUILD_MESSAGES`
- `GUILDS`
- `GUILD_MEMBERS` (necessario per moderazione/anti-raid)
- `GUILD_MESSAGE_REACTIONS`

Non richiedere permessi inutili.

## Comandi disponibili (sintesi)

- Moderazione: `/ban`, `/kick`, `/timeout`, `/untimeout`, `/warn`, `/warnings`, `/clear`, `/slowmode`, `/lock`, `/unlock`, `/nick`, `/purge`
- Config: `/setlogs`, `/antiraid`, `/antinuke`, `/antispam`
- Utility: `/forget`

## Note sulla sicurezza

- Non inserire mai token o API key nel repository.
- Usa PostgreSQL per persistenza.
- Gestisci permessi e gerarchie in ogni comando.

Per dettagli e istruzioni passo passo, vedi la documentazione nel repository.
