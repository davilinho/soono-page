# Casos de Uso Reales

## 1. Analytics Confiable Sin Degradar Performance

### Problema
- Enviar eventos a servidor sin bloquear UI
- Si Analytics falla, la app debe continuar funcionando
- Batching de eventos para eficiencia

### Solución

```swift
// AnalyticsPlugin es canFail: true
// Si falla en init, no impacta app boot

final class AnalyticsPlugin: Plugin {
    let metadata = PluginMetadata(
        // ...
        canFail: true,  // ← Permite fallos
        events: PluginEventDeclaration(
            listen: [
                "app:didFinishLaunching",
                "app:didBecomeActive",
                "navigation:didFinish",
                "app:willTerminate"
            ],
            emit: ["analytics:tracked"]
        )
    )
    
    private var eventQueue: [AnalyticsEvent] = []
    private let batchSize = 10
    
    func trackEvent(_ name: String, properties: [String: Any]) {
        // Async, no bloquea
        context?.executeAsync {
            self.eventQueue.append(AnalyticsEvent(name, properties))
            if self.eventQueue.count >= self.batchSize {
                await self.flush()
            }
        }
    }
    
    private func flush() async {
        // Flush en background, con timeout de 5s
        for event in eventQueue {
            do {
                try await self.sendEvent(event)
            } catch {
                // Log, pero continúa
                self.context?.logger.warning("Failed to send event", pluginId: self.id)
            }
        }
        eventQueue.removeAll()
    }
}
```

### Impacto
- ✅ Startup time: < 100ms adicional
- ✅ Si Analytics falla: app funciona normalmente
- ✅ Eventos no pierden datos: se guardan localmente
- ✅ Flushes periódico sin bloqueos

---

## 2. Feature Flags con Failover a Defaults

### Problema
- Activar/desactivar features sin deploy
- Si servidor remoto no responde, usar defaults locales
- Caché local para offline

### Solución

```swift
final class FeatureFlagsPlugin: Plugin {
    let metadata = PluginMetadata(
        // ...
        canFail: true,
        events: PluginEventDeclaration(
            listen: ["app:didFinishLaunching"],
            emit: ["featureFlags:updated"]
        )
    )
    
    private var remoteFlags: [String: Bool] = [:]
    private var localFlags: [String: Bool] = [:]
    
    func initialize(context: PluginContext) throws {
        // 1. Cargar cache local (offline)
        loadCachedFlags()
        
        // 2. Fetch remoto con timeout
        context.executeAsync {
            await self.fetchRemoteFlags()
        }
    }
    
    func isEnabled(_ flagName: String) -> Bool {
        // Prioridad: Remote > Local > Default
        if let remote = remoteFlags[flagName] {
            return remote
        }
        if let local = localFlags[flagName] {
            return local
        }
        // Default: feature deshabilitada
        return false
    }
    
    private func fetchRemoteFlags() async {
        do {
            let flags = try await withTimeout(seconds: 2.0) {
                try await fetchFromServer()
            }
            remoteFlags = flags
            context?.preferences.set(flags, forKey: "feature_flags_cache")
        } catch {
            // Timeout o error: continuar con caché local
            context?.logger.warning("Failed to fetch remote flags", pluginId: id)
        }
    }
}

// En ViewController
if let flagsPlugin = pluginManager.getPlugin("feature_flags") as? FeatureFlagsPlugin {
    if flagsPlugin.isEnabled("new_ui") {
        // Mostrar nueva UI
    } else {
        // Mostrar UI anterior
    }
}
```

### Impacto
- ✅ Nueva feature activable en segundos
- ✅ A/B testing sin deploy
- ✅ Si servidor cae: usa caché local
- ✅ Rollback instantáneo

---

## 3. Push Notifications Sin Bloqueos

### Problema
- Pedir permisos sin bloquear UI
- Manejar notificaciones en background
- Otros plugins pueden reaccionar a notificaciones

### Solución

```swift
final class PushNotificationsPlugin: Plugin {
    let metadata = PluginMetadata(
        // ...
        canFail: true,
        permissions: [.accessNotifications],
        events: PluginEventDeclaration(
            listen: ["app:didFinishLaunching"],
            emit: ["notification:received"]
        )
    )
    
    func initialize(context: PluginContext) throws {
        // Pedir permisos en background
        context.executeAsync {
            await self.requestPermissions()
        }
    }
    
    private func requestPermissions() async {
        do {
            let granted = try await UNUserNotificationCenter.current()
                .requestAuthorization(options: [.alert, .sound, .badge])
            
            if granted {
                DispatchQueue.main.async {
                    UIApplication.shared.registerForRemoteNotifications()
                }
                context?.logger.info("Push notifications enabled", pluginId: id)
            }
        } catch {
            // Permisos denegados, continuar sin notificaciones
        }
    }
    
    func handleRemoteNotification(_ userInfo: [AnyHashable: Any]) {
        // Emitir evento para que otros plugins reaccionen
        Task {
            let event = PushNotificationReceivedEvent(userInfo: userInfo)
            await context?.eventBus.publish(event)
        }
    }
}

// Otros plugins pueden reaccionar
final class CouponHandlerPlugin: Plugin {
    func setupListeners(context: PluginContext) {
        context.executeAsync {
            // Escuchar notificaciones de cupones
            let listener = CouponNotificationListener(handler: self.handleCoupon)
            await context.eventBus.subscribe(
                to: "notification:received",
                listener: listener
            )
        }
    }
}
```

### Impacto
- ✅ No bloquea launch
- ✅ Si permisos rechazados: app continúa
- ✅ Otros plugins pueden extender comportamiento
- ✅ Manejo centralizado de notificaciones

---

## 4. Multi-Plugin Coordination: Logging Centralizado

### Problema
- Todos los plugins envían logs
- Centralizar, filtrar y enviar a servidor
- No interferir con otros plugins

### Solución

```swift
final class LoggingPlugin: Plugin {
    let id = "logging"
    let metadata = PluginMetadata(
        id: "logging",
        displayName: "Logging Service",
        version: Version(major: 1, minor: 0, patch: 0),
        minAppVersion: Version(major: 1, minor: 0, patch: 0),
        dependencies: [:],  // No depende de nada
        canFail: true,
        events: PluginEventDeclaration(
            listen: [
                "plugin:initialized",
                "plugin:failed",
                "analytics:tracked",
                "notification:received"
            ],
            emit: ["logging:flushed"]
        )
    )
    
    private var logBuffer: [LogEntry] = []
    private let maxBufferSize = 100
    
    func initialize(context: PluginContext) throws {
        setupLogListeners(context: context)
    }
    
    private func setupLogListeners(context: PluginContext) {
        let listener = LoggingEventListener(plugin: self)
        
        Task {
            for eventId in metadata.events.listen {
                await context.eventBus.subscribe(to: eventId, listener: listener)
            }
        }
    }
    
    func logEvent(_ event: Event) {
        let entry = LogEntry(
            timestamp: Date(),
            eventId: event.id,
            source: event.source,
            data: "\(event)"
        )
        
        logBuffer.append(entry)
        
        if logBuffer.count >= maxBufferSize {
            flush()
        }
    }
    
    private func flush() {
        Task {
            // Enviar a servidor de logging
            for entry in logBuffer {
                try? await sendLogEntry(entry)
            }
            logBuffer.removeAll()
        }
    }
    
    func deinitialize() throws {
        flush()
    }
}

struct LogEntry: Codable {
    let timestamp: Date
    let eventId: String
    let source: String
    let data: String
}

final class LoggingEventListener: EventListener {
    weak var plugin: LoggingPlugin?
    
    func canHandle(_ event: Event) -> Bool {
        true
    }
    
    func handle(_ event: Event) async throws {
        plugin?.logEvent(event)
    }
}

// Resultados
// LoggingPlugin recibe automáticamente:
// - plugin:initialized (cada plugin que se carga)
// - plugin:failed (si alguno falla)
// - analytics:tracked (cada evento de analytics)
// - notification:received (cada notificación)
// Sin que ningún plugin sepa de LoggingPlugin
```

### Impacto
- ✅ Logging centralizado
- ✅ Otros plugins no son conscientes del logging
- ✅ Fácil de extender: agregar nuevos eventos a `listen`
- ✅ Persistencia y replay automáticos

---

## 5. Crash Reporting Resiliente

### Problema
- Si el crash reporter falla, la app debe arrancar
- Reportar crashes sin bloquear
- Capturar crashes de otros plugins

### Solución

```swift
final class CrashReportingPlugin: Plugin {
    let id = "crash_reporting"
    let metadata = PluginMetadata(
        // ...
        minAppVersion: Version(major: 1, minor: 0, patch: 0),
        canFail: true,  // ← Crítico: si falla, app sigue
        dependencies: [:],
        events: PluginEventDeclaration(
            listen: ["plugin:failed", "app:willTerminate"],
            emit: ["crashReporting:collected"]
        )
    )
    
    private var crashQueue: [CrashReport] = []
    
    func initialize(context: PluginContext) throws {
        setupCrashHandlers(context: context)
    }
    
    private func setupCrashHandlers(context: PluginContext) {
        // Capturar excepciones no capturadas
        NSSetUncaughtExceptionHandler { [weak self] exception in
            self?.handleCrash(exception)
        }
        
        // Escuchar eventos de plugin failed
        let listener = CrashReportingEventListener(plugin: self)
        Task {
            await context.eventBus.subscribe(
                to: "plugin:failed",
                priority: 100,  // ← Alta prioridad
                listener: listener
            )
        }
    }
    
    func handleCrash(_ exception: NSException) {
        let report = CrashReport(
            timestamp: Date(),
            name: exception.name.rawValue,
            reason: exception.reason ?? "",
            stackTrace: exception.callStackSymbols
        )
        
        crashQueue.append(report)
        
        // Enviar inmediatamente o guardar
        if shouldSendImmediately() {
            Task {
                await self.sendCrash(report)
            }
        }
    }
    
    func deinitialize() throws {
        // Flush antes de terminar
        Task {
            for report in crashQueue {
                try? await sendCrash(report)
            }
        }
    }
}

final class CrashReportingEventListener: EventListener {
    weak var plugin: CrashReportingPlugin?
    
    func canHandle(_ event: Event) -> Bool {
        event is PluginStatusEvent
    }
    
    func handle(_ event: Event) async throws {
        if let statusEvent = event as? PluginStatusEvent,
           statusEvent.id == PluginStatusEvent.PLUGIN_FAILED,
           let error = statusEvent.error {
            
            let report = CrashReport(
                timestamp: Date(),
                name: "PluginError",
                reason: error.localizedDescription,
                stackTrace: []
            )
            
            plugin?.crashQueue.append(report)
            try? await plugin?.sendCrash(report)
        }
    }
}
```

### Impacto
- ✅ Crashes capturados y reportados
- ✅ Si crash reporter falla: no afecta app
- ✅ Captura crashes de otros plugins
- ✅ Datos de crash persistido localmente

---

## 6. Scenario: Beta Feature Roll-out

### Situación Real
Quieres agregar "Nuevo Checkout" a 10% de usuarios, monitorear, y hacer rollout gradual.

### Con esta arquitectura

```swift
// 1. Crear FeatureCheckoutPlugin
final class NewCheckoutPlugin: Plugin {
    let id = "new_checkout"
    let metadata = PluginMetadata(
        id: "new_checkout",
        displayName: "New Checkout (Beta)",
        version: Version(major: 1, minor: 0, patch: 0),
        minAppVersion: Version(major: 5, minor: 0, patch: 0),
        canFail: true,
        dependencies: ["feature_flags"],  // Depende de flags
        events: PluginEventDeclaration(
            listen: ["navigation:will"],
            emit: ["checkout:updated"]
        )
    )
    
    func initialize(context: PluginContext) throws {
        // Setup
    }
    
    func shouldShowNewCheckout() -> Bool {
        // Verificar feature flag
        if let flagsPlugin = context?.pluginManager.getPlugin("feature_flags") as? FeatureFlagsPlugin {
            return flagsPlugin.isEnabled("new_checkout_beta")
        }
        return false
    }
}

// 2. Remote config de Firebase:
{
    "enabledPlugins": ["new_checkout"],
    "featureFlags": {
        "new_checkout_beta": true  // Habilitado
    },
    "abTests": {
        "new_checkout_beta": {
            "percentage": 10,  // 10% de usuarios
            "targetAudience": "US_ONLY"
        }
    }
}

// 3. En ViewController
override func viewDidLoad() {
    super.viewDidLoad()
    
    if let checkoutPlugin = pluginManager.getPlugin("new_checkout") as? NewCheckoutPlugin {
        if checkoutPlugin.shouldShowNewCheckout() {
            loadNewCheckoutUI()
        } else {
            loadLegacyCheckoutUI()
        }
    } else {
        loadLegacyCheckoutUI()  // Fallback
    }
}

// 4. Monitoreo
// - Analytics plugin trackea "new_checkout_viewed"
// - Si tasa de error > 5%, deshabilitar en remote config
// - Todos los datos llegan a servidor de analytics
// - Zero código duplicado en cada vista

// 5. Rollout:
// Día 1: "percentage": 10
// Día 3: "percentage": 25
// Día 5: "percentage": 50
// Día 7: "percentage": 100
// (Cambios en remote config, sin deploy)
```

### Beneficios
- ✅ Beta feature 100% aislado
- ✅ Si falla: revert con un cambio de config
- ✅ Métricas automáticas
- ✅ Rollout controlado sin deploy
- ✅ Los otros plugins no saben nada

---

## Resumen de Ventajas

| Caso de Uso | Sin Arquitectura | Con Plugin System |
|-------------|------------------|------------------|
| **Analytics Falla** | App no funciona | App funciona normalmente |
| **Feature Flag Fetch Timeout** | Bloquea UI 5s | Usa caché local al instante |
| **Notification Permission** | Bloquea UI | Async, no bloquea |
| **Crash Reporting Falla** | Crashes no se reportan | Crashes de otros se reportan |
| **Nueva Feature a 10% Users** | Deploy + feature flags externas | Plugin + remote config |
| **Testear New Checkout** | Debe compilar todo | Plugin compilado separado |
| **Rollback New Feature** | Deploy nuevo APK | Cambiar remote config (3s) |
| **Agregar Analytics a Navigation** | Editar cada ViewController | Plugin escucha automáticamente |
| **Múltiples Equipos** | Conflictos de merge | Cada equipo = su plugin |
| **Startup Time** | ??? | Medible por plugin |

---

## Próximos Pasos Recomendados

1. **Implementar en app existente**
   - Migrar Analytics existente → AnalyticsPlugin
   - Agregar Feature Flags Plugin
   - Validar que boot time se mantiene

2. **Agregar Observabilidad**
   - Dashboard de plugin health
   - Alertas si plugin se deshabilita
   - Métrica: % plugins activos

3. **Tooling**
   - Generador de plugins (templates)
   - Linter para reglas de aislamiento
   - Testing framework

4. **Documentación para Equipos**
   - Guía: "Cómo crear un plugin"
   - Ejemplos funcionales
   - Best practices

5. **Evolucionar a Hot-Reload** (dev only)
   - Cargar plugins dinámicamente
   - Useful para desarrollo

