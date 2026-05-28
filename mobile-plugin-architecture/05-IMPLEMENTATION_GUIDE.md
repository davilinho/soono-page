# Guía de Implementación Práctica

## Cómo Integrar en tu App

### 1. Configuración Inicial (Swift)

```swift
// En AppDelegate.swift

@main
class AppDelegate: UIResponder, UIApplicationDelegate {
    
    let pluginManager = PluginManager(appVersion: Version(major: 1, minor: 0, patch: 0))
    
    func application(
        _ application: UIApplication,
        didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?
    ) -> Bool {
        
        // Inicializar plugins
        Task {
            do {
                try await pluginManager.initialize(with: PluginRegistry.allPlugins)
            } catch {
                print("Failed to initialize plugins: \(error)")
                // App sigue funcionando sin plugins
            }
        }
        
        return true
    }
    
    func applicationDidBecomeActive(_ application: UIApplication) {
        Task {
            await pluginManager.eventBus.publish(
                AppLifecycleEvent(.didBecomeActive)
            )
        }
    }
    
    func applicationWillResignActive(_ application: UIApplication) {
        Task {
            await pluginManager.eventBus.publish(
                AppLifecycleEvent(.willResignActive)
            )
        }
    }
}
```

### 2. Acceder a Funcionalidades de Plugins

```swift
// En ViewController.swift

class HomeViewController: UIViewController {
    
    weak var pluginManager: PluginManager?
    
    override func viewDidAppear(_ animated: Bool) {
        super.viewDidAppear(animated)
        
        // Emitir evento de navegación
        Task {
            await pluginManager?.eventBus.publish(
                NavigationEvent(.didNavigate, target: "HomeViewController")
            )
        }
        
        // Acceder a Feature Flags
        if let flagsPlugin = pluginManager?.getPlugin("feature_flags") as? FeatureFlagsPlugin {
            if flagsPlugin.isEnabled("new_ui") {
                loadNewUI()
            } else {
                loadLegacyUI()
            }
        }
        
        // Registrar eventos personalizados
        if let analyticsPlugin = pluginManager?.getPlugin("analytics") as? AnalyticsPlugin {
            analyticsPlugin.trackEvent("home_viewed", properties: ["version": "new_ui"])
        }
    }
}
```

### 3. Crear un Plugin Personalizado

```swift
final class CrashReportingPlugin: Plugin {
    let id = "crash_reporting"
    
    let metadata = PluginMetadata(
        id: "crash_reporting",
        displayName: "Crash Reporting",
        version: Version(major: 1, minor: 0, patch: 0),
        minAppVersion: Version(major: 1, minor: 0, patch: 0),
        permissions: [.accessCrashReporting, .accessNetwork],
        dependencies: [:],
        canFail: true,
        events: PluginEventDeclaration(
            listen: ["app:willTerminate"],
            emit: ["crashReporting:collected"]
        ),
        isEnabled: true
    )
    
    private weak var context: PluginContext?
    
    func initialize(context: PluginContext) throws {
        self.context = context
        
        // Setup crash handler
        NSSetUncaughtExceptionHandler { [weak self] exception in
            self?.handleCrash(exception)
        }
        
        context.logger.info("Crash reporting enabled", pluginId: id)
    }
    
    private func handleCrash(_ exception: NSException) {
        let crashData: [String: Any] = [
            "name": exception.name,
            "reason": exception.reason ?? "",
            "stack": exception.callStackSymbols
        ]
        
        context?.logger.error("App crash detected", pluginId: id, error: exception)
        
        // Enviar al servidor
        Task {
            try? await sendCrashReport(crashData)
        }
    }
    
    private func sendCrashReport(_ data: [String: Any]) async throws {
        // POST a servidor de crash reporting
    }
    
    func deinitialize() throws {
        NSSetUncaughtExceptionHandler(nil)
    }
}
```

### 4. Integración con Feature Flags Remota

```swift
// PluginConfiguration.swift

final class PluginConfigurationManager {
    
    static let shared = PluginConfigurationManager()
    
    func fetchRemoteConfiguration() async throws -> RemotePluginConfig {
        // Fetch de servidor (ej: Firebase Remote Config)
        let url = URL(string: "https://api.example.com/plugin-config")!
        let (data, _) = try await URLSession.shared.data(from: url)
        let config = try JSONDecoder().decode(RemotePluginConfig.self, from: data)
        return config
    }
}

struct RemotePluginConfig: Codable {
    let enabledPlugins: [String]
    let pluginVersions: [String: String]
    let featureFlags: [String: Bool]
    let disabledPlugins: [String]
}

// Usar en PluginManager
extension PluginManager {
    
    func initializeWithRemoteConfig() async throws {
        let remoteConfig = try await PluginConfigurationManager.shared.fetchRemoteConfiguration()
        
        // Filtrar plugins según configuración remota
        let enabledPluginIds = Set(remoteConfig.enabledPlugins)
        let enabledDefinitions = PluginRegistry.allPlugins.filter { def in
            enabledPluginIds.contains(def.metadata.id) &&
            !remoteConfig.disabledPlugins.contains(def.metadata.id)
        }
        
        try await initialize(with: enabledDefinitions)
    }
}
```

### 5. Monitoreo y Métricas

```swift
// PluginMetrics.swift

extension PluginManager {
    
    func printPluginMetrics() async {
        print("=== Plugin Metrics ===")
        
        for pluginId in plugins.keys {
            if let plugin = plugins[pluginId] {
                print("\nPlugin: \(pluginId)")
                print("  Status: \(isPluginEnabled(pluginId) ? "enabled" : "disabled")")
                print("  Version: \(plugin.metadata.version)")
                print("  Memory: ~\(plugin.metadata.permissions.count * 10)MB (estimated)")
            }
        }
        
        print("\n=== Event Bus Metrics ===")
        let events = await eventBus.getAllEvents()
        let eventCounts = Dictionary(grouping: events, by: { $0.id })
            .mapValues { $0.count }
        
        for (eventId, count) in eventCounts.sorted(by: { $0.key < $1.key }) {
            if let metrics = await eventBus.getMetrics(for: eventId) {
                print("\(eventId): \(count) events, avg latency: \(String(format: "%.2f", metrics.averageDuration))ms")
            }
        }
    }
}
```

### 6. Testing Plugins

```swift
// PluginTests.swift

import XCTest

class AnalyticsPluginTests: XCTestCase {
    
    var pluginManager: PluginManager!
    var analyticsPlugin: AnalyticsPlugin!
    
    override func setUp() async throws {
        pluginManager = PluginManager()
        
        let context = PluginContext_Impl(
            eventBus: pluginManager.eventBus,
            logger: DefaultPluginLogger(),
            preferences: DefaultUserPreferencesProvider(),
            permissions: []
        )
        
        analyticsPlugin = AnalyticsPlugin()
        try analyticsPlugin.initialize(context: context)
    }
    
    func testTrackEvent() async throws {
        analyticsPlugin.trackEvent("test_event", properties: ["key": "value"])
        
        // Verificar que el evento fue encolado
        XCTAssert(analyticsPlugin.eventQueue.count > 0)
    }
    
    func testEventBusPublish() async throws {
        // Preparar listener
        var receivedEvent: AppLifecycleEvent?
        
        let testListener = TestEventListener { event in
            if let appEvent = event as? AppLifecycleEvent {
                receivedEvent = appEvent
            }
        }
        
        await pluginManager.eventBus.subscribe(
            to: "app:didFinishLaunching",
            listener: testListener
        )
        
        // Publicar evento
        let event = AppLifecycleEvent(.didFinishLaunching)
        await pluginManager.eventBus.publish(event)
        
        // Verificar que fue recibido
        XCTAssertNotNil(receivedEvent)
    }
}

class TestEventListener: EventListener {
    let handler: (Event) -> Void
    
    init(handler: @escaping (Event) -> Void) {
        self.handler = handler
    }
    
    func canHandle(_ event: Event) -> Bool {
        true
    }
    
    func handle(_ event: Event) async throws {
        handler(event)
    }
}
```

### 7. Manejo de Errores en Producción

```swift
// En AppDelegate

func handlePluginFailure(pluginId: String, error: Error) {
    logger.error("Plugin failed: \(pluginId)", error: error)
    
    // Reportar a servidor de crash reporting
    Task {
        try? await crashReporter.recordPluginError(pluginId: pluginId, error: error)
    }
    
    // Determinar si es crítico
    let criticalPlugins = ["crash_reporting", "analytics"]
    if criticalPlugins.contains(pluginId) {
        // Mostrar alerta
        showAlert(title: "Service Error", message: "A critical service failed. Some features may be unavailable.")
    }
    
    // Intentar reiniciar el plugin
    Task {
        try? await pluginManager.disablePlugin(pluginId)
        // Esperar un poco e intentar recargar
        try await Task.sleep(nanoseconds: 2_000_000_000) // 2s
        // ...
    }
}
```

## Arquitectura en Android (Kotlin)

### 1. Inicialización en MainActivity

```kotlin
// MainActivity.kt

class MainActivity : AppCompatActivity() {
    
    private val pluginManager by lazy {
        PluginManager(Version(1, 0, 0))
    }
    
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)
        
        lifecycleScope.launch {
            try {
                pluginManager.initialize(PluginRegistry.allPlugins)
            } catch (e: Exception) {
                Log.e("PluginManager", "Failed to initialize", e)
            }
        }
    }
    
    override fun onResume() {
        super.onResume()
        lifecycleScope.launch {
            pluginManager.eventBus.publish(
                AppLifecycleEvent(AppLifecycleEvent.DID_BECOME_ACTIVE)
            )
        }
    }
    
    override fun onDestroy() {
        super.onDestroy()
        pluginManager.shutdown()
    }
}
```

### 2. Plugin Personalizado en Kotlin

```kotlin
// MyAnalyticsPlugin.kt

class MyAnalyticsPlugin : Plugin {
    
    override val id = "my_analytics"
    
    override val metadata = PluginMetadata(
        id = "my_analytics",
        displayName = "My Analytics",
        version = Version(1, 0, 0),
        minAppVersion = Version(1, 0, 0),
        permissions = setOf(PluginPermission.ACCESS_NETWORK),
        canFail = true,
        events = PluginEventDeclaration(
            listen = listOf("app:didBecomeActive", "navigation:didFinish"),
            emit = listOf("analytics:tracked")
        )
    )
    
    private var context: PluginContext? = null
    
    override suspend fun initialize(context: PluginContext) {
        this.context = context
        context.logger.info("Analytics initialized", id)
        
        setupListeners()
    }
    
    private fun setupListeners() {
        context?.executeAsync {
            // Setup event listeners
        }
    }
    
    override suspend fun deinitialize() {
        // Cleanup
    }
}
```

## Buenas Prácticas

### ✅ DO

- ✅ Usar weak references en closures de plugins
- ✅ Hacer logs en múltiples niveles (debug, info, warning, error)
- ✅ Respetar timeouts y límites de recursos
- ✅ Usar async/await para operaciones de I/O
- ✅ Testear plugins en aislamiento
- ✅ Versionar APIs de plugins

### ❌ DON'T

- ❌ Acceder directamente a otros plugins
- ❌ Bloquear el main thread
- ❌ Compartir estado mutable entre plugins
- ❌ Ignorar errores silenciosamente
- ❌ Hacer llamadas de red síncronas
- ❌ Mantener referencias circulares

## Evolución del Sistema

### Fase 1: MVP (Actual)
- [x] Plugin manager básico
- [x] Event bus
- [x] 3 plugins built-in
- [x] Error isolation

### Fase 2: Stabilization (Próximo)
- [ ] Remote configuration
- [ ] Hot reload (dev only)
- [ ] Advanced metrics
- [ ] Crash recovery

### Fase 3: Advanced
- [ ] Plugin marketplace
- [ ] Advanced permissions
- [ ] Plugin signing
- [ ] Distributed tracing

### Fase 4: Enterprise
- [ ] Multi-plugin coordination
- [ ] Resource quotas
- [ ] Plugin-to-plugin RPC
- [ ] Advanced monitoring
