# 🎯 Plugin Architecture Cheat Sheet

## En Una Página

```
PLUGIN SYSTEM = Kernel + EventBus + Isolated Plugins

Kernel:
  ├─ PluginManager (orquesta todo)
  ├─ EventBus (comunicación única)
  ├─ PluginContext (inyecta deps)
  └─ Error Isolation (protege)

Plugins:
  ├─ Analytics (track events)
  ├─ Feature Flags (A/B testing)
  ├─ Push Notifications (async)
  └─ Custom (tu código)

Comunicación: SOLO por eventos
┌─────────────┐
│  Plugin A   │  NO tiene referencia a Plugin B
└─────┬───────┘
      │ emit("event:x")
      ↓
   EventBus
      ↓
┌─────────────┐
│  Plugin B   │  Escucha("event:x")
└─────────────┘
```

## Flujo de Boot

```
1. PluginManager.initialize()
   ├─ Fetch remote config
   ├─ Build dependency graph
   └─ Topological sort

2. Load plugins en orden
   ├─ Analytics (no deps)
   ├─ FeatureFlags (no deps)
   └─ CustomPlugin (deps on FeatureFlags)

3. Each plugin.initialize()
   ├─ Setup
   ├─ Subscribe to events
   └─ Ready

4. emit("app:ready")
   └─ App fully functional
```

## Eventos Clave

```
App Lifecycle:
  app:launching
  app:didFinishLaunching  ← PluginManager emite aquí
  app:didBecomeActive
  app:willResignActive
  app:didEnterBackground
  app:willEnterForeground
  app:willTerminate

Navigation:
  navigation:will
  navigation:didFinish
  navigation:failed

Plugin Status:
  plugin:initialized
  plugin:failed
  plugin:disabled

Custom:
  analytics:tracked
  featureFlags:updated
  notification:received
```

## Aislamiento = 5 Capas

```
┌─ LAYER 1: Try-Catch
│  Cada operación en try {}
│
├─ LAYER 2: Timeout
│  Max 5s por operation
│
├─ LAYER 3: Resource Monitor
│  Memory, CPU, queue size
│
├─ LAYER 4: Permission Check
│  Plugin solo accede lo permitido
│
└─ LAYER 5: State Rollback
   Si falla: recover limpio
```

## Crear Plugin (Template)

```swift
final class MyPlugin: Plugin {
    let id = "my_plugin"
    let metadata = PluginMetadata(
        id: "my_plugin",
        displayName: "My Plugin",
        version: Version(major: 1, minor: 0, patch: 0),
        minAppVersion: Version(major: 1, minor: 0, patch: 0),
        canFail: true,
        events: PluginEventDeclaration(
            listen: ["app:didFinishLaunching"],
            emit: ["myPlugin:done"]
        )
    )
    
    func initialize(context: PluginContext) throws {
        context.logger.info("Initialized", pluginId: id)
    }
    
    func deinitialize() throws {}
}

// Registrar:
PluginRegistry.allPlugins += [
    PluginDefinition(
        metadata: MyPlugin().metadata,
        instance: { MyPlugin() }
    )
]
```

## Usar Plugin en ViewController

```swift
// Track event
if let analytics = pluginManager.getPlugin("analytics") as? AnalyticsPlugin {
    analytics.trackEvent("screen_opened", properties: ["name": "Home"])
}

// Check feature flag
if let flags = pluginManager.getPlugin("feature_flags") as? FeatureFlagsPlugin {
    if flags.isEnabled("new_ui") {
        loadNewUI()
    } else {
        loadOldUI()
    }
}

// Emit navigation event
await pluginManager.eventBus.publish(
    NavigationEvent(.didNavigate, target: "HomeViewController")
)
```

## Listener Pattern

```swift
// Crear listener
class MyEventListener: EventListener {
    func canHandle(_ event: Event) -> Bool {
        return event is NavigationEvent
    }
    
    func handle(_ event: Event) async throws {
        if let navEvent = event as? NavigationEvent {
            print("Navigated to: \(navEvent.target)")
        }
    }
}

// Registrar
let listener = MyEventListener()
await pluginManager.eventBus.subscribe(
    to: "navigation:didFinish",
    priority: 10,
    listener: listener
)

// Automático: cuando se emita navigation:didFinish
// → listener.handle() es llamado
```

## Dependency Graph

```
If Plugin A depends on Plugin B:
  A → B (edge A→B)

App valida:
  ✓ No hay ciclos (A→B→C→A prohibido)
  ✓ B existe
  ✓ B versión correcta
  ✓ Orden: B antes que A

Result: topologicalSort() = [B, A]
```

## Error Handling

```
Plugin.initialize() throws:
  ├─ Si canFail=true
  │  └─ Catch error → disable plugin → app continúa
  └─ Si canFail=false
     └─ Error fatal → app no bootea (¡evita esto!)

Durante ejecución:
  ├─ Si timeout > 5s → plugin deshabilitado
  ├─ Si memoria > quota → throttle
  └─ Si permiso denegado → rejected

Result: App nunca crashea por plugin
```

## Métricas to Monitor

```
Startup Impact:
  Base boot time: X ms
  + Plugins overhead: < 200 ms
  Total: X + 200 ms

Per Plugin:
  ✓ Enabled/disabled status
  ✓ Init time
  ✓ Memory usage
  ✓ Event subscription count

Per Event:
  ✓ Total published
  ✓ Handlers called
  ✓ Average latency
  ✓ Max latency (p99)
```

## Testing Patterns

```swift
// Test plugin initialization
func testPluginInit() async throws {
    let plugin = AnalyticsPlugin()
    let context = createMockContext()
    try plugin.initialize(context: context)
    XCTAssert(plugin.isReady)
}

// Test event delivery
func testEventBus() async throws {
    var received = false
    let listener = TestListener { received = true }
    await eventBus.subscribe(to: "test", listener: listener)
    await eventBus.publish(TestEvent())
    XCTAssertTrue(received)
}

// Test dependencies
func testDependencyGraph() throws {
    let graph = DependencyGraph()
    graph.addNode("A")
    graph.addNode("B")
    graph.addEdge(from: "B", to: "A")
    XCTAssertFalse(graph.hasCycle())
}
```

## Troubleshooting Rápido

```
Problema              | Causa                  | Solución
─────────────────────────────────────────────────────────
Plugin no carga       | No en PluginRegistry   | Agregar
                      | Versión incompatible   | Updatear
                      | Dependencia missing    | Agregar

Evento no llega       | Listener no suscrito   | Subscribe antes publish
                      | Event ID incorrecto    | Validar ID
                      | Listener.canHandle()   | Debugg canHandle()

Performance lenta     | Plugin bloqueante       | Usar async/await
                      | Muchos listeners       | Optimize listeners

App crashea           | canFail=false + error  | Cambiar a true
                      | Memory leak            | Check deinitialize()
```

## Prioridades en Eventos

```
Priority 0 (default): Normal listeners
Priority 10:          Important
Priority 100:         Critical (crash reporting)

Listeners ejecutan en orden descendente de priority.
Useful para asegurar que critical listeners van primero.

Example:
  CrashReporting: priority 100 ← Primero
  Analytics: priority 10       ← Segundo
  Logger: priority 0            ← Último
```

## Remote Configuration

```swift
// Fetch remote config
let config = try await PluginConfigurationManager.shared.fetchRemote()

// Structure:
{
    "enabledPlugins": ["analytics", "feature_flags"],
    "featureFlags": {
        "new_ui": true,
        "beta_feature": false
    },
    "disabledPlugins": []
}

// Uso:
let enabledSet = Set(config.enabledPlugins)
let pluginsToLoad = PluginRegistry.allPlugins.filter { 
    enabledSet.contains($0.metadata.id)
}
try await pluginManager.initialize(with: pluginsToLoad)
```

## Permissions System

```swift
enum PluginPermission {
    case accessNetwork
    case accessUserDefaults
    case accessCrashReporting
    case accessLogs
    case accessLocation
    case accessNotifications
}

// Declarar en metadata:
let metadata = PluginMetadata(
    permissions: [.accessNetwork, .accessNotifications],
    // ...
)

// Kernel enforces:
// Plugin solo puede acceder lo que declara
// (Ideal: agregar runtime enforcement)
```

## Feature Flags Pattern

```swift
// Remote control:
Remote Config: { "feature_x": true/false }
             ↓
FeatureFlagsPlugin
             ↓
App Code: if isEnabled("feature_x")

Ventajas:
  ✓ Sin deploy para cambio
  ✓ A/B testing
  ✓ Gradual rollout (10% → 50% → 100%)
  ✓ Instant rollback
```

## Versioning Strategy

```
Plugin: 1.2.3
  Major.Minor.Patch

Compatibility:
  Plugin v1.0.0 requires app v>=1.0 <2.0
  
  Validation:
    ✓ app >= minAppVersion
    ✓ all dependencies exist
    ✓ dependencies compatible
    
Semantic Versioning:
  1.0.0 → 1.0.1: bugfix
  1.0.0 → 1.1.0: new feature
  1.0.0 → 2.0.0: breaking change
```

## Performance Tips

```
✅ DO:
  - Use async/await
  - Batch operations
  - Cache aggressively
  - Subscribe to specific events
  - Use priority for critical listeners
  - Lazy initialize heavy resources

❌ DON'T:
  - Block main thread
  - Make synchronous network calls
  - Store large state per event
  - Subscribe to all events
  - Spin up threads carelessly
  - Load everything on init
```

## Resumen de Archivos

```
02-PluginCore.swift     ← El código que usarás
03-BuiltInPlugins.swift ← Ejemplos funcionales
04-PluginSystem.kt      ← Para Android
01-ARCHITECTURE.md      ← Explicación detallada
05-IMPLEMENTATION_GUIDE ← Paso a paso
07-REAL_WORLD_CASES     ← Problemas reales
08-QUICK_REFERENCE      ← Este tipo de cosas
09-INDEX.md            ← Mapa de navegación
```

## Una Oración por Principio

| Principio | Explicación |
|-----------|-------------|
| **IoC** | El kernel controla a los plugins, no al revés |
| **Event-Driven** | Plugins hablan por eventos, no directamente |
| **Isolation** | Un crash = plugin deshabilitado, app sigue |
| **Zero Coupling** | Plugins no se conocen, solo el EventBus |
| **Type Safe** | Errores en compile-time, no runtime |
| **Async** | UI nunca bloquea, todo en background |
| **Fail Safe** | Sin plugins: app funciona, features degradadas |
| **Scalable** | Agregar plugins sin tocar core |

## Checklist Pre-Production

```
Architecture:
  ✓ Dependencias validadas
  ✓ No hay ciclos
  ✓ Topological sort funciona

Code:
  ✓ Todos los plugins compilan
  ✓ No hay memory leaks
  ✓ Timeouts configurados

Monitoring:
  ✓ Métricas por plugin
  ✓ Error reporting
  ✓ Dashboard setup

Runbooks:
  ✓ Plugin falla → como actuar
  ✓ Event bus backed up → como diagnosticar
  ✓ Memory spike → como debuggear
```

---

## Ver También

- Explicación completa: [01-ARCHITECTURE.md](01-ARCHITECTURE.md)
- Código Swift: [02-PluginCore.swift](02-PluginCore.swift)
- Ejemplos: [03-BuiltInPlugins.swift](03-BuiltInPlugins.swift)
- Casos reales: [07-REAL_WORLD_CASES.md](07-REAL_WORLD_CASES.md)
- Índice: [09-INDEX.md](09-INDEX.md)

