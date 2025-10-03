#!/bin/bash

# Script de deploy para Base Mini App
# Soporta deploy en Vercel, Netlify y otros servicios

echo "🚀 Iniciando deploy de Base Mini App..."

# Verificar que estamos en el directorio correcto
if [ ! -f "package.json" ]; then
    echo "❌ Error: No se encontró package.json. Ejecuta este script desde la raíz del proyecto."
    exit 1
fi

# Instalar dependencias
echo "📦 Instalando dependencias..."
npm install

# Construir la aplicación
echo "🔨 Construyendo aplicación..."
npm run build

# Verificar que la construcción fue exitosa
if [ ! -d ".next" ]; then
    echo "❌ Error: La construcción falló. Revisa los errores arriba."
    exit 1
fi

echo "✅ Construcción exitosa!"

# Opciones de deploy
echo ""
echo "📋 Opciones de deploy disponibles:"
echo "1. Vercel (recomendado para Next.js)"
echo "2. Netlify"
echo "3. GitHub Pages"
echo "4. Base.app (manual)"
echo "5. Farcaster (manual)"

read -p "Selecciona una opción (1-5): " choice

case $choice in
    1)
        echo "🚀 Deploy en Vercel..."
        if command -v vercel &> /dev/null; then
            vercel --prod
        else
            echo "📝 Instala Vercel CLI: npm i -g vercel"
            echo "📝 Luego ejecuta: vercel --prod"
        fi
        ;;
    2)
        echo "🚀 Deploy en Netlify..."
        if command -v netlify &> /dev/null; then
            netlify deploy --prod --dir=.next
        else
            echo "📝 Instala Netlify CLI: npm i -g netlify-cli"
            echo "📝 Luego ejecuta: netlify deploy --prod --dir=.next"
        fi
        ;;
    3)
        echo "🚀 Deploy en GitHub Pages..."
        echo "📝 Configura GitHub Actions para deploy automático"
        echo "📝 Crea .github/workflows/deploy.yml"
        ;;
    4)
        echo "📱 Deploy en Base.app (manual):"
        echo "1. Ve a https://base.app"
        echo "2. Registra tu aplicación"
        echo "3. Configura la URL de tu aplicación"
        echo "4. Aprovecha las herramientas de distribución"
        ;;
    5)
        echo "📱 Deploy en Farcaster (manual):"
        echo "1. Asegúrate de que tu app esté optimizada para mobile"
        echo "2. Configura los headers apropiados"
        echo "3. Usa el formato de Mini App de Farcaster"
        echo "4. Registra tu Mini App en Farcaster"
        ;;
    *)
        echo "❌ Opción inválida"
        exit 1
        ;;
esac

echo ""
echo "🎉 ¡Deploy completado!"
echo "📱 Tu Mini App está lista para Base y Farcaster"
