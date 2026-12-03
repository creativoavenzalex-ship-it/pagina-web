#!/bin/bash
# Publica el sitio de AVENZA LEX en Vercel. Haz doble clic en este archivo.
cd "$(dirname "$0")" || exit 1
echo ""
echo "=== Publicando AVENZA LEX en Vercel ==="
echo ""
if ! command -v npm >/dev/null 2>&1; then
  echo "No se encontró Node.js. Instálalo desde https://nodejs.org (versión LTS) y vuelve a abrir este archivo."
  read -r -p "Presiona Enter para cerrar..."; exit 1
fi
echo "1/3 Instalando dependencias..."
npm install --no-audit --no-fund || { read -r -p "Error instalando. Enter para cerrar..."; exit 1; }
echo ""
echo "2/3 Comprobando que el sitio compila..."
npm run build || { read -r -p "El sitio no compiló. Enter para cerrar..."; exit 1; }
echo ""
echo "3/3 Subiendo a Vercel (producción)."
echo "    La primera vez se abrirá el navegador para iniciar sesión en Vercel"
echo "    y te hará unas preguntas: responde Enter (valores por defecto) a todas."
echo ""
npx --yes vercel@latest --prod
echo ""
echo "Si ves una URL que termina en .vercel.app, el sitio ya está al aire."
read -r -p "Presiona Enter para cerrar..."
