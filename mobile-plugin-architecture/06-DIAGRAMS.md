# Diagramas Arquitectónicos

## 1. Flujo de Inicialización

```mermaid
graph TD
    A["AppDelegate.didFinishLaunching"] --> B["PluginManager.initialize()"]
    B --> C["Fetch Remote Config"]
    C --> D["Build Dependency Graph"]
    D --> E["Topological Sort"]
    E --> F["Load Plugins in Order"]
    F --> G{"Plugin Enabled?"}
    G -->|Yes| H["Execute in Sandbox"]
    G -->|No| I["Skip"]
    H --> J{"Init Success?"}
    J -->|Yes| K["plugins[id] = plugin"]
    J -->|No| L["disabledPlugins.insert"]
    K --> M["emit plugin:initialized"]
    L --> N["emit plugin:failed"]
    M --> O["Continue to next plugin"]
    N --> O
    O --> P{"More plugins?"}
    P -->|Yes| F
    P -->|No| Q["emit app:ready"]
    Q --> R["App Fully Initialized"]
```

## 2. Arquitectura de Capas

```mermaid
graph LR
    A["User Code"]
    A --> B["UIViewController/Activity"]
    B --> C["PluginManager API"]
    
    C --> D["Event Bus"]
    C --> E["Logger"]
    C --> F["Preferences"]
    
    D --> G["Analytics Plugin"]
    D --> H["Feature Flags Plugin"]
    D --> I["Push Notifications Plugin"]
    D --> J["Custom Plugins"]
    
    K["AppDelegate/MainActivity"]
    K --> C
    K --> L["Lifecycle Events"]
    L --> D
    
    style A fill:#e1f5ff
    style B fill:#e1f5ff
    style C fill:#fff3e0
    style D fill:#fff3e0
    style E fill:#fff3e0
    style F fill:#fff3e0
    style G fill:#f3e5f5
    style H fill:#f3e5f5
    style I fill:#f3e5f5
    style J fill:#f3e5f5
```

## 3. Ciclo de Vida de Eventos

```mermaid
graph TD
    A["Event Published"] --> B["EventBus.publish"]
    B --> C["Get Listeners for eventId"]
    C --> D["Sort by Priority"]
    D --> E["Async Dispatch Each"]
    E --> F["Execute Handler 1"]
    E --> G["Execute Handler 2"]
    E --> H["Execute Handler N"]
    F --> I["Record Metrics"]
    G --> I
    H --> I
    I --> J["Log to EventLog"]
    J --> K["Complete"]
    
    style A fill:#c8e6c9
    style B fill:#fff9c4
    style C fill:#fff9c4
    style D fill:#fff9c4
    style E fill:#c5e1a5
    style F fill:#ffe0b2
    style G fill:#ffe0b2
    style H fill:#ffe0b2
    style I fill:#ffccbc
    style J fill:#d1c4e9
    style K fill:#81c784
```

## 4. Aislamiento de Errores

```mermaid
graph TD
    A["Plugin.initialize()"] --> B["executeInSandbox()"]
    B --> C["startResourceMonitoring()"]
    C --> D["executeWithTimeout(5s)"]
    D --> E{"Completion?"}
    
    E -->|Success| F["✓ Plugin Initialized"]
    E -->|Timeout| G["⏱️ PluginError.timeout"]
    E -->|Error| H["❌ Catch Exception"]
    E -->|Memory Exceeded| I["📊 throttlePlugin()"]
    
    G --> J["disablePlugin()"]
    H --> K{"canFail?"}
    I --> L["Reduce Event Queue"]
    
    K -->|true| J
    K -->|false| M["Stop App Boot"]
    
    J --> N["emit plugin:failed"]
    N --> O["App Continues"]
    
    L --> P["Reduce Resource Usage"]
    P --> O
    
    F --> O
    M --> Q["Handle Critical Failure"]
    
    style A fill:#fff9c4
    style B fill:#fff9c4
    style F fill:#c8e6c9
    style G fill:#ffccbc
    style H fill:#ffccbc
    style J fill:#ef9a9a
    style N fill:#f48fb1
    style O fill:#81c784
    style Q fill:#d32f2f
```

## 5. Árbol de Dependencias (Ejemplo)

```mermaid
graph TD
    A["app:ready"]
    
    A --> B["CrashReporting"]
    A --> C["Analytics"]
    A --> D["FeatureFlags"]
    A --> E["PushNotifications"]
    A --> F["CustomPlugin"]
    
    C --> D
    E --> C
    F --> B
    F --> D
    
    style A fill:#fff176
    style B fill:#f8bbd0
    style C fill:#e1bee7
    style D fill:#bbdefb
    style E fill:#b2dfdb
    style F fill:#ffe0b2
    
    linkStyle 1 stroke:#e57373,stroke-width:2px
    linkStyle 2 stroke:#64b5f6,stroke-width:2px
    linkStyle 3 stroke:#81c784,stroke-width:2px
    linkStyle 4 stroke:#ffb74d,stroke-width:2px
    linkStyle 5 stroke:#64b5f6,stroke-width:2px
    linkStyle 6 stroke:#81c784,stroke-width:2px
    linkStyle 7 stroke:#e57373,stroke-width:2px
    linkStyle 8 stroke:#64b5f6,stroke-width:2px
```

## 6. Flujo de Intercepción de Navegación

```mermaid
graph LR
    A["User Taps Button"] --> B["UIViewController.didSelectViewController"]
    B --> C["emit navigation:will"]
    C --> D["Analytics: logNavigationStart"]
    C --> E["FeatureFlags: checkIfEnabled"]
    C --> F["CustomPlugin: preNavigationLogic"]
    
    D --> G["Perform Segue"]
    E --> G
    F --> G
    
    G --> H["UIViewController.viewDidAppear"]
    H --> I["emit navigation:didFinish"]
    I --> J["Analytics: logScreenView"]
    I --> K["CustomPlugin: postNavigationLogic"]
    
    J --> L["Navigation Complete"]
    K --> L
    
    style A fill:#c8e6c9
    style B fill:#fff9c4
    style C fill:#ffe0b2
    style D fill:#f8bbd0
    style E fill:#bbdefb
    style F fill:#e1bee7
    style G fill:#ffccbc
    style I fill:#ffe0b2
    style L fill:#81c784
```

## 7. Matriz de Conflictos Evitados

```mermaid
graph TB
    A["Potencial Conflict"]
    
    A --> B["ID Duplicado"]
    A --> C["Orden de Eventos"]
    A --> D["Shared State"]
    A --> E["Resource Contention"]
    A --> F["Dependency Hell"]
    
    B --> B1["✓ Namespacing"]
    B --> B2["✓ Registry Validation"]
    
    C --> C1["✓ Priority Queue"]
    C --> C2["✓ Deterministic Order"]
    
    D --> D1["✓ Immutable Events"]
    D --> D2["✓ EventBus Serial"]
    
    E --> E1["✓ Resource Quotas"]
    E --> E2["✓ Throttling"]
    
    F --> F1["✓ Version Ranges"]
    F --> F2["✓ DAG Validation"]
    
    style A fill:#fff176
    style B fill:#ffccbc
    style C fill:#ffccbc
    style D fill:#ffccbc
    style E fill:#ffccbc
    style F fill:#ffccbc
    style B1 fill:#c8e6c9
    style B2 fill:#c8e6c9
    style C1 fill:#c8e6c9
    style C2 fill:#c8e6c9
    style D1 fill:#c8e6c9
    style D2 fill:#c8e6c9
    style E1 fill:#c8e6c9
    style E2 fill:#c8e6c9
    style F1 fill:#c8e6c9
    style F2 fill:#c8e6c9
```

## 8. Sandbox Protection Layers

```mermaid
graph TD
    A["Plugin Code"]
    
    A -->|Layer 1| B["Try-Catch Wrapper"]
    B -->|Layer 2| C["Timeout (5s)"]
    C -->|Layer 3| D["Resource Monitor"]
    D -->|Layer 4| E["Permission Check"]
    E -->|Layer 5| F["State Rollback"]
    
    F -->|Success| G["✓ Plugin Runs"]
    F -->|Failure| H["❌ Caught & Isolated"]
    
    H --> I["Log Error"]
    I --> J["Disable Plugin"]
    J --> K["App Continues"]
    
    G --> L["Normal Execution"]
    
    style A fill:#fff9c4
    style B fill:#ffccbc
    style C fill:#ffccbc
    style D fill:#ffccbc
    style E fill:#ffccbc
    style F fill:#ffccbc
    style G fill:#c8e6c9
    style H fill:#ef9a9a
    style K fill:#81c784
    style L fill:#81c784
```

## 9. Ciclo de Vida del Plugin

```mermaid
stateDiagram-v2
    [*] --> Registered: PluginRegistry
    
    Registered --> Loading: PluginManager.loadPlugin
    Loading --> Initializing: CreateInstance
    
    Initializing --> Active: Success
    Initializing --> Failed: InitError
    
    Failed --> Disabled: disablePlugin
    
    Active --> Listening: SetupEventListeners
    Listening --> Running: EventLoop
    
    Running --> Running: Handle Events
    Running --> Terminating: app:willTerminate
    
    Terminating --> Deinitialized: plugin.deinitialize()
    
    Disabled --> [*]
    Deinitialized --> [*]
    
    Failed -.->|canFail:true| Disabled
    Failed -.->|canFail:false| [*]
```

## 10. Estructura de Datos: DependencyGraph

```
DependencyGraph
├─ nodes: Set<String>
│  └─ ["analytics", "feature_flags", "push_notifications"]
├─ edges: Map<String, Set<String>>
│  ├─ "push_notifications" → ["analytics"]
│  ├─ "feature_flags" → ["analytics"]
│  └─ "custom_plugin" → ["feature_flags", "analytics"]
├─ topologicalSort() → ["analytics", "feature_flags", "push_notifications", "custom_plugin"]
└─ hasCycle() → false ✓

Validación:
  1. No hay ciclos → OK
  2. Todas las dependencias existen → OK
  3. Versiones compatibles → OK
  4. Permisos suficientes → OK
  → Proceder a cargar en orden topológico
```

## 11. Métricas y Monitoring

```mermaid
graph LR
    A["EventBus Metrics"]
    
    A --> B["Per-Event"]
    B --> B1["Count"]
    B --> B2["Total Duration"]
    B --> B3["Avg Duration"]
    B --> B4["Last Timestamp"]
    
    A --> C["Per-Plugin"]
    C --> C1["Memory Usage"]
    C --> C2["CPU Time"]
    C --> C3["Event Queue Size"]
    C --> C4["Network Calls"]
    
    A --> D["Global"]
    D --> D1["Total Events Published"]
    D --> D2["Active Plugins"]
    D --> D3["Disabled Plugins"]
    D --> D4["Cumulative Latency"]
    
    style A fill:#fff176
    style B fill:#bbdefb
    style B1 fill:#e3f2fd
    style B2 fill:#e3f2fd
    style B3 fill:#e3f2fd
    style B4 fill:#e3f2fd
    style C fill:#c8e6c9
    style C1 fill:#e8f5e9
    style C2 fill:#e8f5e9
    style C3 fill:#e8f5e9
    style C4 fill:#e8f5e9
    style D fill:#f8bbd0
    style D1 fill:#fce4ec
    style D2 fill:#fce4ec
    style D3 fill:#fce4ec
    style D4 fill:#fce4ec
```

---

## Resumen Visual

### Principios de Diseño

```
┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃  INVERSIÓN DE CONTROL (IoC)              ┃
┃  El kernel controla el ciclo de vida     ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛

┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃  EVENT-DRIVEN ARCHITECTURE                ┃
┃  Comunicación asíncrona, desacoplada     ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛

┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃  FAILURE ISOLATION                        ┃
┃  Fallos confinados, no se propagan      ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛

┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃  ZERO DIRECT DEPENDENCIES                ┃
┃  Plugins no se conocen, solo eventos    ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛
```

### Beneficios

```
✓ ESCALABILIDAD
  - Agregar plugins sin modificar core
  - Nuevos casos de uso sin acoplamiento

✓ MANTENIBILIDAD
  - Código de cada plugin aislado
  - Fácil de testear individualmente

✓ ROBUSTEZ
  - Un plugin falla, otros continúan
  - Fallback automático

✓ FLEXIBILIDAD
  - Plugins pueden habilitarse/deshabilitarse
  - A/B testing de features
  - Rollout gradual

✓ PERFORMANCE
  - Lazy initialization
  - Async por defecto
  - Timeouts protegidos
```
