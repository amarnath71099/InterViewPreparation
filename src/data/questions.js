export const topics = [
  {
    id: 'self-intro',
    label: 'Self Introduction',
    icon: '👤',
    color: '#20b2aa',
    subtopics: [
      {
        id: 'intro',
        label: 'About Me',
        questions: [
          {
            id: 'intro1',
            question: 'Tell me about yourself.',
            answer: 'Hi, I\'m Amarnath. I\'m a Full Stack Developer with around 4.5 years of experience. I completed my Diploma in Computer Engineering and then my B.E. in Computer Science from Anna University.\n\nI\'ve been working at SBNA Software Solutions in Coimbatore since September 2021. My main work involves building web and mobile applications using Angular on the frontend and ASP.NET Core on the backend. I also work with Ionic for mobile apps — both Android and iOS — and I\'ve handled app releases on Google Play Store and Apple App Store.\n\nI have worked on Healthcare and RCM (Revenue Cycle Management) domain projects — building modules for patient data workflows, billing, and claims processing.\n\nOn the cloud side, I work with Azure App Service and I\'ve set up CI/CD pipelines using GitLab to automate deployments. For databases, I use SQL Server and PostgreSQL.\n\nI also use AI tools like Claude AI and GitHub Copilot in my day-to-day work to code faster and better.\n\nI enjoy working in team environments and I\'m comfortable taking ownership from development to deployment.',
          },
          {
            id: 'intro2',
            question: 'What are your core technical skills?',
            answer: 'Frontend: Angular, TypeScript, RxJS, HTML5, CSS3, SASS, Bootstrap\n\nBackend: ASP.NET Core, .NET Core, RESTful APIs, Entity Framework Core, LINQ, Microservices\n\nMobile: Ionic Framework, Cordova, Android & iOS — including Google Play and App Store releases\n\nDatabase: SQL Server, PostgreSQL, EF Core Migrations\n\nCloud & DevOps: Azure App Service, Azure DevOps, CI/CD Pipelines, GitLab CI/CD\n\nAI Tools: Claude AI, GitHub Copilot, Prompt Engineering',
          },
          {
            id: 'intro3',
            question: 'How many years of experience do you have and where do you work?',
            answer: 'I have 4.5+ years of experience as a Full Stack Developer.\n\nI\'ve been working at SBNA Software Solutions, Coimbatore since September 2021.\n\nI work on end-to-end development — from building Angular frontends and ASP.NET Core APIs to deploying apps on Azure and releasing mobile apps on Play Store and App Store.',
          },
          {
            id: 'intro4',
            question: 'What is your educational background?',
            answer: 'I completed my Diploma in Computer Engineering from Directorate of Technical Education, Tenkasi (2014–2017).\n\nThen I completed my Bachelor of Engineering in Computer Science from Anna University, Tirunelveli (2017–2020).',
          },
        ],
      },
    ],
  },
  {
    id: 'dotnet',
    label: '.NET',
    icon: '⚙️',
    color: '#7b68ee',
    subtopics: [
      {
        id: 'csharp',
        label: 'C# Fundamentals',
        questions: [
          {
            id: 'cs1',
            question: 'What is the difference between value types and reference types in C#?',
            answer: 'Value types (int, float, bool, struct, enum) store data directly on the stack. Reference types (class, string, interface, array, delegate) store a reference on the stack pointing to heap-allocated data.\n\nKey differences:\n• Assignment copies data for value types; copies the reference for reference types\n• Value types cannot be null (unless Nullable<T>)\n• Structs cannot inherit from other structs or classes\n• Reference types support inheritance and polymorphism\n\n📌 Practical Example:\nint a = 5; int b = a; b = 10; // a is still 5 — value copied\nvar p1 = new Person { Name = "Alice" };\nvar p2 = p1; p2.Name = "Bob"; // p1.Name is now "Bob" — same reference',
          },
          {
            id: 'cs2',
            question: 'Explain async/await in C#. What happens under the hood?',
            answer: 'async/await is syntactic sugar over Tasks and a compiler-generated state machine.\n\n• async marks a method to contain await expressions\n• await suspends execution until the awaited Task completes, freeing the calling thread\n• The compiler transforms the method into a class implementing IAsyncStateMachine\n\nKey point: async does NOT create new threads — it frees the calling thread while waiting for I/O.\n\n📌 Practical Example:\npublic async Task<string> GetDataAsync() {\n  var client = new HttpClient();\n  // Thread is freed here while waiting for HTTP response\n  var result = await client.GetStringAsync("https://api.example.com/data");\n  return result.ToUpper();\n}\n\nCommon mistake: Blocking with .Result or .Wait() causes deadlocks in UI/ASP.NET contexts.',
          },
          {
            id: 'cs3',
            question: 'What is the difference between IEnumerable<T>, IQueryable<T>, and IList<T>?',
            answer: 'IEnumerable<T>: In-memory, forward-only, lazy evaluation. LINQ runs in-process.\nIQueryable<T>: Builds expression trees. EF Core translates these to SQL — filtering happens on the DB.\nIList<T>: In-memory, supports indexing and mutation. Eagerly evaluated.\n\n📌 Practical Example:\n// IQueryable — SQL: SELECT * FROM Products WHERE Price > 100\nvar expensive = context.Products.Where(p => p.Price > 100); // not executed yet\nvar list = expensive.ToList(); // SQL executed here\n\n// IEnumerable — loads ALL products into memory THEN filters\nvar all = context.Products.AsEnumerable();\nvar filtered = all.Where(p => p.Price > 100); // in-memory filter\n\nRule: Use IQueryable with EF Core. Convert to list with .ToList() when working in memory.',
          },
          {
            id: 'cs4',
            question: 'What is Garbage Collection in .NET? Explain the generations.',
            answer: 'The .NET GC automatically manages heap memory using a mark-and-compact algorithm.\n\nGenerations:\n• Gen 0: Short-lived objects (locals). Collected most frequently.\n• Gen 1: Objects that survived Gen 0. Acts as a buffer.\n• Gen 2: Long-lived objects (static data, large caches). Collected infrequently.\n• LOH (Large Object Heap): Objects ≥85KB; collected with Gen 2.\n\n📌 Practical Example:\npublic void ProcessRequest() {\n  var buffer = new byte[100]; // Gen 0 — likely collected after method exits\n  var cache = new LargeCache(); // >85KB — goes to LOH\n  // cache should be reused, not recreated each request\n}\n\nBest practice: Use object pools (ArrayPool<T>, ObjectPool<T>) for large frequently-allocated objects to avoid LOH pressure.',
          },
          {
            id: 'cs5',
            question: 'Explain the SOLID principles with C# examples.',
            answer: 'S — Single Responsibility: One class, one reason to change.\nO — Open/Closed: Open for extension, closed for modification.\nL — Liskov Substitution: Subtypes must work wherever base types are used.\nI — Interface Segregation: Many small interfaces over one large one.\nD — Dependency Inversion: Depend on abstractions, not concretions.\n\n📌 Practical Example (DIP):\n// Bad: tightly coupled\npublic class OrderService { private SqlRepo _repo = new SqlRepo(); }\n\n// Good: depends on abstraction\npublic class OrderService {\n  private readonly IOrderRepository _repo;\n  public OrderService(IOrderRepository repo) { _repo = repo; }\n  // Now you can inject SqlRepo, InMemoryRepo, or a mock in tests\n}',
          },
          {
            id: 'cs6',
            question: 'What is Dependency Injection and how does it work in ASP.NET Core?',
            answer: 'DI is a pattern where an object receives its dependencies from outside rather than creating them.\n\nASP.NET Core has a built-in IoC container. Register in Program.cs:\n• AddSingleton: One instance for the app lifetime\n• AddScoped: One instance per HTTP request\n• AddTransient: New instance every request\n\n📌 Practical Example:\n// Registration\nbuilder.Services.AddScoped<IOrderService, OrderService>();\nbuilder.Services.AddSingleton<IMemoryCache, MemoryCache>();\n\n// Usage via constructor injection\npublic class OrderController : ControllerBase {\n  private readonly IOrderService _svc;\n  public OrderController(IOrderService svc) { _svc = svc; }\n  [HttpGet("{id}")] public async Task<IActionResult> Get(int id)\n    => Ok(await _svc.GetOrderAsync(id));\n}',
          },
          {
            id: 'cs7',
            question: 'What are delegates, events, Func, and Action in C#?',
            answer: 'Delegate: A type-safe function pointer.\nEvent: A delegate with restricted invocation — only the owner can fire it.\nAction<T>: Built-in delegate returning void.\nFunc<T, TResult>: Built-in delegate returning a value.\n\n📌 Practical Example:\n// Func — takes int, returns bool\nFunc<int, bool> isEven = n => n % 2 == 0;\nConsole.WriteLine(isEven(4)); // true\n\n// Action — takes string, returns void\nAction<string> log = msg => Console.WriteLine($"[LOG] {msg}");\nlog("Order created");\n\n// Event\npublic class OrderService {\n  public event EventHandler<OrderEventArgs> OrderPlaced;\n  private void PlaceOrder(Order o) {\n    // process...\n    OrderPlaced?.Invoke(this, new OrderEventArgs(o));\n  }\n}',
          },
          {
            id: 'cs15',
            question: 'What is the difference between string, StringBuilder, and interpolated strings?',
            answer: 'string: Immutable. Each concatenation creates a new object. Fine for occasional use.\nStringBuilder: Mutable buffer. Efficient for many concatenations in a loop.\nInterpolated strings ($""): Syntactic sugar over string.Format — compiled to efficient form by the C# compiler.\n\n📌 Practical Example:\n// Bad — creates 1000 intermediate strings\nstring result = "";\nfor (int i = 0; i < 1000; i++) result += i.ToString();\n\n// Good — single buffer, minimal allocations\nvar sb = new StringBuilder(4096);\nfor (int i = 0; i < 1000; i++) sb.Append(i);\nstring result = sb.ToString();\n\n// Interpolated string (C# 10 interpolated string handlers — zero alloc in many cases)\nstring name = "Alice"; int age = 30;\nstring msg = $"Hello {name}, you are {age} years old.";\n\n// High-performance: ReadOnlySpan<char> or Utf8.TryWrite for hot paths\n// DefaultInterpolatedStringHandler used by compiler for $"" — very efficient\n// BenchmarkDotNet result: StringBuilder 10x faster than += for 1000+ concatenations',
          },
          {
            id: 'cs16',
            question: 'What is the difference between throw and throw ex in C#?',
            answer: '"throw" rethrows the current exception preserving the original stack trace. "throw ex" resets the stack trace to the current location — losing the original call context.\n\n📌 Practical Example:\ntry {\n  await _repo.SaveAsync(order);\n} catch (DbException ex) {\n  _logger.LogError(ex, "DB error saving order {Id}", order.Id);\n  throw;      // ✓ preserves original stack trace — debuggable\n  // throw ex; // ✗ stack trace now starts here — original context lost\n}\n\n// Wrapping in a new exception — preserve original as inner\ntry {\n  await ProcessPaymentAsync();\n} catch (PaymentGatewayException ex) {\n  // Translate to domain exception, preserve original as inner\n  throw new OrderProcessingException("Payment failed", ex);\n  // Stack trace of OrderProcessingException starts here\n  // ex.InnerException has the original PaymentGatewayException with its full trace\n}\n\n// Use ExceptionDispatchInfo to rethrow from a different thread\nvar edi = ExceptionDispatchInfo.Capture(originalException);\n// ... on another thread:\nedi.Throw(); // preserves original stack trace across threads',
          },
          {
            id: 'cs13',
            question: 'What are nullable reference types in C# 8+ and why are they important?',
            answer: 'Nullable reference types (NRT) make the null-safety intent explicit in the type system. Enabled via <Nullable>enable</Nullable> in the project file. The compiler warns on potential null dereference.\n\n📌 Practical Example:\n// Without NRT — NullReferenceException lurks silently\npublic string GetName(Customer c) => c.Name.ToUpper(); // c or Name could be null\n\n// With NRT enabled\npublic string GetName(Customer c) {\n  // c.Name is non-nullable string — compiler ensures it is never null\n  return c.Name.ToUpper(); // safe\n}\n\npublic string? GetOptionalName(Customer? c) {\n  // c is nullable — must null-check\n  return c?.Name?.ToUpper(); // null-conditional\n}\n\n// Null-forgiving operator — tell compiler "trust me, this is not null"\nvar name = GetName(customer!); // use sparingly\n\n// Record with NRT\npublic record CreateUserDto(string Email, string? PhoneNumber); // PhoneNumber is optional\n\nEnabling NRT catches entire classes of bugs at compile time instead of runtime.',
          },
          {
            id: 'cs14',
            question: 'What is pattern matching in C# and what patterns are available?',
            answer: 'Pattern matching lets you test an expression against a shape — more expressive than if/else chains.\n\n📌 Practical Example:\n// Type pattern\nstring Describe(object obj) => obj switch {\n  int n when n < 0 => "negative number",\n  int n => $"positive number: {n}",\n  string s when s.Length == 0 => "empty string",\n  string s => $"string: {s}",\n  null => "null",\n  _ => "unknown"\n};\n\n// Property pattern\nstring GetDiscount(Order o) => o switch {\n  { Total: > 500, CustomerType: "Premium" } => "20% off",\n  { Total: > 200 } => "10% off",\n  { CustomerType: "New" } => "5% welcome",\n  _ => "no discount"\n};\n\n// List pattern (C# 11)\nbool StartsWithOneTwo(int[] arr) => arr is [1, 2, ..];\n\n// Positional pattern (deconstruct)\nbool IsOrigin(Point p) => p is (0, 0);\n\nPattern matching replaces complex if/else/switch chains with readable, exhaustive expressions.',
          },
          {
            id: 'cs8',
            question: 'What is the difference between == and Equals() in C#?',
            answer: '== is an operator; Equals() is a virtual method. For reference types, == checks reference equality by default. Equals() can be overridden to check value equality.\n\n📌 Practical Example:\nstring a = new string("hello");\nstring b = new string("hello");\nConsole.WriteLine(a == b);        // true  — string overloads ==\nConsole.WriteLine(a.Equals(b));   // true\nConsole.WriteLine(ReferenceEquals(a, b)); // false — different objects\n\nvar p1 = new Point(1, 2);\nvar p2 = new Point(1, 2);\n// Without overriding Equals: p1 == p2 is false (reference comparison)\n// After overriding Equals: p1.Equals(p2) is true (value comparison)\n\nBest practice: Always override both Equals() and GetHashCode() together.',
          },
          {
            id: 'cs9',
            question: 'What are extension methods in C# and when should you use them?',
            answer: 'Extension methods add methods to existing types without modifying the type or using inheritance. Defined as static methods in static classes with "this" as the first parameter.\n\n📌 Practical Example:\npublic static class StringExtensions {\n  public static bool IsNullOrWhiteSpace(this string s) \n    => string.IsNullOrWhiteSpace(s);\n  \n  public static string Truncate(this string s, int maxLength)\n    => s.Length <= maxLength ? s : s[..maxLength] + "...";\n}\n\n// Usage — reads naturally\nstring title = "A very long product title that needs truncating";\nstring display = title.Truncate(20); // "A very long product..."\n\nWhen to use: Adding utility methods to types you don\'t own (string, IEnumerable, HttpClient). Avoid overusing — can make code harder to discover.',
          },
          {
            id: 'cs10',
            question: 'What are records in C# and how do they differ from classes?',
            answer: 'Records (C# 9+) are reference types with value-based equality, immutability by default, and built-in deconstruction.\n\n📌 Practical Example:\npublic record Product(int Id, string Name, decimal Price);\n\nvar p1 = new Product(1, "Laptop", 999.99m);\nvar p2 = new Product(1, "Laptop", 999.99m);\nConsole.WriteLine(p1 == p2);  // true — value equality, not reference\nConsole.WriteLine(p1);        // Product { Id = 1, Name = Laptop, Price = 999.99 }\n\n// Non-destructive mutation\nvar p3 = p1 with { Price = 899.99m }; // new record, p1 unchanged\n\n// vs class: class == compares references; record == compares values\nBest for: DTOs, API request/response models, domain value objects.',
          },
          {
            id: 'cs11',
            question: 'What is the difference between Task.Run(), Task.Factory.StartNew(), and ValueTask?',
            answer: 'Task.Run(): Queues work to the ThreadPool. The recommended way to offload CPU-bound work from a UI/request thread.\n\nTask.Factory.StartNew(): Older API, more options (LongRunning, etc.) but more complex. Use Task.Run() unless you need specific scheduler options.\n\nValueTask: A struct-based alternative to Task for high-performance scenarios where the result is often available synchronously (avoids heap allocation).\n\n📌 Practical Example:\n// CPU-bound work — offload to thread pool\nvar result = await Task.Run(() => ComputeHeavyAlgorithm(data));\n\n// ValueTask — common in hot-path I/O methods\npublic async ValueTask<int> ReadAsync(Memory<byte> buffer) {\n  if (_buffer.Count > 0) return _buffer.Dequeue(); // synchronous fast path, no Task alloc\n  return await ReadFromNetworkAsync(buffer);\n}\n\nRule: Default to Task<T>. Use ValueTask only when profiling shows allocation pressure.',
          },
          {
            id: 'cs12',
            question: 'What is the using statement and IDisposable pattern?',
            answer: 'IDisposable.Dispose() releases unmanaged resources (file handles, DB connections, network sockets). The using statement guarantees Dispose() is called even if an exception occurs.\n\n📌 Practical Example:\n// using statement (compiles to try/finally with Dispose)\nusing var conn = new SqlConnection(connectionString);\nawait conn.OpenAsync();\n// conn.Dispose() called automatically at end of scope\n\n// Implementing IDisposable\npublic class FileProcessor : IDisposable {\n  private FileStream _stream;\n  private bool _disposed;\n\n  public void Dispose() {\n    if (!_disposed) {\n      _stream?.Dispose();\n      _disposed = true;\n    }\n  }\n}\n\nBest practice: Implement the full dispose pattern with a finalizer for classes that own unmanaged resources directly.',
          },
        ],
      },
      {
        id: 'aspnetcore',
        label: 'ASP.NET Core',
        questions: [
          {
            id: 'asp1',
            question: 'What is the ASP.NET Core middleware pipeline?',
            answer: 'Middleware are components that process HTTP requests and responses in a sequential pipeline.\n\nEach middleware can:\n• Process the request before passing it to the next component (via next())\n• Short-circuit the pipeline and return a response early\n• Process the response on the way back out\n\n📌 Practical Example:\n// Custom middleware\npublic class RequestTimingMiddleware(RequestDelegate next) {\n  public async Task InvokeAsync(HttpContext ctx) {\n    var sw = Stopwatch.StartNew();\n    await next(ctx);  // call next middleware\n    sw.Stop();\n    ctx.Response.Headers["X-Response-Time"] = $"{sw.ElapsedMilliseconds}ms";\n  }\n}\n\n// Registration order matters!\napp.UseExceptionHandler();\napp.UseHttpsRedirection();\napp.UseAuthentication();    // must be before Authorization\napp.UseAuthorization();\napp.MapControllers();',
          },
          {
            id: 'asp2',
            question: 'What is the difference between AddControllers(), AddControllersWithViews(), AddRazorPages(), and AddMvc()?',
            answer: 'AddControllers(): API controllers only, no Razor view support. Best for REST/JSON APIs.\nAddControllersWithViews(): Controllers + Razor views. For server-rendered MVC apps.\nAddRazorPages(): Page-based model, simpler for page-centric web apps.\nAddMvc(): Includes all — most overhead.\n\n📌 Practical Example:\n// For a Web API project:\nbuilder.Services.AddControllers()\n  .AddJsonOptions(opts => opts.JsonSerializerOptions.PropertyNamingPolicy = JsonNamingPolicy.CamelCase);\n\n// For MVC + API (rare):\nbuilder.Services.AddControllersWithViews();\n\n// For microservices and APIs, always use AddControllers()\n// It registers formatters, model binding, and validation — but not view rendering.',
          },
          {
            id: 'asp3',
            question: 'What is the difference between authentication and authorization in ASP.NET Core?',
            answer: 'Authentication: Verifies who you are (identity). Authorization: Determines what you can do (permissions).\n\n📌 Practical Example:\n// Authentication — validate JWT and set ClaimsPrincipal\nbuilder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)\n  .AddJwtBearer(opts => {\n    opts.Authority = "https://login.microsoftonline.com/tenantId";\n    opts.Audience = "api://my-api";\n  });\n\n// Authorization — policy-based\nbuilder.Services.AddAuthorization(opts =>\n  opts.AddPolicy("AdminOnly", p => p.RequireRole("Admin")));\n\n// Controller usage\n[Authorize(Policy = "AdminOnly")]\n[HttpDelete("{id}")] public IActionResult Delete(int id) { ... }\n\nCritical: UseAuthentication() must come before UseAuthorization() in the pipeline.',
          },
          {
            id: 'asp4',
            question: 'What is Minimal API in ASP.NET Core and when should you use it?',
            answer: 'Minimal APIs (introduced .NET 6) define HTTP endpoints directly without controller classes.\n\n📌 Practical Example:\nvar builder = WebApplication.CreateBuilder(args);\nbuilder.Services.AddScoped<IProductService, ProductService>();\nvar app = builder.Build();\n\napp.MapGet("/products/{id}", async (int id, IProductService svc) =>\n  await svc.GetById(id) is Product p ? Results.Ok(p) : Results.NotFound());\n\napp.MapPost("/products", async (CreateProductDto dto, IProductService svc) => {\n  var created = await svc.CreateAsync(dto);\n  return Results.Created($"/products/{created.Id}", created);\n});\n\napp.Run();\n\nUse Minimal API for: microservices, simple CRUD APIs, prototypes.\nUse Controllers when: you need action filters, complex routing, or large team conventions.',
          },
          {
            id: 'asp5',
            question: 'How does configuration work in ASP.NET Core?',
            answer: 'ASP.NET Core uses layered configuration providers merged in order (later overrides earlier):\n1. appsettings.json → appsettings.{Environment}.json → User Secrets → Environment variables → Azure Key Vault\n\n📌 Practical Example:\n// appsettings.json\n{ "Database": { "ConnectionString": "Server=dev;...", "Timeout": 30 } }\n\n// Strongly-typed options pattern\npublic class DatabaseSettings { public string ConnectionString { get; set; } public int Timeout { get; set; } }\n\nbuilder.Services.Configure<DatabaseSettings>(builder.Configuration.GetSection("Database"));\n\n// Inject and use\npublic class MyRepo(IOptions<DatabaseSettings> opts) {\n  private readonly DatabaseSettings _settings = opts.Value;\n}\n\n// IOptionsMonitor<T> for hot-reload (config changes without restart)\n// IOptionsSnapshot<T> for per-request reconfiguration',
          },
          {
            id: 'asp6',
            question: 'What is CORS and how do you configure it in ASP.NET Core?',
            answer: 'CORS (Cross-Origin Resource Sharing) is a browser mechanism that restricts web pages from making requests to a different origin.\n\n📌 Practical Example:\n// Program.cs\nbuilder.Services.AddCors(opts => opts.AddPolicy("FrontendPolicy", p =>\n  p.WithOrigins("https://myapp.azurewebsites.net", "http://localhost:3000")\n   .AllowAnyMethod()\n   .AllowAnyHeader()\n   .AllowCredentials()));\n\napp.UseRouting();\napp.UseCors("FrontendPolicy");  // must go after UseRouting\napp.UseAuthorization();\n\n// Per-endpoint override\n[EnableCors("FrontendPolicy")]\n[HttpGet] public IActionResult Get() { ... }\n\nWarning: Never use AllowAnyOrigin() + AllowCredentials() together — browsers reject it and it is a security risk.',
          },
          {
            id: 'asp11',
            question: 'What is rate limiting in ASP.NET Core and how do you implement it?',
            answer: 'Rate limiting (built-in from .NET 7) protects APIs from abuse by capping the number of requests per client per time window.\n\n📌 Practical Example:\n// Program.cs\nbuilder.Services.AddRateLimiter(opts => {\n  // Fixed window — 100 requests per minute per IP\n  opts.AddFixedWindowLimiter("fixed", o => {\n    o.PermitLimit = 100;\n    o.Window = TimeSpan.FromMinutes(1);\n    o.QueueProcessingOrder = QueueProcessingOrder.OldestFirst;\n    o.QueueLimit = 10;  // allow 10 queued requests\n  });\n  // Sliding window — smoother throttling\n  opts.AddSlidingWindowLimiter("sliding", o => {\n    o.PermitLimit = 60;\n    o.Window = TimeSpan.FromMinutes(1);\n    o.SegmentsPerWindow = 6;  // 10-second segments\n  });\n  // Concurrency — max N simultaneous requests\n  opts.AddConcurrencyLimiter("concurrent", o => { o.PermitLimit = 20; });\n  opts.RejectionStatusCode = 429;\n});\napp.UseRateLimiter();\n\n// Apply to specific endpoints\napp.MapPost("/api/orders", CreateOrder).RequireRateLimiting("fixed");\n// Or per-controller: [EnableRateLimiting("fixed")]',
          },
          {
            id: 'asp12',
            question: 'What is output caching in ASP.NET Core and how does it differ from response caching?',
            answer: 'Response Caching: Client/proxy-side caching via Cache-Control headers. Server has no control over client cache.\nOutput Caching (.NET 7+): Server-side cache. Stores and serves responses from the server without hitting controller/service code.\n\n📌 Practical Example:\n// Registration\nbuilder.Services.AddOutputCache(opts => {\n  opts.AddBasePolicy(b => b.Expire(TimeSpan.FromMinutes(10)));  // default\n  opts.AddPolicy("products", b => b\n    .Expire(TimeSpan.FromMinutes(5))\n    .SetVaryByQuery("category", "page")\n    .Tag("products-cache"));\n});\napp.UseOutputCache();\n\n// Apply\n[HttpGet]\n[OutputCache(PolicyName = "products")]  // cached 5 min, varies by ?category=&page=\npublic async Task<List<ProductDto>> GetProducts([FromQuery] string? category, int page = 1)\n  => await _productService.GetPagedAsync(category, page);\n\n// Invalidate cache on write (purge by tag)\n[HttpPost]\npublic async Task<IActionResult> Create(CreateProductDto dto) {\n  var product = await _productService.CreateAsync(dto);\n  await _outputCacheStore.EvictByTagAsync("products-cache", ct);  // invalidate\n  return Created($"/api/products/{product.Id}", product);\n}',
          },
          {
            id: 'asp7',
            question: 'What is model validation in ASP.NET Core and how does it work?',
            answer: 'ASP.NET Core uses Data Annotations and IValidatableObject to validate incoming request models automatically. The [ApiController] attribute automatically returns 400 if ModelState is invalid.\n\n📌 Practical Example:\npublic class CreateOrderDto {\n  [Required] public string CustomerId { get; set; }\n  [Range(1, 1000)] public int Quantity { get; set; }\n  [EmailAddress] public string ContactEmail { get; set; }\n  [StringLength(200, MinimumLength = 5)] public string Notes { get; set; }\n}\n\n// Custom validation via IValidatableObject\npublic IEnumerable<ValidationResult> Validate(ValidationContext ctx) {\n  if (ShipDate < OrderDate)\n    yield return new ValidationResult("ShipDate must be after OrderDate", new[] { nameof(ShipDate) });\n}\n\n// FluentValidation is popular for complex rules:\nRuleFor(x => x.CustomerId).NotEmpty().MaximumLength(50);',
          },
          {
            id: 'asp8',
            question: 'What is the IHostedService and BackgroundService in ASP.NET Core?',
            answer: 'IHostedService lets you run long-running background work within an ASP.NET Core host lifecycle. BackgroundService is an abstract base class implementing IHostedService for easier use.\n\n📌 Practical Example:\npublic class OutboxProcessor : BackgroundService {\n  private readonly IServiceScopeFactory _scopeFactory;\n  public OutboxProcessor(IServiceScopeFactory factory) { _scopeFactory = factory; }\n\n  protected override async Task ExecuteAsync(CancellationToken ct) {\n    while (!ct.IsCancellationRequested) {\n      using var scope = _scopeFactory.CreateScope();\n      var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();\n      var messages = await db.OutboxMessages.Where(m => !m.Sent).Take(20).ToListAsync(ct);\n      foreach (var msg in messages) { await PublishAsync(msg); msg.Sent = true; }\n      await db.SaveChangesAsync(ct);\n      await Task.Delay(TimeSpan.FromSeconds(5), ct);\n    }\n  }\n}\n\n// Register\nbuilder.Services.AddHostedService<OutboxProcessor>();',
          },
          {
            id: 'asp9',
            question: 'What is the difference between IActionResult and ActionResult<T>?',
            answer: 'IActionResult: Non-generic. Can return any result type (Ok, NotFound, BadRequest). Loses type info for tools like Swagger.\n\nActionResult<T>: Generic. Carries the actual return type AND allows returning HTTP results. Swagger can infer the response schema.\n\n📌 Practical Example:\n// IActionResult — Swagger cannot infer response type\n[HttpGet("{id}")] public async Task<IActionResult> Get(int id) {\n  var product = await _repo.GetAsync(id);\n  return product == null ? NotFound() : Ok(product);\n}\n\n// ActionResult<T> — Swagger knows the 200 response is Product\n[HttpGet("{id}")] \n[ProducesResponseType<Product>(200)]\n[ProducesResponseType(404)]\npublic async Task<ActionResult<Product>> Get(int id) {\n  var product = await _repo.GetAsync(id);\n  return product == null ? NotFound() : product; // implicit conversion to Ok(product)\n}\n\nPrefer ActionResult<T> for all API controllers.',
          },
          {
            id: 'asp10',
            question: 'How do you implement global exception handling in ASP.NET Core?',
            answer: 'Options: UseExceptionHandler middleware, IExceptionHandler (ASP.NET Core 8+), or ProblemDetails middleware.\n\n📌 Practical Example (ASP.NET Core 8 IExceptionHandler):\npublic class GlobalExceptionHandler(ILogger<GlobalExceptionHandler> logger) : IExceptionHandler {\n  public async ValueTask<bool> TryHandleAsync(HttpContext ctx, Exception ex, CancellationToken ct) {\n    logger.LogError(ex, "Unhandled exception");\n    var problem = ex switch {\n      NotFoundException => new ProblemDetails { Status = 404, Title = "Not Found", Detail = ex.Message },\n      ValidationException => new ProblemDetails { Status = 400, Title = "Validation Error", Detail = ex.Message },\n      _ => new ProblemDetails { Status = 500, Title = "Internal Server Error" }\n    };\n    ctx.Response.StatusCode = problem.Status!.Value;\n    await ctx.Response.WriteAsJsonAsync(problem, ct);\n    return true;\n  }\n}\n\nbuilder.Services.AddExceptionHandler<GlobalExceptionHandler>();\nbuilder.Services.AddProblemDetails();\napp.UseExceptionHandler();',
          },
        ],
      },
      {
        id: 'entityframework',
        label: 'Entity Framework Core',
        questions: [
          {
            id: 'ef1',
            question: 'What is Entity Framework Core? How does it differ from EF6?',
            answer: 'EF Core is a cross-platform, lightweight ORM for .NET that maps C# classes (entities) to database tables.\n\nKey improvements over EF6:\n• Cross-platform (Linux, macOS, Windows)\n• Higher performance and lower memory usage\n• More databases: SQL Server, PostgreSQL, SQLite, MySQL, Cosmos DB\n• No lazy loading by default (must opt in)\n• Better raw SQL support\n\n📌 Practical Example:\n// Define entity\npublic class Order { public int Id { get; set; } public string CustomerId { get; set; } public List<OrderItem> Items { get; set; } }\n\n// DbContext\npublic class AppDbContext(DbContextOptions<AppDbContext> opts) : DbContext(opts) {\n  public DbSet<Order> Orders => Set<Order>();\n  protected override void OnModelCreating(ModelBuilder mb) {\n    mb.Entity<Order>().HasIndex(o => o.CustomerId);\n    mb.Entity<Order>().Property(o => o.CustomerId).IsRequired().HasMaxLength(50);\n  }\n}',
          },
          {
            id: 'ef2',
            question: 'What is the difference between eager loading, lazy loading, and explicit loading?',
            answer: 'Eager Loading: Load related entities in same query with .Include() — one SQL JOIN, one round trip.\nLazy Loading: Related entities auto-load on access (requires proxies). Risk: N+1 problem.\nExplicit Loading: Manually load related data after the fact.\n\n📌 Practical Example:\n// Eager loading (recommended for APIs)\nvar orders = await context.Orders\n  .Include(o => o.Items)\n    .ThenInclude(i => i.Product)\n  .Where(o => o.CustomerId == customerId)\n  .AsNoTracking()\n  .ToListAsync();\n\n// Explicit loading (when you need related data conditionally)\nvar order = await context.Orders.FindAsync(orderId);\nif (needItems)\n  await context.Entry(order).Collection(o => o.Items).LoadAsync();\n\n// Lazy loading (avoid in APIs — hides DB round trips)\n// Requires: UseLazyLoadingProxies() + virtual navigation properties',
          },
          {
            id: 'ef3',
            question: 'What is the N+1 query problem and how do you fix it?',
            answer: 'N+1 occurs when you load N entities then issue 1 additional query per entity to load related data.\n\n📌 Practical Example:\n// BAD — N+1 with lazy loading\nvar customers = context.Customers.ToList(); // 1 query → 100 customers\nforeach (var c in customers)\n  Console.WriteLine(c.Orders.Count); // 1 query × 100 = 100 extra queries → 101 total!\n\n// GOOD — eager loading\nvar customers = context.Customers\n  .Include(c => c.Orders)\n  .ToList(); // 1 JOIN query — all data in one round trip\n\n// BETTER for counts — projection\nvar result = context.Customers\n  .Select(c => new { c.Name, OrderCount = c.Orders.Count })\n  .ToList(); // efficient GROUP BY in SQL\n\nTool tip: Use context.Database.Log or MiniProfiler to see generated SQL during development.',
          },
          {
            id: 'ef4',
            question: 'Explain Code First migrations in EF Core.',
            answer: 'Migrations let you evolve the database schema incrementally as your C# model changes.\n\n📌 Practical Example:\n// 1. Add a new property to entity\npublic class Product { public int Id { get; set; } public string Name { get; set; } public decimal Price { get; set; } /* new */ public bool IsActive { get; set; } }\n\n// 2. Create migration\n// dotnet ef migrations add AddProductIsActive\n// Generates: Up() { migrationBuilder.AddColumn<bool>("IsActive", "Products", ...) }\n//            Down() { migrationBuilder.DropColumn("IsActive", "Products") }\n\n// 3. Apply to database\n// dotnet ef database update\n\n// 4. Apply at app startup (production)\nawait context.Database.MigrateAsync();\n\nBest practices:\n• Never edit old migrations — create a new one\n• Review generated SQL: dotnet ef migrations script\n• Use migration bundles for automated pipelines',
          },
          {
            id: 'ef5',
            question: 'What is AsNoTracking() and when should you use it?',
            answer: 'By default EF Core tracks all queried entities in the ChangeTracker for SaveChanges() to detect modifications. AsNoTracking() disables this.\n\n📌 Practical Example:\n// READ-ONLY endpoint — use AsNoTracking for better performance\n[HttpGet]\npublic async Task<List<ProductDto>> GetAll() {\n  return await context.Products\n    .AsNoTracking()        // skip ChangeTracker — ~20-30% faster for reads\n    .Where(p => p.IsActive)\n    .Select(p => new ProductDto(p.Id, p.Name, p.Price))\n    .ToListAsync();\n}\n\n// UPDATE endpoint — need tracking\n[HttpPut("{id}")]\npublic async Task<IActionResult> Update(int id, UpdateProductDto dto) {\n  var product = await context.Products.FindAsync(id);  // tracked\n  product.Price = dto.Price; // ChangeTracker detects this\n  await context.SaveChangesAsync(); // generates UPDATE SQL\n  return NoContent();\n}\n\nRule: AsNoTracking() on all GET endpoints. Tracked queries only for updates.',
          },
          {
            id: 'ef9',
            question: 'What is a Global Query Filter in EF Core and what is it used for?',
            answer: 'Global query filters automatically apply a WHERE clause to every query for a specific entity type. Commonly used for soft delete and multi-tenancy.\n\n📌 Practical Example:\n// Soft delete — IsDeleted filter applied everywhere\npublic class AppDbContext : DbContext {\n  protected override void OnModelCreating(ModelBuilder mb) {\n    // Every query on Product will include: WHERE IsDeleted = 0\n    mb.Entity<Product>().HasQueryFilter(p => !p.IsDeleted);\n    // Multi-tenant — every query scoped to current tenant\n    mb.Entity<Order>().HasQueryFilter(o => o.TenantId == _currentTenantId);\n  }\n}\n\n// Usage — filter applied automatically\nvar products = await context.Products.ToListAsync();\n// SQL: SELECT * FROM Products WHERE IsDeleted = 0\n\n// Bypass the filter when needed (e.g., admin restore)\nvar deleted = await context.Products\n  .IgnoreQueryFilters()\n  .Where(p => p.IsDeleted)\n  .ToListAsync();\n\n// Soft delete extension method\npublic static async Task SoftDeleteAsync<T>(this DbSet<T> set, int id) where T : ISoftDeletable {\n  var entity = await set.FindAsync(id);\n  entity!.IsDeleted = true;\n  entity.DeletedAt = DateTimeOffset.UtcNow;\n}',
          },
          {
            id: 'ef6',
            question: 'What is the Repository pattern and Unit of Work with EF Core?',
            answer: 'Repository: Abstracts data access behind an interface. Unit of Work: Coordinates multiple repositories sharing one DbContext/transaction.\n\n📌 Practical Example:\npublic interface IOrderRepository {\n  Task<Order?> GetByIdAsync(int id);\n  Task AddAsync(Order order);\n}\n\npublic class OrderRepository(AppDbContext ctx) : IOrderRepository {\n  public Task<Order?> GetByIdAsync(int id) =>\n    ctx.Orders.Include(o => o.Items).AsNoTracking().FirstOrDefaultAsync(o => o.Id == id);\n  public async Task AddAsync(Order order) => await ctx.Orders.AddAsync(order);\n}\n\n// Unit of Work\npublic class UnitOfWork(AppDbContext ctx) {\n  public IOrderRepository Orders { get; } = new OrderRepository(ctx);\n  public Task<int> SaveAsync() => ctx.SaveChangesAsync();\n}\n\nNote: EF Core\'s DbContext IS already a Unit of Work. Adding another layer is often unnecessary unless you need to swap databases in tests.',
          },
          {
            id: 'ef7',
            question: 'How do you handle database transactions in EF Core?',
            answer: 'EF Core wraps each SaveChanges() call in an implicit transaction. For multi-step operations spanning multiple SaveChanges() calls, use explicit transactions.\n\n📌 Practical Example:\n// Explicit transaction\nawait using var transaction = await context.Database.BeginTransactionAsync();\ntry {\n  var order = new Order { CustomerId = "C001" };\n  context.Orders.Add(order);\n  await context.SaveChangesAsync(); // first save\n\n  var payment = new Payment { OrderId = order.Id, Amount = 99.99m };\n  context.Payments.Add(payment);\n  await context.SaveChangesAsync(); // second save — same transaction\n\n  await transaction.CommitAsync(); // both succeed or neither does\n} catch {\n  await transaction.RollbackAsync();\n  throw;\n}\n\n// SavepointAsync for partial rollback within a transaction\nawait transaction.CreateSavepointAsync("BeforePayment");\n// ... if fails:\nawait transaction.RollbackToSavepointAsync("BeforePayment");',
          },
          {
            id: 'ef8',
            question: 'What is a compiled query in EF Core and when should you use it?',
            answer: 'EF Core translates LINQ to SQL on every call. Compiled queries cache the translation — reducing CPU overhead on hot query paths.\n\n📌 Practical Example:\n// Define once — typically as a static readonly\nprivate static readonly Func<AppDbContext, int, Task<Product?>> GetProductById =\n  EF.CompileAsyncQuery((AppDbContext ctx, int id) =>\n    ctx.Products.AsNoTracking().FirstOrDefault(p => p.Id == id));\n\n// Use repeatedly — no LINQ translation overhead\npublic async Task<Product?> GetAsync(int id) {\n  return await GetProductById(_context, id);\n}\n\nWhen to use:\n• High-frequency endpoints (product detail, user lookup) called thousands of times per second\n• When profiling shows EF Core query compilation as a bottleneck\n• Simple queries are more likely to benefit (complex queries have more variability)\n\nNot worth it for rarely-called queries.',
          },
        ],
      },
      {
        id: 'dotnet-advanced',
        label: 'Performance & Patterns',
        questions: [
          {
            id: 'perf1',
            question: 'What is the Span<T> and Memory<T> in .NET and why are they important for performance?',
            answer: 'Span<T>: A stack-only struct that provides a window into contiguous memory (array, stack, native) without allocating. Memory<T>: The heap-capable equivalent usable in async methods.\n\n📌 Practical Example:\n// Without Span — allocates new string\nstring csv = "alice,bob,charlie";\nstring[] parts = csv.Split(\',\'); // heap allocation per token\n\n// With Span — zero allocation parsing\nReadOnlySpan<char> span = csv.AsSpan();\nwhile (span.Length > 0) {\n  int comma = span.IndexOf(\',\');\n  ReadOnlySpan<char> token = comma >= 0 ? span[..comma] : span;\n  ProcessToken(token); // no string allocation\n  span = comma >= 0 ? span[(comma + 1)..] : ReadOnlySpan<char>.Empty;\n}\n\nKey uses: parsing, string processing, binary protocols, avoiding byte[] copies in serialization.\nBenchmark: Span-based parsing can be 5-10x faster with zero GC pressure.',
          },
          {
            id: 'perf2',
            question: 'What is the Mediator pattern and how does MediatR implement it in .NET?',
            answer: 'Mediator decouples senders from receivers by routing messages through a central hub. MediatR is the popular .NET library implementing this pattern with Commands, Queries, and Notifications.\n\n📌 Practical Example:\n// Command and handler (CQRS)\npublic record CreateOrderCommand(string CustomerId, List<OrderItem> Items) : IRequest<int>;\n\npublic class CreateOrderHandler(AppDbContext db) : IRequestHandler<CreateOrderCommand, int> {\n  public async Task<int> Handle(CreateOrderCommand cmd, CancellationToken ct) {\n    var order = new Order { CustomerId = cmd.CustomerId, Items = cmd.Items };\n    db.Orders.Add(order);\n    await db.SaveChangesAsync(ct);\n    return order.Id;\n  }\n}\n\n// Controller — no direct dependency on handler\n[HttpPost]\npublic async Task<IActionResult> Create(CreateOrderCommand cmd)\n  => Ok(await _mediator.Send(cmd));\n\n// Pipeline behaviors for cross-cutting concerns (logging, validation, caching)\npublic class ValidationBehavior<TReq, TRes>(IValidator<TReq> validator) : IPipelineBehavior<TReq, TRes> { ... }',
          },
          {
            id: 'perf3',
            question: 'What is CQRS and when should you use it?',
            answer: 'CQRS (Command Query Responsibility Segregation) separates read (Query) and write (Command) models. Commands change state and return nothing (or an ID). Queries read state and never change it.\n\n📌 Practical Example:\n// Command side — uses domain model with full validation\npublic record PlaceOrderCommand(string CustomerId, CartDto Cart) : IRequest<PlaceOrderResult>;\n\n// Query side — uses optimized read model (projection, denormalized)\npublic record GetOrderSummaryQuery(int OrderId) : IRequest<OrderSummaryDto>;\n\npublic class GetOrderSummaryHandler(AppDbContext db) : IRequestHandler<GetOrderSummaryQuery, OrderSummaryDto> {\n  public async Task<OrderSummaryDto> Handle(GetOrderSummaryQuery q, CancellationToken ct) =>\n    await db.Orders\n      .AsNoTracking()\n      .Where(o => o.Id == q.OrderId)\n      .Select(o => new OrderSummaryDto(o.Id, o.CustomerId, o.Total, o.Status))\n      .FirstOrDefaultAsync(ct);\n}\n\nUse when: read and write loads differ significantly, complex domain logic, event sourcing. Overkill for simple CRUD apps.',
          },
          {
            id: 'perf5',
            question: 'What is the difference between optimistic and pessimistic concurrency control?',
            answer: 'Pessimistic: Lock the row on read — no one else can modify it until you release the lock. Prevents conflicts but reduces throughput.\nOptimistic: No lock on read — detect conflicts at write time using a version/timestamp. Better throughput, requires conflict retry logic.\n\n📌 Practical Example (EF Core optimistic concurrency):\npublic class Product {\n  public int Id { get; set; }\n  public string Name { get; set; }\n  public decimal Price { get; set; }\n  [Timestamp] public byte[] RowVersion { get; set; }  // EF Core tracks this\n}\n\ntry {\n  var product = await context.Products.FindAsync(id);  // reads RowVersion\n  product.Price = newPrice;\n  await context.SaveChangesAsync();  // UPDATE ... WHERE RowVersion = @original\n  // If another user changed Price between our read and write → DbUpdateConcurrencyException\n} catch (DbUpdateConcurrencyException ex) {\n  // Reload from DB and retry, or show conflict to user\n  await ex.Entries.Single().ReloadAsync();\n}\n\nUse optimistic for: low contention (most web apps). Pessimistic for: high contention, financial transactions.',
          },
          {
            id: 'perf6',
            question: 'What is the Circuit Breaker pattern and how do you implement it in .NET?',
            answer: 'Circuit Breaker prevents cascading failures by stopping calls to a failing dependency and allowing it time to recover.\n\nStates: Closed (normal) → Open (failing, short-circuit) → Half-Open (test if recovered).\n\n📌 Practical Example (Polly + .NET 8 resilience):\n// Install: Microsoft.Extensions.Http.Resilience\nbuilder.Services.AddHttpClient<IPaymentClient, PaymentClient>()\n  .AddResilienceHandler("payment-pipeline", pipeline => {\n    // Retry 3 times with exponential backoff\n    pipeline.AddRetry(new HttpRetryStrategyOptions {\n      MaxRetryAttempts = 3,\n      Delay = TimeSpan.FromMilliseconds(500),\n      BackoffType = DelayBackoffType.Exponential\n    });\n    // Circuit breaker — open after 5 failures in 30s\n    pipeline.AddCircuitBreaker(new HttpCircuitBreakerStrategyOptions {\n      FailureRatio = 0.5,\n      SamplingDuration = TimeSpan.FromSeconds(30),\n      MinimumThroughput = 5,\n      BreakDuration = TimeSpan.FromSeconds(30)\n    });\n    // Timeout per attempt\n    pipeline.AddTimeout(TimeSpan.FromSeconds(5));\n  });\n\n// When circuit is Open → BrokenCircuitException → return cached data or fallback response',
          },
          {
            id: 'perf7',
            question: 'What is the difference between monolithic and microservices architecture?',
            answer: 'Monolith: Single deployable unit. Simple to develop and test initially. Scales as a whole. Tight coupling makes change risky at scale.\nMicroservices: Independent services per business domain. Scale independently. Technology diversity. Complex distributed systems challenges.\n\n📌 Practical Example:\n// Monolith — one ASP.NET Core app with all controllers\nOrderController, InventoryController, PaymentController, NotificationController\n// All in one process, share same DB, deployed together\n\n// Microservices — each service is a separate deployment\norder-api     → own DB (Orders), deploys independently\ninventory-api → own DB (Inventory)\npayment-api   → own DB (Payments)\n// Communicate via Service Bus messages or HTTP\n\n// The decision matrix:\n// Small team + early-stage → Monolith (YAGNI)\n// Large team + different scaling needs + CI/CD maturity → Microservices\n// "Modular monolith" is a great middle ground — separate modules, single deployment\n\nAnti-pattern: Distributed monolith — all services deployed together and chatty over HTTP. Worst of both worlds.',
          },
          {
            id: 'perf8',
            question: 'What is the Saga pattern and how do you implement it in a .NET microservices system?',
            answer: 'The Saga pattern manages distributed transactions across multiple microservices without a two-phase commit (2PC). Each service performs a local transaction and publishes an event; failures trigger compensating transactions.\n\nTwo types:\n• Choreography: Services react to events from each other — no central coordinator. Simple but hard to trace.\n• Orchestration: Central saga orchestrator tells each service what to do — explicit flow, easier to observe.\n\n📌 Practical Example (Orchestration with MassTransit):\n// Saga state machine — manages order placement across 3 services\npublic class OrderSaga : MassTransitStateMachine<OrderSagaState> {\n  public State Submitted { get; } public State PaymentPending { get; } public State Completed { get; } public State Failed { get; }\n\n  public OrderSaga() {\n    Initially(\n      When(OrderSubmitted)\n        .Then(ctx => ctx.Saga.OrderId = ctx.Message.OrderId)\n        .TransitionTo(PaymentPending)\n        .Publish(ctx => new ChargePaymentCommand(ctx.Saga.OrderId)));\n    During(PaymentPending,\n      When(PaymentCharged)\n        .TransitionTo(Completed)\n        .Publish(ctx => new ShipOrderCommand(ctx.Saga.OrderId)),\n      When(PaymentFailed)\n        .TransitionTo(Failed)\n        .Publish(ctx => new CancelOrderCommand(ctx.Saga.OrderId)));  // compensating\n  }\n}',
          },
          {
            id: 'perf4',
            question: 'What is the Outbox Pattern and why is it important for microservices?',
            answer: 'The Outbox pattern ensures that database writes and message publishing happen atomically — preventing the dual-write problem where the DB save succeeds but the message is lost (or vice versa).\n\n📌 Practical Example:\n// Step 1: Save domain entity + outbox message in the SAME transaction\nawait using var tx = await db.Database.BeginTransactionAsync();\ndb.Orders.Add(order);\ndb.OutboxMessages.Add(new OutboxMessage {\n  EventType = "OrderPlaced",\n  Payload = JsonSerializer.Serialize(new OrderPlacedEvent(order.Id)),\n  CreatedAt = DateTimeOffset.UtcNow\n});\nawait db.SaveChangesAsync(); // atomic\nawait tx.CommitAsync();\n\n// Step 2: Background worker (BackgroundService) polls OutboxMessages and publishes to Service Bus\n// If publish fails, message stays in outbox and is retried\n// If app crashes after commit, messages are picked up on restart\n\nGuarantees at-least-once delivery without distributed transactions (no DTC/saga needed for this pattern).',
          },
        ],
      },
    ],
  },
  {
    id: 'azure',
    label: 'Azure',
    icon: '☁️',
    color: '#0078d4',
    subtopics: [
      {
        id: 'azure-compute',
        label: 'App Service & Functions',
        questions: [
          {
            id: 'az1',
            question: 'What is the difference between Azure App Service, Azure Functions, and Azure Container Apps?',
            answer: 'Azure App Service: PaaS for hosting web apps and REST APIs. Always-on, dedicated compute. Best for traditional web apps.\n\nAzure Functions: Serverless, event-driven compute. Scales to zero, pay-per-execution. Best for lightweight event processing.\n\nAzure Container Apps: Serverless container hosting built on Kubernetes/KEDA. Best for containerized microservices without managing K8s.\n\n📌 Practical Example:\n// App Service — long-running ASP.NET Core API\n// Deploy via: az webapp deployment source config-zip --src ./publish.zip\n\n// Azure Function — process queue messages\n[Function("ProcessOrder")]\npublic async Task Run([ServiceBusTrigger("orders")] Order order, FunctionContext ctx) {\n  var logger = ctx.GetLogger<ProcessOrderFunction>();\n  logger.LogInformation("Processing order {Id}", order.Id);\n  await _orderService.ProcessAsync(order);\n}\n\n// Container Apps — microservice in ACA\n// az containerapp create --name order-api --image myregistry.azurecr.io/order-api:latest',
          },
          {
            id: 'az2',
            question: 'What are Azure Function triggers and bindings?',
            answer: 'Triggers define how a function is invoked (exactly one per function). Bindings declaratively connect the function to external services without SDK boilerplate.\n\n📌 Practical Example:\n// Timer trigger + Cosmos DB input + Service Bus output binding\n[Function("DailyReport")]\n[ServiceBusOutput("reports-queue", Connection = "ServiceBusConn")]\npublic async Task<string> Run(\n  [TimerTrigger("0 0 8 * * *")] TimerInfo timer, // every day at 8am\n  [CosmosDBInput("OrdersDB", "Orders",\n    SqlQuery = "SELECT * FROM c WHERE c.date = GetCurrentDateTime()",\n    Connection = "CosmosConn")] IReadOnlyList<Order> orders,\n  FunctionContext ctx) {\n  var report = GenerateReport(orders);\n  return JsonSerializer.Serialize(report); // auto-published to Service Bus queue\n}\n\nNo connection string code needed — bindings handle it declaratively.',
          },
          {
            id: 'az3',
            question: 'What is a cold start in Azure Functions and how do you mitigate it?',
            answer: 'Cold start: When a function has been idle, Azure deallocates the host. Next request spins up a new instance, adding 1–10 seconds of latency.\n\n📌 Practical Example:\n// Measure cold start impact:\n// Consumption plan → telemetry shows occasional 3-8s response times\n// Premium plan → pre-warmed instances, cold starts eliminated\n\n// appsettings — reduce cold start via smaller startup\n// Avoid in static constructors:\npublic static class Startup {\n  // BAD — runs at cold start, blocks for 2s\n  private static readonly HttpClient _client = CreateSlowClient();\n  // GOOD — lazy initialization\n  private static readonly Lazy<HttpClient> _client = new(CreateClient);\n}\n\nMitigation strategies:\n1. Premium plan with minimum instances = 1\n2. Reduce package size (trim unused assemblies)\n3. Use ReadyToRun compilation\n4. App Service plan for latency-sensitive APIs',
          },
          {
            id: 'az4',
            question: 'What is Azure API Management (APIM) and what problems does it solve?',
            answer: 'APIM is a fully managed API gateway placed in front of your backend APIs providing security, rate limiting, caching, and transformation.\n\n📌 Practical Example:\n// APIM inbound policy — validate JWT + rate limit\n<inbound>\n  <validate-jwt header-name="Authorization" failed-validation-httpcode="401"\n    header-value-claim="aud" require-expiration-time="true">\n    <openid-config url="https://login.microsoftonline.com/{tenant}/v2.0/.well-known/openid-configuration"/>\n    <required-claims><claim name="aud"><value>api://my-api</value></claim></required-claims>\n  </validate-jwt>\n  <rate-limit-by-key calls="100" renewal-period="60"\n    counter-key="@(context.Request.Headers["Authorization"].AsJwt()?.Subject)"/>\n  <cache-lookup vary-by-developer="false" vary-by-developer-groups="false"/>\n</inbound>\n\nFlow: Client → APIM (auth + rate limit + cache + log) → Azure Function / App Service',
          },
          {
            id: 'az5',
            question: 'What are Azure App Service deployment slots?',
            answer: 'Deployment slots are live environment copies within an App Service app — enabling zero-downtime deployments and instant rollback.\n\n📌 Practical Example:\n# 1. Deploy to staging slot\naz webapp deployment source config-zip \\\n  --slot staging --src ./release.zip\n\n# 2. Warm up and smoke test staging\ncurl https://myapp-staging.azurewebsites.net/health\n\n# 3. Swap staging → production (near-zero downtime)\naz webapp deployment slot swap \\\n  --slot staging --target-slot production\n\n# 4. Instant rollback if issues\naz webapp deployment slot swap \\\n  --slot production --target-slot staging\n\n// Sticky settings — stay on their slot during swap\n// Mark "ASPNETCORE_ENVIRONMENT" as slot-specific in portal\n// Production keeps production DB connection; staging keeps staging DB connection',
          },
          {
            id: 'az6',
            question: 'What is Azure Service Bus and how do you use it in .NET?',
            answer: 'Azure Service Bus is an enterprise message broker providing reliable, ordered, and transactional message delivery.\n\n📌 Practical Example:\n// Send message\nawait using var client = new ServiceBusClient(connectionString);\nvar sender = client.CreateSender("orders");\nvar message = new ServiceBusMessage(JsonSerializer.SerializeToUtf8Bytes(order)) {\n  MessageId = order.Id.ToString(),\n  ContentType = "application/json",\n  ScheduledEnqueueTime = DateTimeOffset.UtcNow.AddMinutes(5) // delayed delivery\n};\nawait sender.SendMessageAsync(message);\n\n// Receive and process\nvar processor = client.CreateProcessor("orders", new ServiceBusProcessorOptions {\n  MaxConcurrentCalls = 5,\n  AutoCompleteMessages = false\n});\nprocessor.ProcessMessageAsync += async args => {\n  var order = JsonSerializer.Deserialize<Order>(args.Message.Body);\n  await ProcessOrderAsync(order);\n  await args.CompleteMessageAsync(args.Message); // only complete after success\n};\nprocessor.ProcessErrorAsync += async args => logger.LogError(args.Exception, "Processing error");',
          },
        ],
      },
      {
        id: 'azure-storage',
        label: 'Storage & Messaging',
        questions: [
          {
            id: 'azs1',
            question: 'What is the difference between Azure Service Bus and Azure Event Hub?',
            answer: 'Azure Service Bus: Enterprise message broker. Guarantees delivery, supports sessions, dead-letter queues, duplicate detection. Pull-based. Best for command/control messages.\n\nAzure Event Hub: High-throughput event streaming (millions of events/sec). Ordered within partition. Multiple consumers read at their own pace. Best for telemetry, logs, IoT, event sourcing.\n\n📌 Practical Example:\n// Service Bus — order processing (each message consumed once)\nawait sender.SendMessageAsync(new ServiceBusMessage("place-order-cmd"));\n// Processor dequeues and owns the message\n\n// Event Hub — telemetry stream (all consumers read all events)\nvar producerClient = new EventHubProducerClient(ehConnectionString, "app-telemetry");\nusing var batch = await producerClient.CreateBatchAsync();\nbatch.TryAdd(new EventData(Encoding.UTF8.GetBytes(telemetryJson)));\nawait producerClient.SendAsync(batch);\n// Consumer group "analytics" reads from offset 0\n// Consumer group "alerting" reads from its own checkpoint\n\nRule: Service Bus = message queue; Event Hub = event stream.',
          },
          {
            id: 'azs2',
            question: 'What are the different Azure Storage types and when do you use each?',
            answer: 'Blob: Unstructured data — images, backups, logs. Tiers: Hot/Cool/Archive.\nTable: Simple NoSQL key-value — cheap but limited querying.\nQueue: Simple message queue — max 64KB, no ordering guarantee.\nFile: SMB/NFS shares for lift-and-shift apps.\nData Lake Gen2: Big data analytics with hierarchical namespace.\n\n📌 Practical Example:\n// Blob Storage — upload invoice PDF\nvar blobClient = new BlobClient(connectionString, "invoices", $"{invoiceId}.pdf");\nawait blobClient.UploadAsync(pdfStream, new BlobUploadOptions {\n  HttpHeaders = new BlobHttpHeaders { ContentType = "application/pdf" }\n});\nvar sasUrl = blobClient.GenerateSasUri(BlobSasPermissions.Read, DateTimeOffset.UtcNow.AddHours(1));\n\n// Queue Storage — simple background work\nvar queueClient = new QueueClient(connectionString, "resize-jobs");\nawait queueClient.SendMessageAsync(Convert.ToBase64String(JsonSerializer.SerializeToUtf8Bytes(job)));',
          },
          {
            id: 'azs3',
            question: 'What is Azure Key Vault and how do you use it in .NET apps?',
            answer: 'Key Vault is a managed secrets service for storing secrets, encryption keys, and TLS certificates without hardcoding them in source code.\n\n📌 Practical Example:\n// 1. Register Key Vault as a config provider (Program.cs)\nbuilder.Configuration.AddAzureKeyVault(\n  new Uri($"https://{kvName}.vault.azure.net/"),\n  new DefaultAzureCredential()); // uses Managed Identity in production, Azure CLI locally\n\n// 2. Read secrets as regular config (secret name becomes config key)\nvar connectionString = builder.Configuration["SqlConnectionString"];\n// Key Vault secret name: "SqlConnectionString" → config["SqlConnectionString"]\n\n// 3. Directly access secrets\nvar client = new SecretClient(new Uri(vaultUri), new DefaultAzureCredential());\nKeyVaultSecret secret = await client.GetSecretAsync("ApiKey");\nvar apiKey = secret.Value.Value;\n\nBest practice: Grant "Key Vault Secrets User" role to the app\'s Managed Identity. Never store credentials in appsettings.json.',
          },
          {
            id: 'azs4',
            question: 'What is Azure Cosmos DB and what consistency levels does it offer?',
            answer: 'Cosmos DB is a globally distributed, multi-model NoSQL database supporting SQL, MongoDB, Cassandra, Gremlin, and Table APIs.\n\n📌 Practical Example:\nvar client = new CosmosClient(endpoint, new DefaultAzureCredential());\nvar container = client.GetContainer("OrdersDB", "Orders");\n\n// Create / upsert\nvar order = new { id = orderId, customerId, partitionKey = customerId, total = 99.99 };\nawait container.UpsertItemAsync(order, new PartitionKey(customerId));\n\n// Query — SQL-like syntax\nvar query = new QueryDefinition("SELECT * FROM c WHERE c.customerId = @cid AND c.status = \\"Active\\"").WithParameter("@cid", customerId);\nusing var feed = container.GetItemQueryIterator<Order>(query);\nwhile (feed.HasMoreResults) { var page = await feed.ReadNextAsync(); }\n\nConsistency levels (strong → weak): Strong → Bounded Staleness → Session (default) → Consistent Prefix → Eventual\n\nPartition key must have high cardinality and even distribution — critical for avoiding hot partitions.',
          },
          {
            id: 'azs6',
            question: 'What is Azure CDN and when should you use it?',
            answer: 'Azure CDN (Content Delivery Network) caches static content at edge nodes close to users, reducing latency and origin load.\n\n📌 Practical Example:\n// Scenario: React SPA hosted on Azure Blob Storage (static website)\n// Without CDN: every user worldwide hits the same storage account in East US\n// With CDN: JS/CSS/images served from the nearest of 200+ PoPs worldwide\n\n// Setup\naz cdn profile create --name myapp-cdn --resource-group myRG --sku Standard_Microsoft\naz cdn endpoint create \\\n  --profile-name myapp-cdn \\\n  --name myapp \\\n  --origin myapp.z13.web.core.windows.net \\\n  --origin-host-header myapp.z13.web.core.windows.net\n\n// Cache rules — cache JS/CSS for 1 year (fingerprinted filenames)\n// Cache HTML for 0 seconds (always fetch latest for SPA routing)\n{\n  "cachingRules": [\n    { "matchConditions": [{ "matchVariable": "UrlFileExtension", "matchValues": ["js","css"] }], "cacheExpirationAction": { "cacheBehavior": "Override", "cacheDuration": "365.00:00:00" } },\n    { "matchConditions": [{ "matchVariable": "UrlFileExtension", "matchValues": ["html"] }], "cacheExpirationAction": { "cacheBehavior": "BypassCache" } }\n  ]\n}\n\n// Purge cache on deployment\naz cdn endpoint purge --profile-name myapp-cdn --name myapp --content-paths "/*"',
          },
          {
            id: 'azs5',
            question: 'What is Azure Event Grid and how does it differ from Service Bus and Event Hub?',
            answer: 'Event Grid: Reactive, push-based pub/sub routing for discrete events between Azure services. Low latency, HTTP-push to subscribers.\n\nService Bus: Queuing / reliable message delivery for commands. Supports sessions, DLQ, transactions.\n\nEvent Hub: High-throughput stream ingestion. Retain and replay events.\n\n📌 Practical Example:\n// Event Grid — react to Blob Storage upload event\n// When a blob is created in "invoices" container → trigger an Azure Function\n// No polling needed — Event Grid pushes the event\n\n// Subscribe to custom topic\nvar client = new EventGridPublisherClient(new Uri(topicEndpoint), new AzureKeyCredential(key));\nvar events = new List<EventGridEvent> {\n  new EventGridEvent(\n    subject: $"orders/{order.Id}",\n    eventType: "Contoso.Orders.OrderPlaced",\n    dataVersion: "1.0",\n    data: BinaryData.FromObjectAsJson(new { order.Id, order.Total }))\n};\nawait client.SendEventsAsync(events);\n\nRule: Event Grid = reactive routing; Service Bus = reliable commands; Event Hub = stream ingestion.',
          },
        ],
      },
      {
        id: 'azure-security',
        label: 'Security & Identity',
        questions: [
          {
            id: 'azid1',
            question: 'What is Azure Active Directory (Entra ID) and how does OAuth2/OIDC work with it?',
            answer: 'Microsoft Entra ID is Microsoft\'s cloud identity platform. OAuth2 handles authorization; OIDC (built on OAuth2) handles authentication.\n\n📌 Practical Example (protect ASP.NET Core API):\n// Program.cs\nbuilder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)\n  .AddMicrosoftIdentityWebApi(builder.Configuration.GetSection("AzureAd"));\n\n// appsettings.json\n// { "AzureAd": { "TenantId": "...", "ClientId": "api://my-api", "Audience": "api://my-api" } }\n\n// Protect endpoint\n[Authorize]\n[HttpGet("secure-data")]\npublic IActionResult GetSecureData() {\n  var userId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;\n  return Ok(new { userId, message = "Authenticated!" });\n}\n\n// Client (daemon app) — get token\nvar app = ConfidentialClientApplicationBuilder\n  .Create(clientId).WithClientSecret(secret).WithAuthority(authority).Build();\nvar result = await app.AcquireTokenForClient(new[] { "api://my-api/.default" }).ExecuteAsync();',
          },
          {
            id: 'azid2',
            question: 'What is Managed Identity and why is it preferred over connection strings?',
            answer: 'Managed Identity is an Azure AD identity automatically created and managed by Azure — no secrets to store or rotate.\n\n📌 Practical Example:\n// App Service with System-Assigned Managed Identity\n// 1. Enable in portal: App Service → Identity → System Assigned → On\n// 2. Grant role: az role assignment create --role "Key Vault Secrets User" --assignee <principalId> --scope /subscriptions/.../vaults/mykeyvault\n\n// 3. In .NET — no credentials in code!\nvar credential = new DefaultAzureCredential();\n// DefaultAzureCredential tries: env vars → workload identity → managed identity → Visual Studio → Azure CLI\n\nvar kvClient = new SecretClient(new Uri("https://mykeyvault.vault.azure.net/"), credential);\nvar blobClient = new BlobServiceClient(new Uri("https://mystorage.blob.core.windows.net/"), credential);\nvar cosmosClient = new CosmosClient("https://mydb.documents.azure.com/", credential);\n\n// No connection strings, no secrets, no rotation headaches\n// Eliminates credential-leak vulnerability class entirely',
          },
          {
            id: 'azid3',
            question: 'What is Azure RBAC and how does it differ from Azure AD roles?',
            answer: 'Azure RBAC: Controls access to Azure resources (what can you do with Azure resources like Storage, SQL, KeyVault).\nAzure AD Roles: Controls access to Azure AD directory operations (who can manage the directory/tenant).\n\n📌 Practical Example:\n# Azure RBAC — grant app access to read blobs\naz role assignment create \\\n  --role "Storage Blob Data Reader" \\\n  --assignee <managed-identity-object-id> \\\n  --scope "/subscriptions/{subId}/resourceGroups/{rg}/providers/Microsoft.Storage/storageAccounts/{account}"\n\n# Azure AD role — grant user ability to manage app registrations\naz ad user update --id user@company.com  # then assign "Application Administrator" AD role\n\n// In code — check RBAC via Azure SDK (SDK handles token + role check automatically)\n// In code — check claims from Azure AD roles:\nif (User.IsInRole("Admin")) { ... }  // from JWT roles claim\n\nBest practice: Use least-privilege data-plane roles, not "Contributor" or "Owner".',
          },
          {
            id: 'azid4',
            question: 'What is Azure Private Endpoint and why is it used?',
            answer: 'A Private Endpoint gives an Azure service a private IP inside your VNet — traffic flows through Microsoft backbone, never the public internet.\n\n📌 Practical Example:\n// Architecture: Web App → Private Endpoint → Azure SQL (no public internet)\n\n// 1. Create private endpoint for SQL\naz network private-endpoint create \\\n  --name sql-private-endpoint \\\n  --vnet-name myVNet --subnet mySubnet \\\n  --private-connection-resource-id /subscriptions/.../servers/mysqlserver \\\n  --group-id sqlServer \\\n  --connection-name sql-private-connection\n\n// 2. Create Private DNS Zone for name resolution\n// privatelink.database.windows.net → 10.0.1.5 (private IP)\n\n// 3. Disable public access on SQL server\naz sql server firewall-rule delete ...\naz sql server update --enable-public-network false\n\n// App connection string still uses: Server=mysqlserver.database.windows.net\n// DNS resolves to private IP — transparent to the app\n\nCompare: Service Endpoints = routes over Azure backbone but service IP is still public.',
          },
          {
            id: 'azid6',
            question: 'What is Azure Defender for Cloud (Microsoft Defender) and how does it improve security posture?',
            answer: 'Microsoft Defender for Cloud is a cloud security posture management (CSPM) and workload protection platform.\n\n📌 Practical Example:\n// Secure Score — quantified security posture\n// Score improves by implementing recommendations:\n// ✓ Enable MFA for all users\n// ✓ Apply system updates to VMs\n// ✓ Restrict inbound RDP/SSH from internet\n// ✓ Enable Azure Defender on SQL databases\n// ✓ Enable encryption at rest\n\n// Defender for APIs — integrates with APIM to detect:\n// - Shadow APIs (undocumented endpoints being called)\n// - Sensitive data in API responses\n// - API abuse patterns\n\n// Defender for Containers — AKS runtime protection:\n// - Detects privilege escalation attempts\n// - Alerts on crypto mining processes\n// - Identifies containers running as root unnecessarily\n\n// Regulatory compliance dashboard:\n// Shows compliance status against: SOC 2, ISO 27001, PCI DSS, Azure CIS Benchmark\n// Each control mapped to Azure recommendations\n\n// JIT (Just-In-Time) VM access:\n// Blocks inbound RDP/SSH by default\n// Opens port only when requested, for specific IP, for limited time window',
          },
          {
            id: 'azid5',
            question: 'What is Azure Monitor, Application Insights, and how do you implement distributed tracing?',
            answer: 'Azure Monitor: Platform for collecting metrics, logs, and traces. Application Insights: APM tool built on Azure Monitor — auto-instruments .NET apps for requests, dependencies, exceptions, and performance.\n\n📌 Practical Example:\n// Program.cs\nbuilder.Services.AddApplicationInsightsTelemetry(builder.Configuration["APPLICATIONINSIGHTS_CONNECTION_STRING"]);\n\n// Custom telemetry\npublic class OrderService(TelemetryClient telemetry) {\n  public async Task<Order> ProcessAsync(Order order) {\n    using var op = telemetry.StartOperation<RequestTelemetry>("ProcessOrder");\n    op.Telemetry.Properties["OrderId"] = order.Id.ToString();\n    try {\n      var result = await _repo.SaveAsync(order);\n      telemetry.TrackEvent("OrderProcessed", new Dictionary<string, string> { ["OrderId"] = order.Id.ToString() });\n      return result;\n    } catch (Exception ex) {\n      telemetry.TrackException(ex);\n      op.Telemetry.Success = false;\n      throw;\n    }\n  }\n}\n\n// Distributed tracing: correlation ID flows automatically via W3C TraceContext headers across services',
          },
        ],
      },
      {
        id: 'azure-architecture',
        label: 'Azure Architecture',
        questions: [
          {
            id: 'arch1',
            question: 'What is the difference between vertical and horizontal scaling in Azure?',
            answer: 'Vertical Scaling (Scale Up): Increase the size of the existing machine (more CPU/RAM). Has limits and requires downtime.\nHorizontal Scaling (Scale Out): Add more instances of the same size. Unlimited, no downtime, stateless apps required.\n\n📌 Practical Example:\n// App Service auto-scale rule (horizontal)\n{\n  "scaleAction": { "direction": "Increase", "value": "2", "cooldown": "PT5M" },\n  "trigger": {\n    "metricName": "CpuPercentage",\n    "operator": "GreaterThan",\n    "threshold": 70,\n    "timeWindow": "PT10M"\n  }\n}\n\n// Vertical scaling — change App Service Plan tier in portal or CLI\naz appservice plan update --name myPlan --resource-group myRG --sku P2v3\n\n// For horizontal scaling — ensure app is stateless:\n// - No in-memory session (use distributed cache: Redis)\n// - No sticky connections (use Azure SignalR Service)\n// - Shared file storage (Azure Files or Blob, not local disk)',
          },
          {
            id: 'arch2',
            question: 'What is Azure Cache for Redis and how do you use it in .NET?',
            answer: 'Azure Cache for Redis is a managed in-memory data store for caching, session state, and message brokering.\n\n📌 Practical Example:\n// Registration\nbuilder.Services.AddStackExchangeRedisCache(opts => {\n  opts.Configuration = builder.Configuration["Redis:ConnectionString"];\n  opts.InstanceName = "myapp:";\n});\n\n// Usage with IDistributedCache\npublic class ProductService(IDistributedCache cache, IProductRepository repo) {\n  public async Task<Product?> GetAsync(int id) {\n    var key = $"product:{id}";\n    var cached = await cache.GetStringAsync(key);\n    if (cached != null) return JsonSerializer.Deserialize<Product>(cached);\n\n    var product = await repo.GetAsync(id);\n    if (product != null)\n      await cache.SetStringAsync(key, JsonSerializer.Serialize(product),\n        new DistributedCacheEntryOptions { AbsoluteExpirationRelativeToNow = TimeSpan.FromMinutes(10) });\n    return product;\n  }\n\n  public async Task InvalidateAsync(int id) =>\n    await cache.RemoveAsync($"product:{id}"); // call after update\n}',
          },
          {
            id: 'arch3',
            question: 'What is Azure Front Door and when would you use it over Azure Load Balancer?',
            answer: 'Azure Front Door: Global Layer 7 (HTTP) load balancer with CDN, WAF, SSL offload, URL routing, and health probes. Routes based on latency to the nearest PoP.\n\nAzure Load Balancer: Regional Layer 4 (TCP/UDP) load balancer for internal VM traffic.\n\n📌 Practical Example:\n// Front Door — global app with CDN\n// Client → Front Door PoP (nearest) → origin (App Service, AKS, etc.)\n\n// Use Front Door for:\n// 1. Multi-region apps (route to nearest healthy origin)\n// 2. Static content caching at the edge\n// 3. WAF to block OWASP Top 10 attacks\n// 4. SSL termination\n// 5. Blue/green with traffic splitting\n\n// Traffic split rule (canary release)\n{\n  "originGroups": [\n    { "name": "stable", "weight": 90 },\n    { "name": "canary", "weight": 10 }\n  ]\n}\n\n// Use Load Balancer for: internal VM-to-VM traffic, non-HTTP protocols, regional-only apps.',
          },
          {
            id: 'arch7',
            question: 'What is Azure Logic Apps and how does it compare to Azure Functions?',
            answer: 'Azure Logic Apps: Low-code/no-code workflow automation with 400+ built-in connectors. Visual designer. Best for integration workflows between systems.\nAzure Functions: Code-first serverless compute. Full programming language power. Best for custom business logic.\n\n📌 Practical Example:\n// Logic App — no code needed for common integrations\n// Trigger: "When an email arrives in Office 365 with subject containing Order"\n// Step 1: Parse email body as JSON\n// Step 2: HTTP POST to order-api\n// Step 3: If successful → move to "Processed" folder\n// Step 4: If failed → send Teams alert\n\n// Azure Function — needed for complex logic\n[Function("ProcessOrder")]\npublic async Task<IActionResult> Run([HttpTrigger] HttpRequest req) {\n  var order = await ParseAndValidateAsync(req.Body);\n  await ApplyComplexPricingRules(order);  // custom business logic\n  await _repo.SaveAsync(order);\n  return new OkObjectResult(order);\n}\n\n// Decision guide:\n// Connecting SaaS apps (Salesforce, SAP, Office 365) → Logic Apps\n// Custom business logic, complex data transformations → Functions\n// Long-running orchestration → Logic Apps Standard or Durable Functions\n// Cost: Logic Apps charges per action execution; Functions charges per execution + duration',
          },
          {
            id: 'arch5',
            question: 'What is the difference between Azure SQL Database and Azure SQL Managed Instance?',
            answer: 'Azure SQL Database: Fully managed PaaS. Single database or Elastic Pool. No SQL Agent, limited cross-database queries. Best for modern cloud-native apps.\n\nAzure SQL Managed Instance: Near 100% SQL Server compatibility — SQL Agent, cross-database queries, CLR, linked servers. Best for lift-and-shift migrations.\n\n📌 Practical Example:\n// SQL Database — connect via connection string (or Managed Identity)\nvar conn = new SqlConnection("Server=myserver.database.windows.net;Database=Orders;Authentication=Active Directory Default");\n\n// Scale independently — serverless tier auto-pauses when idle (dev environments)\n{\n  "sku": { "name": "GP_S_Gen5_2", "tier": "GeneralPurpose", "family": "Gen5", "capacity": 2 },\n  "properties": { "autoPauseDelay": 60 }  // pause after 60 min idle\n}\n\n// SQL Managed Instance — same connection string format as on-premises SQL Server\n// Supports: RESTORE DATABASE from Azure Storage, SQL Agent jobs, linked servers\n// Deploy in your VNet (no public endpoint by default)\n// 4-8 hour provisioning time (vs minutes for SQL DB)\n\nCost: SQL DB is cheaper and more flexible for new apps. MI is worth the premium for complex on-prem migrations.',
          },
          {
            id: 'arch6',
            question: 'What is Azure Service Health and how do you set up alerts?',
            answer: 'Azure Service Health provides personalized notifications about Azure service issues, planned maintenance, and health advisories affecting your specific resources.\n\n📌 Practical Example:\n// Set up Service Health alert via Bicep/Terraform\nresource serviceHealthAlert "Microsoft.Insights/activityLogAlerts@2020-10-01" = {\n  name: "azure-service-health-alert"\n  properties: {\n    scopes: [subscription().id]\n    condition: {\n      allOf: [\n        { field: "category", equals: "ServiceHealth" }\n        { field: "properties.incidentType", containsAny: ["Incident", "Maintenance"] }\n        { field: "properties.impactedServices[*].ServiceName", containsAny: [\n          "App Service", "Azure SQL Database", "Azure Service Bus"\n        ]}\n      ]\n    }\n    actions: {\n      actionGroups: [{ actionGroupId: actionGroup.id }]\n    }\n  }\n}\n\n// Action Group — notify via email + Teams webhook + PagerDuty\n// Use in runbooks: check Service Health API before assuming app bug\n// Azure Status page: status.azure.com',
          },
          {
            id: 'arch4',
            question: 'What is Azure AKS and how do you deploy a .NET app to it?',
            answer: 'Azure Kubernetes Service (AKS) is a managed Kubernetes service. Azure manages the control plane; you manage worker nodes.\n\n📌 Practical Example:\n# 1. Build and push image to ACR\ndocker build -t myregistry.azurecr.io/order-api:1.0 .\ndocker push myregistry.azurecr.io/order-api:1.0\n\n# 2. Kubernetes deployment manifest\napiVersion: apps/v1\nkind: Deployment\nmetadata: { name: order-api }\nspec:\n  replicas: 3\n  selector: { matchLabels: { app: order-api } }\n  template:\n    metadata: { labels: { app: order-api } }\n    spec:\n      containers:\n      - name: order-api\n        image: myregistry.azurecr.io/order-api:1.0\n        resources: { requests: { cpu: 100m, memory: 128Mi }, limits: { cpu: 500m, memory: 512Mi } }\n        readinessProbe: { httpGet: { path: /health/ready, port: 80 }, initialDelaySeconds: 10 }\n        livenessProbe: { httpGet: { path: /health/live, port: 80 }, initialDelaySeconds: 30 }\n\n# 3. Deploy\nkubectl apply -f deployment.yaml',
          },
        ],
      },
    ],
  },
  {
    id: 'cicd',
    label: 'CI/CD',
    icon: '🔄',
    color: '#28a745',
    subtopics: [
      {
        id: 'azure-devops',
        label: 'Azure DevOps Pipelines',
        questions: [
          {
            id: 'ado1',
            question: 'What is the difference between CI and CD? Describe a typical .NET pipeline.',
            answer: 'CI (Continuous Integration): Automatically build, test, and validate every commit.\nCD (Continuous Delivery): Automatically deploy to environments after CI passes. May have manual gate for production.\nContinuous Deployment: Production is also automated — no manual gates.\n\n📌 Practical Example (azure-pipelines.yml):\ntrigger:\n  branches: { include: [main] }\nstages:\n- stage: Build\n  jobs:\n  - job: BuildAndTest\n    steps:\n    - task: DotNetCoreCLI@2\n      inputs: { command: restore, projects: "**/*.csproj" }\n    - task: DotNetCoreCLI@2\n      inputs: { command: build, arguments: "--configuration Release" }\n    - task: DotNetCoreCLI@2\n      inputs: { command: test, arguments: "--collect:\\"Code Coverage\\"" }\n    - task: DotNetCoreCLI@2\n      inputs: { command: publish, publishWebProjects: true, arguments: "--output $(Build.ArtifactStagingDirectory)" }\n    - publish: $(Build.ArtifactStagingDirectory)\n      artifact: webapp',
          },
          {
            id: 'ado2',
            question: 'What is the difference between Classic and YAML pipelines in Azure DevOps?',
            answer: 'Classic: GUI-based, stored in Azure DevOps (not source control). Hard to review or replicate.\nYAML: Pipeline-as-code, stored in the repo alongside the app.\n\n📌 Practical Example (YAML advantages):\n# Stored in repo — reviewable in PR, rolled back with git revert\ntrigger:\n  paths: { include: [src/OrderService/**] }  # only trigger for this service\n\n# Branch-specific behavior\npr:\n  branches: { include: [main, release/*] }\n\n# Reuse via templates\nstages:\n- template: pipelines/templates/build-dotnet.yml\n  parameters: { projectPath: src/OrderService, dotnetVersion: 8.x }\n- template: pipelines/templates/deploy-appservice.yml\n  parameters: { environment: Production, appName: order-api-prod }\n\n// Microsoft recommends YAML for all new pipelines\n// Classic pipelines are not being actively developed',
          },
          {
            id: 'ado3',
            question: 'What are Azure DevOps pipeline templates and why are they important?',
            answer: 'Templates allow defining reusable YAML pipeline blocks shared across multiple pipelines — DRY applied to pipelines.\n\n📌 Practical Example:\n# pipelines/templates/build-dotnet.yml (shared template repo)\nparameters:\n  - name: projectPath\n    type: string\n  - name: dotnetVersion\n    type: string\n    default: 8.x\n\nsteps:\n- task: UseDotNet@2\n  inputs: { version: ${{ parameters.dotnetVersion }} }\n- script: dotnet restore ${{ parameters.projectPath }}\n- script: dotnet build ${{ parameters.projectPath }} -c Release\n- script: dotnet test ${{ parameters.projectPath }} --no-build\n- script: dotnet publish ${{ parameters.projectPath }} -c Release -o $(Build.ArtifactStagingDirectory)\n\n# In each microservice pipeline:\nsteps:\n- template: pipelines/templates/build-dotnet.yml@templates\n  parameters: { projectPath: src/OrderService }\n\n// Update once → all 10 microservice pipelines get the fix automatically',
          },
          {
            id: 'ado4',
            question: 'What is an Azure DevOps Environment and how does it help with deployments?',
            answer: 'An Environment represents a deployment target (Dev, Staging, Production) with governance features: deployment history, approvals, branch policies.\n\n📌 Practical Example:\n# In YAML pipeline — target an environment\nstages:\n- stage: DeployProd\n  jobs:\n  - deployment: DeployToProduction\n    environment:\n      name: Production           # must match environment name in DevOps\n      resourceType: VirtualMachine\n    strategy:\n      runOnce:\n        deploy:\n          steps:\n          - download: current\n            artifact: webapp\n          - task: AzureWebApp@1\n            inputs: { appName: my-app-prod, package: $(Pipeline.Workspace)/webapp/*.zip }\n\n// Production environment configured in DevOps portal:\n// - Required approvers: 2 senior engineers\n// - Branch filter: only "main" branch can deploy\n// - Business hours check: 9am-5pm Mon-Fri only\n// Deployment history: see who deployed what and when',
          },
          {
            id: 'ado5',
            question: 'What are service connections in Azure DevOps and what is Workload Identity Federation?',
            answer: 'Service connections store credentials for pipelines to connect to external services. Workload Identity Federation (OIDC) eliminates the need to store secrets.\n\n📌 Practical Example:\n# Traditional service connection — secret stored in DevOps (requires rotation)\n# clientSecret: "s3cr3t" → stored in DevOps, expires, needs rotation\n\n# Workload Identity Federation — no secret stored\n# Azure DevOps presents an OIDC token → Azure AD exchanges it for an access token\n# Pipeline never sees a secret\n\n# Using the connection in YAML\n- task: AzureCLI@2\n  inputs:\n    azureSubscription: MyAzureServiceConnection  # WIF-based, no secret\n    scriptType: bash\n    scriptLocation: inlineScript\n    inlineScript: |\n      az webapp deploy --name myapp --resource-group myRG --src-path $(Build.ArtifactStagingDirectory)/app.zip\n\n// Best practice: Create all new Azure service connections with Workload Identity Federation\n// No secret = no rotation, no leakage, no expiry surprise',
          },
          {
            id: 'ado7',
            question: 'What is a release gate in Azure DevOps and how does it enforce quality?',
            answer: 'Release gates automatically evaluate conditions before or after a deployment stage — pausing or failing the release if gates are not met.\n\n📌 Practical Example:\n// YAML pipeline with automated quality gate\n- stage: DeployProduction\n  jobs:\n  - deployment: Production\n    environment:\n      name: Production\n    strategy:\n      runOnce:\n        preDeploy:\n          steps:\n          # Gate 1: Ensure no critical bugs in the last 24 hours\n          - task: AzureMonitor@1\n            inputs:\n              connectedServiceName: MyAzureConnection\n              ResourceGroupName: myRG\n              alertRules: "critical-error-alert"\n              # Fails if any critical alerts fired in the last 24h\n          # Gate 2: Validate staging smoke tests pass\n          - script: curl -f https://myapp-staging.azurewebsites.net/health || exit 1\n        deploy:\n          steps:\n          - task: AzureWebApp@1\n            inputs: { appName: myapp-prod }\n        postRouteTraffic:\n          steps:\n          # Gate 3: Post-deployment health check\n          - script: |\n              for i in {1..5}; do\n                curl -f https://myapp.azurewebsites.net/health && exit 0\n                sleep 10\n              done; exit 1\n\n// Classic pipelines have built-in "Query Work Items" and "Invoke REST API" gates\n// YAML: implement gates as pre/postDeploy steps with exit codes',
          },
          {
            id: 'ado6',
            question: 'How do you implement variable groups and secure variable management in Azure DevOps?',
            answer: 'Variable groups store shared variables reused across pipelines. Link to Azure Key Vault for secure secret management.\n\n📌 Practical Example:\n# Variable group "production-vars" linked to Key Vault\n# Secrets: SqlConnectionString, ApiKey, RedisPassword\n# These are NOT stored in DevOps — they are fetched from Key Vault at runtime\n\n# Reference in YAML\nvariables:\n- group: production-vars     # secrets loaded from Key Vault\n- name: buildConfiguration\n  value: Release\n\nsteps:\n- script: echo "Building with $(buildConfiguration)"\n- task: AzureWebApp@1\n  inputs:\n    appName: my-app\n    appSettings: |\n      -ConnectionStrings__Default "$(SqlConnectionString)"\n      -ApiKey "$(ApiKey)"\n\n// Mark sensitive variables as "secret" in the UI — they are masked in logs\n// Never echo secret variables in scripts\n// Use $(VariableName) syntax — never hardcode',
          },
        ],
      },
      {
        id: 'docker-k8s',
        label: 'Docker & Kubernetes',
        questions: [
          {
            id: 'dk1',
            question: 'What is the difference between a Docker image and a Docker container?',
            answer: 'Image: Read-only, layered blueprint built from a Dockerfile. Each instruction creates an immutable layer.\nContainer: A running instance of an image with a writable layer. Ephemeral — data lost on stop unless using volumes.\n\n📌 Practical Example:\n# Build image\ndocker build -t order-api:1.0 --build-arg BUILD_ENV=production .\n\n# Run container\ndocker run -d \\\n  --name order-api \\\n  -p 8080:80 \\\n  -e ASPNETCORE_ENVIRONMENT=Production \\\n  -e ConnectionStrings__Default="Server=db;..." \\\n  --memory="512m" --cpus="0.5" \\\n  order-api:1.0\n\n# Inspect layers (understand what adds to image size)\ndocker history order-api:1.0\n\n# Multiple containers from same image\ndocker run -d -p 8081:80 order-api:1.0\ndocker run -d -p 8082:80 order-api:1.0\n# Both run independently — same image, different containers',
          },
          {
            id: 'dk2',
            question: 'What is a multi-stage Dockerfile and why is it important for .NET apps?',
            answer: 'Multi-stage builds use multiple FROM instructions — only the final stage becomes the image. The SDK is not included in the runtime image.\n\n📌 Practical Example:\n# Dockerfile\nFROM mcr.microsoft.com/dotnet/sdk:8.0 AS build\nWORKDIR /src\nCOPY ["src/OrderService/OrderService.csproj", "src/OrderService/"]\nRUN dotnet restore "src/OrderService/OrderService.csproj"\nCOPY . .\nWORKDIR "/src/src/OrderService"\nRUN dotnet publish -c Release -o /app/publish /p:UseAppHost=false\n\nFROM mcr.microsoft.com/dotnet/aspnet:8.0 AS final\n# Run as non-root user for security\nRUN adduser --disabled-password appuser\nUSER appuser\nWORKDIR /app\nCOPY --from=build /app/publish .\nEXPOSE 8080\nENV ASPNETCORE_URLS=http://+:8080\nENTRYPOINT ["dotnet", "OrderService.dll"]\n\n# Result: SDK stage ~800MB, final image ~200MB\n# .dockerignore: exclude bin/, obj/, .git/ to speed up COPY',
          },
          {
            id: 'dk3',
            question: 'What are Kubernetes Pods, Deployments, and Services?',
            answer: 'Pod: Smallest deployable unit. One or more containers sharing network + storage. Ephemeral.\nDeployment: Manages replica count and rolling updates. Reconciles desired vs actual state.\nService: Stable virtual IP + DNS name load-balancing to pods.\n\n📌 Practical Example:\n# deployment.yaml\napiVersion: apps/v1\nkind: Deployment\nmetadata: { name: order-api }\nspec:\n  replicas: 3\n  strategy: { type: RollingUpdate, rollingUpdate: { maxUnavailable: 1, maxSurge: 1 } }\n  selector: { matchLabels: { app: order-api } }\n  template:\n    metadata: { labels: { app: order-api } }\n    spec:\n      containers:\n      - name: api\n        image: myregistry.azurecr.io/order-api:1.2\n---\n# service.yaml\napiVersion: v1\nkind: Service\nmetadata: { name: order-api-svc }\nspec:\n  type: ClusterIP\n  selector: { app: order-api }  # routes to all matching pods\n  ports: [{ port: 80, targetPort: 8080 }]',
          },
          {
            id: 'dk4',
            question: 'What is the difference between liveness and readiness probes in Kubernetes?',
            answer: 'Readiness: Is the container ready to serve traffic? Fail → removed from Service load balancer.\nLiveness: Is the container still healthy? Fail → container is killed and restarted.\nStartup: Did the app start successfully? Disables liveness/readiness until startup completes.\n\n📌 Practical Example (.NET health checks):\n// Program.cs\nbuilder.Services.AddHealthChecks()\n  .AddSqlServer(connectionString, name: "database", tags: new[] { "ready" })\n  .AddRedis(redisConnectionString, name: "redis", tags: new[] { "ready" });\n\napp.MapHealthChecks("/health/ready", new HealthCheckOptions {\n  Predicate = check => check.Tags.Contains("ready")  // readiness includes DB check\n});\napp.MapHealthChecks("/health/live", new HealthCheckOptions {\n  Predicate = _ => false  // liveness = app is running (no external deps)\n});\n\n# Kubernetes probe config\nreadinessProbe: { httpGet: { path: /health/ready, port: 8080 }, initialDelaySeconds: 10, periodSeconds: 10 }\nlivenessProbe: { httpGet: { path: /health/live, port: 8080 }, initialDelaySeconds: 30, periodSeconds: 30 }\nstartupProbe: { httpGet: { path: /health/live, port: 8080 }, failureThreshold: 30, periodSeconds: 10 }',
          },
          {
            id: 'dk5',
            question: 'What is Helm and why is it used with Kubernetes?',
            answer: 'Helm is the package manager for Kubernetes — it templates, versions, and manages Kubernetes manifests as reusable charts.\n\n📌 Practical Example:\n# Chart structure\nmy-app/\n  Chart.yaml          # chart metadata\n  values.yaml         # default values\n  values-prod.yaml    # production overrides\n  templates/\n    deployment.yaml\n    service.yaml\n    ingress.yaml\n    hpa.yaml\n\n# templates/deployment.yaml (templated)\nimage: {{ .Values.image.repository }}:{{ .Values.image.tag }}\nreplicas: {{ .Values.replicaCount }}\n\n# Deploy to different environments\nhelm upgrade --install order-api ./my-app -f values.yaml\nhelm upgrade --install order-api ./my-app -f values.yaml -f values-prod.yaml\n\n# Rollback\nhelm rollback order-api 2  # roll back to revision 2\n\n# Atomic — auto rollback on failure\nhelm upgrade --install --atomic --timeout 5m order-api ./my-app',
          },
          {
            id: 'dk7',
            question: 'What is a Kubernetes ConfigMap and Secret, and how do you use them in .NET?',
            answer: 'ConfigMap: Stores non-sensitive configuration as key-value pairs mounted into pods as env vars or files.\nSecret: Stores sensitive data (base64-encoded, optionally encrypted at rest). Never commit Secret values to Git.\n\n📌 Practical Example:\n# configmap.yaml\napiVersion: v1\nkind: ConfigMap\nmetadata: { name: order-api-config }\ndata:\n  ASPNETCORE_ENVIRONMENT: "Production"\n  Logging__LogLevel__Default: "Information"\n  FeatureFlags__NewCheckout: "true"\n\n# secret.yaml (values are base64 encoded)\napiVersion: v1\nkind: Secret\nmetadata: { name: order-api-secrets }\ntype: Opaque\ndata:\n  ConnectionStrings__Default: <base64-encoded-connection-string>\n  # Better: use Azure Key Vault with CSI driver (avoids storing secrets in Git at all)\n\n# Reference in Deployment\nenvFrom:\n- configMapRef: { name: order-api-config }\n- secretRef: { name: order-api-secrets }\n\n# ASP.NET Core reads these as environment variables automatically\n# Logging__LogLevel__Default → equivalent to appsettings.json { "Logging": { "LogLevel": { "Default": "Information" } } }\n\n# Production best practice: Azure Key Vault + CSI Secrets Store driver\n# Secrets mounted as files, never stored in k8s Secrets at all',
          },
          {
            id: 'dk6',
            question: 'What is Kubernetes HPA (Horizontal Pod Autoscaler) and how does it work?',
            answer: 'HPA automatically scales pod replicas based on observed CPU/memory usage or custom metrics (KEDA for event-driven scaling).\n\n📌 Practical Example:\n# HPA based on CPU\napiVersion: autoscaling/v2\nkind: HorizontalPodAutoscaler\nmetadata: { name: order-api-hpa }\nspec:\n  scaleTargetRef: { apiVersion: apps/v1, kind: Deployment, name: order-api }\n  minReplicas: 2\n  maxReplicas: 20\n  metrics:\n  - type: Resource\n    resource: { name: cpu, target: { type: Utilization, averageUtilization: 70 } }\n  - type: Resource\n    resource: { name: memory, target: { type: Utilization, averageUtilization: 80 } }\n\n# KEDA — scale based on Service Bus queue depth (AKS + KEDA add-on)\napiVersion: keda.sh/v1alpha1\nkind: ScaledObject\nspec:\n  scaleTargetRef: { name: order-processor }\n  minReplicaCount: 0   # scale to zero when idle\n  maxReplicaCount: 30\n  triggers:\n  - type: azure-servicebus\n    metadata: { queueName: orders, messageCount: "10" }  # 1 replica per 10 messages',
          },
        ],
      },
      {
        id: 'best-practices',
        label: 'DevOps Best Practices',
        questions: [
          {
            id: 'bp1',
            question: 'What is GitOps and how does it differ from traditional CI/CD?',
            answer: 'GitOps: Git is the single source of truth for deployment state. A GitOps agent (ArgoCD/Flux) pulls desired state from Git and applies it to the cluster.\n\n📌 Practical Example:\n# Traditional CI/CD (push model)\n# Pipeline: build → push image → kubectl apply (needs cluster credentials in pipeline)\n\n# GitOps (pull model)\n# Step 1: CI pipeline builds image, updates image tag in Git repo\n- name: Update image tag\n  run: |\n    sed -i "s|image: myapp:.*|image: myapp:${GITHUB_SHA::8}|" k8s/deployment.yaml\n    git commit -am "ci: update image to ${GITHUB_SHA::8}"\n    git push\n\n# Step 2: ArgoCD watches repo, detects diff, applies automatically\n# argocd-app.yaml\napiVersion: argoproj.io/v1alpha1\nkind: Application\nspec:\n  source: { repoURL: "https://github.com/myorg/myapp", path: k8s, targetRevision: main }\n  destination: { server: "https://kubernetes.default.svc", namespace: production }\n  syncPolicy: { automated: { prune: true, selfHeal: true } }\n\n// Drift detection: if someone manually changes the cluster, ArgoCD reverts it to match Git',
          },
          {
            id: 'bp2',
            question: 'What is DevSecOps and the "shift left" security approach?',
            answer: '"Shift left" means moving security testing into the developer\'s PR and CI pipeline — finding issues when they are cheap to fix.\n\n📌 Practical Example (full security pipeline for .NET):\n# azure-pipelines.yml security stage\n- stage: SecurityScans\n  jobs:\n  - job: SAST\n    steps:\n    # Static code analysis\n    - task: SonarCloudAnalyze@1  # SAST — code vulnerabilities\n    # Dependency vulnerability scan\n    - script: dotnet tool run dotnet-outdated --output-format json | snyk test --file=-  # SCA\n    # Secret scanning\n    - script: gitleaks detect --source . --exit-code 1  # fail if secrets in code\n    # Container image scanning\n    - script: trivy image myregistry.azurecr.io/order-api:$(Build.BuildId) --exit-code 1 --severity HIGH,CRITICAL\n    # IaC scanning\n    - script: checkov -d ./infrastructure --framework bicep\n\n// Gate: pipeline fails if any HIGH/CRITICAL vulnerability found\n// Developers see the report in the PR — fix before merge',
          },
          {
            id: 'bp3',
            question: 'What is blue-green deployment and how does it differ from canary deployment?',
            answer: 'Blue-Green: Two identical environments. Cut 100% traffic at once. Instant rollback by cutting back.\nCanary: Gradually shift traffic percentage. Monitor metrics at each step.\n\n📌 Practical Example:\n// Blue-Green with App Service slots\n// Deploy to staging slot → run smoke tests → swap\naz webapp deployment slot swap --name myapp --slot staging --target-slot production\n// Rollback: swap back\naz webapp deployment slot swap --name myapp --slot production --target-slot staging\n\n// Canary with Azure Front Door\n{\n  "routes": [{\n    "originGroups": [\n      { "name": "v1-stable", "weight": 95 },\n      { "name": "v2-canary", "weight": 5 }\n    ]\n  }]\n}\n// Monitor error rates in App Insights for v2-canary\n// If healthy → increase to 20%, 50%, 100%\n// If degraded → set weight to 0\n\n// Azure: slots (blue-green), Front Door weights (canary), AKS + NGINX ingress canary annotations',
          },
          {
            id: 'bp4',
            question: 'What is Infrastructure as Code (IaC) and what are the main Azure tools?',
            answer: 'IaC: Define and provision infrastructure through code — version controlled, repeatable, auditable, prevents configuration drift.\n\n📌 Practical Example (Bicep — recommended for Azure):\n// main.bicep\nparam location string = resourceGroup().location\nparam appName string\n\nresource appServicePlan "Microsoft.Web/serverfarms@2023-01-01" = {\n  name: "${appName}-plan"\n  location: location\n  sku: { name: "P1v3", tier: "PremiumV3" }\n  kind: "linux"\n  properties: { reserved: true }\n}\n\nresource webApp "Microsoft.Web/sites@2023-01-01" = {\n  name: appName\n  location: location\n  properties: {\n    serverFarmId: appServicePlan.id\n    siteConfig: { linuxFxVersion: "DOTNETCORE|8.0" }\n  }\n  identity: { type: "SystemAssigned" }  // enable Managed Identity\n}\n\noutput principalId string = webApp.identity.principalId\n\n# Deploy\naz deployment group create --template-file main.bicep --parameters appName=order-api',
          },
          {
            id: 'bp5',
            question: 'What are the DORA metrics and why do they matter?',
            answer: 'DORA (DevOps Research and Assessment) defines four metrics predicting software delivery performance:\n\n1. Deployment Frequency: How often you deploy to production. Elite: multiple times/day.\n2. Lead Time for Changes: Commit to production time. Elite: < 1 hour.\n3. Change Failure Rate: % of deployments causing incidents. Elite: 0–15%.\n4. Mean Time to Restore (MTTR): Recovery time from failures. Elite: < 1 hour.\n\n📌 Practical Example (measuring in Azure DevOps):\n// Deployment Frequency: count pipeline runs targeting Production environment per week\naz devops deploy show --query "[?environment.name==\'Production\'].finishTime" | group-by week\n\n// Lead Time: time from PR merge to production deployment\n// Available in Azure DevOps Analytics → Deployment Frequency report\n\n// MTTR: measure time from incident alert to recovery\n// Track in Azure Monitor: alert fired at T1, health check green again at T2\n\n// High performers score well on ALL four simultaneously\n// Frequent deploys force automation that also improves stability — not a tradeoff',
          },
          {
            id: 'bp6',
            question: 'What is the 12-Factor App methodology and how does it apply to Azure deployments?',
            answer: 'The 12-Factor App is a methodology for building scalable, maintainable cloud-native apps.\n\n📌 Key factors with Azure examples:\n1. Codebase: One repo, many deploys (Dev/Staging/Prod from same code, different config)\n2. Dependencies: Explicit — NuGet/package.json, never rely on system packages\n3. Config: Stored in environment (Azure App Settings, Key Vault — never in code)\n4. Backing services: Treat as attached resources (swap DB by changing connection string)\n5. Build/Release/Run: Separated — build artifact once, deploy to many environments\n6. Processes: Stateless — session in Redis, files in Blob Storage (not local disk)\n7. Port binding: Self-contained — ASP.NET Core ships its own Kestrel\n8. Concurrency: Scale out horizontally (App Service scale rules, AKS HPA)\n9. Disposability: Fast startup/shutdown — handle SIGTERM gracefully\n10. Dev/Prod parity: Keep environments similar (same Docker image, same services)\n11. Logs: Treat as streams — write to stdout, aggregate in Azure Monitor\n12. Admin processes: Run as one-off tasks — dotnet-ef migrations via pipeline job',
          },
          {
            id: 'bp8',
            question: 'What is a rollback strategy and how do you implement one in Azure DevOps?',
            answer: 'A rollback strategy defines how to revert a bad deployment quickly and safely. Speed is critical — every minute of degraded production costs users.\n\n📌 Practical Example:\n// Strategy 1: App Service slot swap rollback (fastest — seconds)\naz webapp deployment slot swap --name myapp --slot production --target-slot staging\n// This works because staging still has the previous version after a forward swap\n\n// Strategy 2: Kubernetes rollout undo\nkubectl rollout undo deployment/order-api\n// Or to a specific revision:\nkubectl rollout undo deployment/order-api --to-revision=3\nkubectl rollout status deployment/order-api\n\n// Strategy 3: Azure DevOps — re-run previous successful pipeline run\n// In YAML: add a rollback stage triggered on failure\n- stage: Rollback\n  condition: failed()  # only runs if Deploy stage failed\n  jobs:\n  - deployment: RollbackProd\n    environment: Production\n    steps:\n    - task: AzureWebApp@1\n      inputs:\n        appName: order-api\n        package: $(previousStableArtifactPath)  # stored artifact from last good build\n\n// Database rollback: run Down() migration\n// dotnet ef database update PreviousMigrationName\n// Keep Down() implementations — never skip them',
          },
          {
            id: 'bp9',
            question: 'What is SLI, SLO, and SLA? How do you implement them for Azure services?',
            answer: 'SLI (Service Level Indicator): Measurable metric — e.g., request success rate, latency p99.\nSLO (Service Level Objective): Target for an SLI — e.g., 99.9% requests succeed within 300ms.\nSLA (Service Level Agreement): Commercial commitment with penalties — e.g., Microsoft guarantees 99.95% for App Service.\n\n📌 Practical Example:\n// Define SLIs as Azure Monitor metrics\n// SLI 1: Availability = (successful requests / total requests) × 100\n// SLI 2: Latency = p99 response time\n// SLI 3: Error rate = 5xx responses / total responses\n\n// Alert when SLO budget is burning too fast (Azure Monitor alert rule)\n{\n  "criteria": {\n    "metricName": "Http5xx",\n    "operator": "GreaterThan",\n    "threshold": 1,   // 1 error/min → alert\n    "timeAggregation": "Count",\n    "windowSize": "PT5M"\n  },\n  "severity": 1,\n  "actionGroups": ["on-call-team"]\n}\n\n// Error budget = 1 - SLO = 0.1% downtime per month = 43.2 minutes\n// When error budget exhausted → freeze new features, focus on reliability\n// Track in Azure Workbook or custom dashboard',
          },
          {
            id: 'bp7',
            question: 'How do you implement zero-downtime deployments in Azure?',
            answer: 'Zero-downtime deployment ensures users experience no interruptions during a release.\n\n📌 Practical Example strategies:\n// 1. App Service Deployment Slots (simplest)\naz webapp deployment slot swap --name myapp --slot staging --target-slot production\n// Swap is atomic — DNS TTL is not involved (internal routing change)\n\n// 2. Kubernetes Rolling Update\nkubectl rollout status deployment/order-api --timeout=5m\n// If unhealthy: kubectl rollout undo deployment/order-api\n\n// 3. Graceful shutdown in ASP.NET Core (handle SIGTERM)\nbuilder.Services.Configure<HostOptions>(opts => opts.ShutdownTimeout = TimeSpan.FromSeconds(30));\n\n// Implement IHostedService for graceful drain\npublic async Task StopAsync(CancellationToken cancellationToken) {\n  _logger.LogInformation("Draining in-flight requests...");\n  await Task.Delay(TimeSpan.FromSeconds(10), cancellationToken); // let LB route away\n  // then stop processing new work\n}\n\n// 4. Database backward compatibility\n// Deploy DB migration that adds column as nullable (non-breaking)\n// Deploy new app version that writes the column\n// Deploy migration that makes it required (after all old app versions retired)',
          },
        ],
      },
      {
        id: 'testing',
        label: 'Testing & Quality',
        questions: [
          {
            id: 'test1',
            question: 'What is the difference between unit tests, integration tests, and end-to-end tests?',
            answer: 'Unit tests: Test a single unit (method/class) in isolation with mocked dependencies. Fast, numerous.\nIntegration tests: Test multiple components together (controller + service + real DB). Slower, fewer.\nEnd-to-end (E2E) tests: Test the full system via the UI/API as a user would. Slowest, fewest.\n\n📌 Practical Example:\n// Unit test — mock the repository\npublic class OrderServiceTests {\n  [Fact] public async Task PlaceOrder_WhenOutOfStock_ThrowsException() {\n    var mockRepo = new Mock<IInventoryRepository>();\n    mockRepo.Setup(r => r.GetStockAsync(1)).ReturnsAsync(0);\n    var svc = new OrderService(mockRepo.Object);\n    await Assert.ThrowsAsync<OutOfStockException>(() => svc.PlaceOrderAsync(1, qty: 1));\n  }\n}\n\n// Integration test — real DB via TestContainers\npublic class OrderApiTests(WebApplicationFactory<Program> factory) : IClassFixture<WebApplicationFactory<Program>> {\n  [Fact] public async Task GET_Products_Returns200() {\n    var client = factory.CreateClient();\n    var resp = await client.GetAsync("/api/products");\n    Assert.Equal(HttpStatusCode.OK, resp.StatusCode);\n  }\n}',
          },
          {
            id: 'test2',
            question: 'What is WebApplicationFactory and how do you use it for integration testing?',
            answer: 'WebApplicationFactory<TProgram> creates an in-memory test server running the real ASP.NET Core pipeline — no network required.\n\n📌 Practical Example:\npublic class CustomWebAppFactory : WebApplicationFactory<Program> {\n  protected override void ConfigureWebHost(IWebHostBuilder builder) {\n    builder.ConfigureTestServices(services => {\n      // Replace real DB with in-memory or TestContainers SQL\n      services.RemoveAll<DbContextOptions<AppDbContext>>();\n      services.AddDbContext<AppDbContext>(opts =>\n        opts.UseSqlite("Data Source=:memory:"));\n      // Replace external HTTP clients with mocks\n      services.AddSingleton<IPaymentGateway>(new MockPaymentGateway());\n    });\n  }\n}\n\npublic class ProductsApiTests(CustomWebAppFactory factory) : IClassFixture<CustomWebAppFactory> {\n  [Fact] public async Task CreateProduct_ReturnsCreated() {\n    var client = factory.CreateClient();\n    var resp = await client.PostAsJsonAsync("/api/products",\n      new { Name = "Laptop", Price = 999.99 });\n    Assert.Equal(HttpStatusCode.Created, resp.StatusCode);\n    var product = await resp.Content.ReadFromJsonAsync<ProductDto>();\n    Assert.NotNull(product?.Id);\n  }\n}',
          },
          {
            id: 'test3',
            question: 'What is Test-Driven Development (TDD) and what are its benefits?',
            answer: 'TDD: Write the failing test first → write minimum code to pass → refactor. Red → Green → Refactor cycle.\n\n📌 Practical Example:\n// Step 1: Write failing test (RED)\n[Fact] public void CalculateDiscount_OrderOver100_Applies10PercentDiscount() {\n  var svc = new PricingService();\n  var order = new Order { Total = 150m };\n  var discounted = svc.CalculateDiscount(order);\n  Assert.Equal(135m, discounted); // 150 - 10% = 135\n}\n// Test fails — CalculateDiscount doesn\'t exist yet\n\n// Step 2: Write minimum code to pass (GREEN)\npublic decimal CalculateDiscount(Order order) =>\n  order.Total >= 100 ? order.Total * 0.9m : order.Total;\n\n// Step 3: Add more test cases and refactor (REFACTOR)\n[Theory]\n[InlineData(50, 50)]    // no discount\n[InlineData(100, 90)]   // exactly 100 → 10% off\n[InlineData(200, 180)]  // 200 → 10% off\npublic void CalculateDiscount_ReturnsCorrectAmount(decimal input, decimal expected) {\n  Assert.Equal(expected, new PricingService().CalculateDiscount(new Order { Total = input }));\n}',
          },
          {
            id: 'test7',
            question: 'What is mutation testing and how does it differ from code coverage?',
            answer: 'Code coverage tells you which lines were executed. Mutation testing tells you whether your tests actually catch bugs.\n\nMutation testing introduces small code changes (mutants) — e.g., changes > to >=, removes a return statement — and checks if your tests fail. If they don\'t fail, the tests are weak.\n\n📌 Practical Example (Stryker.NET):\n// Install Stryker\ndotnet tool install -g dotnet-stryker\ndotnet stryker  // runs in your test project directory\n\n// Stryker introduces mutations like:\n// Original: if (order.Total > 100) ApplyDiscount(order);\n// Mutant 1: if (order.Total >= 100) ApplyDiscount(order);  // boundary change\n// Mutant 2: if (order.Total < 100) ApplyDiscount(order);   // operator flip\n// Mutant 3: if (true) ApplyDiscount(order);               // condition removed\n\n// If your tests still pass with a mutant → "survived" mutant → test gap found\n// Mutation score = killed / (killed + survived)\n\n// Example result:\n// Mutation score: 78% (156/200 mutants killed)\n// Survived mutants in PricingService.cs — add boundary tests!\n\n// Use Stryker dashboard integration to track mutation score over time\n// Target: 70%+ mutation score for critical business logic',
          },
          {
            id: 'test5',
            question: 'What are mocks, stubs, and fakes? What is the difference?',
            answer: 'Stub: Returns hardcoded responses. Does not verify calls. Used to control behavior.\nMock: Verifies interactions — checks that specific methods were called with specific arguments.\nFake: A working implementation used in tests only (e.g., in-memory repository).\n\n📌 Practical Example (Moq library):\n// Stub — control return value\nvar mockRepo = new Mock<IOrderRepository>();\nmockRepo.Setup(r => r.GetAsync(1)).ReturnsAsync(new Order { Id = 1, Total = 99 });\n\n// Mock — verify interaction\nvar mockNotifier = new Mock<INotificationService>();\nvar svc = new OrderService(mockRepo.Object, mockNotifier.Object);\nawait svc.PlaceOrderAsync(new Order { Id = 1 });\n// Verify the notification was sent exactly once\nmockNotifier.Verify(n => n.SendOrderConfirmationAsync(It.Is<Order>(o => o.Id == 1)), Times.Once);\n\n// Fake — in-memory repository\npublic class FakeOrderRepository : IOrderRepository {\n  private readonly List<Order> _orders = new();\n  public Task<Order?> GetAsync(int id) => Task.FromResult(_orders.FirstOrDefault(o => o.Id == id));\n  public Task AddAsync(Order o) { _orders.Add(o); return Task.CompletedTask; }\n}\n// Use fakes for complex scenarios; mocks for verifying side effects',
          },
          {
            id: 'test6',
            question: 'What is TestContainers and why is it better than mocking for database tests?',
            answer: 'TestContainers spins up real Docker containers (SQL Server, Redis, RabbitMQ) during tests — real database behavior, no mock surprises.\n\n📌 Practical Example:\n// Install: Testcontainers.MsSql\npublic class DatabaseTests : IAsyncLifetime {\n  private readonly MsSqlContainer _sqlContainer = new MsSqlBuilder()\n    .WithImage("mcr.microsoft.com/mssql/server:2022-latest")\n    .Build();\n\n  public async Task InitializeAsync() {\n    await _sqlContainer.StartAsync();\n    // Apply migrations to the real SQL Server container\n    var ctx = CreateDbContext(_sqlContainer.GetConnectionString());\n    await ctx.Database.MigrateAsync();\n  }\n\n  [Fact] public async Task SaveOrder_ThenRetrieve_ReturnsCorrectData() {\n    var ctx = CreateDbContext(_sqlContainer.GetConnectionString());\n    var order = new Order { CustomerId = "C001", Total = 150m };\n    ctx.Orders.Add(order);\n    await ctx.SaveChangesAsync();\n\n    var retrieved = await ctx.Orders.FindAsync(order.Id);\n    Assert.Equal(150m, retrieved!.Total);\n  }\n\n  public async Task DisposeAsync() => await _sqlContainer.DisposeAsync();\n}\n// Why better: catches EF migration issues, SQL Server-specific behavior, index problems',
          },
          {
            id: 'test4',
            question: 'What is code coverage and what should your coverage targets be?',
            answer: 'Code coverage measures the percentage of code lines/branches executed by tests. High coverage ≠ high quality — tests must assert meaningful behavior.\n\n📌 Practical Example:\n// Run coverage in pipeline\n- task: DotNetCoreCLI@2\n  inputs:\n    command: test\n    arguments: >\n      --collect:"XPlat Code Coverage"\n      --results-directory $(Build.ArtifactStagingDirectory)/coverage\n      -- DataCollectionRunSettings.DataCollectors.DataCollector.Configuration.Format=cobertura\n\n// Publish report\n- task: PublishCodeCoverageResults@2\n  inputs:\n    summaryFileLocation: $(Build.ArtifactStagingDirectory)/coverage/**/coverage.cobertura.xml\n\n// Fail pipeline if coverage drops below threshold\n- script: |\n    coverage=$(cat coverage-summary.json | jq \'.summary.lineCoverage\')\n    if (( $(echo "$coverage < 80" | bc -l) )); then\n      echo "Coverage ${coverage}% below threshold 80%"\n      exit 1\n    fi\n\nRecommended targets:\n• Domain/business logic: 90%+\n• Application services: 80%+\n• Infrastructure/repository: 60%+ (integration tests cover this)\n• Don\'t chase 100% — it leads to testing implementation details',
          },
        ],
      },
    ],
  },
  {
    id: 'angular',
    label: 'Angular',
    icon: '🅰️',
    color: '#dd0031',
    subtopics: [
      {
        id: 'angular-core',
        label: 'Core Concepts',
        questions: [
          {
            id: 'ng1',
            question: 'What is Angular and how does it differ from AngularJS?',
            answer: 'Angular (2+) is a TypeScript-based, component-driven SPA framework by Google. AngularJS (1.x) was JavaScript-based with two-way data binding via $scope.\n\nKey differences:\n• Angular uses TypeScript; AngularJS uses JavaScript\n• Angular uses components; AngularJS uses controllers + $scope\n• Angular has a hierarchical DI system; AngularJS had a flat injector\n• Angular uses RxJS observables; AngularJS used promises/watchers\n• Angular compiles templates at build time (Ivy); AngularJS interpreted at runtime\n\n📌 Scenario: Your team has an AngularJS 1.x app that is slow and hard to maintain. You migrate to Angular 17 using the ngUpgrade hybrid approach — running both frameworks side by side, migrating component by component, until AngularJS is fully removed.\n\n// Angular component replacing an AngularJS controller\n@Component({\n  selector: "app-product-list",\n  template: `<div *ngFor="let p of products">{{ p.name }}</div>`\n})\nexport class ProductListComponent {\n  products = this.productService.getAll();\n  constructor(private productService: ProductService) {}\n}',
          },
          {
            id: 'ng2',
            question: 'What is a Component in Angular and what makes up its metadata?',
            answer: 'A Component is the fundamental building block of Angular UI — a TypeScript class decorated with @Component that controls a view (template).\n\nKey metadata properties:\n• selector: CSS selector to use in templates\n• template / templateUrl: inline HTML or path to HTML file\n• styles / styleUrls: component-scoped CSS\n• changeDetection: Default or OnPush strategy\n• standalone: true (Angular 14+) — no NgModule needed\n\n📌 Scenario: You are building a reusable ProductCard component used across 5 different pages.\n\n@Component({\n  selector: "app-product-card",\n  standalone: true,\n  imports: [CommonModule, RouterLink, CurrencyPipe],\n  templateUrl: "./product-card.component.html",\n  styleUrl: "./product-card.component.scss",\n  changeDetection: ChangeDetectionStrategy.OnPush\n})\nexport class ProductCardComponent {\n  @Input({ required: true }) product!: Product;\n  @Output() addToCart = new EventEmitter<Product>();\n\n  onAdd() {\n    this.addToCart.emit(this.product);\n  }\n}',
          },
          {
            id: 'ng3',
            question: 'What is the difference between @Input() and @Output() in Angular?',
            answer: '@Input(): Pass data FROM parent TO child component (property binding).\n@Output(): Emit events FROM child TO parent (event binding) via EventEmitter.\n\n📌 Scenario: You have a CartItem child component inside a CartPage parent. The parent passes the item in, and the child emits when the user removes it.\n\n// child: cart-item.component.ts\n@Component({ selector: "app-cart-item", standalone: true, ... })\nexport class CartItemComponent {\n  @Input({ required: true }) item!: CartItem;\n  @Input() currency = "USD";\n  @Output() removed = new EventEmitter<string>(); // emits item ID\n\n  remove() { this.removed.emit(this.item.id); }\n}\n\n// parent: cart-page.component.html\n<app-cart-item\n  *ngFor="let item of cartItems"\n  [item]="item"\n  [currency]="userCurrency"\n  (removed)="onItemRemoved($event)">\n</app-cart-item>\n\n// parent: cart-page.component.ts\nonItemRemoved(id: string) {\n  this.cartService.remove(id);\n}',
          },
          {
            id: 'ng4',
            question: 'What is Angular Change Detection and what is the OnPush strategy?',
            answer: 'Change Detection (CD) is Angular\'s mechanism to keep the view in sync with the component state. By default, Angular checks every component in the tree on every event.\n\nDefault: Check all components on every event, async pipe resolution, or manual markForCheck().\nOnPush: Only check when:\n• An @Input reference changes\n• An event originates from this component or a child\n• async pipe emits a new value\n• markForCheck() is called manually\n\n📌 Scenario: A product list renders 200 rows. With Default CD, every keypress on a search box causes 200 re-checks. Switching to OnPush reduces this to only the changed rows.\n\n@Component({\n  changeDetection: ChangeDetectionStrategy.OnPush\n})\nexport class ProductRowComponent {\n  @Input() product!: Product; // only re-renders when product reference changes\n}\n\n// Parent passes new objects when state changes:\nthis.products = this.products.map(p =>\n  p.id === updatedId ? { ...p, price: newPrice } : p\n); // new array reference → OnPush components re-check\n\n// Performance result: 60% fewer CD cycles in a large list',
          },
          {
            id: 'ng5',
            question: 'What are Angular Directives? Difference between structural and attribute directives?',
            answer: 'Directives extend HTML behavior. Three types:\n1. Component: Directive with a template (the most common)\n2. Structural: Change DOM structure (*ngIf, *ngFor, *ngSwitch)\n3. Attribute: Change element appearance/behavior ([ngClass], [ngStyle])\n\n📌 Scenario: You need a custom directive that highlights a row red when a product stock is low.\n\n// Attribute directive\n@Directive({\n  selector: "[appLowStock]",\n  standalone: true\n})\nexport class LowStockDirective {\n  @Input("appLowStock") threshold = 10;\n  private el = inject(ElementRef);\n\n  @Input() set stock(value: number) {\n    this.el.nativeElement.style.backgroundColor =\n      value <= this.threshold ? "#3d1a1a" : "transparent";\n  }\n}\n\n// Structural directive (custom *appIf with else)\n// Usage in template:\n<tr [appLowStock]="5" [stock]="product.stock">\n  {{ product.name }} - {{ product.stock }} left\n</tr>\n\n// Built-in structural\n<div *ngIf="isAdmin; else noAccess">Admin Panel</div>\n<ng-template #noAccess><p>Access denied</p></ng-template>',
          },
          {
            id: 'ng6',
            question: 'What is Angular Dependency Injection? How does the injector hierarchy work?',
            answer: 'Angular\'s DI system provides instances of services to components and other services. The injector hierarchy mirrors the component tree.\n\nProvideIn options:\n• root: Singleton for the entire app (most common)\n• any: New instance per lazy-loaded module\n• platform: Shared across multiple Angular apps\n• component-level: New instance per component\n\n📌 Scenario: You have a CartService that must be a singleton (one cart across all pages), but a FormHelperService that should be fresh per component.\n\n// Singleton — provided at root\n@Injectable({ providedIn: "root" })\nexport class CartService {\n  private items = signal<CartItem[]>([]);\n  add(item: CartItem) { this.items.update(i => [...i, item]); }\n  total = computed(() => this.items().reduce((s, i) => s + i.price, 0));\n}\n\n// Component-scoped — fresh instance per component\n@Component({\n  providers: [FormHelperService]  // new instance for this component subtree\n})\nexport class CheckoutFormComponent {\n  constructor(private helper: FormHelperService) {}\n}\n\n// Inject function (Angular 14+, preferred over constructor)\nconst cartService = inject(CartService);',
          },
          {
            id: 'ng7',
            question: 'What is the difference between NgModule and Standalone Components?',
            answer: 'NgModule (traditional): A container that declares components, imports other modules, and exports components. Required before Angular 14.\n\nStandalone (Angular 14+): Components, directives, and pipes declare their own imports directly — no NgModule needed. Simpler, more tree-shakeable, and the recommended modern approach.\n\n📌 Scenario: You start a new Angular 17 project. You use standalone components throughout — no app.module.ts needed.\n\n// OLD: NgModule approach\n@NgModule({\n  declarations: [ProductListComponent, ProductCardComponent],\n  imports: [CommonModule, RouterModule, HttpClientModule],\n  exports: [ProductListComponent]\n})\nexport class ProductsModule {}\n\n// NEW: Standalone approach (Angular 14+)\n@Component({\n  standalone: true,\n  selector: "app-product-list",\n  imports: [ProductCardComponent, AsyncPipe, NgFor],  // direct imports\n  template: `<app-product-card *ngFor="let p of products$ | async" [product]="p"/>`\n})\nexport class ProductListComponent {\n  products$ = inject(ProductService).getAll();\n}\n\n// main.ts — no AppModule\nbootstrapApplication(AppComponent, {\n  providers: [provideRouter(routes), provideHttpClient()]\n});',
          },
          {
            id: 'ng8',
            question: 'What are Angular Signals and how do they change reactivity?',
            answer: 'Signals (Angular 16+) are reactive primitives — fine-grained, synchronous state management that eliminates the need for Zone.js change detection.\n\n• signal(): writable reactive value\n• computed(): derived value, recalculates only when dependencies change\n• effect(): side effect that re-runs when signals it reads change\n\n📌 Scenario: A product detail page updates price and discounted price — computed() ensures the discount always reflects the latest price without manual subscriptions.\n\nimport { signal, computed, effect } from "@angular/core";\n\n@Component({ ... })\nexport class ProductDetailComponent {\n  price = signal(99.99);\n  discountPercent = signal(10);\n\n  // Auto-recalculates when price or discountPercent changes\n  discountedPrice = computed(() =>\n    this.price() * (1 - this.discountPercent() / 100)\n  );\n\n  constructor() {\n    // Side effect — logs whenever discountedPrice changes\n    effect(() => console.log("New price:", this.discountedPrice()));\n  }\n\n  applyFlashSale() {\n    this.discountPercent.set(30);  // triggers recomputation\n  }\n\n  updatePrice(p: number) {\n    this.price.update(current => current + p);\n  }\n}',
          },
        ],
      },
      {
        id: 'angular-routing',
        label: 'Routing & Forms',
        questions: [
          {
            id: 'ngr1',
            question: 'How does Angular Router work? What is lazy loading?',
            answer: 'Angular Router maps URL paths to components. The router outlet (<router-outlet>) is where matched components are rendered.\n\nLazy loading: Load feature module/component JavaScript only when the route is first visited — reduces initial bundle size.\n\n📌 Scenario: Your e-commerce app has Admin and Shop sections. Admin is only visited by 5% of users — lazy load it to keep the main bundle small.\n\n// app.routes.ts\nexport const routes: Routes = [\n  { path: "", component: HomeComponent },\n  { path: "products", component: ProductListComponent },\n  // Lazy loaded — JS only downloaded when user visits /admin\n  {\n    path: "admin",\n    canActivate: [AuthGuard],\n    loadChildren: () => import("./admin/admin.routes").then(m => m.ADMIN_ROUTES)\n  },\n  // Lazy loaded standalone component\n  {\n    path: "checkout",\n    loadComponent: () => import("./checkout/checkout.component").then(m => m.CheckoutComponent)\n  },\n  { path: "**", component: NotFoundComponent }\n];\n\n// Result: main bundle ~200KB, admin bundle ~80KB loaded on demand',
          },
          {
            id: 'ngr2',
            question: 'What are Route Guards in Angular and when do you use each?',
            answer: 'Route guards control navigation — run before or after route activation.\n\n• canActivate: Can the user enter this route? (auth check)\n• canActivateChild: Same but for child routes\n• canDeactivate: Can the user leave? (unsaved changes warning)\n• canMatch: Should this route even match? (feature flags, role-based routing)\n• resolve: Pre-fetch data before component activates\n\n📌 Scenario: You protect /dashboard with an auth guard, warn before leaving an unsaved form, and pre-load order data before showing the order detail page.\n\n// Functional guard (Angular 15+ preferred over class-based)\nexport const authGuard: CanActivateFn = (route, state) => {\n  const auth = inject(AuthService);\n  const router = inject(Router);\n  if (auth.isLoggedIn()) return true;\n  return router.createUrlTree(["/login"], { queryParams: { returnUrl: state.url } });\n};\n\n// canDeactivate — prevent leaving unsaved form\nexport const unsavedChangesGuard: CanDeactivateFn<HasUnsavedChanges> = (component) =>\n  component.hasUnsavedChanges()\n    ? confirm("You have unsaved changes. Leave anyway?")\n    : true;\n\n// Resolve guard — fetch data before route renders\nexport const orderResolver: ResolveFn<Order> = (route) =>\n  inject(OrderService).getById(route.paramMap.get("id")!);',
          },
          {
            id: 'ngr3',
            question: 'What is the difference between Template-driven and Reactive Forms?',
            answer: 'Template-driven: Form logic lives in the HTML template via ngModel. Simple forms, minimal TypeScript.\nReactive: Form logic lives in TypeScript (FormGroup/FormControl). Complex forms, full programmatic control, easier testing.\n\n📌 Scenario: A simple newsletter signup → template-driven. A multi-step checkout with dynamic fields and cross-field validation → reactive.\n\n// Reactive form\n@Component({ ... })\nexport class CheckoutFormComponent {\n  form = new FormGroup({\n    email: new FormControl("", [Validators.required, Validators.email]),\n    address: new FormGroup({\n      street: new FormControl("", Validators.required),\n      city: new FormControl("", Validators.required),\n      postcode: new FormControl("", [Validators.required, Validators.pattern(/^\\d{5}$/)])\n    }),\n    agreeToTerms: new FormControl(false, Validators.requiredTrue)\n  });\n\n  // Dynamic form array — user can add multiple phone numbers\n  phones = new FormArray([new FormControl("")]);\n\n  addPhone() { this.phones.push(new FormControl("")); }\n\n  submit() {\n    if (this.form.invalid) return;\n    this.orderService.checkout(this.form.getRawValue());\n  }\n}\n\n// Template\n<input [formControl]="form.controls.email">\n<div *ngIf="form.controls.email.errors?.["email"]">Invalid email</div>',
          },
          {
            id: 'ngr4',
            question: 'What is the Angular HTTP Client and how do you handle errors and interceptors?',
            answer: 'HttpClient is Angular\'s built-in HTTP service. Interceptors add cross-cutting concerns (auth headers, logging, error handling) without modifying each request.\n\n📌 Scenario: Every API call must include a JWT Bearer token. Failed 401s must redirect to login. All errors should be logged to Application Insights.\n\n// Auth interceptor (functional, Angular 15+)\nexport const authInterceptor: HttpInterceptorFn = (req, next) => {\n  const auth = inject(AuthService);\n  const router = inject(Router);\n\n  const authReq = auth.token\n    ? req.clone({ setHeaders: { Authorization: `Bearer ${auth.token}` } })\n    : req;\n\n  return next(authReq).pipe(\n    catchError((err: HttpErrorResponse) => {\n      if (err.status === 401) {\n        auth.logout();\n        router.navigate(["/login"]);\n      }\n      if (err.status >= 500) {\n        inject(TelemetryService).trackException(err);\n      }\n      return throwError(() => err);\n    })\n  );\n};\n\n// Registration\nprovideHttpClient(withInterceptors([authInterceptor, retryInterceptor]))\n\n// Service with typed response\ngetProducts(): Observable<Product[]> {\n  return this.http.get<Product[]>("/api/products");\n}',
          },
          {
            id: 'ngr5',
            question: 'What is RxJS and what are the most commonly used operators in Angular?',
            answer: 'RxJS provides Observables — lazy, cancellable streams of data over time. Angular uses them for HTTP, events, routing, and reactive forms.\n\nMost used operators:\n• map: Transform each value\n• filter: Skip values not matching a condition\n• switchMap: Cancel previous inner observable (search autocomplete)\n• mergeMap: Run all inner observables concurrently\n• exhaustMap: Ignore new values while inner observable is running (form submit)\n• debounceTime: Wait N ms after last emission (search input)\n• takeUntilDestroyed: Auto-unsubscribe on component destroy\n• catchError: Handle errors without killing the stream\n\n📌 Scenario: Live product search — debounce input, cancel in-flight requests when user types again, handle errors gracefully.\n\nsearchControl = new FormControl("");\n\nresults$ = this.searchControl.valueChanges.pipe(\n  debounceTime(300),           // wait 300ms after last keystroke\n  distinctUntilChanged(),       // ignore if same value\n  filter(q => q!.length >= 2),  // min 2 chars\n  switchMap(q =>                // cancel previous HTTP request\n    this.productService.search(q!).pipe(\n      catchError(() => of([]))  // empty on error — stream stays alive\n    )\n  ),\n  takeUntilDestroyed()          // auto-unsubscribe when component destroyed\n);',
          },
        ],
      },
      {
        id: 'angular-advanced',
        label: 'Advanced Angular',
        questions: [
          {
            id: 'nga1',
            question: 'What is Angular State Management? When would you use NgRx vs Signals vs Services?',
            answer: 'Three common approaches to state management in Angular:\n\n1. Services + Signals: Singleton service holds signal state. Simplest, great for small-medium apps.\n2. Component Store (NgRx): Per-feature store for complex component-level state.\n3. NgRx Store: Global Redux-style store with Actions, Reducers, Selectors, Effects. Best for large teams with complex shared state.\n\n📌 Scenario decision tree:\n• 1-5 devs, simple state → Services + Signals\n• Medium app with some complex features → Component Store\n• Large enterprise app, multiple teams, complex async flows → NgRx Store\n\n// Services + Signals (recommended for most apps)\n@Injectable({ providedIn: "root" })\nexport class CartStore {\n  private _items = signal<CartItem[]>([]);\n  readonly items = this._items.asReadonly();\n  readonly count = computed(() => this._items().length);\n  readonly total = computed(() => this._items().reduce((s, i) => s + i.total, 0));\n\n  add(item: CartItem) { this._items.update(items => [...items, item]); }\n  remove(id: string) { this._items.update(items => items.filter(i => i.id !== id)); }\n  clear() { this._items.set([]); }\n}',
          },
          {
            id: 'nga2',
            question: 'What is Angular SSR (Server-Side Rendering) and when should you use it?',
            answer: 'Angular Universal / SSR renders Angular components on the server and sends HTML to the browser — improving FCP, SEO, and time-to-interactive.\n\nAngular 17+: SSR is built-in via @angular/ssr with hydration support.\n\n📌 Scenario: You build an e-commerce site. Product pages must be indexed by Google. Without SSR, Googlebot sees an empty page. With SSR, it sees fully rendered product HTML.\n\n// Add SSR to existing project\nng add @angular/ssr\n\n// app.config.ts — SSR config\nexport const appConfig: ApplicationConfig = {\n  providers: [\n    provideRouter(routes, withViewTransitions()),\n    provideClientHydration(),  // reuse server-rendered DOM, no flicker\n    provideHttpClient(withFetch())  // use fetch API (works in Node.js)\n  ]\n};\n\n// Guard browser-only code\nimport { isPlatformBrowser } from "@angular/common";\n\nexport class AnalyticsService {\n  private platformId = inject(PLATFORM_ID);\n\n  track(event: string) {\n    if (isPlatformBrowser(this.platformId)) {\n      window.gtag("event", event);  // only runs in browser, not during SSR\n    }\n  }\n}',
          },
          {
            id: 'nga3',
            question: 'What is Angular performance optimization? Key techniques?',
            answer: 'Key Angular performance techniques:\n1. OnPush change detection — avoid unnecessary CD cycles\n2. trackBy in *ngFor — prevent DOM re-creation on list updates\n3. Lazy loading — reduce initial bundle\n4. Virtual scrolling — render only visible rows (CDK)\n5. Pure pipes — cached calculations\n6. Avoid function calls in templates — use properties or async pipe\n7. Standalone components + tree shaking\n\n📌 Scenario: A data grid renders 10,000 rows. Without optimization: app freezes. With CDK virtual scroll: only ~20 rows are in the DOM at any time — instant scroll.\n\n// trackBy — prevents full DOM re-render when items reorder\n<tr *ngFor="let order of orders; trackBy: trackById">\ntrackById = (i: number, order: Order) => order.id;\n\n// CDK Virtual Scroll — 10,000 rows with smooth scrolling\n<cdk-virtual-scroll-viewport itemSize="48" style="height:600px">\n  <div *cdkVirtualFor="let item of hugeList; trackBy: trackById">\n    {{ item.name }}\n  </div>\n</cdk-virtual-scroll-viewport>\n\n// Pure pipe — calculation cached until input changes\n@Pipe({ name: "discount", pure: true, standalone: true })\nexport class DiscountPipe implements PipeTransform {\n  transform(price: number, pct: number): number {\n    return price * (1 - pct / 100);\n  }\n}\n// {{ product.price | discount:10 }} — calculated once, not every CD cycle',
          },
          {
            id: 'nga4',
            question: 'What is the Angular lifecycle? Describe each hook.',
            answer: 'Angular lifecycle hooks let you tap into key moments of a component\'s life.\n\n📌 Scenario: You load product details on init, start a real-time price poll, and cancel it on destroy to prevent memory leaks.\n\n@Component({ ... })\nexport class ProductDetailComponent implements OnInit, OnChanges, OnDestroy {\n  @Input() productId!: string;\n  product?: Product;\n  private subscription?: Subscription;\n\n  ngOnChanges(changes: SimpleChanges) {\n    // Called before ngOnInit and whenever @Input changes\n    if (changes["productId"] && !changes["productId"].isFirstChange()) {\n      this.loadProduct(); // reload when parent changes the ID\n    }\n  }\n\n  ngOnInit() {\n    // Called once after first ngOnChanges — perfect for initial data load\n    this.loadProduct();\n    // Start polling every 30s for live price updates\n    this.subscription = interval(30_000)\n      .pipe(switchMap(() => this.productService.getPrice(this.productId)))\n      .subscribe(price => this.product!.price = price);\n  }\n\n  ngAfterViewInit() { /* DOM is ready — interact with @ViewChild here */ }\n  ngAfterContentInit() { /* ng-content is projected — interact with @ContentChild here */ }\n\n  ngOnDestroy() {\n    // Always unsubscribe to prevent memory leaks\n    this.subscription?.unsubscribe();\n  }\n\n  private loadProduct() {\n    this.productService.getById(this.productId).subscribe(p => this.product = p);\n  }\n}',
          },
          {
            id: 'nga5',
            question: 'What is Angular Pipe? Difference between pure and impure pipes?',
            answer: 'Pipes transform values in templates. Angular checks if it should re-run a pipe:\n• Pure pipe: Re-runs only when the INPUT REFERENCE changes. Cached otherwise. Performant.\n• Impure pipe: Re-runs on EVERY change detection cycle. Use carefully — can hurt performance.\n\n📌 Scenario: You need to filter a product list in the template. A pure pipe won\'t update when items are pushed to the same array — you must replace the array reference. An impure pipe would update but kills performance.\n\n// Pure pipe — fast, cached\n@Pipe({ name: "inStock", pure: true, standalone: true })\nexport class InStockPipe implements PipeTransform {\n  transform(products: Product[]): Product[] {\n    return products.filter(p => p.stock > 0);\n  }\n}\n\n// This WON\'T trigger pure pipe re-run (mutating same array)\nthis.products.push(newProduct); // bad\n// This WILL trigger it (new array reference)\nthis.products = [...this.products, newProduct]; // good\n\n// Impure pipe — runs every CD cycle (use AsyncPipe as the main real-world impure pipe)\n@Pipe({ name: "timeAgo", pure: false })\nexport class TimeAgoPipe implements PipeTransform {\n  transform(date: Date): string { return formatDistance(date, new Date()); }\n}\n\n// Built-in pipes: DatePipe, CurrencyPipe, DecimalPipe, AsyncPipe, JsonPipe, KeyValuePipe',
          },
          {
            id: 'nga6',
            question: 'How do you handle authentication and authorization in Angular?',
            answer: 'Authentication flow:\n1. User logs in → backend returns JWT\n2. Store JWT (memory preferred; localStorage only if necessary)\n3. HTTP Interceptor attaches JWT to every outgoing request\n4. Auth guard protects routes\n5. Handle 401 responses in interceptor → redirect to login\n\n📌 Scenario: OAuth2 login with Azure Entra ID in an Angular app using MSAL.\n\n// Install: @azure/msal-angular\n// app.config.ts\nexport const appConfig: ApplicationConfig = {\n  providers: [\n    provideRouter(routes),\n    provideHttpClient(withInterceptors([msalInterceptor])),\n    provideAnimations(),\n    ...MsalModule.ɵprov,\n    { provide: MSAL_INSTANCE, useFactory: MSALInstanceFactory },\n    { provide: MSAL_GUARD_CONFIG, useFactory: MSALGuardConfigFactory },\n    { provide: MSAL_INTERCEPTOR_CONFIG, useFactory: MSALInterceptorConfigFactory },\n    MsalService, MsalGuard, MsalBroadcastService\n  ]\n};\n\n// Protect route\n{ path: "dashboard", component: DashboardComponent, canActivate: [MsalGuard] }\n\n// Check roles in template\n<button *ngIf="authService.hasRole("Admin")">Delete</button>\n\n// Check roles in component\nconst roles = this.msalService.instance.getActiveAccount()?.idTokenClaims?.roles;\nconst isAdmin = roles?.includes("Admin") ?? false;',
          },
          {
            id: 'nga7',
            question: 'What is Angular CDK and what problems does it solve?',
            answer: 'Angular CDK (Component Dev Kit) provides behavior primitives — not styled components. Accessibility, overlays, drag-drop, virtual scroll, focus management.\n\nKey CDK modules:\n• Overlay: Positioning for menus, dropdowns, tooltips\n• DragDrop: Drag-and-drop lists with sorting\n• VirtualScroll: Render only visible items in large lists\n• A11y (Accessibility): Focus trap, live announcer, keyboard navigation\n• Portal: Render content in a different DOM location\n\n📌 Scenario: You build a kanban board where tasks can be dragged between columns — using CDK DragDrop.\n\n@Component({\n  imports: [DragDropModule],\n  template: `\n    <div cdkDropListGroup>\n      <div *ngFor="let col of columns"\n           cdkDropList\n           [cdkDropListData]="col.tasks"\n           (cdkDropListDropped)="onDrop($event)">\n        <div *ngFor="let task of col.tasks" cdkDrag>\n          {{ task.title }}\n        </div>\n      </div>\n    </div>`\n})\nexport class KanbanComponent {\n  columns = [\n    { id: "todo", tasks: [...] },\n    { id: "in-progress", tasks: [...] },\n    { id: "done", tasks: [...] }\n  ];\n\n  onDrop(event: CdkDragDrop<Task[]>) {\n    transferArrayItem(event.previousContainer.data, event.container.data,\n      event.previousIndex, event.currentIndex);\n    this.taskService.move(event.item.data, event.container.id);\n  }\n}',
          },
        ],
      },
    ],
  },
  {
    id: 'hr',
    label: 'HR & Behavioral',
    icon: '🤝',
    color: '#e67e22',
    subtopics: [
      {
        id: 'hr-behavioral',
        label: 'Behavioral Questions',
        questions: [
          {
            id: 'hr1',
            question: 'Tell me about yourself.',
            answer: 'This is your 90-second elevator pitch — not a CV recitation. Structure: Past → Present → Future.\n\n📌 Scenario-Based Answer Framework:\nPast: "I started as a [role], where I built [relevant skill]..."\nPresent: "Currently at [company], I [most relevant achievement to this job]..."\nFuture: "I\'m looking to [what this role offers that aligns with your goal]..."\n\n✅ Strong Example:\n"I\'m a .NET developer with 5 years of experience building cloud-native applications. I started at [Company A] building REST APIs in ASP.NET Core, and over 3 years I moved into architecting Azure-based microservices — reducing deployment time by 70% through CI/CD pipelines. Currently at [Company B] I lead a team of 4 building a claims processing platform that handles 1M transactions/day. I\'m looking to join [Target Company] because you\'re scaling your Azure platform and I want to take on a senior architect role where I can drive that kind of technical growth."\n\n❌ Avoid: "I\'m a hard worker who loves to learn..." (too generic)\n\nKey tips:\n• Keep it under 2 minutes\n• Tailor to the job description\n• End with why THIS company/role',
          },
          {
            id: 'hr2',
            question: 'Describe a time you handled a conflict with a teammate. (STAR method)',
            answer: 'Use the STAR method: Situation → Task → Action → Result.\n\n📌 Scenario Example:\nSituation: "During a sprint, a senior colleague insisted on using stored procedures for all database access, while I believed EF Core queries would be more maintainable and testable for our team."\n\nTask: "We had to agree on an approach within 2 days — the sprint depended on it, and disagreement was slowing everyone down."\n\nAction: "Rather than debating in Slack, I requested a 30-minute whiteboard session. I prepared a benchmark: the same query written both ways with performance data and a maintainability comparison. I acknowledged his experience with stored procs in legacy systems. We agreed on a hybrid: EF Core for new CRUD operations, stored procs for existing complex reports. I offered to document the decision in an ADR so the team had clarity."\n\nResult: "We shipped on time. Six months later, our unit test coverage on data access was at 85% (it had been 20%). My colleague later said the EF Core approach made onboarding two new junior devs much easier."\n\nKey behaviors demonstrated: Collaboration, data-driven decision making, compromise, documentation, empathy.',
          },
          {
            id: 'hr3',
            question: 'Tell me about a time you failed. What did you learn?',
            answer: 'Interviewers want to see self-awareness and growth mindset — not perfection.\n\n📌 Scenario Example:\nSituation: "I was leading the migration of our monolith to microservices. I estimated 3 months. It took 8."\n\nWhat went wrong: "I underestimated the complexity of distributed data consistency. I had designed the services without anticipating the volume of cross-service transactions that would need sagas. I also didn\'t involve our DBA early enough — we hit database schema coupling issues in month 3 that required a full redesign."\n\nWhat I did: "I called a retrospective with the team, owned the estimate miss with the stakeholders, and reset expectations with a revised plan. I brought the DBA in from week 1 of the new plan and added spike tasks before any major design decision."\n\nWhat I learned:\n• Always spike unknowns before estimating\n• Cross-functional experts (DBA, security) belong in design phase, not after\n• Break large migrations into independently releasable slices (strangler fig)\n• Prefer under-promising and over-delivering\n\nResult: "The migration completed successfully. The new approach is now our standard for all new projects and I ran an internal talk about distributed system pitfalls."',
          },
          {
            id: 'hr4',
            question: 'How do you handle tight deadlines and pressure?',
            answer: 'Interviewers want to see prioritization skill, communication clarity, and that you don\'t just "work harder" — you work smarter.\n\n📌 Scenario Example:\n"In Q4 last year, our product owner asked us to ship a new payment integration in 2 weeks for a Black Friday launch. What I did:\n\n1. Scoped ruthlessly: Gathered the team, mapped all requirements, and negotiated MVP scope with the PO. We identified that 3 of 8 features could wait until January without affecting the Black Friday use case. Got written sign-off on the scope.\n\n2. Unblocked the team: I identified that waiting for a vendor sandbox was blocking our integration tests. I built a mock server in one afternoon so the team could continue.\n\n3. Communicated proactively: Daily async updates to stakeholders — not just status but risks and decisions needed. When we discovered a PCI compliance gap on day 8, I surfaced it immediately with options, not just the problem.\n\n4. Protected the team: I explicitly told the team we were NOT doing all-nighters — quality suffers and bugs in payment code are dangerous. We stayed focused and shipped on day 13.\n\nResult: Payment integration launched on time, processed £200K on launch day with zero incidents."\n\nKey message: Pressure reveals your process. Show you have one.',
          },
          {
            id: 'hr5',
            question: 'Where do you see yourself in 5 years?',
            answer: 'Show ambition that aligns with the company\'s growth, without sounding like you want the interviewer\'s job immediately.\n\n📌 Scenario-Based Answer:\n"In 5 years I see myself in a Senior Architect or Principal Engineer role — owning the technical direction of a product area rather than just delivering features.\n\nAt [Current Company] I\'ve been growing from senior developer into technical lead — making architectural decisions, mentoring two junior developers, and running sprint planning. The next step for me is broader influence: shaping the platform strategy and helping a team of 10+ build well.\n\nWhat draws me to [Target Company] specifically is that your engineering blog shows you\'re solving exactly the kind of distributed systems problems I want to go deep on — specifically around event-driven architecture at scale. I want to be someone who has solved those problems hands-on in production, so that in 5 years I can drive those decisions with conviction.\n\nI\'m also committed to giving back — I\'ve started speaking at local .NET meetups and plan to contribute more to the community, whether through open source or mentoring."\n\nKey tips:\n• Mention growth IN the company, not away from it\n• Connect your 5-year vision to this specific role\n• Show you\'ve thought about this — vagueness here signals low self-awareness',
          },
          {
            id: 'hr6',
            question: 'Why do you want to leave your current job?',
            answer: 'Never badmouth your current employer. Frame the answer as moving TOWARD something, not running FROM something.\n\n📌 Strong vs Weak Answers:\n\n❌ Weak: "My manager micromanages me and I hate the politics."\n❌ Also weak: "I want more money." (Even if true, say it last and paired with growth)\n\n✅ Strong: "I\'ve had a great run at [Company] — I built the CI/CD platform from scratch and grew from mid to senior in 3 years. But I\'ve reached a point where the scope of impact is constrained by the company\'s size. There\'s one way to progress and I\'d have to wait 3–4 years for the seat to open.\n\nWhat I\'m looking for is an environment where I can take on bigger technical challenges sooner — specifically around Azure architecture and leading a team. When I saw [Target Company\'s] role, your scale and the greenfield migration project caught my attention. This is the kind of challenge I\'m ready for now."\n\n📌 If being made redundant:\n"The company went through a restructure after [acquisition/market conditions]. My role was eliminated — it was a company-level decision. I\'ve used the time to get my AZ-204 certification and contribute to an open-source EF Core library. I\'m now actively looking for the right next step."',
          },
          {
            id: 'hr7',
            question: 'Describe a time you had to learn something quickly.',
            answer: 'Shows adaptability and learning agility — critical for fast-moving tech environments.\n\n📌 Scenario Example:\n"When I joined [Company], the team was 6 weeks away from launching a Kubernetes-based microservices platform. I had strong Docker knowledge but had never deployed to AKS in production.\n\nWhat I did:\n1. Identified the knowledge gaps immediately: I listed every AKS concept in the project — Helm, KEDA, pod autoscaling, RBAC, network policies.\n2. Timebox learning: I spent the first 3 days doing hands-on labs (KodeKloud AKS path) rather than reading docs — you retain far more by doing.\n3. Found an internal expert: I asked the DevOps lead for 2 × 30-min pairing sessions, which saved me a week of trial and error.\n4. Built a sandbox: I provisioned a personal AKS cluster to experiment without risk.\n\nBy week 2, I had deployed our first microservice to AKS with proper liveness/readiness probes and KEDA autoscaling on Service Bus queue depth.\n\nResult: I took ownership of the AKS deployment pipeline, and after 3 months I wrote our internal AKS runbook. I became the go-to person for Kubernetes questions in the team."\n\nKey message: Show a repeatable LEARNING SYSTEM, not just willpower.',
          },
          {
            id: 'hr8',
            question: 'How do you prioritize when you have multiple urgent tasks?',
            answer: 'Shows time management, judgment, and stakeholder communication — not just "I make a to-do list."\n\n📌 Scenario-Based Framework:\n\n"I use a 3-step approach:\n\n1. Clarify what \'urgent\' actually means for each task:\n   I quickly assess: What breaks if this waits 1 hour? 1 day? Who is blocked? I\'ve learned that most "urgent" requests aren\'t equally urgent — one might block a client demo in 2 hours while another is urgent to the requester but has no external impact.\n\n2. Communicate and negotiate:\n   I inform all stakeholders of the conflict — never silently drop the ball. \'I\'m handling a production incident right now. I can get to your request in 3 hours or I can hand it to [colleague] now — which works better for you?\'\n\n3. Eliminate, not just schedule:\n   I ask \'Is this still needed?\' — often by the time I\'m free, 30% of urgent requests have resolved themselves.\n\n📌 Real example: On a Monday I had a P1 production bug, a stakeholder demo prep, and a sprint planning meeting all clashing. I fixed the production bug first (real user impact), delegated demo prep to my junior with a 15-min brief, and rescheduled planning by 2 hours with the team\'s agreement. All three delivered. I also wrote a postmortem on the production bug to prevent recurrence.\n\nKey message: Judgment > busyness. Show you make principled trade-offs."',
          },
        ],
      },
      {
        id: 'hr-technical-soft',
        label: 'Situational & Leadership',
        questions: [
          {
            id: 'hrl1',
            question: 'How do you approach code reviews? What do you look for?',
            answer: 'Good code review answers show both technical depth and emotional intelligence — reviews are about the code, not the person.\n\n📌 Scenario-Based Answer:\n"I treat code review as a conversation, not a judgement. My approach:\n\nWhat I look for:\n• Correctness: Does it do what the ticket says? Edge cases handled? Tests cover the right scenarios?\n• Maintainability: Will a new developer understand this in 6 months? Are names clear? Is it over-engineered?\n• Security: Any SQL injection risk? Secrets in code? Unvalidated user input?\n• Performance: Any N+1 queries? Unnecessary allocations in hot paths?\n• Consistency: Does it follow our patterns (e.g., Result pattern for errors, repository pattern)?\n\nHow I give feedback:\n• Prefix comments: [blocker] must fix | [suggestion] consider this | [nit] minor style thing | [question] I\'m trying to understand this\n• Suggest, don\'t dictate: \'Have you considered using a compiled query here? It would reduce allocation on this hot path.\' Not \'This is wrong.\'\n• Always explain why — linked to a doc, benchmark, or incident\n• Approve with comments when it\'s good enough to ship, not perfect\n\nScenario: A junior dev submitted a PR with N+1 queries. Instead of rejecting it, I left a detailed explanation with a Benchmark.NET result showing the difference, paired with them for 30 minutes. They now catch N+1 queries in their own PRs."',
          },
          {
            id: 'hrl2',
            question: 'How do you mentor junior developers?',
            answer: 'Interviewers want to see that you invest in the team — not just deliver features individually.\n\n📌 Scenario-Based Answer:\n"I\'ve mentored 3 junior developers formally and helped many more informally. My approach:\n\n1. Understand where they are and where they want to go:\n   In our first 1:1 I ask: What excites you technically? What feels hardest right now? Where do you want to be in 1 year? This shapes everything.\n\n2. Teach principles, not just answers:\n   When they ask \'How do I fix this bug?\', I\'ll ask \'What have you tried? What does the stack trace tell you?\' I want them to develop debugging instincts, not dependency on me.\n\n3. Give them stretch tasks with a safety net:\n   I assigned a junior the API design for a new feature. She made mistakes in the schema, but that was fine — we reviewed together before it went to production. The learning from ownership is worth more than a perfect first attempt.\n\n4. Code review as teaching:\n   I never just reject — I always explain the why. I link to the relevant doc, add a code sample, or pair for 15 minutes.\n\n📌 Outcome: The developer I mentored for 8 months went from needing guidance on basic LINQ queries to independently delivering a microservice and mentoring the next intern. That outcome is more satisfying to me than shipping a feature alone."',
          },
          {
            id: 'hrl3',
            question: 'How do you handle a situation where you disagree with your manager\'s technical decision?',
            answer: 'Shows maturity, communication skills, and ability to advocate for your position respectfully.\n\n📌 Scenario Example:\n"My manager decided we should store all user session data in SQL Server for simplicity. I believed Redis was the right tool — sessions are ephemeral, high-frequency, and SQL would create unnecessary load.\n\nWhat I did:\n1. I prepared a written comparison — not to win an argument, but to give my manager complete information to make the decision. I included: performance benchmarks, cost comparison, operational complexity, and what \'success\' looks like in 12 months.\n\n2. I requested 30 minutes to walk through it together — not a Slack message where context gets lost.\n\n3. I acknowledged his constraint: he was worried about the team\'s learning curve with Redis. I proposed: use Redis for sessions only (low risk, well-documented), keep everything else in SQL.\n\n4. I was prepared to commit fully if he still chose SQL — the relationship and team cohesion matter more than being right.\n\nResult: He agreed to the Redis approach for sessions. Six months later, session performance was 10× better with no SQL impact. He brought me in earlier on the next architectural decision.\n\nKey principle: Disagree and commit. Once a decision is made, execute it fully — don\'t passive-aggressively let it fail to prove your point."',
          },
          {
            id: 'hrl4',
            question: 'Describe your approach to estimating tasks.',
            answer: 'Shows planning maturity — estimates are not commitments, but communication tools.\n\n📌 Scenario-Based Answer:\n"I\'ve learned that estimation is really about identifying unknowns, not predicting the future.\n\nMy approach:\n1. Break down the task: I refuse to estimate anything larger than 1-2 days without decomposing it first. Every large task has hidden subtasks.\n\n2. Identify spikes: If there\'s a technology or integration I haven\'t used before, I add a time-boxed spike (typically 0.5-1 day) to validate assumptions before estimating the implementation.\n\n3. Three-point estimation for unknowns: Best case / Realistic / Worst case. I communicate the range, not just the best case.\n\n4. Add buffer for integration and review: I always add 20% for code review cycles, bug fixing discovered in review, and deployment.\n\n5. Track actuals vs estimates: I keep a personal log. After 6 months, I found I was consistently underestimating backend integration work by 40%. I now calibrate those estimates upward.\n\n📌 Scenario: I was asked to estimate a payment gateway integration. Instead of giving a number in the meeting, I spent 2 hours reading the API docs and building a proof-of-concept. I came back with: \'3 days best case, 6 days realistic, 10 days if their sandbox has issues (which is common).\' It took 7 days — my realistic estimate held.\n\nKey message: Honest ranges beat confident wrong numbers every time."',
          },
          {
            id: 'hrl5',
            question: 'What is your greatest strength? How has it helped your team?',
            answer: 'Pick one real strength, evidence it with a specific story, and connect it to team impact — not just personal success.\n\n📌 Strong Answer (example — adaptable to your own):\n"My greatest strength is breaking down complex technical problems into clear, communicable decisions.\n\nIn practice, this means when the team hits a blocker — a performance issue, an architecture decision, a cross-team dependency — I\'m the person who can synthesize the information, frame the options, and run a decision-making session that gives everyone clarity without drama.\n\n📌 Specific example: We were 2 weeks from launch when we discovered our SQL schema couldn\'t support the reporting requirements the business had added. The team was panicking — senior devs were arguing different approaches in Slack.\n\nI called a 1-hour structured session: wrote the problem statement on the whiteboard, listed 3 options with their trade-offs and effort, and facilitated a vote using RICE scoring (Reach, Impact, Confidence, Effort). In one hour we had consensus and a plan.\n\nWe shipped on time with a materialised view approach that took 2 days instead of the 2-week schema rewrite option.\n\nTeam impact: After that session, the team asked me to run our architecture decision process. I introduced ADR templates and a fortnightly tech decision meeting. Decision quality improved and we stopped relitigating old decisions.\n\nTip: Don\'t say \'hard work\' or \'attention to detail\' — everyone says that. Pick something concrete and rare."',
          },
          {
            id: 'hrl6',
            question: 'What questions do you have for us? (End-of-interview questions)',
            answer: 'The questions you ask reveal more about you than the answers you gave. Always have 4-5 prepared; you\'ll typically ask 2-3.\n\n📌 Great Questions by Category:\n\n🔧 Technical & Architecture:\n• "What does your deployment pipeline look like today and what is the biggest pain point you\'re trying to solve?"\n• "What is the biggest technical debt challenge the team is facing right now?"\n• "How do you make and document architectural decisions?" (listening for ADRs, RFCs)\n• "How has the tech stack evolved in the last 2 years — what drove those changes?"\n\n👥 Team & Culture:\n• "What does the onboarding experience look like for the first 90 days?"\n• "Can you describe how a typical sprint runs and how work gets prioritised?"\n• "What does success look like for this role at 6 months?"\n• "How does the engineering team influence the product roadmap?"\n\n🚀 Growth:\n• "What learning and development opportunities does the company support?" (conferences, certs, books)\n• "Where do you see this role evolving in the next 12-18 months?"\n\n❌ Avoid:\n• "What is the salary?" (save for offer stage)\n• "How many holiday days?" (premature at first interview)\n• "I think I covered everything" — always have questions; it signals disengagement.',
          },
          {
            id: 'hrl7',
            question: 'How do you stay current with technology?',
            answer: 'Shows intellectual curiosity and that you\'ll bring new ideas to the team — not just maintain legacy.\n\n📌 Scenario-Based Answer:\n"I use a layered approach to avoid both \'always chasing shiny things\' and \'falling behind\':\n\n1. Curated feeds (daily, 15 min):\n   • .NET Blog, Azure Updates, Angular blog for official changes\n   • Morning Brew Tech, TLDR Newsletter for broader trends\n   • GitHub trending for ecosystem pulse\n\n2. Deep dives (weekly, 1-2 hours):\n   • I pick one topic per month and go deep — recently it was .NET Aspire and before that Angular Signals. I build a working demo, not just read about it.\n\n3. Community:\n   • Local .NET user group monthly\n   • I follow specific engineers on Twitter/X (people whose judgment I trust, not just popular accounts)\n   • Occasionally contribute to GitHub issues/PRs — reading others\' code accelerates learning\n\n4. Apply, don\'t just learn:\n   I maintain a personal side project (open-source .NET tool on GitHub) where I try new patterns before using them at work. This gives me conviction when recommending something to my team.\n\n📌 Recent example: I read the Angular 17 release notes, built a standalone SSR demo over a weekend, and ran a 30-minute team lunch-and-learn on the new features. Two features we adopted the next sprint.\n\nKey message: Learning is structured, not random — and it always connects to something useful."',
          },
          {
            id: 'hrl8',
            question: 'Describe a time you improved a process or introduced a change that made the team more effective.',
            answer: 'Shows initiative, leadership, and that you improve the system, not just work within it.\n\n📌 Scenario Example:\n"When I joined the team, deployments to production took 45 minutes and required a senior developer to manually SSH into servers and run scripts. We had about 3 deployments a week and each one caused anxiety.\n\nProblem I identified: No CI/CD, no automated tests in deployment, no rollback procedure.\n\nWhat I did:\n1. Proposed the change with data: I logged every deployment over 4 weeks — average 45 mins, 2 rollbacks per month, 1 production incident per quarter caused by manual error.\n\n2. Built a proof of concept first: I built an Azure DevOps YAML pipeline for one microservice in my own time, showed it to my manager. It deployed in 8 minutes with zero manual steps.\n\n3. Got buy-in incrementally: I didn\'t propose \'let\'s automate everything.\' I proposed: \'Let me migrate service A this sprint as a pilot.\' Low risk, visible outcome.\n\n4. Documented and trained: I wrote the pipeline template and ran a 1-hour team session. Made it easy for others to replicate.\n\nResult:\n• Deployment time: 45 min → 8 min (82% reduction)\n• Manual deployment errors: eliminated\n• Deployment frequency: 3/week → 8/week (team felt safe to deploy smaller changes more often)\n• I templated the pipeline and it became the standard for all 12 services\n\nKey message: Change management is as important as the technical solution — build it, prove it, document it, then scale it."',
          },
        ],
      },
      {
        id: 'hr-salary',
        label: 'Salary & Offers',
        questions: [
          {
            id: 'hrs1',
            question: 'What are your salary expectations?',
            answer: 'Research-backed, confident, and flexible. Never the first to give a number if you can avoid it.\n\n📌 Strategy:\n1. Defer if possible: "I\'d love to understand the full scope and compensation package before giving a number. What is the budgeted range for this role?"\n\n2. If pushed, give a researched range: "Based on my research for senior .NET developers in [city] with Azure expertise and 5 years of experience, I\'m targeting £65,000-£75,000 base. I\'m open to discussing how the full package — bonus, pension, and remote flexibility — works."\n\n3. Never say "I\'m flexible" as your only answer — it signals you don\'t know your value.\n\n📌 How to research your number:\n• LinkedIn Salary (filter by title, location, experience)\n• Glassdoor, Levels.fyi (for tech roles)\n• ITJobsWatch (UK) — percentile salary data by technology\n• Ask peers in communities (local meetups, Discord servers)\n• Recruiter intel — ask every recruiter you speak to what the market rate is\n\n📌 Negotiation scenario:\n"They offer £62K. You want £70K."\n→ "Thank you — I\'m very excited about the role. Based on my research and the specific Azure architecture responsibilities, I was expecting something closer to £70K. Is there flexibility in the range?"\n→ If they say no: "Could we revisit after a 3-month review?" or "Could we structure it with a signing bonus or an earlier review?"\n→ Always negotiate — 80% of offers have some flexibility.',
          },
          {
            id: 'hrs2',
            question: 'How do you evaluate a job offer beyond salary?',
            answer: 'Demonstrates strategic thinking and self-awareness about what drives your long-term career.\n\n📌 Total Compensation Framework:\nBase salary is just the start. Evaluate these factors:\n\n💰 Financial:\n• Base salary\n• Bonus structure (guaranteed vs performance vs discretionary)\n• Pension/401k employer contribution\n• Stock / ESOP / RSUs\n• Signing bonus (one-time, may have clawback clause — read carefully)\n• Annual salary review cadence\n\n🚀 Career Growth:\n• Learning budget (courses, conferences, certifications)\n• Promotion timeline and clarity (how does progression work?)\n• Mentorship and coaching available\n• Access to senior/expert engineers to learn from\n\n🏠 Quality of Life:\n• Remote/hybrid flexibility (days in office, core hours)\n• On-call obligations and compensation\n• Holiday allowance\n• Parental leave policy\n• Health / dental / wellbeing benefits\n\n🏢 Company Stability:\n• Funding runway (startup) or revenue stability (established)\n• Team size and growth trajectory\n• Engineering culture signals (blog, open-source, tech talks)\n\n📌 Practical Example:\n"Two offers: Company A pays £70K in-office 5 days/week. Company B pays £65K with 3 days remote, £2K learning budget, strong pension. For someone with a long commute and a family, Company B\'s total package could easily be worth more in time, learning, and wellbeing — even at £5K less salary."',
          },
        ],
      },
    ],
  },
  // ─── JavaScript Fundamentals ───────────────────────────────────────────────
  {
    id: 'javascript',
    label: 'JavaScript',
    icon: '🟡',
    color: '#f0c030',
    subtopics: [
      {
        id: 'js-core',
        label: 'Core Concepts',
        questions: [
          {
            id: 'js1',
            question: 'What is the difference between var, let, and const?',
            answer: 'var: Function-scoped, hoisted to top of function, can be re-declared.\nlet: Block-scoped, hoisted but not initialized (Temporal Dead Zone), cannot be re-declared.\nconst: Block-scoped, must be initialized at declaration, cannot be reassigned.\n\n📌 Practical Example:\nvar x = 1;\nif (true) { var x = 2; } // same variable\nconsole.log(x); // 2\n\nlet y = 1;\nif (true) { let y = 2; } // different variable\nconsole.log(y); // 1\n\nconst obj = { name: "Amar" };\nobj.name = "Updated"; // allowed — object contents can change\n// obj = {}; // Error — reassignment not allowed\n\nRule: Use const by default, let when you need to reassign, avoid var.',
          },
          {
            id: 'js2',
            question: 'What is a closure in JavaScript?',
            answer: 'A closure is a function that remembers variables from its outer scope even after the outer function has returned.\n\n📌 Practical Example:\nfunction counter() {\n  let count = 0;\n  return function() {\n    count++;\n    return count;\n  };\n}\n\nconst increment = counter();\nconsole.log(increment()); // 1\nconsole.log(increment()); // 2\nconsole.log(increment()); // 3\n\nWhy it works: The inner function closes over the count variable — it keeps a reference to it even after counter() has finished.\n\nReal use cases:\n• Data privacy (module pattern)\n• Factory functions\n• Memoization / caching\n• Event handlers with captured state',
          },
          {
            id: 'js3',
            question: 'Explain the JavaScript Event Loop.',
            answer: 'JavaScript is single-threaded. The Event Loop allows async operations without blocking.\n\nComponents:\n• Call Stack: Executes synchronous code\n• Web APIs: setTimeout, fetch, DOM events run here (outside JS engine)\n• Callback Queue (Macro): setTimeout, setInterval callbacks wait here\n• Microtask Queue: Promise .then(), async/await — runs BEFORE macro queue\n• Event Loop: Moves tasks from queues to call stack when stack is empty\n\n📌 Practical Example:\nconsole.log("1");\nsetTimeout(() => console.log("2"), 0);\nPromise.resolve().then(() => console.log("3"));\nconsole.log("4");\n\n// Output: 1, 4, 3, 2\n// Why: Sync first (1,4), then microtask (3), then macro (2)\n\nKey rule: Microtasks (Promises) always run before macrotasks (setTimeout).',
          },
          {
            id: 'js4',
            question: 'What is hoisting in JavaScript?',
            answer: 'Hoisting is JavaScript\'s behavior of moving declarations to the top of their scope before execution.\n\nvar: Hoisted and initialized as undefined.\nfunction declarations: Fully hoisted — can be called before defined.\nlet/const: Hoisted but NOT initialized — Temporal Dead Zone (TDZ) causes ReferenceError if accessed early.\n\n📌 Practical Example:\nconsole.log(a); // undefined (var hoisted)\nvar a = 5;\n\ngreet(); // "Hello" — function declaration hoisted\nfunction greet() { console.log("Hello"); }\n\nconsole.log(b); // ReferenceError — TDZ\nlet b = 10;',
          },
          {
            id: 'js5',
            question: 'What is the difference between == and ===?',
            answer: '== (loose equality): Compares values after type coercion.\n=== (strict equality): Compares values AND types — no coercion.\n\n📌 Practical Example:\nconsole.log(0 == false);   // true  (coercion: false → 0)\nconsole.log(0 === false);  // false (different types)\nconsole.log("" == false);  // true  (coercion)\nconsole.log(null == undefined); // true (special case)\nconsole.log(null === undefined); // false\n\nRule: Always use === to avoid unexpected coercion bugs.',
          },
          {
            id: 'js6',
            question: 'What are Promises and how do they work?',
            answer: 'A Promise represents a value that may be available now, in the future, or never.\n\nStates: pending → fulfilled / rejected\n\n📌 Practical Example:\nconst fetchData = new Promise((resolve, reject) => {\n  setTimeout(() => resolve("Data loaded"), 1000);\n});\n\nfetchData\n  .then(data => console.log(data))   // "Data loaded"\n  .catch(err => console.error(err))\n  .finally(() => console.log("Done"));\n\n// Promise.all — run in parallel, wait for all\nconst [user, orders] = await Promise.all([\n  fetch("/api/user"),\n  fetch("/api/orders")\n]);\n\n// Promise.allSettled — get results even if some fail\n// Promise.race — returns first to resolve/reject',
          },
          {
            id: 'js7',
            question: 'What is the difference between call, apply, and bind?',
            answer: 'All three set the "this" context of a function.\n\ncall: Invokes immediately, args passed one by one.\napply: Invokes immediately, args passed as an array.\nbind: Returns a new function with bound "this" — does NOT invoke immediately.\n\n📌 Practical Example:\nconst person = { name: "Amar" };\n\nfunction greet(city, country) {\n  console.log(`${this.name} from ${city}, ${country}`);\n}\n\ngreet.call(person, "Chennai", "India");   // Amar from Chennai, India\ngreet.apply(person, ["Chennai", "India"]); // same\n\nconst boundGreet = greet.bind(person, "Chennai");\nboundGreet("India"); // Amar from Chennai, India',
          },
          {
            id: 'js8',
            question: 'What is the difference between null, undefined, and NaN?',
            answer: 'undefined: Variable declared but not assigned a value.\nnull: Intentional absence of value — explicitly set by developer.\nNaN: Result of an invalid number operation — "Not a Number".\n\n📌 Practical Example:\nlet a;              // undefined\nlet b = null;       // null — intentional empty\nlet c = "text" * 2; // NaN\n\nconsole.log(typeof undefined); // "undefined"\nconsole.log(typeof null);      // "object" (JS quirk!)\nconsole.log(typeof NaN);       // "number" (another quirk!)\n\nconsole.log(isNaN("hello"));   // true\nconsole.log(Number.isNaN("hello")); // false — stricter check\nconsole.log(Number.isNaN(NaN));     // true',
          },
        ],
      },
      {
        id: 'js-advanced',
        label: 'Advanced JS',
        questions: [
          {
            id: 'js9',
            question: 'What is prototypal inheritance in JavaScript?',
            answer: 'Every JS object has a prototype — an object it inherits properties and methods from. This chain continues until null.\n\n📌 Practical Example:\nconst animal = {\n  speak() { console.log(`${this.name} makes a sound`); }\n};\n\nconst dog = Object.create(animal);\ndog.name = "Bruno";\ndog.speak(); // Bruno makes a sound\n// dog.__proto__ === animal\n\n// ES6 Class (syntactic sugar over prototypes)\nclass Animal {\n  constructor(name) { this.name = name; }\n  speak() { console.log(`${this.name} speaks`); }\n}\nclass Dog extends Animal {\n  speak() { console.log(`${this.name} barks`); }\n}\nnew Dog("Rex").speak(); // Rex barks',
          },
          {
            id: 'js10',
            question: 'What is debouncing and throttling?',
            answer: 'Debounce: Delays execution until after a pause in calls — fires ONCE after user stops.\nThrottle: Limits execution to once per interval — fires at a regular rate.\n\n📌 Practical Example:\n// Debounce — search input (wait until user stops typing)\nfunction debounce(fn, delay) {\n  let timer;\n  return function(...args) {\n    clearTimeout(timer);\n    timer = setTimeout(() => fn(...args), delay);\n  };\n}\nconst search = debounce(val => fetchResults(val), 400);\ninput.addEventListener("input", e => search(e.target.value));\n\n// Throttle — scroll event (fire max once per 200ms)\nfunction throttle(fn, limit) {\n  let last = 0;\n  return function(...args) {\n    const now = Date.now();\n    if (now - last >= limit) { last = now; fn(...args); }\n  };\n}\nwindow.addEventListener("scroll", throttle(handleScroll, 200));',
          },
          {
            id: 'js11',
            question: 'What are ES6+ features you use regularly?',
            answer: 'Key ES6+ features:\n\n• Arrow functions: const add = (a, b) => a + b;\n• Destructuring: const { name, age } = user;\n• Spread/Rest: const merged = {...obj1, ...obj2};\n• Template literals: `Hello ${name}`\n• Optional chaining: user?.address?.city\n• Nullish coalescing: value ?? "default"\n• Modules: import/export\n• async/await\n• Array methods: .map(), .filter(), .reduce(), .find()\n\n📌 Practical Example:\nconst users = [\n  { name: "Amar", age: 26, active: true },\n  { name: "Raj", age: 30, active: false },\n];\n\n// Get names of active users\nconst activeNames = users\n  .filter(u => u.active)\n  .map(u => u.name);\n// ["Amar"]\n\n// Optional chaining + nullish coalescing\nconst city = user?.address?.city ?? "Unknown";',
          },
          {
            id: 'js12',
            question: 'What is the difference between deep copy and shallow copy?',
            answer: 'Shallow copy: Copies top-level properties only — nested objects are still referenced.\nDeep copy: Copies everything recursively — fully independent.\n\n📌 Practical Example:\nconst original = { name: "Amar", address: { city: "Chennai" } };\n\n// Shallow copy\nconst shallow = { ...original };\nshallow.address.city = "Coimbatore";\nconsole.log(original.address.city); // "Coimbatore" — mutated!\n\n// Deep copy (simple objects)\nconst deep = JSON.parse(JSON.stringify(original));\ndeep.address.city = "Tenkasi";\nconsole.log(original.address.city); // "Coimbatore" — safe!\n\n// Note: JSON.parse/stringify loses functions and undefined values\n// Use structuredClone() in modern JS:\nconst deep2 = structuredClone(original);',
          },
        ],
      },
    ],
  },
  // ─── DSA ──────────────────────────────────────────────────────────────────
  {
    id: 'dsa',
    label: 'DSA',
    icon: '🧮',
    color: '#e07b39',
    subtopics: [
      {
        id: 'dsa-arrays',
        label: 'Arrays & Strings',
        questions: [
          {
            id: 'dsa1',
            question: 'Reverse a string without using built-in reverse().',
            answer: 'Use two pointers — swap from both ends moving toward center.\n\n📌 Practical Example:\nfunction reverseString(str) {\n  const arr = str.split("");\n  let left = 0, right = arr.length - 1;\n  while (left < right) {\n    [arr[left], arr[right]] = [arr[right], arr[left]];\n    left++;\n    right--;\n  }\n  return arr.join("");\n}\n\nconsole.log(reverseString("hello")); // "olleh"\nconsole.log(reverseString("Amar"));  // "ramA"\n\nTime: O(n) | Space: O(n)',
          },
          {
            id: 'dsa2',
            question: 'Find the two numbers in an array that add up to a target (Two Sum).',
            answer: 'Use a HashMap to store visited numbers — O(n) solution.\n\n📌 Practical Example:\nfunction twoSum(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const complement = target - nums[i];\n    if (map.has(complement)) {\n      return [map.get(complement), i];\n    }\n    map.set(nums[i], i);\n  }\n  return [];\n}\n\nconsole.log(twoSum([2, 7, 11, 15], 9)); // [0, 1]\nconsole.log(twoSum([3, 2, 4], 6));       // [1, 2]\n\nTime: O(n) | Space: O(n)',
          },
          {
            id: 'dsa3',
            question: 'Check if a string is a palindrome.',
            answer: 'Compare characters from both ends — ignore non-alphanumeric characters.\n\n📌 Practical Example:\nfunction isPalindrome(s) {\n  const clean = s.toLowerCase().replace(/[^a-z0-9]/g, "");\n  let left = 0, right = clean.length - 1;\n  while (left < right) {\n    if (clean[left] !== clean[right]) return false;\n    left++; right--;\n  }\n  return true;\n}\n\nconsole.log(isPalindrome("racecar")); // true\nconsole.log(isPalindrome("A man a plan a canal Panama")); // true\nconsole.log(isPalindrome("hello"));   // false\n\nTime: O(n) | Space: O(1)',
          },
          {
            id: 'dsa4',
            question: 'Find the maximum sum subarray (Kadane\'s Algorithm).',
            answer: 'Track current sum and global max — reset current sum when it goes negative.\n\n📌 Practical Example:\nfunction maxSubArray(nums) {\n  let maxSum = nums[0];\n  let currentSum = nums[0];\n\n  for (let i = 1; i < nums.length; i++) {\n    currentSum = Math.max(nums[i], currentSum + nums[i]);\n    maxSum = Math.max(maxSum, currentSum);\n  }\n  return maxSum;\n}\n\nconsole.log(maxSubArray([-2,1,-3,4,-1,2,1,-5,4])); // 6 ([4,-1,2,1])\nconsole.log(maxSubArray([1]));\t// 1\nconsole.log(maxSubArray([5,4,-1,7,8])); // 23\n\nTime: O(n) | Space: O(1)',
          },
          {
            id: 'dsa5',
            question: 'Remove duplicates from a sorted array in-place.',
            answer: 'Use two pointers — slow pointer tracks unique position.\n\n📌 Practical Example:\nfunction removeDuplicates(nums) {\n  if (nums.length === 0) return 0;\n  let slow = 0;\n  for (let fast = 1; fast < nums.length; fast++) {\n    if (nums[fast] !== nums[slow]) {\n      slow++;\n      nums[slow] = nums[fast];\n    }\n  }\n  return slow + 1;\n}\n\nconst arr = [1, 1, 2, 3, 3, 4];\nconst len = removeDuplicates(arr);\nconsole.log(arr.slice(0, len)); // [1, 2, 3, 4]\n\nTime: O(n) | Space: O(1)',
          },
        ],
      },
      {
        id: 'dsa-sorting',
        label: 'Sorting & Searching',
        questions: [
          {
            id: 'dsa6',
            question: 'Implement Binary Search.',
            answer: 'Works only on sorted arrays. Halve the search space each iteration.\n\n📌 Practical Example:\nfunction binarySearch(arr, target) {\n  let left = 0, right = arr.length - 1;\n  while (left <= right) {\n    const mid = Math.floor((left + right) / 2);\n    if (arr[mid] === target) return mid;\n    if (arr[mid] < target) left = mid + 1;\n    else right = mid - 1;\n  }\n  return -1; // not found\n}\n\nconsole.log(binarySearch([1,3,5,7,9,11], 7));  // 3\nconsole.log(binarySearch([1,3,5,7,9,11], 6));  // -1\n\nTime: O(log n) | Space: O(1)',
          },
          {
            id: 'dsa7',
            question: 'Explain Bubble Sort and its time complexity.',
            answer: 'Repeatedly compare adjacent elements and swap if out of order. Largest bubbles to end each pass.\n\n📌 Practical Example:\nfunction bubbleSort(arr) {\n  const n = arr.length;\n  for (let i = 0; i < n - 1; i++) {\n    let swapped = false;\n    for (let j = 0; j < n - i - 1; j++) {\n      if (arr[j] > arr[j + 1]) {\n        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];\n        swapped = true;\n      }\n    }\n    if (!swapped) break; // already sorted\n  }\n  return arr;\n}\n\nconsole.log(bubbleSort([64, 34, 25, 12, 22]));\n// [12, 22, 25, 34, 64]\n\nTime: O(n²) worst | O(n) best (already sorted) | Space: O(1)',
          },
          {
            id: 'dsa8',
            question: 'What is the Big O notation? Explain common complexities.',
            answer: 'Big O describes how an algorithm\'s time/space grows as input size grows.\n\nCommon complexities (best to worst):\n• O(1)      — Constant: array index access\n• O(log n)  — Logarithmic: binary search\n• O(n)      — Linear: single loop\n• O(n log n)— Linearithmic: merge sort, quicksort avg\n• O(n²)     — Quadratic: nested loops, bubble sort\n• O(2ⁿ)     — Exponential: recursive fibonacci\n\n📌 Practical Example:\n// O(1)\nconst first = arr[0];\n\n// O(n)\nfor (let i = 0; i < arr.length; i++) { ... }\n\n// O(n²)\nfor (let i = 0; i < n; i++)\n  for (let j = 0; j < n; j++) { ... }\n\n// O(log n)\nbinarySearch(sortedArr, target);',
          },
        ],
      },
      {
        id: 'dsa-linkedlist',
        label: 'Linked List & Stack',
        questions: [
          {
            id: 'dsa9',
            question: 'Reverse a linked list.',
            answer: 'Use three pointers: prev, current, next. Iterate and reverse links.\n\n📌 Practical Example:\nclass Node {\n  constructor(val) { this.val = val; this.next = null; }\n}\n\nfunction reverseList(head) {\n  let prev = null;\n  let curr = head;\n  while (curr) {\n    const next = curr.next;\n    curr.next = prev;\n    prev = curr;\n    curr = next;\n  }\n  return prev;\n}\n\n// 1 -> 2 -> 3 -> null becomes 3 -> 2 -> 1 -> null\n\nTime: O(n) | Space: O(1)',
          },
          {
            id: 'dsa10',
            question: 'Implement a Stack using an array.',
            answer: 'Stack is LIFO (Last In First Out). Use array push/pop.\n\n📌 Practical Example:\nclass Stack {\n  constructor() { this.items = []; }\n  push(item)  { this.items.push(item); }\n  pop()       { return this.items.pop(); }\n  peek()      { return this.items[this.items.length - 1]; }\n  isEmpty()   { return this.items.length === 0; }\n  size()      { return this.items.length; }\n}\n\nconst stack = new Stack();\nstack.push(1); stack.push(2); stack.push(3);\nconsole.log(stack.peek()); // 3\nconsole.log(stack.pop());  // 3\nconsole.log(stack.size()); // 2\n\nUse cases: Undo/redo, browser history, function call stack, balanced brackets check.',
          },
        ],
      },
    ],
  },
  // ─── React ────────────────────────────────────────────────────────────────
  {
    id: 'react',
    label: 'React',
    icon: '⚛️',
    color: '#61dafb',
    subtopics: [
      {
        id: 'react-core',
        label: 'Core Concepts',
        questions: [
          {
            id: 'react1',
            question: 'What is the Virtual DOM and how does React use it?',
            answer: 'Virtual DOM is a lightweight in-memory representation of the real DOM.\n\nHow it works:\n1. React keeps a virtual DOM tree in memory\n2. When state changes, React creates a new virtual DOM tree\n3. React diffs the new tree vs the old tree (reconciliation)\n4. Only the changed nodes are updated in the real DOM (patching)\n\nWhy it\'s faster: Real DOM operations are expensive. Batching and minimizing DOM updates improves performance.\n\n📌 Practical Example:\n// When you do:\nsetCount(count + 1);\n// React doesn\'t immediately update the DOM.\n// It updates the virtual DOM, diffs it,\n// and only updates the specific <span> showing the count.',
          },
          {
            id: 'react2',
            question: 'What are React Hooks? Explain useState and useEffect.',
            answer: 'Hooks let you use state and lifecycle features in functional components.\n\nuseState: Adds local state to a functional component.\nuseEffect: Runs side effects after render (data fetch, subscriptions, DOM changes).\n\n📌 Practical Example:\nimport { useState, useEffect } from "react";\n\nfunction UserProfile({ userId }) {\n  const [user, setUser] = useState(null);\n  const [loading, setLoading] = useState(true);\n\n  useEffect(() => {\n    setLoading(true);\n    fetch(`/api/users/${userId}`)\n      .then(r => r.json())\n      .then(data => { setUser(data); setLoading(false); });\n\n    return () => { /* cleanup — cancel fetch if unmounted */ };\n  }, [userId]); // re-runs when userId changes\n\n  if (loading) return <div>Loading...</div>;\n  return <div>{user?.name}</div>;\n}',
          },
          {
            id: 'react3',
            question: 'What is the difference between props and state?',
            answer: 'Props: Data passed from parent to child — read-only, immutable in the child.\nState: Data managed inside the component — mutable, triggers re-render when changed.\n\n📌 Practical Example:\n// Props — passed in, cannot change\nfunction Greeting({ name }) {\n  return <h1>Hello, {name}!</h1>;\n}\n<Greeting name="Amar" />\n\n// State — managed inside, can change\nfunction Counter() {\n  const [count, setCount] = useState(0);\n  return (\n    <button onClick={() => setCount(count + 1)}>\n      Count: {count}\n    </button>\n  );\n}\n\nRule: Props flow down (parent → child). State lives where it\'s needed — lift it up if siblings need it.',
          },
          {
            id: 'react4',
            question: 'What is useContext and when do you use it?',
            answer: 'useContext provides a way to pass data through the component tree without prop drilling.\n\n📌 Practical Example:\n// 1. Create context\nconst ThemeContext = React.createContext("light");\n\n// 2. Provide at top level\nfunction App() {\n  return (\n    <ThemeContext.Provider value="dark">\n      <Toolbar />\n    </ThemeContext.Provider>\n  );\n}\n\n// 3. Consume anywhere in the tree\nfunction Button() {\n  const theme = useContext(ThemeContext);\n  return <button className={theme}>Click</button>;\n}\n\nUse for: Auth user, theme, language/locale, global config.\nDon\'t use for: Frequently changing data (causes all consumers to re-render) — use state management (Redux/Zustand) instead.',
          },
          {
            id: 'react5',
            question: 'What is useMemo and useCallback? When should you use them?',
            answer: 'useMemo: Memoizes the result of an expensive calculation — recomputes only when dependencies change.\nuseCallback: Memoizes a function reference — prevents child re-renders when passing callbacks.\n\n📌 Practical Example:\n// useMemo — expensive calculation\nconst sortedList = useMemo(() => {\n  return bigList.sort((a, b) => a.price - b.price);\n}, [bigList]); // only re-sorts when bigList changes\n\n// useCallback — stable function reference\nconst handleClick = useCallback((id) => {\n  dispatch(deleteItem(id));\n}, [dispatch]);\n\n// Pass to child without causing re-render\n<ItemList onDelete={handleClick} />\n\nRule: Don\'t use them everywhere — only when you have measured a performance problem. Premature optimization adds complexity.',
          },
          {
            id: 'react6',
            question: 'What is the difference between controlled and uncontrolled components?',
            answer: 'Controlled: Form data is managed by React state — single source of truth.\nUncontrolled: Form data is managed by the DOM — accessed via ref.\n\n📌 Practical Example:\n// Controlled — React owns the value\nfunction ControlledForm() {\n  const [name, setName] = useState("");\n  return (\n    <input\n      value={name}\n      onChange={e => setName(e.target.value)}\n    />\n  );\n}\n\n// Uncontrolled — DOM owns the value\nfunction UncontrolledForm() {\n  const inputRef = useRef();\n  const handleSubmit = () => {\n    console.log(inputRef.current.value);\n  };\n  return <input ref={inputRef} />;\n}\n\nPrefer controlled components — easier to validate, test, and manage.',
          },
        ],
      },
      {
        id: 'react-advanced',
        label: 'Advanced React',
        questions: [
          {
            id: 'react7',
            question: 'What is React.memo and when do you use it?',
            answer: 'React.memo is a HOC that prevents a functional component from re-rendering if its props haven\'t changed.\n\n📌 Practical Example:\nconst UserCard = React.memo(function UserCard({ user }) {\n  console.log("Rendering UserCard");\n  return <div>{user.name}</div>;\n});\n\nfunction App() {\n  const [count, setCount] = useState(0);\n  const user = { name: "Amar" }; // new object every render!\n\n  return (\n    <>\n      <button onClick={() => setCount(c => c + 1)}>+</button>\n      <UserCard user={user} /> {/* re-renders anyway! */}\n    </>\n  );\n}\n\nProblem: Object reference changes each render even if content is same.\nFix: Use useMemo for the user object or move it outside the component.',
          },
          {
            id: 'react8',
            question: 'What is the useReducer hook? When to use it over useState?',
            answer: 'useReducer manages complex state with multiple sub-values or next state depends on previous.\n\n📌 Practical Example:\nconst initialState = { count: 0, step: 1 };\n\nfunction reducer(state, action) {\n  switch (action.type) {\n    case "increment": return { ...state, count: state.count + state.step };\n    case "decrement": return { ...state, count: state.count - state.step };\n    case "setStep":   return { ...state, step: action.payload };\n    default: return state;\n  }\n}\n\nfunction Counter() {\n  const [state, dispatch] = useReducer(reducer, initialState);\n  return (\n    <>\n      <span>{state.count}</span>\n      <button onClick={() => dispatch({ type: "increment" })}>+</button>\n    </>\n  );\n}\n\nUse useReducer when: 3+ related state values, complex state transitions, or logic should be testable in isolation.',
          },
        ],
      },
    ],
  },
  // ─── Unit Testing ─────────────────────────────────────────────────────────
  {
    id: 'unit-testing',
    label: 'Unit Testing',
    icon: '🧪',
    color: '#4caf50',
    subtopics: [
      {
        id: 'testing-angular',
        label: 'Angular Testing',
        questions: [
          {
            id: 'ut1',
            question: 'How do you unit test an Angular component with TestBed?',
            answer: 'TestBed creates a testing module that mimics an Angular module for isolated component testing.\n\n📌 Practical Example:\nimport { ComponentFixture, TestBed } from "@angular/core/testing";\nimport { UserComponent } from "./user.component";\nimport { UserService } from "./user.service";\n\ndescribe("UserComponent", () => {\n  let component: UserComponent;\n  let fixture: ComponentFixture<UserComponent>;\n  let mockUserService: jasmine.SpyObj<UserService>;\n\n  beforeEach(async () => {\n    mockUserService = jasmine.createSpyObj("UserService", ["getUser"]);\n    mockUserService.getUser.and.returnValue(of({ name: "Amar" }));\n\n    await TestBed.configureTestingModule({\n      declarations: [UserComponent],\n      providers: [{ provide: UserService, useValue: mockUserService }],\n    }).compileComponents();\n\n    fixture = TestBed.createComponent(UserComponent);\n    component = fixture.componentInstance;\n    fixture.detectChanges(); // triggers ngOnInit\n  });\n\n  it("should display user name", () => {\n    const el = fixture.nativeElement.querySelector("h1");\n    expect(el.textContent).toContain("Amar");\n  });\n});',
          },
          {
            id: 'ut2',
            question: 'How do you test an Angular service with HttpClientTestingModule?',
            answer: 'Use HttpClientTestingModule to intercept HTTP calls without real network requests.\n\n📌 Practical Example:\nimport { HttpClientTestingModule, HttpTestingController } from "@angular/common/http/testing";\n\ndescribe("UserService", () => {\n  let service: UserService;\n  let httpMock: HttpTestingController;\n\n  beforeEach(() => {\n    TestBed.configureTestingModule({\n      imports: [HttpClientTestingModule],\n      providers: [UserService],\n    });\n    service = TestBed.inject(UserService);\n    httpMock = TestBed.inject(HttpTestingController);\n  });\n\n  afterEach(() => httpMock.verify()); // ensure no outstanding requests\n\n  it("should fetch user by id", () => {\n    service.getUser(1).subscribe(user => {\n      expect(user.name).toBe("Amar");\n    });\n\n    const req = httpMock.expectOne("/api/users/1");\n    expect(req.request.method).toBe("GET");\n    req.flush({ name: "Amar" }); // mock response\n  });\n});',
          },
          {
            id: 'ut3',
            question: 'What is the difference between shallow and deep rendering in Angular tests?',
            answer: 'Shallow rendering: Tests only the component itself — child components are NOT rendered (use NO_ERRORS_SCHEMA).\nDeep rendering: All child components are fully compiled and rendered.\n\n📌 Practical Example:\n// Shallow — ignore child component errors\nawait TestBed.configureTestingModule({\n  declarations: [ParentComponent],\n  schemas: [NO_ERRORS_SCHEMA], // ignore unknown child elements\n}).compileComponents();\n\n// Deep — declare all children\nawait TestBed.configureTestingModule({\n  declarations: [ParentComponent, ChildComponent, HeaderComponent],\n}).compileComponents();\n\nWhen to use shallow: Testing parent logic without worrying about child dependencies.\nWhen to use deep: Testing parent-child interaction and data flow.',
          },
        ],
      },
      {
        id: 'testing-react',
        label: 'React Testing',
        questions: [
          {
            id: 'ut4',
            question: 'How do you test a React component with React Testing Library?',
            answer: 'React Testing Library (RTL) tests behavior from the user\'s perspective — not implementation details.\n\n📌 Practical Example:\nimport { render, screen, fireEvent } from "@testing-library/react";\nimport Counter from "./Counter";\n\ndescribe("Counter", () => {\n  it("increments count on button click", () => {\n    render(<Counter />);\n\n    const btn = screen.getByRole("button", { name: /increment/i });\n    const count = screen.getByText("Count: 0");\n\n    fireEvent.click(btn);\n\n    expect(screen.getByText("Count: 1")).toBeInTheDocument();\n  });\n\n  it("shows loading state while fetching", async () => {\n    render(<UserProfile userId={1} />);\n    expect(screen.getByText("Loading...")).toBeInTheDocument();\n    await screen.findByText("Amar"); // waits for async\n  });\n});\n\nKey principle: Query by role/text/label — not by CSS class or component internals.',
          },
          {
            id: 'ut5',
            question: 'How do you mock API calls in React tests using Jest?',
            answer: 'Use jest.fn() or mock fetch/axios to control API responses in tests.\n\n📌 Practical Example:\n// Mock global fetch\nglobal.fetch = jest.fn();\n\nbeforeEach(() => {\n  fetch.mockResolvedValueOnce({\n    json: async () => ({ name: "Amar", role: "Developer" }),\n  });\n});\n\nit("displays user data after fetch", async () => {\n  render(<UserProfile userId={1} />);\n  const name = await screen.findByText("Amar");\n  expect(name).toBeInTheDocument();\n  expect(fetch).toHaveBeenCalledWith("/api/users/1");\n});\n\nafterEach(() => jest.clearAllMocks());\n\n// For axios — use jest.mock\njest.mock("axios");\nimport axios from "axios";\naxios.get.mockResolvedValue({ data: { name: "Amar" } });',
          },
          {
            id: 'ut6',
            question: 'What is the difference between getBy, queryBy, and findBy in RTL?',
            answer: 'getBy: Throws immediately if element not found. Use for elements that should be there.\nqueryBy: Returns null if not found (no throw). Use to assert element is NOT there.\nfindBy: Returns a Promise — waits for element to appear. Use for async content.\n\n📌 Practical Example:\n// getBy — throws if missing\nconst btn = screen.getByRole("button", { name: /submit/i });\n\n// queryBy — safe check for absence\nconst error = screen.queryByText("Error occurred");\nexpect(error).not.toBeInTheDocument();\n\n// findBy — async wait\nconst user = await screen.findByText("Amar");\n// waits up to 1000ms by default\n\n// All three have *AllBy variants for multiple elements:\nconst items = screen.getAllByRole("listitem");\nexpect(items).toHaveLength(3);',
          },
        ],
      },
      {
        id: 'testing-dotnet',
        label: '.NET Testing',
        questions: [
          {
            id: 'ut7',
            question: 'How do you write unit tests in .NET using xUnit?',
            answer: 'xUnit is the most popular .NET testing framework. Use [Fact] for single tests and [Theory] for parameterized tests.\n\n📌 Practical Example:\nusing Xunit;\n\npublic class CalculatorTests\n{\n    private readonly Calculator _calc = new Calculator();\n\n    [Fact]\n    public void Add_TwoPositiveNumbers_ReturnsSum()\n    {\n        var result = _calc.Add(2, 3);\n        Assert.Equal(5, result);\n    }\n\n    [Theory]\n    [InlineData(2, 3, 5)]\n    [InlineData(-1, 1, 0)]\n    [InlineData(0, 0, 0)]\n    public void Add_MultipleInputs_ReturnsExpected(int a, int b, int expected)\n    {\n        var result = _calc.Add(a, b);\n        Assert.Equal(expected, result);\n    }\n\n    [Fact]\n    public void Divide_ByZero_ThrowsException()\n    {\n        Assert.Throws<DivideByZeroException>(() => _calc.Divide(10, 0));\n    }\n}',
          },
          {
            id: 'ut8',
            question: 'How do you mock dependencies in .NET tests using Moq?',
            answer: 'Moq creates mock objects for interfaces — isolates the unit under test from its dependencies.\n\n📌 Practical Example:\nusing Moq;\nusing Xunit;\n\npublic class OrderServiceTests\n{\n    [Fact]\n    public async Task GetOrder_ValidId_ReturnsOrder()\n    {\n        // Arrange\n        var mockRepo = new Mock<IOrderRepository>();\n        mockRepo\n            .Setup(r => r.GetByIdAsync(1))\n            .ReturnsAsync(new Order { Id = 1, Total = 250 });\n\n        var service = new OrderService(mockRepo.Object);\n\n        // Act\n        var order = await service.GetOrderAsync(1);\n\n        // Assert\n        Assert.Equal(250, order.Total);\n        mockRepo.Verify(r => r.GetByIdAsync(1), Times.Once);\n    }\n\n    [Fact]\n    public async Task GetOrder_InvalidId_ThrowsNotFoundException()\n    {\n        var mockRepo = new Mock<IOrderRepository>();\n        mockRepo.Setup(r => r.GetByIdAsync(99)).ReturnsAsync((Order)null);\n        var service = new OrderService(mockRepo.Object);\n\n        await Assert.ThrowsAsync<NotFoundException>(() => service.GetOrderAsync(99));\n    }\n}',
          },
          {
            id: 'ut9',
            question: 'What is the Arrange-Act-Assert (AAA) pattern in unit testing?',
            answer: 'AAA is the standard structure for unit tests — makes them readable and consistent.\n\n• Arrange: Set up test data, mocks, and preconditions\n• Act: Execute the method/code under test\n• Assert: Verify the result matches expectations\n\n📌 Practical Example:\n[Fact]\npublic async Task PlaceOrder_ValidCart_SendsConfirmationEmail()\n{\n    // Arrange\n    var mockEmail = new Mock<IEmailService>();\n    var mockRepo  = new Mock<IOrderRepository>();\n    var service   = new OrderService(mockRepo.Object, mockEmail.Object);\n    var cart = new Cart { Items = new[] { new Item { Price = 100 } } };\n\n    // Act\n    await service.PlaceOrderAsync(cart, "amar@email.com");\n\n    // Assert\n    mockEmail.Verify(\n        e => e.SendAsync("amar@email.com", It.IsAny<string>()),\n        Times.Once\n    );\n}\n\nTip: One assertion per test ideally. If you need many asserts, split into separate tests.',
          },
          {
            id: 'ut10',
            question: 'What is the difference between unit, integration, and end-to-end tests?',
            answer: 'Unit Test: Tests a single class/method in isolation. Fast, no DB, no network. Mock all dependencies.\n\nIntegration Test: Tests how multiple components work together — may use real DB, services, or HTTP.\n\nEnd-to-End (E2E) Test: Tests the full system from UI to DB — simulates real user behavior.\n\n📌 Testing Pyramid:\n         /   E2E   /   ← few, slow, expensive (Playwright, Cypress)\n        / Integration/  ← moderate (TestServer, WebApplicationFactory)\n       /  Unit Tests  / ← many, fast, cheap (xUnit + Moq)\n\n📌 .NET Integration Test Example:\nusing Microsoft.AspNetCore.Mvc.Testing;\n\npublic class OrderApiTests : IClassFixture<WebApplicationFactory<Program>>\n{\n    private readonly HttpClient _client;\n    public OrderApiTests(WebApplicationFactory<Program> factory)\n        => _client = factory.CreateClient();\n\n    [Fact]\n    public async Task GetOrders_ReturnsOk()\n    {\n        var response = await _client.GetAsync("/api/orders");\n        response.EnsureSuccessStatusCode();\n    }\n}\n\nRule: 70% unit, 20% integration, 10% E2E.',
          },
        ],
      },
    ],
  },
];
