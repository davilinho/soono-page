import Foundation

// MARK: - Core Types

/// Versioning system
struct Version: Comparable, Codable {
    let major: Int
    let minor: Int
    let patch: Int
    
    var string: String {
        "\(major).\(minor).\(patch)"
    }
    
    static func < (lhs: Version, rhs: Version) -> Bool {
        if lhs.major != rhs.major { return lhs.major < rhs.major }
        if lhs.minor != rhs.minor { return lhs.minor < rhs.minor }
        return lhs.patch < rhs.patch
    }
    
    static func == (lhs: Version, rhs: Version) -> Bool {
        lhs.major == rhs.major && lhs.minor == rhs.minor && lhs.patch == rhs.patch
    }
}

struct VersionRange: Codable {
    let minimum: Version
    let maximum: Version
    
    func contains(_ version: Version) -> Bool {
        version >= minimum && version <= maximum
    }
    
    static func parse(_ str: String) -> VersionRange? {
        // ">=1.0 <2.0" → VersionRange
        if str.contains(">=") && str.contains("<") {
            let parts = str.split(separator: "<").map(String.init)
            let minStr = parts[0].replacingOccurrences(of: ">=", with: "").trimmingCharacters(in: .whitespaces)
            let maxStr = parts[1].trimmingCharacters(in: .whitespaces)
            
            if let min = Version.parse(minStr), let max = Version.parse(maxStr) {
                return VersionRange(minimum: min, maximum: max)
            }
        }
        return nil
    }
}

extension Version {
    static func parse(_ str: String) -> Version? {
        let parts = str.split(separator: ".").compactMap { Int($0) }
        guard parts.count == 3 else { return nil }
        return Version(major: parts[0], minor: parts[1], patch: parts[2])
    }
}

// MARK: - Plugin Protocol

enum PluginPermission: String, Hashable, Codable {
    case accessNetwork
    case accessUserDefaults
    case accessCrashReporting
    case accessLogs
    case accessLocation
    case accessNotifications
}

enum PluginError: Error, LocalizedError {
    case initializationFailed(String)
    case notFound(String)
    case versionMismatch(String)
    case dependencyMissing(String)
    case sandboxViolation
    case timeout
    case insufficientPermissions
    case cyclic
    
    var errorDescription: String? {
        switch self {
        case .initializationFailed(let msg):
            return "Plugin initialization failed: \(msg)"
        case .notFound(let id):
            return "Plugin not found: \(id)"
        case .versionMismatch(let msg):
            return "Version mismatch: \(msg)"
        case .dependencyMissing(let id):
            return "Dependency missing: \(id)"
        case .sandboxViolation:
            return "Plugin violated sandbox constraints"
        case .timeout:
            return "Plugin execution timeout"
        case .insufficientPermissions:
            return "Plugin lacks required permissions"
        case .cyclic:
            return "Cyclic dependency detected"
        }
    }
}

struct PluginEventDeclaration: Codable {
    let listen: [String]      // Event IDs this plugin listens to
    let emit: [String]        // Event IDs this plugin can emit
}

struct PluginMetadata: Codable {
    let id: String
    let displayName: String
    let version: Version
    let minAppVersion: Version
    let permissions: Set<PluginPermission>
    let dependencies: [String: VersionRange]
    let canFail: Bool
    let events: PluginEventDeclaration
    let isEnabled: Bool
}

protocol PluginContext: AnyObject {
    var eventBus: EventBus { get }
    var logger: PluginLogger { get }
    var preferences: UserPreferencesProvider { get }
    var pluginManager: PluginManager { get }
    var permissions: Set<PluginPermission> { get }
    
    func executeAsync(_ task: @escaping () async -> Void)
}

protocol Plugin: AnyObject {
    var id: String { get }
    var metadata: PluginMetadata { get }
    
    func initialize(context: PluginContext) throws
    func deinitialize() throws
}

// MARK: - Events

protocol Event: AnyObject {
    var id: String { get }
    var timestamp: Date { get }
    var source: String { get }
}

// Lifecycle Events
final class AppLifecycleEvent: Event {
    let id: String
    let timestamp = Date()
    let source = "AppDelegate"
    
    enum EventType: String {
        case launching = "app:launching"
        case didFinishLaunching = "app:didFinishLaunching"
        case willResignActive = "app:willResignActive"
        case didBecomeActive = "app:didBecomeActive"
        case willEnterBackground = "app:willEnterBackground"
        case didEnterBackground = "app:didEnterBackground"
        case willEnterForeground = "app:willEnterForeground"
        case willTerminate = "app:willTerminate"
    }
    
    let type: EventType
    let launchOptions: [UIApplication.LaunchOptionsKey: Any]?
    
    init(_ type: EventType, launchOptions: [UIApplication.LaunchOptionsKey: Any]? = nil) {
        self.id = type.rawValue
        self.type = type
        self.launchOptions = launchOptions
    }
}

// Navigation Events
final class NavigationEvent: Event {
    let id: String
    let timestamp = Date()
    let source = "NavigationController"
    
    enum EventType: String {
        case willNavigate = "navigation:will"
        case didNavigate = "navigation:didFinish"
        case navigationFailed = "navigation:failed"
    }
    
    let type: EventType
    let target: String
    let metadata: [String: Any]
    
    init(_ type: EventType, target: String, metadata: [String: Any] = [:]) {
        self.id = type.rawValue
        self.type = type
        self.target = target
        self.metadata = metadata
    }
}

// Plugin Events
final class PluginStatusEvent: Event {
    let id: String
    let timestamp = Date()
    let source = "PluginManager"
    
    enum EventType: String {
        case pluginInitialized = "plugin:initialized"
        case pluginFailed = "plugin:failed"
        case pluginDisabled = "plugin:disabled"
    }
    
    let type: EventType
    let pluginId: String
    let error: Error?
    
    init(_ type: EventType, pluginId: String, error: Error? = nil) {
        self.id = type.rawValue
        self.type = type
        self.pluginId = pluginId
        self.error = error
    }
}

// MARK: - Event Bus

protocol EventListener: AnyObject {
    func canHandle(_ event: Event) -> Bool
    func handle(_ event: Event) async throws
}

actor EventBus {
    private var listeners: [String: [(priority: Int, listener: EventListener)]] = [:]
    private var eventLog: [Event] = []
    private var metrics: [String: EventMetrics] = [:]
    
    struct EventMetrics {
        var count: Int = 0
        var totalDuration: TimeInterval = 0
        var lastTimestamp: Date?
        var averageDuration: TimeInterval {
            count > 0 ? totalDuration / Double(count) : 0
        }
    }
    
    func subscribe(
        to eventId: String,
        priority: Int = 0,
        listener: EventListener
    ) {
        if listeners[eventId] == nil {
            listeners[eventId] = []
        }
        listeners[eventId]?.append((priority: priority, listener: listener))
        listeners[eventId]?.sort { $0.priority > $1.priority }
    }
    
    func publish(_ event: Event) async {
        let startTime = Date()
        let listeners = listeners[event.id] ?? []
        
        eventLog.append(event)
        
        for (_, listener) in listeners {
            do {
                try await listener.handle(event)
            } catch {
                // Logging would happen here
            }
        }
        
        let duration = Date().timeIntervalSince(startTime)
        updateMetrics(for: event.id, duration: duration)
    }
    
    private func updateMetrics(for eventId: String, duration: TimeInterval) {
        if metrics[eventId] == nil {
            metrics[eventId] = EventMetrics()
        }
        metrics[eventId]?.count += 1
        metrics[eventId]?.totalDuration += duration
        metrics[eventId]?.lastTimestamp = Date()
    }
    
    func getMetrics(for eventId: String) -> EventMetrics? {
        metrics[eventId]
    }
    
    func getAllEvents() -> [Event] {
        eventLog
    }
}

// MARK: - Plugin Logger

protocol PluginLogger {
    func debug(_ message: String, pluginId: String)
    func info(_ message: String, pluginId: String)
    func warning(_ message: String, pluginId: String)
    func error(_ message: String, pluginId: String, error: Error?)
}

final class DefaultPluginLogger: PluginLogger {
    func debug(_ message: String, pluginId: String) {
        print("🔵 [\(pluginId)] DEBUG: \(message)")
    }
    
    func info(_ message: String, pluginId: String) {
        print("🟢 [\(pluginId)] INFO: \(message)")
    }
    
    func warning(_ message: String, pluginId: String) {
        print("🟡 [\(pluginId)] WARNING: \(message)")
    }
    
    func error(_ message: String, pluginId: String, error: Error? = nil) {
        var fullMsg = "🔴 [\(pluginId)] ERROR: \(message)"
        if let error = error {
            fullMsg += " - \(error.localizedDescription)"
        }
        print(fullMsg)
    }
}

// MARK: - Preferences Provider

protocol UserPreferencesProvider {
    func bool(forKey key: String) -> Bool
    func set(_ value: Bool, forKey key: String)
    func string(forKey key: String) -> String?
    func set(_ value: String, forKey key: String)
    func dictionary(forKey key: String) -> [String: Any]?
    func set(_ value: [String: Any], forKey key: String)
}

final class DefaultUserPreferencesProvider: UserPreferencesProvider {
    private let defaults = UserDefaults.standard
    
    func bool(forKey key: String) -> Bool {
        defaults.bool(forKey: key)
    }
    
    func set(_ value: Bool, forKey key: String) {
        defaults.set(value, forKey: key)
    }
    
    func string(forKey key: String) -> String? {
        defaults.string(forKey: key)
    }
    
    func set(_ value: String, forKey key: String) {
        defaults.set(value, forKey: key)
    }
    
    func dictionary(forKey key: String) -> [String: Any]? {
        defaults.dictionary(forKey: key)
    }
    
    func set(_ value: [String: Any], forKey key: String) {
        defaults.set(value, forKey: key)
    }
}

// MARK: - Plugin Manager

final class PluginContext_Impl: PluginContext {
    let eventBus: EventBus
    let logger: PluginLogger
    let preferences: UserPreferencesProvider
    weak var pluginManager: PluginManager?
    let permissions: Set<PluginPermission>
    
    init(
        eventBus: EventBus,
        logger: PluginLogger,
        preferences: UserPreferencesProvider,
        permissions: Set<PluginPermission>
    ) {
        self.eventBus = eventBus
        self.logger = logger
        self.preferences = preferences
        self.permissions = permissions
    }
    
    func executeAsync(_ task: @escaping () async -> Void) {
        Task {
            await task()
        }
    }
}

final actor PluginManager {
    private var plugins: [String: Plugin] = [:]
    private var pluginMetadata: [String: PluginMetadata] = [:]
    private var disabledPlugins: Set<String> = []
    private var dependencyGraph: DependencyGraph?
    
    let eventBus: EventBus
    let logger: PluginLogger
    let preferences: UserPreferencesProvider
    
    nonisolated private let appVersion: Version
    
    init(
        appVersion: Version = Version(major: 1, minor: 0, patch: 0)
    ) {
        self.eventBus = EventBus()
        self.logger = DefaultPluginLogger()
        self.preferences = DefaultUserPreferencesProvider()
        self.appVersion = appVersion
    }
    
    func initialize(with pluginDefinitions: [PluginDefinition]) async throws {
        logger.info("Initializing PluginManager with \(pluginDefinitions.count) plugins", pluginId: "PluginManager")
        
        // Validate versions
        for def in pluginDefinitions {
            if def.metadata.minAppVersion > appVersion {
                throw PluginError.versionMismatch(
                    "Plugin \(def.metadata.id) requires app v\(def.metadata.minAppVersion)"
                )
            }
        }
        
        // Build dependency graph
        dependencyGraph = try buildDependencyGraph(pluginDefinitions)
        
        // Load plugins in dependency order
        let sortedIds = try dependencyGraph!.topologicalSort()
        for pluginId in sortedIds {
            await loadPlugin(withId: pluginId, definitions: pluginDefinitions)
        }
        
        logger.info("All plugins initialized successfully", pluginId: "PluginManager")
        
        // Emit ready event
        await eventBus.publish(AppLifecycleEvent(.didFinishLaunching))
    }
    
    private func loadPlugin(
        withId pluginId: String,
        definitions: [PluginDefinition]
    ) async {
        guard let definition = definitions.first(where: { $0.metadata.id == pluginId }) else {
            return
        }
        
        guard definition.metadata.isEnabled else {
            logger.info("Plugin disabled in metadata", pluginId: pluginId)
            return
        }
        
        let context = PluginContext_Impl(
            eventBus: eventBus,
            logger: logger,
            preferences: preferences,
            permissions: definition.metadata.permissions
        )
        
        do {
            let plugin = definition.instance()
            
            if definition.metadata.canFail {
                try await executeInSandbox(plugin, context: context)
            } else {
                try plugin.initialize(context: context)
            }
            
            plugins[pluginId] = plugin
            pluginMetadata[pluginId] = definition.metadata
            
            logger.info("Plugin loaded successfully", pluginId: pluginId)
            await eventBus.publish(PluginStatusEvent(.pluginInitialized, pluginId: pluginId))
            
        } catch {
            logger.error("Failed to load plugin", pluginId: pluginId, error: error)
            await eventBus.publish(PluginStatusEvent(.pluginFailed, pluginId: pluginId, error: error))
            disabledPlugins.insert(pluginId)
        }
    }
    
    private func executeInSandbox(
        _ plugin: Plugin,
        context: PluginContext
    ) async throws {
        do {
            try await executeWithTimeout(deadline: 5.0) {
                try plugin.initialize(context: context)
            }
        } catch PluginError.timeout {
            throw PluginError.sandboxViolation
        } catch {
            throw PluginError.initializationFailed(error.localizedDescription)
        }
    }
    
    private func executeWithTimeout<T>(
        deadline: TimeInterval,
        operation: @escaping () throws -> Void
    ) async throws {
        try Task.checkCancellation()
        
        let task = Task {
            try operation()
        }
        
        let sleepNs = UInt64(deadline * 1_000_000_000)
        try await Task.sleep(nanoseconds: sleepNs)
        
        if !task.isCancelled {
            task.cancel()
            throw PluginError.timeout
        }
    }
    
    private func buildDependencyGraph(
        _ definitions: [PluginDefinition]
    ) throws -> DependencyGraph {
        var graph = DependencyGraph()
        
        for definition in definitions {
            graph.addNode(definition.metadata.id)
            
            for (depId, _) in definition.metadata.dependencies {
                graph.addEdge(from: definition.metadata.id, to: depId)
            }
        }
        
        if graph.hasCycle() {
            throw PluginError.cyclic
        }
        
        return graph
    }
    
    func disablePlugin(_ pluginId: String) async {
        disabledPlugins.insert(pluginId)
        if let plugin = plugins[pluginId] {
            try? plugin.deinitialize()
            plugins.removeValue(forKey: pluginId)
        }
        await eventBus.publish(PluginStatusEvent(.pluginDisabled, pluginId: pluginId))
    }
    
    func getPlugin(_ id: String) -> Plugin? {
        plugins[id]
    }
    
    func isPluginEnabled(_ id: String) -> Bool {
        !disabledPlugins.contains(id) && plugins[id] != nil
    }
}

// MARK: - Dependency Graph

final class DependencyGraph {
    private var nodes: Set<String> = []
    private var edges: [String: Set<String>] = [:]
    
    func addNode(_ id: String) {
        nodes.insert(id)
    }
    
    func addEdge(from: String, to: String) {
        if edges[from] == nil {
            edges[from] = []
        }
        edges[from]?.insert(to)
    }
    
    func hasCycle() -> Bool {
        var visited = Set<String>()
        var recursionStack = Set<String>()
        
        for node in nodes {
            if !visited.contains(node) {
                if hasCycleDFS(node, visited: &visited, recursionStack: &recursionStack) {
                    return true
                }
            }
        }
        return false
    }
    
    private func hasCycleDFS(
        _ node: String,
        visited: inout Set<String>,
        recursionStack: inout Set<String>
    ) -> Bool {
        visited.insert(node)
        recursionStack.insert(node)
        
        for neighbor in edges[node] ?? [] {
            if !visited.contains(neighbor) {
                if hasCycleDFS(neighbor, visited: &visited, recursionStack: &recursionStack) {
                    return true
                }
            } else if recursionStack.contains(neighbor) {
                return true
            }
        }
        
        recursionStack.remove(node)
        return false
    }
    
    func topologicalSort() throws -> [String] {
        var visited = Set<String>()
        var stack: [String] = []
        
        for node in nodes {
            if !visited.contains(node) {
                topologicalSortDFS(node, visited: &visited, stack: &stack)
            }
        }
        
        return stack.reversed()
    }
    
    private func topologicalSortDFS(
        _ node: String,
        visited: inout Set<String>,
        stack: inout [String]
    ) {
        visited.insert(node)
        
        for neighbor in edges[node] ?? [] {
            if !visited.contains(neighbor) {
                topologicalSortDFS(neighbor, visited: &visited, stack: &stack)
            }
        }
        
        stack.append(node)
    }
}

// MARK: - Plugin Definition

struct PluginDefinition {
    let metadata: PluginMetadata
    let instance: () -> Plugin
}
