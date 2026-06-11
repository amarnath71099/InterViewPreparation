export const microservicesTopic = {
  id: 'microservices',
  label: 'Microservices',
  icon: '🔗',
  color: '#ff6b35',
  subtopics: [
    {
      id: 'ms-basics',
      label: 'Microservices Basics',
      questions: [
        {
          id: 'ms1',
          question: 'What is Microservice Architecture?',
          answer: 'Microservice architecture structures an application as a collection of small, independently deployable services. Each service is responsible for a single business capability, has its own database, and communicates over lightweight protocols (HTTP, messaging). Services can be developed, deployed, and scaled independently.\n\n📌 Practical Example:\n// E-commerce system split into microservices:\norder-service     → manages orders, own Orders DB\ninventory-service → manages stock, own Inventory DB\npayment-service   → processes payments, own Payments DB\nnotification-service → sends emails/SMS\n\n// Each deployed as a separate Docker container/Kubernetes pod\n// Communicate via REST or Azure Service Bus messages',
        },
        {
          id: 'ms2',
          question: 'Monolith vs Microservices?',
          answer: 'Monolith: Single deployable unit with all modules in one process. Simple to develop initially, easy to test locally, one deployment. Becomes hard to scale and change as it grows.\nMicroservices: Independent services per domain. Scale each service independently, deploy without others, use best tech per service. Higher operational complexity.\n\n📌 Decision guide:\n• Small team (<10 devs), early stage → Monolith (YAGNI)\n• Large team, different scaling needs → Microservices\n• Good middle ground: Modular Monolith — well-separated modules, single deployment\n\nAnti-pattern: Distributed Monolith — microservices that must deploy together and share a DB. Worst of both worlds.',
        },
        {
          id: 'ms3',
          question: 'Advantages of Microservices?',
          answer: 'Key advantages:\n• Independent deployment — update one service without touching others\n• Independent scaling — scale inventory-service 10x without scaling order-service\n• Technology diversity — use Go for performance-critical service, .NET for others\n• Fault isolation — payment-service failure doesn\'t take down the whole app\n• Team autonomy — each team owns their service end to end\n• Faster development — small codebases are easier to understand and change',
        },
        {
          id: 'ms4',
          question: 'Challenges of Microservices?',
          answer: 'Key challenges:\n• Distributed system complexity — network failures, latency, partial failures\n• Data consistency — no single database; eventual consistency required\n• Service discovery — how do services find each other?\n• Distributed tracing — debugging a request spanning 5 services\n• Operational overhead — monitoring, logging, deploying many services\n• Testing — integration tests across services are complex\n• Network latency — in-process calls become HTTP/gRPC calls\n\n📌 Solutions: Service mesh (Istio), API gateway, distributed tracing (OpenTelemetry), saga pattern, GitOps.',
        },
        {
          id: 'ms5',
          question: 'What is a Distributed System?',
          answer: 'A distributed system is a collection of independent computers that appear to the user as a single coherent system. They share no clock, no memory, and communicate via message passing. Microservices are distributed systems by nature.\n\nKey properties (CAP theorem): Consistency, Availability, Partition Tolerance — you can only guarantee 2 of 3.\n\nChallenges: network partitions, clock skew, partial failures, ordering of events, idempotency.',
        },
      ],
    },
    {
      id: 'ms-gateway',
      label: 'API Gateway & Discovery',
      questions: [
        {
          id: 'ms6',
          question: 'What is Service Discovery?',
          answer: 'Service discovery is the mechanism by which services locate each other at runtime — their addresses/ports can change with dynamic scaling and deployment.\n\n• Client-side discovery: Client queries service registry (Eureka/Consul) and chooses an instance.\n• Server-side discovery: Client goes through a load balancer/gateway that queries the registry.\n\n📌 Practical Example:\n// In Kubernetes — built-in DNS service discovery\n// order-service calls inventory-service by name:\nhttps://inventory-service.default.svc.cluster.local/api/items\n// Kubernetes DNS resolves to the pod IP automatically',
        },
        {
          id: 'ms7',
          question: 'What is API Gateway?',
          answer: 'An API Gateway is the single entry point for all clients. It handles cross-cutting concerns: routing, auth, rate limiting, SSL termination, logging, and request transformation.\n\nExamples: Azure API Management (APIM), AWS API Gateway, Kong, Nginx, Ocelot (.NET).\n\n📌 Practical Example:\n// Without gateway: client calls each service directly\nclient → order-service:8001\nclient → inventory-service:8002\nclient → payment-service:8003\n\n// With gateway: one endpoint\nclient → api-gateway:443\n  → /api/orders  → order-service\n  → /api/inventory → inventory-service\n  → /api/payments  → payment-service',
        },
        {
          id: 'ms8',
          question: 'Why use API Gateway?',
          answer: 'API Gateway benefits:\n• Single entry point — simplifies client code (one URL)\n• Authentication — validate JWT once at gateway, not in each service\n• Rate limiting — protect backend from abuse\n• SSL termination — backend services can use HTTP internally\n• Request aggregation — BFF pattern (combine multiple service calls)\n• Observability — centralized logging, metrics\n• Versioning — route /v1 and /v2 to different service versions',
        },
        {
          id: 'ms9',
          question: 'What is Load Balancing?',
          answer: 'Load balancing distributes incoming requests across multiple service instances to prevent overload and ensure availability.\n\nAlgorithms: Round-robin, Least connections, Weighted, IP hash (sticky sessions).\n\n📌 Practical Example:\n// Kubernetes Service automatically load-balances across pods\napiVersion: v1\nkind: Service\nspec:\n  selector: { app: order-api }\n  ports: [{ port: 80 }]\n// With 3 order-api pods, Service distributes traffic round-robin\n\n// NGINX upstream load balancer\nupstream order_api {\n  server order-api-1:8080 weight=3;\n  server order-api-2:8080;\n  least_conn; // route to instance with fewest connections\n}',
        },
        {
          id: 'ms10',
          question: 'Client-side vs Server-side Load Balancing?',
          answer: 'Client-side: Client obtains service instances from registry and picks one (Ribbon, .NET IHttpClientFactory). Fast, no single point of failure. Client is more complex.\nServer-side: Client sends to a load balancer/gateway which distributes. Simpler client, centralized control. Gateway can be a bottleneck.\n\n📌 Kubernetes = server-side (kube-proxy / ClusterIP Service distributes). Azure API Management = server-side. Netflix Ribbon = client-side.',
        },
        {
          id: 'ms11',
          question: 'What is Service Registry?',
          answer: 'A service registry is a database of available service instances. Services register themselves on startup and deregister on shutdown. Clients (or load balancers) query it to discover service addresses.\n\nExamples: Consul, Eureka (Netflix), etcd, Kubernetes DNS.\n\n📌 Practical Example:\n// Consul health check — auto-remove unhealthy instances\n{\n  "service": {\n    "name": "order-api",\n    "address": "10.0.1.5",\n    "port": 8080,\n    "check": { "http": "http://10.0.1.5:8080/health", "interval": "10s", "deregisterCriticalServiceAfter": "1m" }\n  }\n}',
        },
        {
          id: 'ms12',
          question: 'What is Eureka?',
          answer: 'Eureka is Netflix\'s service registry and discovery server. Services register with Eureka on startup; clients query Eureka to find service instances. Part of the Netflix OSS stack used with Spring Cloud.\n\n// In .NET context, Kubernetes DNS + ConfigMaps largely replace the need for Eureka. Azure uses Azure Service Fabric or AKS DNS for service discovery.',
        },
        {
          id: 'ms13',
          question: 'What is Consul?',
          answer: 'Consul by HashiCorp is a multi-purpose tool: service registry, health checking, distributed configuration, and service mesh (Connect). It supports multi-datacenter and has a built-in DNS interface.\n\n📌 Practical Example:\n// Register service\nconsul services register -name order-api -address 10.0.1.5 -port 8080\n\n// Discover via DNS\nnslookup order-api.service.consul  // returns IPs of healthy instances\n\n// Key-value config store\nconsul kv put config/order-api/db-timeout 30\nvar timeout = consul.GetValue("config/order-api/db-timeout");',
        },
      ],
    },
    {
      id: 'ms-communication',
      label: 'Service Communication',
      questions: [
        {
          id: 'ms14',
          question: 'What is Event Driven Architecture?',
          answer: 'In Event-Driven Architecture (EDA), services communicate by producing and consuming events via a message broker. Publishers don\'t know who consumes events. This decouples services and enables async workflows.\n\n📌 Practical Example:\nOrderService publishes "OrderPlaced" event to Service Bus\n  → InventoryService consumes it → reserves stock\n  → NotificationService consumes it → sends confirmation email\n  → AnalyticsService consumes it → updates dashboards\n\nEach consumer processes independently — OrderService doesn\'t wait for them.',
        },
        {
          id: 'ms15',
          question: 'What is a Message Queue?',
          answer: 'A message queue stores messages sent by producers until consumers are ready to process them. It provides decoupling, buffering for load spikes, and at-least-once delivery. Examples: Azure Service Bus queues, RabbitMQ, SQS.\n\n📌 Practical Example:\n// Order placed → published to queue\nawait sender.SendMessageAsync(new ServiceBusMessage(JsonSerializer.SerializeToUtf8Bytes(order)));\n\n// Inventory service processes from queue (can handle backpressure)\nprocessor.ProcessMessageAsync += async args => {\n  var order = JsonSerializer.Deserialize<Order>(args.Message.Body);\n  await reserveStock(order);\n  await args.CompleteMessageAsync(args.Message);\n};',
        },
        {
          id: 'ms16',
          question: 'What is RabbitMQ?',
          answer: 'RabbitMQ is an open-source message broker supporting AMQP protocol. It uses exchanges (routing rules) and queues. Supports fanout, direct, topic, and headers exchanges for flexible routing.\n\n📌 Practical Example:\n// Publish to exchange\nvar factory = new ConnectionFactory { HostName = "rabbitmq" };\nusing var connection = factory.CreateConnection();\nusing var channel = connection.CreateModel();\nchannel.ExchangeDeclare("order-events", ExchangeType.Topic);\nvar body = Encoding.UTF8.GetBytes(JsonSerializer.Serialize(orderEvent));\nchannel.BasicPublish("order-events", "order.placed", null, body);\n\n// Consumer binds queue to exchange with routing key\nchannel.QueueBind("inventory-queue", "order-events", "order.*");',
        },
        {
          id: 'ms17',
          question: 'What is Apache Kafka?',
          answer: 'Kafka is a high-throughput distributed event streaming platform. It stores events in ordered, immutable logs (topics/partitions). Multiple consumer groups can read the same topic independently. Retains messages for days/weeks — enables replay.\n\n📌 Kafka vs Service Bus:\n• Kafka: massive throughput (millions/sec), event replay, stream processing\n• Service Bus: enterprise messaging, dead-letter, sessions, transactions\n\n📌 Practical Example:\n// Kafka producer\nproducer.send(new ProducerRecord<>("orders", orderId, jsonEvent));\n\n// Consumer group — each instance gets a partition subset\nconsumer.subscribe(List.of("orders"));\nwhile (true) {\n  var records = consumer.poll(Duration.ofMillis(100));\n  records.forEach(r -> processOrder(r.value()));\n  consumer.commitAsync();\n}',
        },
        {
          id: 'ms18',
          question: 'What is Azure Service Bus?',
          answer: 'Azure Service Bus is a fully managed enterprise message broker. It supports queues (point-to-point) and topics/subscriptions (pub/sub), with features like dead-letter queues, sessions, duplicate detection, and message scheduling.\n\n📌 Practical Example (.NET):\n// Send\nawait using var client = new ServiceBusClient(connectionString);\nvar sender = client.CreateSender("orders");\nawait sender.SendMessageAsync(new ServiceBusMessage(JsonSerializer.SerializeToUtf8Bytes(order)) {\n  MessageId = order.Id.ToString()\n});\n\n// Receive with auto-lock renewal\nvar processor = client.CreateProcessor("orders");\nprocessor.ProcessMessageAsync += async args => {\n  await processOrder(args.Message); await args.CompleteMessageAsync(args.Message);\n};',
        },
        {
          id: 'ms19',
          question: 'What is Pub/Sub Pattern?',
          answer: 'Publish/Subscribe decouples message producers (publishers) from consumers (subscribers). Publishers send to a topic; subscribers receive a copy. One message → many consumers. Enables event-driven, loosely coupled architectures.\n\n📌 Practical Example:\n// Azure Service Bus Topic\nPublisher → "order-events" topic\n  → Subscription: inventory-sub → InventoryService\n  → Subscription: notification-sub → NotificationService\n  → Subscription: analytics-sub → AnalyticsService\n\n// Each subscription is an independent queue — each service gets every message\n// Compare: Queue (competing consumers — one instance gets the message)',
        },
        {
          id: 'ms20',
          question: 'Synchronous vs Asynchronous Communication?',
          answer: 'Synchronous: Caller waits for response (HTTP, gRPC). Simpler, immediate feedback. Coupling — if target is down, caller fails.\nAsynchronous: Caller sends message and continues (queues, events). Decoupled, resilient. More complex error handling.\n\n📌 Use sync for: Read operations, queries, real-time user-facing responses.\nUse async for: Write-heavy operations, long-running tasks, cross-service workflows, fan-out notifications.\n\n// Hybrid: sync for "place order" response, async for downstream processing\nasync Task<OrderId> PlaceOrder(OrderDto dto) {\n  var order = await _repo.SaveAsync(dto);  // sync\n  await _bus.PublishAsync(new OrderPlacedEvent(order.Id)); // async\n  return order.Id; // respond immediately\n}',
        },
        {
          id: 'ms21',
          question: 'REST vs gRPC?',
          answer: 'REST: Text-based (JSON/XML), HTTP/1.1, easy to debug, wide tooling support. Best for public APIs and browser clients.\ngRPC: Binary (Protocol Buffers), HTTP/2, strongly typed contracts, 5-10x faster. Best for internal service-to-service communication.\n\n📌 Practical Example (.NET):\n// gRPC service definition\nservice OrderService {\n  rpc GetOrder (GetOrderRequest) returns (OrderResponse);\n  rpc StreamOrders (Empty) returns (stream OrderResponse);\n}\n\n// .NET gRPC client\nvar channel = GrpcChannel.ForAddress("https://order-api");\nvar client = new Orders.OrdersClient(channel);\nvar response = await client.GetOrderAsync(new GetOrderRequest { Id = 1 });\n\n// gRPC advantages: streaming, bidirectional, strong types, generated client SDK',
        },
        {
          id: 'ms22',
          question: 'GraphQL in Microservices?',
          answer: 'GraphQL allows clients to request exactly the data they need in a single query. In microservices, a GraphQL Gateway (Federation) combines multiple service schemas into one. Reduces over-fetching and multiple REST calls.\n\n📌 Practical Example (Federation):\n// order-service exposes Order type\n// user-service exposes User type\n// GraphQL Gateway federates them:\n\nquery {\n  order(id: "123") {\n    id\n    total\n    user { name email }    // resolved by user-service\n    items { product { name } } // resolved by product-service\n  }\n}\n// Single request → gateway fans out to relevant services',
        },
      ],
    },
    {
      id: 'ms-patterns',
      label: 'Design Patterns',
      questions: [
        {
          id: 'ms23',
          question: 'What is Event Sourcing?',
          answer: 'Event Sourcing stores state as a sequence of immutable events instead of current state. The current state is derived by replaying events. Provides complete audit log, time travel, and event replay for new consumers.\n\n📌 Practical Example:\n// Instead of: UPDATE orders SET status = "shipped"\n// Store events:\n[\n  { type: "OrderPlaced", orderId: 1, at: "2024-01-01" },\n  { type: "PaymentConfirmed", orderId: 1, at: "2024-01-01" },\n  { type: "OrderShipped", orderId: 1, at: "2024-01-02" }\n]\n// Replay to get current status: "shipped"\n// Great for: audit logs, financial systems, CQRS read models',
        },
        {
          id: 'ms24',
          question: 'What is CQRS in Microservices?',
          answer: 'CQRS (Command Query Responsibility Segregation) separates read and write models. Commands mutate state; queries read from an optimized read model. Common in microservices for performance and scalability.\n\n📌 Practical Example:\n// Write model: complex domain, EF Core, full validation\nPOST /api/orders → PlaceOrderCommand → domain model → Orders DB (normalized)\n\n// Read model: optimized for queries, denormalized\nGET /api/orders → GetOrdersQuery → read store (Cosmos DB / Redis)\n// Read store updated by event handlers consuming order events\n\n// Benefits: scale reads independently, use best storage per side',
        },
        {
          id: 'ms25',
          question: 'What is the Saga Pattern?',
          answer: 'The Saga pattern manages distributed transactions across multiple services without a two-phase commit. Each service performs a local transaction and publishes an event; failures trigger compensating transactions to undo previous steps.\n\nTypes: Choreography (event-driven) or Orchestration (central coordinator).\n\n📌 Practical Example:\nPlace Order Saga:\n1. OrderService: create order → publish "OrderCreated"\n2. InventoryService: reserve stock → publish "StockReserved"\n3. PaymentService: charge card → publish "PaymentProcessed"\n4. OrderService: confirm order\n\nIf PaymentService fails → publish "PaymentFailed"\n→ InventoryService compensates: release stock\n→ OrderService compensates: cancel order',
        },
        {
          id: 'ms26',
          question: 'Choreography Saga vs Orchestration Saga?',
          answer: 'Choreography: Services react to events — no central coordinator. Decoupled but hard to visualize flow and debug.\nOrchestration: A central saga orchestrator (state machine) tells each service what to do. Explicit flow, easier to monitor, but introduces coupling to orchestrator.\n\n📌 Choreography:\nOrderService emits → InventoryService reacts → emits → PaymentService reacts...\n\n📌 Orchestration (.NET MassTransit):\npublic class OrderSaga : MassTransitStateMachine<OrderSagaState> {\n  public OrderSaga() {\n    Initially(When(OrderPlaced)\n      .Publish(ctx => new ReserveStockCommand(ctx.Saga.OrderId))\n      .TransitionTo(StockPending));\n    During(StockPending,\n      When(StockReserved).Publish(ctx => new ChargePaymentCommand(ctx.Saga.OrderId)));\n  }\n}',
        },
        {
          id: 'ms27',
          question: 'Database per Service Pattern?',
          answer: 'Each microservice has its own database — not shared with other services. This ensures loose coupling; services can choose the best database type for their needs and schema changes don\'t affect other services.\n\n📌 Practical Example:\norder-service → SQL Server (relational orders)\ninventory-service → PostgreSQL (inventory)\ncatalog-service → MongoDB (flexible product schema)\nanalytics-service → ClickHouse (time-series analytics)\nsession-service → Redis (in-memory key-value)\n\nServices communicate via APIs or events — never by querying each other\'s DB directly.',
        },
        {
          id: 'ms28',
          question: 'Shared Database Drawbacks in Microservices?',
          answer: 'Drawbacks of sharing a database across microservices:\n• Tight coupling — schema changes in one service break others\n• Single point of failure for all services\n• Can\'t use best database per service\n• Transactions across services encourage monolithic thinking\n• Scaling one service scales the shared DB\n• Teams can\'t work independently — schema conflicts\n\nRule: Share a database only as a last resort. Prefer service APIs and eventual consistency.',
        },
        {
          id: 'ms29',
          question: 'What is the BFF Pattern?',
          answer: 'BFF (Backend for Frontend) is a dedicated backend service per client type (web, mobile, IoT). Each BFF aggregates calls to multiple microservices and returns exactly what its client needs — reducing chattiness.\n\n📌 Practical Example:\nMobile app → mobile-bff → calls order-service + user-service + inventory-service → returns compact response\nWeb app → web-bff → calls same services + analytics-service → returns richer response\n\n// BFF benefits: each client gets tailored API, no over-fetching, client-specific auth\n// Implementation: thin orchestration layer in Node.js or ASP.NET Core minimal API',
        },
        {
          id: 'ms30',
          question: 'What is the Strangler Fig Pattern?',
          answer: 'The Strangler Fig pattern incrementally migrates a monolith to microservices by routing traffic for specific features to new services, while the monolith handles the rest. Over time, the monolith "strangles" until fully replaced.\n\n📌 Migration approach:\n1. Deploy an API Gateway in front of the monolith\n2. Extract "payments" module as a separate microservice\n3. Route /api/payments to new service via gateway\n4. Repeat for other modules\n5. Decommission monolith when all routes migrated\n\n// Zero big-bang rewrite risk — run both in parallel\n// Rollback = change routing in gateway',
        },
        {
          id: 'ms31',
          question: 'What is the Sidecar Pattern?',
          answer: 'The Sidecar pattern deploys a helper container alongside the main service container in the same pod. The sidecar handles cross-cutting concerns without modifying the main application: logging, TLS, service mesh proxy, secret management.\n\n📌 Practical Example (Kubernetes):\nspec:\n  containers:\n  - name: order-api          # main container\n    image: order-api:1.0\n  - name: envoy-proxy         # sidecar\n    image: envoyproxy/envoy:latest\n    # handles: mTLS, circuit breaking, observability\n\n// Istio injects Envoy sidecar automatically to every pod\n// App code stays clean — no service mesh SDK needed',
        },
        {
          id: 'ms32',
          question: 'What is Domain Driven Design (DDD)?',
          answer: 'DDD is a software design approach that aligns code structure with business domain concepts. Key concepts: Ubiquitous Language (shared terms with business), Bounded Context (clear service boundaries), Aggregates (consistency boundaries), Domain Events.\n\n📌 Practical Example:\n// Bounded Context: OrderManagement\n// - Entity: Order, OrderItem\n// - Value Object: Address, Money\n// - Aggregate Root: Order (consistency boundary)\n// - Domain Event: OrderPlaced, OrderCancelled\n\n// Each microservice typically maps to one Bounded Context\n// Services communicate via domain events, not shared entities\n\n// Anti-corruption Layer: translates between your domain model\n// and an external service\'s model',
        },
        {
          id: 'ms33',
          question: 'What is Bounded Context?',
          answer: 'A Bounded Context is a clear boundary within which a domain model is consistent and unambiguous. The same concept (e.g., "Customer") can mean different things in different bounded contexts — and that\'s OK.\n\n📌 Example:\nOrder Context: Customer = { id, shippingAddress, paymentMethod }\nMarketing Context: Customer = { id, emailPreferences, segments, ltv }\nSupport Context: Customer = { id, ticketHistory, tier }\n\n// Each bounded context is a separate microservice with its own model\n// Services don\'t share entity classes — they share only IDs\n// Integration via events that cross context boundaries',
        },
      ],
    },
    {
      id: 'ms-resilience',
      label: 'Resilience & Fault Tolerance',
      questions: [
        {
          id: 'ms34',
          question: 'What is the Circuit Breaker Pattern?',
          answer: 'Circuit Breaker prevents cascading failures. When a service fails repeatedly, the circuit "opens" — stopping calls and failing fast. After a wait, it enters "half-open" to test recovery. States: Closed (normal) → Open (failing) → Half-Open (testing).\n\n📌 Practical Example (.NET Polly/Resilience):\nbuilder.Services.AddHttpClient<IInventoryClient, InventoryClient>()\n  .AddResilienceHandler("inventory", pipeline => {\n    pipeline.AddCircuitBreaker(new HttpCircuitBreakerStrategyOptions {\n      FailureRatio = 0.5,\n      SamplingDuration = TimeSpan.FromSeconds(30),\n      MinimumThroughput = 5,\n      BreakDuration = TimeSpan.FromSeconds(30),\n      OnOpened = args => logger.LogWarning("Circuit opened")\n    });\n  });',
        },
        {
          id: 'ms35',
          question: 'What is the Retry Pattern?',
          answer: 'Retry automatically re-attempts a failed operation. Use for transient failures (network blip, temporary unavailability). Must be idempotent. Use exponential backoff with jitter to avoid thundering herd.\n\n📌 Practical Example (.NET Polly):\npipeline.AddRetry(new HttpRetryStrategyOptions {\n  MaxRetryAttempts = 3,\n  Delay = TimeSpan.FromMilliseconds(200),\n  BackoffType = DelayBackoffType.Exponential, // 200ms, 400ms, 800ms\n  UseJitter = true, // randomize to spread retries\n  ShouldHandle = args => args.Outcome.Exception is HttpRequestException\n    || (args.Outcome.Result?.StatusCode == HttpStatusCode.ServiceUnavailable),\n  OnRetry = args => logger.LogWarning("Retry {attempt}", args.AttemptNumber)\n});',
        },
        {
          id: 'ms36',
          question: 'What is the Bulkhead Pattern?',
          answer: 'Bulkhead isolates resources (thread pools, connection pools, semaphores) so that a failure in one part of the system doesn\'t exhaust resources for other parts — like waterproof compartments in a ship.\n\n📌 Practical Example (.NET):\n// Separate HTTP clients per downstream service\n// Each has its own connection pool and timeout budget\nbuilder.Services.AddHttpClient("PaymentClient")\n  .AddResilienceHandler("payment", p => p.AddConcurrencyLimiter(10)); // max 10 concurrent calls\n\nbuilder.Services.AddHttpClient("InventoryClient")\n  .AddResilienceHandler("inventory", p => p.AddConcurrencyLimiter(20));\n\n// Payment slowness won\'t exhaust connections for inventory calls',
        },
        {
          id: 'ms37',
          question: 'What is Eventual Consistency?',
          answer: 'Eventual consistency means that given no new updates, all replicas of data will converge to the same value — but not necessarily immediately. In microservices with separate databases, strong consistency is expensive. Accept eventual consistency for better availability and performance.\n\n📌 Example:\nUser places order → OrderService saves immediately (consistent)\n  → Event published → InventoryService processes asynchronously\nFor 500ms, InventoryService shows old stock count → eventually updated\n\n// Design for eventual consistency:\n// - Show "Processing..." until confirmed\n// - Idempotent consumers (process same event twice = same result)\n// - Compensating transactions for failures',
        },
        {
          id: 'ms38',
          question: 'What is the CAP Theorem?',
          answer: 'CAP Theorem states a distributed system can only guarantee 2 of 3: Consistency (all nodes return same data), Availability (every request gets a response), Partition Tolerance (system works despite network splits).\n\nSince network partitions always happen, you choose CA or CP:\n• CP: SQL databases — consistent but may be unavailable during partition\n• AP: Cassandra, DynamoDB — always available but may return stale data\n\n📌 Microservices choice: Most choose AP (eventual consistency) for availability. Use CP for financial transactions.',
        },
        {
          id: 'ms39',
          question: 'What is Idempotency?',
          answer: 'An operation is idempotent if applying it multiple times has the same effect as applying it once. Critical in microservices — messages can be delivered more than once (at-least-once delivery).\n\n📌 Practical Example:\n// Idempotency key — prevents double-charging\nPOST /api/payments\nHeaders: Idempotency-Key: "order-123-payment"\n\n// Server stores processed keys\nif (await _idempotencyStore.ExistsAsync(idempotencyKey))\n  return _idempotencyStore.GetStoredResponse(idempotencyKey);\n\nvar result = await _paymentGateway.ChargeAsync(amount);\nawait _idempotencyStore.StoreAsync(idempotencyKey, result, ttl: 24h);\nreturn result;\n// Duplicate request returns stored result — never double-charges',
        },
        {
          id: 'ms40',
          question: 'What is Fault Tolerance?',
          answer: 'Fault tolerance is a system\'s ability to continue operating despite partial failures. Patterns: Circuit Breaker, Retry, Bulkhead, Timeout, Fallback, Health checks. Design for failure — assume dependencies will fail.\n\n📌 Resilience stack for a .NET microservice:\n1. Timeout — fail fast after 5s\n2. Retry — 3 attempts with exponential backoff\n3. Circuit Breaker — open after 5 failures, wait 30s\n4. Bulkhead — max 20 concurrent calls per downstream\n5. Fallback — return cached data or default when all else fails\n\n// Goal: local failure → graceful degradation, not total outage',
        },
        {
          id: 'ms41',
          question: 'What is the Timeout Pattern?',
          answer: 'Set a maximum time to wait for a response. If the downstream service doesn\'t respond in time, fail fast and release resources. Prevents thread/connection exhaustion from slow dependencies.\n\n📌 Practical Example (.NET):\n// Per-request timeout\npipeline.AddTimeout(TimeSpan.FromSeconds(5));\n\n// HttpClient default timeout\nservices.AddHttpClient("inventory")\n  .ConfigureHttpClient(c => c.Timeout = TimeSpan.FromSeconds(5));\n\n// Kubernetes liveness probe timeout\nlivenessProbe:\n  httpGet: { path: /health/live, port: 8080 }\n  timeoutSeconds: 2\n  failureThreshold: 3\n\n// Rule: timeout should be < upstream timeout to allow retry',
        },
      ],
    },
    {
      id: 'ms-transactions',
      label: 'Distributed Transactions',
      questions: [
        {
          id: 'ms42',
          question: 'What are Distributed Transactions?',
          answer: 'Distributed transactions span multiple services or databases and must be atomic — either all succeed or all fail. In microservices, achieving this is challenging because each service has its own database.\n\n📌 Approaches:\n1. 2PC (Two-Phase Commit) — rarely used, blocking\n2. Saga Pattern — preferred, compensating transactions\n3. Outbox Pattern — atomic local write + event publish\n4. Try-Confirm/Cancel (TCC) — explicit confirmation step',
        },
        {
          id: 'ms43',
          question: 'What is Two-Phase Commit (2PC)?',
          answer: 'Two-Phase Commit coordinates a distributed transaction across multiple participants:\nPhase 1 (Prepare): Coordinator asks all participants "can you commit?" Each votes yes/no.\nPhase 2 (Commit): If all voted yes → coordinator sends "commit". If any voted no → sends "rollback".\n\n📌 Problems with 2PC in microservices:\n• Blocking — all participants lock resources during protocol\n• Coordinator SPOF — if coordinator fails between phases, participants are stuck\n• Poor availability — violates AP preference\n• Tight coupling between services\n\nConclusion: Avoid 2PC in microservices. Use Saga + Outbox patterns instead.',
        },
        {
          id: 'ms44',
          question: 'Why avoid Distributed Transactions?',
          answer: 'Distributed transactions (2PC) in microservices:\n• Reduce availability — all participants must be up simultaneously\n• Increase latency — locking resources across services\n• Coupling — services must coordinate, reducing independence\n• Difficult to scale and add services\n• Complex failure recovery\n\nBetter alternatives:\n• Saga Pattern: choreography or orchestration with compensating transactions\n• Outbox Pattern: atomic local DB write + reliable event publishing\n• Idempotency: safe to retry any step\n\nAccept eventual consistency — design your UX around it.',
        },
      ],
    },
    {
      id: 'ms-observability',
      label: 'Observability & Monitoring',
      questions: [
        {
          id: 'ms45',
          question: 'What is Distributed Tracing?',
          answer: 'Distributed tracing tracks a request as it flows through multiple microservices by propagating a TraceId and SpanId in headers. Each service adds a span to the trace — you see the full request journey and latency at each hop.\n\n📌 Practical Example:\nRequest: POST /api/orders (TraceId: abc-123)\n  → OrderService (Span 1: 50ms)\n    → InventoryService (Span 2: 20ms)\n    → PaymentService (Span 3: 80ms)\n      → Stripe API (Span 4: 70ms)\n  Total: 150ms\n// Trace shows PaymentService → Stripe is the bottleneck',
        },
        {
          id: 'ms46',
          question: 'What is OpenTelemetry?',
          answer: 'OpenTelemetry (OTel) is an open standard for collecting telemetry: traces, metrics, and logs. It provides vendor-neutral instrumentation SDKs and exporters for Jaeger, Zipkin, Azure Monitor, Prometheus, etc.\n\n📌 Practical Example (.NET):\nbuilder.Services.AddOpenTelemetry()\n  .WithTracing(tracing => tracing\n    .AddAspNetCoreInstrumentation()\n    .AddHttpClientInstrumentation()\n    .AddEntityFrameworkCoreInstrumentation()\n    .AddOtlpExporter(opts => opts.Endpoint = new Uri("http://otel-collector:4317")))\n  .WithMetrics(metrics => metrics\n    .AddAspNetCoreInstrumentation()\n    .AddPrometheusExporter());',
        },
        {
          id: 'ms47',
          question: 'What is Jaeger?',
          answer: 'Jaeger is an open-source distributed tracing system by Uber. It collects spans from OpenTelemetry-instrumented services and provides a UI to visualize request flows, latency, and dependencies.\n\n📌 Practical Example (Docker Compose):\njaeger:\n  image: jaegertracing/all-in-one:latest\n  ports:\n    - "16686:16686"  # Jaeger UI\n    - "4317:4317"    # OTLP gRPC receiver\n\n// View trace at http://localhost:16686\n// Find slow service, see full trace waterfall\n// Identify N+1 DB calls visible in trace',
        },
        {
          id: 'ms48',
          question: 'What is a Correlation ID?',
          answer: 'A Correlation ID is a unique identifier generated at the entry point (API gateway) and propagated through all service calls via HTTP headers. It links all log entries for a single user request across services.\n\n📌 Practical Example (.NET middleware):\npublic class CorrelationIdMiddleware(RequestDelegate next) {\n  public async Task InvokeAsync(HttpContext ctx) {\n    var correlationId = ctx.Request.Headers["X-Correlation-Id"].FirstOrDefault()\n      ?? Guid.NewGuid().ToString();\n    ctx.Response.Headers["X-Correlation-Id"] = correlationId;\n    using (LogContext.PushProperty("CorrelationId", correlationId))\n      await next(ctx);\n  }\n}\n\n// All logs for this request include: CorrelationId=abc-123\n// Search across all services: SELECT * FROM logs WHERE correlationId = "abc-123"',
        },
        {
          id: 'ms49',
          question: 'What is the ELK Stack?',
          answer: 'ELK Stack (Elasticsearch, Logstash, Kibana) is a popular centralized logging solution:\n• Elasticsearch: Store and search logs\n• Logstash (or Fluentd/Filebeat): Collect and parse logs from services\n• Kibana: Visualize and query logs\n\n📌 Practical Example (.NET with Serilog → Elasticsearch):\n// Serilog config\nLog.Logger = new LoggerConfiguration()\n  .Enrich.WithCorrelationId()\n  .WriteTo.Elasticsearch(new ElasticsearchSinkOptions(new Uri("http://elasticsearch:9200")) {\n    IndexFormat = "logs-{0:yyyy.MM}"\n  })\n  .CreateLogger();\n\n// Kibana query: find all errors for a correlation ID\n// correlationId: "abc-123" AND level: "Error"',
        },
        {
          id: 'ms50',
          question: 'What is Prometheus and Grafana?',
          answer: 'Prometheus: Open-source metrics collection and storage using a pull model. Services expose /metrics endpoints; Prometheus scrapes them on schedule.\nGrafana: Visualization platform that queries Prometheus (and other sources) to create dashboards and alerts.\n\n📌 Practical Example (.NET):\n// Expose /metrics via OpenTelemetry Prometheus exporter\napp.MapPrometheusScrapingEndpoint();\n\n// prometheus.yml\nscrape_configs:\n  - job_name: "order-api"\n    static_configs:\n      - targets: ["order-api:8080"]\n\n// Grafana dashboard: requests/sec, p99 latency, error rate\n// Alert: if error_rate > 1% for 5 minutes → page on-call',
        },
        {
          id: 'ms51',
          question: 'What are Health Checks in Microservices?',
          answer: 'Health check endpoints report service status. Liveness (/health/live) — is the process alive? Readiness (/health/ready) — is the service ready for traffic (dependencies connected)?\n\n📌 Practical Example (.NET):\nbuilder.Services.AddHealthChecks()\n  .AddSqlServer(connStr, name: "database", tags: ["ready"])\n  .AddRedis(redisConn, name: "redis", tags: ["ready"])\n  .AddAzureServiceBusQueue(sbConn, "orders", tags: ["ready"]);\n\napp.MapHealthChecks("/health/ready", new() { Predicate = c => c.Tags.Contains("ready") });\napp.MapHealthChecks("/health/live", new() { Predicate = _ => false });\n\n// Kubernetes probes use these endpoints\n// Liveness fail: pod restarted\n// Readiness fail: pod removed from load balancer',
        },
      ],
    },
    {
      id: 'ms-infrastructure',
      label: 'Infrastructure & Deployment',
      questions: [
        {
          id: 'ms52',
          question: 'What is a Service Mesh?',
          answer: 'A service mesh is a dedicated infrastructure layer for service-to-service communication, handling: mutual TLS, load balancing, circuit breaking, retries, and distributed tracing — without modifying application code. Implemented via sidecar proxies.\n\n📌 Practical Example (Istio on AKS):\n// No code changes in order-service\n// Istio injects Envoy sidecar automatically\n// Config via Kubernetes CRDs:\napiVersion: networking.istio.io/v1alpha3\nkind: VirtualService\nmetadata: { name: order-api }\nspec:\n  http:\n  - retries: { attempts: 3, perTryTimeout: 5s }\n    fault: { delay: { percentage: { value: 0.1 }, fixedDelay: 5s } } # chaos testing\n    route: [{ destination: { host: order-api, subset: v2, weight: 10 } }]',
        },
        {
          id: 'ms53',
          question: 'What is Kubernetes?',
          answer: 'Kubernetes (K8s) is an open-source container orchestration platform. It automates deployment, scaling, and management of containerized applications. Key objects: Pod, Deployment, Service, ConfigMap, Secret, Ingress, HPA.\n\n📌 Practical Example:\n# Deploy order-api with 3 replicas, auto-scaling\nkubectl apply -f deployment.yaml  # Deployment + Service + HPA\nkubectl rollout status deployment/order-api\nkubectl rollout undo deployment/order-api  # rollback\n\n# Key commands:\nkubectl get pods -n production\nkubectl logs order-api-7d8bc9-x2k4p --follow\nkubectl exec -it order-api-7d8bc9-x2k4p -- /bin/sh',
        },
        {
          id: 'ms54',
          question: 'Blue-Green vs Canary Deployment?',
          answer: 'Blue-Green: Two identical environments. Switch all traffic at once. Instant rollback = switch back. No gradual rollout.\nCanary: Route small % of traffic to new version, monitor, gradually increase. Detect issues before full rollout.\n\n📌 Practical Example:\n// Kubernetes canary via separate deployments\n// stable: 9 replicas, canary: 1 replica → 10% of traffic to canary\nkubectl scale deployment order-api-canary --replicas=1\nkubectl scale deployment order-api-stable --replicas=9\n\n// Istio traffic splitting (more precise)\nspec:\n  http:\n  - route:\n    - destination: { host: order-api, subset: stable } weight: 90\n    - destination: { host: order-api, subset: canary } weight: 10',
        },
        {
          id: 'ms55',
          question: 'What is Horizontal vs Vertical Scaling?',
          answer: 'Horizontal (Scale Out): Add more instances of the service. Unlimited, no downtime, requires stateless design.\nVertical (Scale Up): Increase CPU/RAM of existing instance. Has hardware limits, may require restart.\n\n📌 Microservices prefer horizontal scaling:\n// Kubernetes HPA — scale order-api based on CPU\napiVersion: autoscaling/v2\nkind: HorizontalPodAutoscaler\nspec:\n  scaleTargetRef: { name: order-api }\n  minReplicas: 2\n  maxReplicas: 20\n  metrics:\n  - type: Resource\n    resource: { name: cpu, target: { type: Utilization, averageUtilization: 70 } }\n\n// KEDA — scale to zero based on queue depth\ntriggers:\n- type: azure-servicebus\n  metadata: { queueName: orders, messageCount: "10" }',
        },
        {
          id: 'ms56',
          question: 'What is High Availability (HA)?',
          answer: 'High Availability means a system remains operational despite component failures — minimizing downtime. Achieved via redundancy, load balancing, health checks, auto-recovery, and multi-zone/region deployment.\n\n📌 Practical Example (Azure AKS HA):\n// Deploy across multiple availability zones\naz aks create --zones 1 2 3  // spread nodes across 3 AZs\n\n// Pod anti-affinity — don\'t put all replicas in same node\nspec:\n  affinity:\n    podAntiAffinity:\n      requiredDuringSchedulingIgnoredDuringExecution:\n      - topologyKey: "kubernetes.io/hostname"  // one pod per node\n\n// Azure SQL geo-replication, Service Bus geo-redundancy\n// 99.9% SLA = 8.7h downtime/year\n// 99.99% SLA = 52m downtime/year (multi-zone)',
        },
        {
          id: 'ms57',
          question: 'What is Disaster Recovery?',
          answer: 'Disaster Recovery (DR) is the ability to recover from a catastrophic failure (region outage, data corruption). Key metrics: RTO (Recovery Time Objective — max acceptable downtime) and RPO (Recovery Point Objective — max acceptable data loss).\n\n📌 DR Strategies for microservices:\nActive-Active: Run in multiple regions simultaneously, route to nearest healthy region.\nActive-Passive: Primary region + standby, failover manually or automatically.\nBackup-Restore: Backups only, restore on failure (highest RTO).\n\n// Azure DR for microservices:\n// - AKS clusters in East US + West Europe\n// - Azure Front Door routes to healthy region\n// - Cosmos DB global distribution\n// - Azure SQL geo-replication (RPO <5s)',
        },
      ],
    },
    {
      id: 'ms-security',
      label: 'Security',
      questions: [
        {
          id: 'ms58',
          question: 'Authentication in Microservices?',
          answer: 'In microservices, authentication is typically handled at the API Gateway — validating the JWT once and passing user identity to downstream services.\n\n📌 Practical Example:\n// Client authenticates with identity server → gets JWT\n// API Gateway validates JWT signature and claims\n// Gateway passes X-User-Id and X-User-Roles headers to services\n\n// Service trusts the gateway (within internal network)\n[Authorize]\nHttpContext.User.FindFirst(ClaimTypes.NameIdentifier)?.Value\n// OR read from forwarded header:\nRequest.Headers["X-User-Id"]\n\n// For service-to-service: use managed identity or client credentials OAuth flow',
        },
        {
          id: 'ms59',
          question: 'Service-to-Service Authorization?',
          answer: 'Service-to-service calls within a mesh use mutual TLS (mTLS) for identity. Each service has a certificate — only authenticated services can call each other. Istio/Linkerd handle mTLS transparently.\n\n📌 Practical Example:\n// Istio PeerAuthentication — require mTLS within namespace\napiVersion: security.istio.io/v1beta1\nkind: PeerAuthentication\nmetadata: { name: default, namespace: production }\nspec:\n  mtls: { mode: STRICT }  // only mTLS connections accepted\n\n// AuthorizationPolicy — only payment-service can call accounting-service\napiVersion: security.istio.io/v1beta1\nkind: AuthorizationPolicy\nspec:\n  selector: { matchLabels: { app: accounting-service } }\n  rules:\n  - from:\n    - source: { principals: ["cluster.local/ns/production/sa/payment-service"] }',
        },
        {
          id: 'ms60',
          question: 'Secret Management in Microservices?',
          answer: 'Never store secrets (DB passwords, API keys, certs) in code, config files, or Docker images. Use a dedicated secret management solution.\n\n📌 Practical Example (Azure Key Vault + AKS):\n// AKS CSI Secrets Store Driver — mount Key Vault secrets as files\napiVersion: secrets-store.csi.x-k8s.io/v1\nkind: SecretProviderClass\nspec:\n  provider: azure\n  parameters:\n    keyvaultName: "my-kv"\n    objects: |\n      - objectName: "SqlConnectionString"\n        objectType: secret\n\n// Pod mounts secret as file or env var\nvolumeMounts:\n  - name: secrets-store\n    mountPath: "/mnt/secrets"\n    readOnly: true\n\n// Secret rotated in Key Vault → automatically available to pods',
        },
        {
          id: 'ms61',
          question: 'API Versioning in Microservices?',
          answer: 'API versioning allows services to evolve their APIs without breaking existing consumers. Strategies: URL versioning (/v1/orders), header versioning (Accept: application/vnd.myapi.v2+json), query parameter (?version=2).\n\n📌 Practical Example (.NET):\n// URL versioning (most common)\n[ApiVersion("1.0")]\n[Route("api/v{version:apiVersion}/orders")]\npublic class OrdersV1Controller : ControllerBase { ... }\n\n[ApiVersion("2.0")]\n[Route("api/v{version:apiVersion}/orders")]\npublic class OrdersV2Controller : ControllerBase { ... }\n\n// Configure\nbuilder.Services.AddApiVersioning(opts => {\n  opts.DefaultApiVersion = new ApiVersion(1, 0);\n  opts.AssumeDefaultVersionWhenUnspecified = true;\n  opts.ReportApiVersions = true;\n});',
        },
      ],
    },
    {
      id: 'ms-data',
      label: 'Config & Data',
      questions: [
        {
          id: 'ms62',
          question: 'What is Centralized Configuration?',
          answer: 'In microservices, managing config per service is complex. Centralized configuration stores all service configs in one place with versioning, environment-specific values, and hot-reload.\n\n📌 Options:\n• Azure App Configuration — managed service, feature flags, Key Vault references\n• Consul KV — distributed config with watch support\n• Kubernetes ConfigMaps — environment-specific config mounted into pods\n\n📌 .NET with Azure App Config:\nbuilder.Configuration.AddAzureAppConfiguration(opts => {\n  opts.Connect(connectionString)\n      .Select("OrderService:*", AppEnvironment)\n      .ConfigureRefresh(refresh => refresh.Register("OrderService:Version", refreshAll: true));\n});\nbuilder.Services.AddAzureAppConfiguration();',
        },
        {
          id: 'ms63',
          question: 'What is Data Replication and Synchronization?',
          answer: 'In microservices with database-per-service, data needed by multiple services must be replicated or accessed via API. Event-driven replication: service publishes events on data change; subscribers maintain local copies (read models).\n\n📌 Practical Example:\n// ProductService owns product data\n// OrderService needs product name/price for order history\n// Don\'t call ProductService for each order read — too slow\n\n// Solution: OrderService maintains a local copy\n// ProductUpdated event → OrderService updates its local product cache\n// Trade-off: eventual consistency on product name/price\n\n// Synchronous API call for real-time:\n// OrderService calls ProductService at order creation time (sync)\n// Stores snapshot in order record — immutable history',
        },
        {
          id: 'ms64',
          question: 'What is Multi-Region Deployment?',
          answer: 'Deploying microservices across multiple geographic regions for lower latency (serve users from nearest region), higher availability (region failure doesn\'t affect other regions), and compliance (data residency requirements).\n\n📌 Practical Example (Azure):\n// Two AKS clusters: East US + West Europe\n// Azure Front Door: global load balancer with routing rules\n//   - route EU users to West Europe AKS\n//   - route US users to East US AKS\n//   - failover: if East US unhealthy → route all to West Europe\n\n// Database: Cosmos DB global distribution (writes to nearest region)\n// Service Bus: geo-disaster-recovery pairing\n// Key Vault: replicate secrets to both regions',
        },
      ],
    },
    {
      id: 'ms-azure',
      label: 'Microservices in Azure & .NET',
      questions: [
        {
          id: 'ms65',
          question: 'Microservices in Azure — Key Services?',
          answer: 'Azure provides a complete microservices platform:\n• AKS (Azure Kubernetes Service) — container orchestration\n• Azure Container Apps — serverless microservices (built on K8s/KEDA)\n• Azure API Management — API gateway\n• Azure Service Bus / Event Hub — messaging\n• Azure Cosmos DB / SQL / PostgreSQL — per-service databases\n• Azure Key Vault — secrets management\n• Azure Monitor + App Insights — observability\n• Azure Container Registry — store Docker images\n• Azure Front Door — global load balancer\n\n📌 Recommended stack for new .NET microservices on Azure: ACA or AKS + APIM + Service Bus + Cosmos DB + App Insights + Key Vault.',
        },
        {
          id: 'ms66',
          question: 'Real-world Microservice Design Example?',
          answer: 'E-commerce order placement flow:\n\nClient → API Gateway (APIM) → validates JWT\n  → POST /api/orders → OrderService\n    1. Validate order (sync call to InventoryService via gRPC)\n    2. Save order to Orders DB (SQL Server)\n    3. Publish "OrderPlaced" event to Service Bus\n    4. Return 202 Accepted to client\n\nAsync processing (event-driven):\n  InventoryService consumes "OrderPlaced" → reserves stock → publishes "StockReserved"\n  PaymentService consumes "StockReserved" → charges card → publishes "PaymentConfirmed"\n  NotificationService consumes both → sends email + SMS\n  AnalyticsService consumes all → updates dashboards\n\nResilience: Circuit breaker on InventoryService call, retry on Service Bus publish, Outbox pattern for reliability, Saga for compensation if payment fails.',
        },
      ],
    },
  ],
};
