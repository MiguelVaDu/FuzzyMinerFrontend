# FuzzyMinerFrontend
  
## API backend esperada

- Método: POST `${PUBLIC_BACKEND_EVALUATE_URL}`
- Cuerpo (ejemplo con códigos):

```json
{
	"CIS": "MED",
	"PRP": "COM",
	"CCT": "BUE",
	# FuzzyMinerFrontend

	Frontend Astro para selección de proveedores en minería de oro con lógica difusa.
	UI moderna, responsive, tema nocturno con acento turquesa, y conexión a backend vía POST.

	## Configuración

	1) Crea `.env` en la raíz con:

	```
	PUBLIC_BACKEND_EVALUATE_URL=http://localhost:5000/evaluate
	```

	2) Instala dependencias y ejecuta en desarrollo:

	```bash
	npm install
	npm run dev
	```

	## Estructura principal

	```
	public/
		LogoFuzzyMiner.png          # Logo y favicon
		mineria.png                 # Imagen del hero (landing)
	src/
		components/
			FiltersForm.tsx           # Formulario de criterios (CIS, PRP, CCT, SF, SP)
			ResultsGrid.tsx           # Contenedor de resultados
			SupplierCard.tsx          # Tarjeta con EP (label + crisp)
			EmptyState.tsx            # Estado vacío
			EvaluatorOrchestrator.tsx # Orquestador (form + resultados usando el hook)
			ui/
				Button.tsx
				Select.tsx
				Card.tsx
				Badge.tsx
				Spinner.tsx
		constants/
			Values.ts                 # Listas CIS/PRP/CCT/SF/SP y mapeo EP
		hooks/
			useEvaluation.ts          # Hook para POST y estados (loading/error/data)
		layouts/
			BaseLayout.astro          # Layout global (tema nocturno + props showNav/navItems)
		pages/
			index.astro               # Landing (sin barra de navegación)
			selection/
				sistemform.astro        # Página de evaluación (solo botón Inicio en header)
			evaluar.astro             # Redirección a /selection/sistemform
		services/
			api.ts                    # Cliente HTTP (usa PUBLIC_BACKEND_EVALUATE_URL)
		styles/
			global.css                # Tema y utilidades globales (modo nocturno/cyan)
		types/
			index.ts                  # Tipos compartidos
	```

	## Rutas

	- `/` Landing con descripción y CTA.
	- `/selection/sistemform` Formulario de evaluación y resultados.

	## API backend esperada

	- Método: POST `${PUBLIC_BACKEND_EVALUATE_URL}`
	- Cuerpo (ejemplo con códigos):

	```json
	{
		"CIS": "MED",
		"PRP": "COM",
		"CCT": "BUE",
		"SF": "SOL",
		"SP": "DEF",
		"includeDetails": true
	}
	```

	- Respuesta mínima:

	```json
	{
		"success": true,
		"result": { "label": "Competitivo", "crisp": 3.2471 }
	}
	```

	## Notas

	- El tema y estilo global se gestionan en `src/styles/global.css` (modo nocturno por defecto, acento turquesa).
	- La landing no muestra barra de navegación; la página de evaluación solo muestra “Inicio”.
	- Si ves archivos de la plantilla inicial (por ejemplo en `src/assets/*`), no están referenciados y puedes eliminarlos.

	## Comandos útiles

	- `npm install`: instala dependencias
	- `npm run dev`: inicia el servidor de desarrollo en http://localhost:4321
	- `npm run build`: genera la versión de producción en `dist/`
	- `npm run preview`: sirve el build localmente para prueba
