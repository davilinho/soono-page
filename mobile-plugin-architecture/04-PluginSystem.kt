// Kotlin/Android Implementation
// File: PluginSystem.kt

import kotlinx.coroutines.*
import kotlin.math.max

// MARK: - Core Types

data class Version(
    val major: Int,
    val minor: Int,
    val patch: Int
) : Comparable<Version> {
    override fun compareTo(other: Version): Int {
        return when {
            major != other.major -> major.compareTo(other.major)
            minor != other.minor -> minor.compareTo(other.minor)
            else -> patch.compareTo(other.patch)
        }
    }

    override fun toString() = "$major.$minor.$patch"

    companion object {
        fun parse(str: String): Version? {
            val parts = str.split(".").mapNotNull { it.toIntOrNull() }
            return if (parts.size == 3) Version(parts[0], parts[1], parts[2]) else null
        }
    }
}

data class VersionRange(
    val minimum: Version,
    val maximum: Version
) {
    fun contains(version: Version): Boolean = version in minimum..maximum

    companion object {
        fun parse(str: String): VersionRange? {
            // ">=1.0 <2.0" → VersionRange
            if (!str.contains(">=") || !str.contains("<")) return null
            val parts = str.split("<")
            val minStr = parts[0].replace(">=", "").trim()
            val maxStr = parts[1].trim()
            val min = Version.parse(minStr) ?: return null
            val max = Version.parse(maxStr) ?: return null
            return VersionRange(min, max)
        }
    }
}

// MARK: - Enums & Errors

enum class PluginPermission {
    ACCESS_NETWORK,
    ACCESS_PREFERENCES,
    ACCESS_CRASH_REPORTING,
    ACCESS_LOGS,
    ACCESS_LOCATION,
    ACCESS_NOTIFICATIONS
}

sealed class PluginError : Exception() {
    data class InitializationFailed(val message: String) : PluginError()
    data class NotFound(val id: String) : PluginError()
    data class VersionMismatch(val message: String) : PluginError()
    data class DependencyMissing(val id: String) : PluginError()
    object SandboxViolation : PluginError()
    object Timeout : PluginError()
    object InsufficientPermissions : PluginError()
    object Cyclic : PluginError()

    override val message: String
        get() = when (this) {
            is InitializationFailed -> "Plugin initialization failed: $message"
            is NotFound -> "Plugin not found: $id"
            is VersionMismatch -> "Version mismatch: $message"
            is DependencyMissing -> "Dependency missing: $id"
            SandboxViolation -> "Plugin violated sandbox constraints"
            Timeout -> "Plugin execution timeout"
            InsufficientPermissions -> "Plugin lacks required permissions"
            Cyclic -> "Cyclic dependency detected"
        }
}

data class PluginEventDeclaration(
    val listen: List<String> = emptyList(),
    val emit: List<String> = emptyList()
)

data class PluginMetadata(
    val id: String,
    val displayName: String,
    val version: Version,
    val minAppVersion: Version,
    val permissions: Set<PluginPermission> = emptySet(),
    val dependencies: Map<String, VersionRange> = emptyMap(),
    val canFail: Boolean = true,
    val events: PluginEventDeclaration = PluginEventDeclaration(),
    val isEnabled: Boolean = true
)

// MARK: - Plugin Protocol

interface PluginContext {
    val eventBus: EventBus
    val logger: PluginLogger
    val preferences: UserPreferencesProvider
    val permissions: Set<PluginPermission>

    fun executeAsync(task: suspend () -> Unit)
}

interface Plugin {
    val id: String
    val metadata: PluginMetadata

    suspend fun initialize(context: PluginContext)
    suspend fun deinitialize()
}

// MARK: - Events

interface Event {
    val id: String
    val timestamp: Long
    val source: String
}

data class AppLifecycleEvent(
    override val id: String,
    override val timestamp: Long = System.currentTimeMillis(),
    override val source: String = "AppDelegate",
    val launchOptions: Map<String, Any>? = null
) : Event {
    companion object {
        const val LAUNCHING = "app:launching"
        const val DID_FINISH_LAUNCHING = "app:didFinishLaunching"
        const val WILL_RESIGN_ACTIVE = "app:willResignActive"
        const val DID_BECOME_ACTIVE = "app:didBecomeActive"
        const val WILL_ENTER_BACKGROUND = "app:willEnterBackground"
        const val DID_ENTER_BACKGROUND = "app:didEnterBackground"
        const val WILL_ENTER_FOREGROUND = "app:willEnterForeground"
        const val WILL_TERMINATE = "app:willTerminate"
    }
}

data class NavigationEvent(
    override val id: String,
    override val timestamp: Long = System.currentTimeMillis(),
    override val source: String = "NavigationController",
    val target: String = "",
    val metadata: Map<String, Any> = emptyMap()
) : Event {
    companion object {
        const val WILL_NAVIGATE = "navigation:will"
        const val DID_NAVIGATE = "navigation:didFinish"
        const val NAVIGATION_FAILED = "navigation:failed"
    }
}

data class PluginStatusEvent(
    override val id: String,
    override val timestamp: Long = System.currentTimeMillis(),
    override val source: String = "PluginManager",
    val pluginId: String = "",
    val error: Throwable? = null
) : Event {
    companion object {
        const val PLUGIN_INITIALIZED = "plugin:initialized"
        const val PLUGIN_FAILED = "plugin:failed"
        const val PLUGIN_DISABLED = "plugin:disabled"
    }
}

// MARK: - Event Bus

interface EventListener {
    fun canHandle(event: Event): Boolean
    suspend fun handle(event: Event)
}

class EventBus {
    private val listeners = mutableMapOf<String, MutableList<Pair<Int, EventListener>>>()
    private val eventLog = mutableListOf<Event>()
    private val metrics = mutableMapOf<String, EventMetrics>()
    private val scope = CoroutineScope(Dispatchers.Default + Job())

    data class EventMetrics(
        var count: Int = 0,
        var totalDuration: Long = 0,
        var lastTimestamp: Long = 0
    ) {
        val averageDuration: Long
            get() = if (count > 0) totalDuration / count else 0
    }

    fun subscribe(
        eventId: String,
        priority: Int = 0,
        listener: EventListener
    ) {
        val key = eventId
        if (!listeners.containsKey(key)) {
            listeners[key] = mutableListOf()
        }
        listeners[key]?.add(Pair(priority, listener))
        listeners[key]?.sortByDescending { it.first }
    }

    suspend fun publish(event: Event) {
        val startTime = System.currentTimeMillis()
        val eventListeners = listeners[event.id] ?: emptyList()

        eventLog.add(event)

        eventListeners.forEach { (_, listener) ->
            scope.launch {
                try {
                    listener.handle(event)
                } catch (e: Exception) {
                    // Logging would happen here
                }
            }
        }

        val duration = System.currentTimeMillis() - startTime
        updateMetrics(event.id, duration)
    }

    private fun updateMetrics(eventId: String, duration: Long) {
        val metric = metrics.getOrPut(eventId) { EventMetrics() }
        metric.count++
        metric.totalDuration += duration
        metric.lastTimestamp = System.currentTimeMillis()
    }

    fun getMetrics(eventId: String): EventMetrics? = metrics[eventId]

    fun getAllEvents(): List<Event> = eventLog.toList()

    fun shutdown() {
        scope.cancel()
    }
}

// MARK: - Plugin Logger

interface PluginLogger {
    fun debug(message: String, pluginId: String)
    fun info(message: String, pluginId: String)
    fun warning(message: String, pluginId: String)
    fun error(message: String, pluginId: String, error: Throwable? = null)
}

class DefaultPluginLogger : PluginLogger {
    override fun debug(message: String, pluginId: String) {
        println("🔵 [$pluginId] DEBUG: $message")
    }

    override fun info(message: String, pluginId: String) {
        println("🟢 [$pluginId] INFO: $message")
    }

    override fun warning(message: String, pluginId: String) {
        println("🟡 [$pluginId] WARNING: $message")
    }

    override fun error(message: String, pluginId: String, error: Throwable?) {
        var fullMsg = "🔴 [$pluginId] ERROR: $message"
        if (error != null) {
            fullMsg += " - ${error.message}"
        }
        println(fullMsg)
    }
}

// MARK: - Preferences Provider

interface UserPreferencesProvider {
    fun getBoolean(key: String): Boolean
    fun setBoolean(key: String, value: Boolean)
    fun getString(key: String): String?
    fun setString(key: String, value: String)
    fun getStringSet(key: String): Set<String>?
    fun setStringSet(key: String, value: Set<String>)
}

class DefaultUserPreferencesProvider(private val preferences: android.content.SharedPreferences) :
    UserPreferencesProvider {

    override fun getBoolean(key: String): Boolean = preferences.getBoolean(key, false)

    override fun setBoolean(key: String, value: Boolean) {
        preferences.edit().putBoolean(key, value).apply()
    }

    override fun getString(key: String): String? = preferences.getString(key, null)

    override fun setString(key: String, value: String) {
        preferences.edit().putString(key, value).apply()
    }

    override fun getStringSet(key: String): Set<String>? = preferences.getStringSet(key, null)

    override fun setStringSet(key: String, value: Set<String>) {
        preferences.edit().putStringSet(key, value).apply()
    }
}

// MARK: - Plugin Context Implementation

class PluginContextImpl(
    override val eventBus: EventBus,
    override val logger: PluginLogger,
    override val preferences: UserPreferencesProvider,
    override val permissions: Set<PluginPermission> = emptySet(),
    private val pluginManager: PluginManager
) : PluginContext {

    override fun executeAsync(task: suspend () -> Unit) {
        pluginManager.scope.launch {
            task()
        }
    }
}

// MARK: - Plugin Manager

class PluginManager(
    private val appVersion: Version = Version(1, 0, 0)
) {
    private val plugins = mutableMapOf<String, Plugin>()
    private val pluginMetadata = mutableMapOf<String, PluginMetadata>()
    private val disabledPlugins = mutableSetOf<String>()
    private var dependencyGraph: DependencyGraph? = null

    val eventBus = EventBus()
    val logger: PluginLogger = DefaultPluginLogger()
    val preferences: UserPreferencesProvider = object : UserPreferencesProvider {
        override fun getBoolean(key: String) = false
        override fun setBoolean(key: String, value: Boolean) {}
        override fun getString(key: String): String? = null
        override fun setString(key: String, value: String) {}
        override fun getStringSet(key: String): Set<String>? = null
        override fun setStringSet(key: String, value: Set<String>) {}
    }

    val scope = CoroutineScope(Dispatchers.Main + Job())

    suspend fun initialize(pluginDefinitions: List<PluginDefinition>) {
        logger.info("Initializing PluginManager with ${pluginDefinitions.size} plugins", "PluginManager")

        // Validate versions
        for (def in pluginDefinitions) {
            if (def.metadata.minAppVersion > appVersion) {
                throw PluginError.VersionMismatch(
                    "Plugin ${def.metadata.id} requires app v${def.metadata.minAppVersion}"
                )
            }
        }

        // Build dependency graph
        dependencyGraph = buildDependencyGraph(pluginDefinitions)

        // Load plugins in dependency order
        val sortedIds = dependencyGraph!!.topologicalSort()
        for (pluginId in sortedIds) {
            loadPlugin(pluginId, pluginDefinitions)
        }

        logger.info("All plugins initialized successfully", "PluginManager")

        // Emit ready event
        eventBus.publish(AppLifecycleEvent(AppLifecycleEvent.DID_FINISH_LAUNCHING))
    }

    private suspend fun loadPlugin(
        pluginId: String,
        definitions: List<PluginDefinition>
    ) {
        val definition = definitions.find { it.metadata.id == pluginId } ?: return

        if (!definition.metadata.isEnabled) {
            logger.info("Plugin disabled in metadata", pluginId)
            return
        }

        val context = PluginContextImpl(
            eventBus = eventBus,
            logger = logger,
            preferences = preferences,
            permissions = definition.metadata.permissions,
            pluginManager = this
        )

        try {
            val plugin = definition.instance()

            if (definition.metadata.canFail) {
                executeInSandbox(plugin, context)
            } else {
                plugin.initialize(context)
            }

            plugins[pluginId] = plugin
            pluginMetadata[pluginId] = definition.metadata

            logger.info("Plugin loaded successfully", pluginId)
            eventBus.publish(PluginStatusEvent(
                id = PluginStatusEvent.PLUGIN_INITIALIZED,
                pluginId = pluginId
            ))

        } catch (e: Exception) {
            logger.error("Failed to load plugin", pluginId, e)
            eventBus.publish(PluginStatusEvent(
                id = PluginStatusEvent.PLUGIN_FAILED,
                pluginId = pluginId,
                error = e
            ))
            disabledPlugins.add(pluginId)
        }
    }

    private suspend fun executeInSandbox(
        plugin: Plugin,
        context: PluginContext
    ) {
        try {
            withTimeout(5000L) {
                plugin.initialize(context)
            }
        } catch (e: TimeoutCancellationException) {
            throw PluginError.SandboxViolation
        } catch (e: Exception) {
            throw PluginError.InitializationFailed(e.message ?: "Unknown error")
        }
    }

    private suspend fun buildDependencyGraph(
        definitions: List<PluginDefinition>
    ): DependencyGraph {
        val graph = DependencyGraph()

        for (definition in definitions) {
            graph.addNode(definition.metadata.id)

            for ((depId, _) in definition.metadata.dependencies) {
                graph.addEdge(from = definition.metadata.id, to = depId)
            }
        }

        if (graph.hasCycle()) {
            throw PluginError.Cyclic
        }

        return graph
    }

    suspend fun disablePlugin(pluginId: String) {
        disabledPlugins.add(pluginId)
        plugins[pluginId]?.let { plugin ->
            try {
                plugin.deinitialize()
            } catch (e: Exception) {
                // Log error
            }
            plugins.remove(pluginId)
        }
        eventBus.publish(PluginStatusEvent(
            id = PluginStatusEvent.PLUGIN_DISABLED,
            pluginId = pluginId
        ))
    }

    fun getPlugin(id: String): Plugin? = plugins[id]

    fun isPluginEnabled(id: String): Boolean =
        !disabledPlugins.contains(id) && plugins.containsKey(id)

    fun shutdown() {
        scope.cancel()
        eventBus.shutdown()
    }
}

// MARK: - Dependency Graph

class DependencyGraph {
    private val nodes = mutableSetOf<String>()
    private val edges = mutableMapOf<String, MutableSet<String>>()

    fun addNode(id: String) {
        nodes.add(id)
    }

    fun addEdge(from: String, to: String) {
        edges.getOrPut(from) { mutableSetOf() }.add(to)
    }

    fun hasCycle(): Boolean {
        val visited = mutableSetOf<String>()
        val recursionStack = mutableSetOf<String>()

        for (node in nodes) {
            if (!visited.contains(node)) {
                if (hasCycleDFS(node, visited, recursionStack)) {
                    return true
                }
            }
        }
        return false
    }

    private fun hasCycleDFS(
        node: String,
        visited: MutableSet<String>,
        recursionStack: MutableSet<String>
    ): Boolean {
        visited.add(node)
        recursionStack.add(node)

        for (neighbor in edges[node] ?: emptySet()) {
            if (!visited.contains(neighbor)) {
                if (hasCycleDFS(neighbor, visited, recursionStack)) {
                    return true
                }
            } else if (recursionStack.contains(neighbor)) {
                return true
            }
        }

        recursionStack.remove(node)
        return false
    }

    fun topologicalSort(): List<String> {
        val visited = mutableSetOf<String>()
        val stack = mutableListOf<String>()

        for (node in nodes) {
            if (!visited.contains(node)) {
                topologicalSortDFS(node, visited, stack)
            }
        }

        return stack.reversed()
    }

    private fun topologicalSortDFS(
        node: String,
        visited: MutableSet<String>,
        stack: MutableList<String>
    ) {
        visited.add(node)

        for (neighbor in edges[node] ?: emptySet()) {
            if (!visited.contains(neighbor)) {
                topologicalSortDFS(neighbor, visited, stack)
            }
        }

        stack.add(node)
    }
}

// MARK: - Plugin Definition

data class PluginDefinition(
    val metadata: PluginMetadata,
    val instance: () -> Plugin
)
