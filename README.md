# InfoTransport - PWA

Prototipo navegable de Progressive Web App para logística de transporte público interurbano en el Gran Resistencia, Chaco.

## 🚀 Características

- **Navegación por Pestañas**: 3 vistas independientes (Inicio, Mapa, Alertas)
- **Diseño Mobile-First**: Bottom navigation bar fija
- **UI Minimalista**: Paleta de colores celeste/azul (sky/blue)
- **Datos Simulados**: Mock data para líneas de colectivos y alertas
- **Componentes Modulares**: Reutilizables y bien estructurados
- **PWA Ready**: Manifest configurado para instalación

## 📁 Estruct del Proyecto

```
src/
├── app/
│   ├── page.tsx              # Página principal con navegación por tabs
│   ├── layout.tsx            # Layout con metadata PWA
│   └── globals.css           # Estilos globales con Tailwind
├── components/
│   ├── BottomNavigation.tsx  # Barra de navegación inferior (3 tabs)
│   ├── Navbar.tsx            # Header superior (minimal)
│   ├── FakeMap.tsx           # Placeholder de mapa interactivo
│   ├── AlertFeed.tsx         # Feed de alertas críticas
│   ├── BusLineDetail.tsx     # Detalle de línea seleccionada
│   ├── PremiumModal.tsx      # Modal de suscripción premium
│   ├── ReportModal.tsx       # Modal de reporte de contingencias
│   └── views/
│       ├── HomeView.tsx      # Vista de inicio con banner y widgets
│       ├── MapView.tsx       # Vista exclusiva del mapa
│       └── AlertsView.tsx    # Centro de alertas y crowdsourcing
├── data/
│   └── mockData.ts           # Datos simulados (líneas, alertas)
└── types/
    └── index.ts              # Tipos TypeScript
```

## 🎨 Paleta de Colores

- **Fondo principal**: `bg-slate-50` / `bg-sky-50/30`
- **Primario**: `text-sky-500`, `bg-sky-600`, gradientes `from-sky-400 to-blue-600`
- **Secundario**: `text-blue-700`, `bg-blue-600`
- **Alertas**: Tonos rojizos/rosas (`from-orange-400 to-red-500`)

## 🛠️ Tecnologías

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS

## 📦 Instalación

```bash
npm install
npm run dev
```

## 🔥 Vistas Implementadas

### 1. Inicio (HomeView)
- Banner de bienvenida con gradiente celeste/azul
- **Botón/Badge Premium** condicional (Free: botón de suscripción, Premium: badge "Miembro Premium")
- **Banner condicional de venta** (solo Free): "Pásate a Premium por el costo de 3 boletos"
- **Widget exclusivo Premium**: "Alertas Predictivas Activas" con borde dorado
- Widget de "Estado del Servicio" con semáforo
- **Mis Accesos Frecuentes**: 3 líneas favoritas con ETA en tiempo real
- Accesos rápidos a otras secciones
- Estadísticas en tiempo real

### 2. Mapa (MapView)
- Mapa de pantalla completa
- **Buscador interactivo con dropdown de sugerencias**
  - Sugiere líneas al hacer clic (102, 107, 104, etc.)
  - Búsqueda en tiempo real por nombre o empresa
  - Al seleccionar, enfoca automáticamente el colectivo en el mapa
- Marcadores interactivos de colectivos
- Panel de detalle de línea seleccionada

### 3. Alertas (AlertsView)
- Centro de crowdsourcing de incidencias
- Filtros por categoría (Paros, Inundaciones, Tránsito)
- Botón para reportar nuevas incidencias
- Estadísticas de alertas críticas

## 📱 PWA Features

- Manifest JSON configurado
- Bottom navigation nativo
- Offline-ready structure
- Mobile-optimized viewport
- Install prompt capable

## 🎯 Funcionalidades Cableadas

- ✅ Navegación por pestañas con estado local
- ✅ Click en colectivos → abre panel de detalle
- ✅ Reporte de contingencias → agrega alerta al feed
- ✅ Filtros de alertas por categoría
- ✅ Accesos rápidos desde el Home
- ✅ Semáforo de estado de líneas
- ✅ **Botón Premium** → modal de validación comercial
- ✅ **Buscador con dropdown** → sugerencias de líneas
- ✅ **Favoritos en Home** → navegación directa al Mapa con línea seleccionada
- ✅ **Búsqueda interactiva** → enfoca colectivo en tiempo real
- ✅ **Estado Premium global** → toda la UI reacciona al estado de suscripción
- ✅ **Modal Premium con feedback** → pantalla de agradecimiento tras suscribirse
- ✅ **Banner condicional Free/Premium** → venta vs. widget exclusivo
- ✅ **Botón de alarma condicional** → bloqueado con candado (Free) vs. interactivo (Premium)
- ✅ **IA Predictiva bloqueada** → backdrop-blur con overlay de venta (Free) vs. contenido desbloqueado (Premium)

## 🎨 Estados Visuales Premium

### Usuario Free
- Banner de venta en Home
- Botón de alarma deshabilitado con candado
- Sección de IA Predictiva con blur y overlay
- Sin widget de alertas predictivas

### Usuario Premium
- Badge "Miembro Premium" en header
- Widget de "Alertas Predictivas Activas"
- Botón de alarma interactivo con gradiente dorado
- Sección de IA Predictiva desbloqueada con predicciones en tiempo real
- Bordes dorados en widgets exclusivos
