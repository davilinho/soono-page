import Foundation

// MARK: - Analytics Plugin

final class AnalyticsPlugin: Plugin {
    let id = "analytics"
    
    let metadata = PluginMetadata(
        id: "analytics",
        displayName: "Analytics",
        version: Version(major: 1, minor: 2, patch: 0),
        minAppVersion: Version(major: 1, minor: 0, patch: 0),
        permissions: [.accessNetwork, .accessUserDefaults],
        dependencies: [:],
        canFail: true,
        events: PluginEventDeclaration(
            listen: [
                "app:didFinishLaunching",
                "app:didBecomeActive",
                "app:willResignActive",
                "app:willTerminate",
                "navigation:didFinish"
            ],
            emit: ["analytics:track", "analytics:sessionStart"]
        ),
        isEnabled: true
    )
    
    private weak var context: PluginContext?
    private var sessionId = UUID().uuidString
    private var eventQueue: [AnalyticsEvent] = []
    private var isSessionActive = false
    
    func initialize(context: PluginContext) throws {
        self.context = context
        
        context.logger.info("Initializing analytics tracker", pluginId: id)
        
        // Subscribe to lifecycle events
        setupEventListeners()
        
        // Load previous session data if exists
        loadSessionData()
        
        // Send any queued events
        flushEventQueue()
    }
    
    private func setupEventListeners() {
        guard let context = context else { return }
        
        let appLifecycleListener = AppLifecycleEventListener(plugin: self)
        
        Task {
            await context.eventBus.subscribe(
                to: "app:didFinishLaunching",
                priority: 10,
                listener: appLifecycleListener
            )
            
            await context.eventBus.subscribe(
                to: "app:didBecomeActive",
                priority: 10,
                listener: appLifecycleListener
            )
            
            await context.eventBus.subscribe(
                to: "navigation:didFinish",
                priority: 10,
                listener: appLifecycleListener
            )
        }
    }
    
    func trackEvent(_ name: String, properties: [String: Any] = [:]) {
        let event = AnalyticsEvent(
            name: name,
            properties: properties,
            timestamp: Date(),
            sessionId: sessionId
        )
        
        eventQueue.append(event)
        
        if eventQueue.count >= 10 {
            flushEventQueue()
        }
    }
    
    private func flushEventQueue() {
        guard !eventQueue.isEmpty else { return }
        
        context?.logger.debug("Flushing \(eventQueue.count) analytics events", pluginId: id)
        
        Task {
            for event in eventQueue {
                await sendEvent(event)
            }
            eventQueue.removeAll()
        }
    }
    
    private func sendEvent(_ event: AnalyticsEvent) async {
        // Simular envío a servidor
        context?.logger.debug("Tracking: \(event.name)", pluginId: id)
        
        // En producción: hacer POST a servidor
        try? await Task.sleep(nanoseconds: 100_000_000) // 0.1s
    }
    
    private func loadSessionData() {
        if let savedSessionId = context?.preferences.string(forKey: "analytics_session_id") {
            sessionId = savedSessionId
        }
    }
    
    private func startSession() {
        isSessionActive = true
        context?.preferences.set(sessionId, forKey: "analytics_session_id")
        context?.logger.info("Session started: \(sessionId)", pluginId: id)
    }
    
    private func endSession() {
        isSessionActive = false
        flushEventQueue()
        context?.logger.info("Session ended", pluginId: id)
    }
    
    func deinitialize() throws {
        endSession()
    }
}

struct AnalyticsEvent {
    let name: String
    let properties: [String: Any]
    let timestamp: Date
    let sessionId: String
}

final class AppLifecycleEventListener: EventListener {
    weak var plugin: AnalyticsPlugin?
    
    func canHandle(_ event: Event) -> Bool {
        return event is AppLifecycleEvent || event is NavigationEvent
    }
    
    func handle(_ event: Event) async throws {
        if let appEvent = event as? AppLifecycleEvent {
            switch appEvent.type {
            case .didFinishLaunching:
                plugin?.startSession()
            case .didBecomeActive:
                plugin?.trackEvent("app_foreground")
            case .willResignActive:
                plugin?.trackEvent("app_background")
            case .willTerminate:
                plugin?.trackEvent("app_terminate")
            default:
                break
            }
        } else if let navEvent = event as? NavigationEvent {
            if navEvent.type == .didNavigate {
                plugin?.trackEvent("screen_view", properties: ["target": navEvent.target])
            }
        }
    }
}

// MARK: - Feature Flags Plugin

final class FeatureFlagsPlugin: Plugin {
    let id = "feature_flags"
    
    let metadata = PluginMetadata(
        id: "feature_flags",
        displayName: "Feature Flags",
        version: Version(major: 1, minor: 0, patch: 0),
        minAppVersion: Version(major: 1, minor: 0, patch: 0),
        permissions: [.accessNetwork, .accessUserDefaults],
        dependencies: [:],
        canFail: true,
        events: PluginEventDeclaration(
            listen: ["app:didFinishLaunching", "app:didEnterBackground"],
            emit: ["featureFlags:updated"]
        ),
        isEnabled: true
    )
    
    private weak var context: PluginContext?
    private var flags: [String: Bool] = [:]
    private var remoteFlags: [String: Bool] = [:]
    
    func initialize(context: PluginContext) throws {
        self.context = context
        
        context.logger.info("Initializing feature flags", pluginId: id)
        
        // Load cached flags
        loadCachedFlags()
        
        // Fetch remote flags
        Task {
            await fetchRemoteFlags()
        }
        
        setupEventListeners()
    }
    
    private func setupEventListeners() {
        guard let context = context else { return }
        
        let listener = FeatureFlagsEventListener(plugin: self)
        
        Task {
            await context.eventBus.subscribe(
                to: "app:didFinishLaunching",
                priority: 5,
                listener: listener
            )
        }
    }
    
    func isEnabled(_ flagName: String) -> Bool {
        // Prioridad: Remote > Local > Default
        if let remoteValue = remoteFlags[flagName] {
            return remoteValue
        }
        if let localValue = flags[flagName] {
            return localValue
        }
        return false // Default
    }
    
    private func loadCachedFlags() {
        if let cached = context?.preferences.dictionary(forKey: "feature_flags_cache") as? [String: Bool] {
            flags = cached
            context?.logger.debug("Loaded \(cached.count) cached flags", pluginId: id)
        }
    }
    
    private func fetchRemoteFlags() async {
        context?.logger.debug("Fetching remote feature flags", pluginId: id)
        
        // Simular fetch
        try? await Task.sleep(nanoseconds: 500_000_000) // 0.5s
        
        // Simulación de datos remotos
        remoteFlags = [
            "new_ui": true,
            "beta_analytics": false,
            "experimental_cache": true
        ]
        
        // Guardar en caché
        context?.preferences.set(remoteFlags, forKey: "feature_flags_cache")
        
        context?.logger.info("Updated \(remoteFlags.count) feature flags", pluginId: id)
    }
    
    func deinitialize() throws {
        // Nada que limpiar
    }
}

final class FeatureFlagsEventListener: EventListener {
    weak var plugin: FeatureFlagsPlugin?
    
    func canHandle(_ event: Event) -> Bool {
        return event is AppLifecycleEvent
    }
    
    func handle(_ event: Event) async throws {
        if let appEvent = event as? AppLifecycleEvent,
           appEvent.type == .didFinishLaunching {
            await Task.sleep(nanoseconds: 1_000_000_000) // Dar tiempo a fetch
        }
    }
}

// MARK: - Push Notifications Plugin

final class PushNotificationsPlugin: Plugin {
    let id = "push_notifications"
    
    let metadata = PluginMetadata(
        id: "push_notifications",
        displayName: "Push Notifications",
        version: Version(major: 1, minor: 1, patch: 0),
        minAppVersion: Version(major: 1, minor: 0, patch: 0),
        permissions: [.accessNotifications],
        dependencies: [:],
        canFail: true,
        events: PluginEventDeclaration(
            listen: ["app:didFinishLaunching"],
            emit: ["notification:received", "notification:tapped"]
        ),
        isEnabled: true
    )
    
    private weak var context: PluginContext?
    private var isPermissionGranted = false
    
    func initialize(context: PluginContext) throws {
        self.context = context
        
        context.logger.info("Initializing push notifications", pluginId: id)
        
        requestUserPermissions()
        setupNotificationListeners()
    }
    
    private func requestUserPermissions() {
        // En app real: UNUserNotificationCenter.current().requestAuthorization
        context?.logger.debug("Requesting notification permissions", pluginId: id)
        
        // Simular: permisos concedidos
        isPermissionGranted = true
        context?.logger.info("Notification permissions granted", pluginId: id)
    }
    
    private func setupNotificationListeners() {
        guard let context = context else { return }
        
        let listener = PushNotificationEventListener(plugin: self)
        
        Task {
            await context.eventBus.subscribe(
                to: "app:didFinishLaunching",
                priority: 5,
                listener: listener
            )
        }
    }
    
    func handleRemoteNotification(_ userInfo: [AnyHashable: Any]) {
        guard isPermissionGranted else { return }
        
        context?.logger.debug("Received push notification", pluginId: id)
        
        // Emitir evento para otros plugins
        Task {
            let event = PushNotificationReceivedEvent(userInfo: userInfo)
            await context?.eventBus.publish(event)
        }
    }
    
    func deinitialize() throws {
        // Limpiar listeners
    }
}

final class PushNotificationReceivedEvent: Event {
    let id = "notification:received"
    let timestamp = Date()
    let source = "PushNotificationsPlugin"
    let userInfo: [AnyHashable: Any]
    
    init(userInfo: [AnyHashable: Any]) {
        self.userInfo = userInfo
    }
}

final class PushNotificationEventListener: EventListener {
    weak var plugin: PushNotificationsPlugin?
    
    func canHandle(_ event: Event) -> Bool {
        return event is AppLifecycleEvent
    }
    
    func handle(_ event: Event) async throws {
        // Listen for push notifications when app launches
    }
}

// MARK: - Plugin Definitions (Registration)

final class PluginRegistry {
    static let allPlugins: [PluginDefinition] = [
        PluginDefinition(
            metadata: AnalyticsPlugin().metadata,
            instance: { AnalyticsPlugin() }
        ),
        PluginDefinition(
            metadata: FeatureFlagsPlugin().metadata,
            instance: { FeatureFlagsPlugin() }
        ),
        PluginDefinition(
            metadata: PushNotificationsPlugin().metadata,
            instance: { PushNotificationsPlugin() }
        )
    ]
}
