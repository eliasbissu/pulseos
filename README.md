# PulseOS

PulseOS es un asistente inteligente para la operación de una empresa. Su propósito es responder de manera clara y accionable: **¿qué tan saludable está mi negocio hoy y qué debo hacer para mejorarlo?**

La aplicación no pretende ser un CRM o ERP tradicional. Integra información comercial y operativa en un Business Health Score de 0 a 100, explica los factores que lo modifican y presenta recomendaciones para mejorar el negocio.

## Aplicación desplegada

La versión interactiva de PulseOS está disponible en:

**[https://pulseos-rose.vercel.app/](https://pulseos-rose.vercel.app/)**

## Funcionalidades

- Dashboard ejecutivo con indicadores de ingresos, utilidad, clientes e inventario.
- Business Health Score calculado mediante siete factores ponderados.
- Explicación de fortalezas, riesgos y oportunidades del negocio.
- Business Insights escritos en lenguaje natural.
- Simulador de escenarios para modificar ventas, precios, gastos, contrataciones y clientes sin alterar los datos reales.
- Registros editables de ventas, clientes, inventario y equipo.
- Creación, edición, búsqueda, eliminación y exportación CSV de registros.
- Alertas clasificadas por prioridad, con filtros y acciones de resolución.
- Objetivos y OKRs con avance actualizable.
- Perfil editable con nombre, cargo y empresa.
- Command Palette mediante `Ctrl + K`.
- Recorrido de bienvenida mostrado durante el primer uso.
- Modos claro y oscuro.
- Diseño responsivo para computadoras, tabletas y teléfonos.
- Persistencia local de información mediante el navegador.

## Business Health Score

El puntaje se recalcula cuando cambian los registros y utiliza los siguientes factores:

| Factor | Peso |
| --- | ---: |
| Tendencia de ventas | 25% |
| Margen de utilidad | 20% |
| Estado del inventario | 15% |
| Retención de clientes | 15% |
| Productividad del equipo | 10% |
| Cumplimiento de tareas | 10% |
| Alertas críticas activas | 5% |

La vista de Insights muestra el aporte de cada factor para que el resultado no sea un número sin explicación.

## Stack tecnológico

- **Next.js 16:** framework de la aplicación y preparación para Vercel.
- **React 19:** componentes, estados e interacciones.
- **TypeScript:** tipado del código.
- **CSS personalizado y Tailwind CSS:** sistema visual, diseño responsivo y temas.
- **Lucide React:** iconografía.
- **Local Storage:** persistencia de perfil, registros, alertas, objetivos y preferencias en el dispositivo.
- **Git y GitHub:** control de versiones y documentación del proceso.
- **Vercel:** despliegue de la aplicación web.

## Arquitectura

La interfaz principal está construida como una aplicación React del lado del cliente. Los módulos comparten un estado operativo común; al modificar ventas, clientes, inventario o equipo, los indicadores y el Health Score se recalculan inmediatamente. La información se serializa en Local Storage para mantenerse después de recargar la página.

```text
app/
├── globals.css       # Sistema visual, temas y diseño responsivo
├── layout.tsx        # Metadatos y estructura raíz
└── page.tsx          # Dashboard, módulos y lógica de negocio
public/               # Recursos públicos
package.json          # Dependencias y scripts
next.config.ts        # Configuración de Next.js
```

## Instalación local

Requisitos:

- Node.js 22 o superior.
- npm o pnpm.

```bash
git clone https://github.com/eliasbissu/pulseos.git
cd pulseos
npm install
npm run dev
```

Después, abre `http://localhost:3000`.

Para validar la versión de producción:

```bash
npm run build
npm start
```

## Uso

1. Completa el recorrido inicial.
2. Abre el perfil desde las iniciales de la esquina superior derecha y personaliza nombre, cargo y empresa.
3. Registra ventas, clientes, productos y colaboradores desde los módulos de Operación.
4. Consulta el Dashboard y la explicación del Health Score.
5. Revisa Insights y atiende las alertas prioritarias.
6. Utiliza el Simulador antes de tomar decisiones importantes.
7. Crea objetivos y actualiza su avance.

## Prompts principales utilizados con IA

Los siguientes prompts resumen las instrucciones que guiaron el desarrollo:

### Definición del producto

> Crear PulseOS como un asistente inteligente para la operación de una empresa, no como CRM o ERP. La experiencia debe responder qué tan saludable está el negocio y qué debe hacerse para mejorarlo.

### Business Health Score

> Crear un puntaje de 0 a 100 calculado con ventas, margen, inventario, retención, productividad, tareas y alertas. El resultado debe ser explicable, mostrando fortalezas, áreas de mejora y recomendaciones.

### Módulos inteligentes

> Añadir Business Insights en lenguaje natural, un simulador de escenarios en tiempo real, notificaciones priorizadas, actividad reciente, objetivos empresariales y una Command Palette con Ctrl + K.

### Experiencia y diseño

> Diseñar una aplicación SaaS profesional, moderna y minimalista, en español, con azul oscuro, blanco, acentos azules, modo claro y oscuro, tipografía limpia y experiencia premium.

### Funcionalidad

> Convertir la demostración en una aplicación funcional con datos editables, persistencia local, registros operativos conectados al Health Score, filtros, exportación y perfil personalizable.

## Proceso de desarrollo con IA

La IA se utilizó como herramienta de apoyo para:

- Transformar la idea inicial en una arquitectura de producto.
- Proponer la identidad visual y jerarquía de información.
- Generar componentes y estilos responsivos.
- Implementar cálculos e interacciones.
- Detectar funciones incompletas y convertirlas en flujos utilizables.
- Validar compilaciones y preparar la documentación.

Las decisiones de producto, requisitos y revisiones fueron proporcionadas y aprobadas por el responsable del proyecto. El desarrollo fue iterativo: primero se creó el dashboard, después se añadió personalización y finalmente se conectaron los módulos operativos con el Health Score.

## Limitaciones conocidas

- La información se almacena en el navegador y no se sincroniza entre dispositivos.
- No existe autenticación ni base de datos en la nube.
- Los datos iniciales son demostrativos.
- Algunas proyecciones utilizan supuestos financieros simplificados y no sustituyen asesoría profesional.

## Mejoras futuras

- Autenticación y cuentas de usuario.
- Base de datos para sincronización entre dispositivos.
- Importación de archivos Excel y CSV.
- Gestión detallada de gastos y flujo de efectivo.
- Reportes PDF y Excel avanzados.
- Integraciones bancarias, contables y de comercio electrónico.
- Modelos de predicción basados en el historial real del negocio.

## Autoevaluación

El resultado cumple el objetivo principal de convertir datos empresariales en una lectura clara y accionable. Los logros más importantes son la identidad visual consistente, el Health Score explicable, la edición de datos y la respuesta inmediata de los indicadores.

La principal dificultad fue integrar distintos módulos sin perder el enfoque central del producto. Esto se resolvió compartiendo los registros operativos con el cálculo del Health Score y manteniendo una navegación uniforme.

El aprendizaje más importante fue que una aplicación empresarial no debe limitarse a mostrar métricas: debe explicar su significado, priorizar problemas y orientar al usuario hacia la siguiente acción. Como siguiente evolución, la prioridad sería incorporar una base de datos y autenticación para convertir la persistencia local en una experiencia multiusuario.

## Autor

**Elias Bissu**

Proyecto académico desarrollado con apoyo de inteligencia artificial.
