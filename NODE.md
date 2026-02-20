# Actualizar Node.js en tu Mac (macOS)

Este proyecto recomienda **Node.js 24.x** (LTS actual, estable en feb 2026).

## Opción 1: Con nvm (recomendado si ya lo usas)

Tienes `nvm` en tu sistema. En la raíz del proyecto hay un `.nvmrc` con `24`.

```bash
# Instalar y usar Node 24 LTS
nvm install 24
nvm use 24

# En este proyecto, desde la carpeta cumpleanos-landing:
nvm use
```

Para que sea la versión por defecto:

```bash
nvm alias default 24
```

## Opción 2: Con Homebrew

```bash
# Actualizar Homebrew y Node
brew update
brew upgrade node

# Si Node 24 no está disponible, instalar la fórmula más reciente
brew install node@24
```

## Opción 3: Descarga directa

1. Entra en [https://nodejs.org](https://nodejs.org)
2. Descarga la versión **LTS** (24.x)
3. Ejecuta el instalador para macOS

## Comprobar versión

```bash
node -v   # Debería ser v24.x.x
npm -v
```

Después, en el proyecto:

```bash
cd cumpleanos-landing
npm install
npm run dev
```
