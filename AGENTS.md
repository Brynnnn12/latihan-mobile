# Expo SDK 56 — File-based routing

Read **versioned** docs at https://docs.expo.dev/versions/v56.0.0/ before writing any code.

## Architecture

- **Entrypoint**: `expo-router/entry` (set in `package.json` `"main"`)
- **Routing**: file-based under `src/app/` (Expo Router). All application code goes in `src/`, only screens/layouts in `src/app/`.
- **Path aliases** (tsconfig): `@/*` → `./src/*`, `@/assets/*` → `./assets/*`
- **Experiments on**: `typedRoutes`, `reactCompiler`
- **`example/` directory** is gitignored stale template code — do not touch it. Use `npm run reset-project` to archive `src/` + `scripts/` there and start fresh.

## Commands

```bash
npm start          # expo start
npm run android    # expo start --android
npm run ios        # expo start --ios
npm run web        # expo start --web
npm run lint       # expo lint (not configured yet — run `npx expo lint` first)
npm run reset-project  # archive src/ + scripts/ to example/, create blank src/app/
```

No test framework is configured. For typechecking: `npx tsc --noEmit`.

## Tooling

- Package manager: **npm** (`package-lock.json`)
- VSCode extension: `expo.vscode-expo-tools`
- `source.fixAll`, `source.organizeImports`, `source.sortMembers` run on save
- Generated native folders (`/ios`, `/android`) are gitignored
