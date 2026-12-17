import { useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Coffee,
  Download,
  Package,
  Terminal,
} from 'lucide-react';
import { CodeEditor } from '../components/CodeEditor';
import { CODE_SNIPPETS, CONTENT, type Lang } from '../data/landingData';

interface DocumentationPageProps {
  lang: Lang;
  onBackHome: () => void;
}

type GuideTab = 'ts' | 'java' | 'cli';

function CopyCodeBlock({ code, title, lang }: { code: string; title?: string; lang: Lang }) {
  const language = title?.toLowerCase().includes('.java') || title?.toLowerCase().includes('java')
    ? 'java'
    : title?.toLowerCase().includes('maven') || title?.toLowerCase().includes('terminal')
      ? 'bash'
      : 'ts';
  return <CodeEditor code={code} title={title} language={language} lang={lang} />;
}

function StepCard({
  step,
  title,
  description,
  children,
}: {
  step: string;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-zinc-800/80 bg-[#0C0C10] p-5 sm:p-7">
      <div className="mb-5 flex items-start gap-3.5">
        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-rose-500/15 font-mono text-xs font-bold text-rose-400">
          {step}
        </span>
        <div>
          <h2 className="text-lg font-bold text-white sm:text-xl">{title}</h2>
          <p className="mt-1 text-sm leading-relaxed text-zinc-400">{description}</p>
        </div>
      </div>
      <div className="space-y-4">{children}</div>
    </section>
  );
}

export function DocumentationPage({ lang, onBackHome }: DocumentationPageProps) {
  const [activeTab, setActiveTab] = useState<GuideTab>('ts');
  const isAr = lang === 'ar';
  const docsData = CONTENT[lang].docsSection;

  const tsPackages = docsData.packages.filter(
    (p) => p.name.startsWith('@catchkit-dev/') && !p.name.endsWith('/cli'),
  );

  return (
    <div className="min-h-screen border-b border-zinc-800/80 bg-[#09090B]">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-12">
        {/* Top Header */}
        <div className="border-b border-zinc-800/80 pb-8">
          <button
            type="button"
            onClick={onBackHome}
            className="mb-4 inline-flex items-center gap-1.5 text-xs font-semibold text-rose-400 hover:text-rose-300"
          >
            <ArrowLeft className={`h-3.5 w-3.5 ${isAr ? 'rotate-180' : ''}`} />
            {isAr ? 'العودة إلى الرئيسية' : 'Back to Home'}
          </button>

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-2.5">
                <BookOpen className="h-6 w-6 text-rose-500" />
                <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  {isAr ? 'توثيق CatchKit' : 'CatchKit Documentation'}
                </h1>
              </div>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-400">
                {isAr
                  ? 'دليل واضح ومقسم حسب بيئة العمل: حزم TypeScript/Node.js، حزمة Java 17+، وأداة CLI ولوحة التحكم.'
                  : 'Clear, runtime-organized guide for TypeScript/Node.js packages, the Java 17+ SDK, and the standalone CLI.'}
              </p>
            </div>
          </div>

          {/* Versions Overview Strip */}
          <div dir="ltr" className="mt-6 flex flex-wrap gap-2.5 text-xs">
            <span className="rounded-lg border border-rose-500/20 bg-rose-500/10 px-3 py-1.5 font-mono font-semibold text-rose-300">
              @catchkit-dev/sdk v1.0.1
            </span>
            <span className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 font-mono font-semibold text-emerald-300">
              @catchkit-dev/cli v1.1.3
            </span>
            <span className="rounded-lg border border-amber-500/20 bg-amber-500/10 px-3 py-1.5 font-mono font-semibold text-amber-300">
              dev.catchkit:catchkit-sdk v1.0.0
            </span>
          </div>

          {/* Runtime Switcher Tabs */}
          <div className="mt-6 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => setActiveTab('ts')}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition-colors sm:text-sm ${
                activeTab === 'ts'
                  ? 'border-rose-500/60 bg-rose-500/15 text-white'
                  : 'border-zinc-800 bg-[#0C0C10] text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <Package className="h-4 w-4 text-rose-400" />
              <span>TypeScript / Node.js</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('java')}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition-colors sm:text-sm ${
                activeTab === 'java'
                  ? 'border-amber-500/60 bg-amber-500/15 text-white'
                  : 'border-zinc-800 bg-[#0C0C10] text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <Coffee className="h-4 w-4 text-amber-400" />
              <span>Java 17+ (Core / JavaFX / Spring)</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('cli')}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition-colors sm:text-sm ${
                activeTab === 'cli'
                  ? 'border-emerald-500/60 bg-emerald-500/15 text-white'
                  : 'border-zinc-800 bg-[#0C0C10] text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <Terminal className="h-4 w-4 text-emerald-400" />
              <span>{isAr ? 'أداة CLI والداشبورد' : 'CLI & Dashboard'}</span>
            </button>
          </div>
        </div>

        {/* Tab 1: TypeScript / Node.js */}
        {activeTab === 'ts' && (
          <div className="mt-8 space-y-6">
            <StepCard
              step="01"
              title={isAr ? 'حزم npm المتاحة' : 'Available npm Packages'}
              description={
                isAr
                  ? 'حزمة أساسية خفيفة بدون اعتماديات، مع حزم تكامل اختيارية حسب إطار العمل.'
                  : 'Zero-dependency core SDK plus lightweight integrations for your runtime.'
              }
            >
              <div className="grid gap-3 sm:grid-cols-2">
                {tsPackages.map((pkg) => (
                  <div
                    key={pkg.name}
                    className="rounded-xl border border-zinc-800/80 bg-[#09090B] p-4"
                  >
                    <p dir="ltr" className="font-mono text-xs font-bold text-rose-400">
                      {pkg.name}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-400">{pkg.role}</p>
                    <code
                      dir="ltr"
                      className="mt-3 block overflow-x-auto whitespace-nowrap rounded-lg border border-zinc-800 bg-[#111116] px-3 py-2 font-mono text-[11px] text-zinc-200"
                    >
                      {pkg.installCmd}
                    </code>
                  </div>
                ))}
              </div>
            </StepCard>

            <StepCard
              step="02"
              title={isAr ? 'التهيئة وتعريف مجموعات الأخطاء' : 'Initialize & Define Error Groups'}
              description={
                isAr
                  ? 'استدعِ CatchKit.init() مرة واحدة ثم عرّف أخطاء كل موديول عبر defineGroup().'
                  : 'Call CatchKit.init() once at startup, then organize domain errors with defineGroup().'
              }
            >
              <CopyCodeBlock
                lang={lang}
                title="src/errors.ts — TypeScript Setup & Registry"
                code={`import { CatchKit } from '@catchkit-dev/sdk';

CatchKit.init({
  projectId: 'orders-api',
  environment: process.env.NODE_ENV ?? 'development',
  endpoint: 'http://127.0.0.1:4318',
  release: '1.0.1',
});

export const OrderErrors = CatchKit.defineGroup('orders', {
  NOT_FOUND: { code: 'ORD_001', message: 'Order not found', severity: 'MEDIUM', httpStatus: 404 },
  INVALID_QTY: { code: 'ORD_002', message: 'Quantity must be > 0', severity: 'HIGH', httpStatus: 400 },
});

await CatchKit.syncRegistry();`}
              />
            </StepCard>

            <StepCard
              step="03"
              title={isAr ? 'التحقق الآمن والمعالجة بدون فوضى' : 'Contracts (ensure) & Safe Execution'}
              description={
                isAr
                  ? 'استبدل if/throw بـ CatchKit.ensure.*، ونفّذ الدوال بأمان عبر trySync و tryAsync.'
                  : 'Replace repetitive checks with CatchKit.ensure.* and wrap calls cleanly with trySync / tryAsync.'
              }
            >
              <CopyCodeBlock
                lang={lang}
                title="src/order.service.ts"
                code={`import { CatchKit } from '@catchkit-dev/sdk';
import { OrderErrors } from './errors';

export async function createOrder(orderId: string, qty: number, token: string) {
  CatchKit.setContext({ orderId, token }); // token is auto-redacted -> [REDACTED]
  CatchKit.addBreadcrumb({ category: 'orders', message: 'Validating order', level: 'info' });

  CatchKit.ensure.nonEmpty(orderId, OrderErrors.NOT_FOUND);
  CatchKit.ensure.that(qty > 0, OrderErrors.INVALID_QTY);

  return CatchKit.tryAsync(async () => {
    // Business logic...
    return { ok: true, orderId };
  });
}`}
              />

              <CopyCodeBlock
                lang={lang}
                title="src/advanced-helpers.ts — Retry, Fallback, Scope, Measure & Rich Ensure"
                code={`// 1. Rich ensure checks + throwIf shortcut
CatchKit.ensure.positive(qty, OrderErrors.INVALID_QTY);
CatchKit.ensure.range(discount, 0, 100, OrderErrors.INVALID_QTY);
CatchKit.ensure.email(toEmail, OrderErrors.NOT_FOUND);
CatchKit.ensure.notEmpty(items, OrderErrors.NOT_FOUND);
CatchKit.ensure.matches(phone, /^05\\d{8}$/, OrderErrors.INVALID_QTY);
OrderErrors.NOT_FOUND.throwIf(!order, { context: { orderId } });

// 2. Isolated scope (auto-cleared when done)
await CatchKit.withScope({ orderId }, async (s) => {
  s.tag('step', 'payment');
  return CatchKit.retry(3, 500, () => gateway.charge(orderId));
});

// 3. Fallback & Performance measurement
const recs = await CatchKit.fallback(() => api.recommendations(), []);
const saved = await CatchKit.measure('db.saveOrder', 1000, () => repo.save(order));`}
              />
            </StepCard>

            <StepCard
              step="04"
              title={isAr ? 'التكامل مع Node / Express / NestJS / Browser' : 'Runtime Integrations'}
              description={
                isAr
                  ? 'أمثلة سريعة لربط الأطر الشائعة تلقائياً.'
                  : 'Quick drop-in snippets for popular JavaScript/TypeScript runtimes.'
              }
            >
              <div className="space-y-4">
                {(Object.keys(CODE_SNIPPETS) as Array<keyof typeof CODE_SNIPPETS>).map((key) => (
                  <CopyCodeBlock
                    key={key}
                    lang={lang}
                    title={`${CODE_SNIPPETS[key].label} — ${CODE_SNIPPETS[key].install}`}
                    code={CODE_SNIPPETS[key].code}
                  />
                ))}
              </div>
            </StepCard>
          </div>
        )}

        {/* Tab 2: Java 17+ */}
        {activeTab === 'java' && (
          <div className="mt-8 space-y-6">
            <StepCard
              step="01"
              title={isAr ? 'تحميل وتثبيت حزمة Java (v1.0.0)' : 'Download & Install Java SDK (v1.0.0)'}
              description={
                isAr
                  ? 'ملف JAR مجمّع بدون أي اعتماديات خارجية، يعمل على Java 17+ في Core Java و JavaFX و Spring Boot.'
                  : 'Zero-dependency pre-compiled JAR for Java 17+ across Core Java, JavaFX, and Spring Boot.'
              }
            >
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-zinc-800 bg-[#09090B] p-4">
                <div>
                  <p dir="ltr" className="font-mono text-sm font-bold text-white">
                    catchkit-sdk-1.0.0.jar
                  </p>
                  <p className="mt-1 text-xs text-zinc-400">
                    {isAr ? 'الإصدار 1.0.0 • متوافق مع Java 17 وما فوق' : 'Version 1.0.0 • Requires Java 17+'}
                  </p>
                </div>
                <a
                  href="/downloads/catchkit-sdk-1.0.0.jar"
                  download="catchkit-sdk-1.0.0.jar"
                  className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-rose-500"
                >
                  <Download className="h-4 w-4" />
                  {isAr ? 'تحميل ملف JAR' : 'Download JAR'}
                </a>
              </div>

              <CopyCodeBlock
                lang={lang}
                title="Maven & Gradle Setup"
                code={`# 1. Start CatchKit Local Server & Dashboard
npx @catchkit-dev/cli start

# 2. Maven: install downloaded JAR locally
mvn install:install-file -Dfile=catchkit-sdk-1.0.0.jar -DgroupId=dev.catchkit -DartifactId=catchkit-sdk -Dversion=1.0.0 -Dpackaging=jar

# Add to pom.xml:
<dependency>
    <groupId>dev.catchkit</groupId>
    <artifactId>catchkit-sdk</artifactId>
    <version>1.0.0</version>
</dependency>

# Or Gradle (build.gradle):
dependencies {
    implementation files('libs/catchkit-sdk-1.0.0.jar')
}`}
              />
            </StepCard>

            <StepCard
              step="02"
              title={isAr ? 'كلاس الإعدادات + كلاس مجموعات الأخطاء' : 'Configuration Class + Grouped Error Catalog'}
              description={
                isAr
                  ? 'يفرض الـ SDK فصل الإعدادات (CatchKitConfiguration) وتعريفات الأخطاء (CatchKitErrorCatalog) في كلاسين مستقلين.'
                  : 'CatchKit enforces clean separation via CatchKitConfiguration and CatchKitErrorCatalog.'
              }
            >
              <CopyCodeBlock
                lang={lang}
                title="CatchKitSetup.java & AppErrors.java"
                code={`public final class CatchKitSetup implements CatchKitConfiguration {
    @Override
    public void configure(CatchKitConfig.Builder config) {
        config.projectId("orders-java-service")
              .environment("development")
              .endpoint("http://127.0.0.1:4318")
              .release("1.0.0");
    }
}

public final class AppErrors implements CatchKitErrorCatalog {
    public static final class Auth { public static ExceptionDefinition INVALID_TOKEN; }
    public static final class Order { public static ExceptionDefinition NOT_FOUND, OUT_OF_STOCK; }
    public static final class Email { public static ExceptionDefinition SEND_FAILED; }

    @Override
    public void registerErrors(ExceptionRegistry registry) {
        ExceptionGroup auth = registry.defineGroup("auth");
        Auth.INVALID_TOKEN = auth.define("AUTH_001", "Token expired", Severity.HIGH, 401);

        ExceptionGroup orders = registry.defineGroup("orders");
        Order.NOT_FOUND = orders.define("ORD_001", "Order not found", Severity.MEDIUM, 404);
        Order.OUT_OF_STOCK = orders.define("ORD_002", "Out of stock", Severity.HIGH, 409);

        ExceptionGroup email = registry.defineGroup("email");
        Email.SEND_FAILED = email.define("MAIL_002", "SMTP unreachable", Severity.HIGH, 503);
    }
}`}
              />
            </StepCard>

            <StepCard
              step="03"
              title={isAr ? 'الاستخدام في Core Java و JavaFX و Spring Boot' : 'Usage in Core Java, JavaFX & Spring Boot'}
              description={
                isAr
                  ? 'شغّل CatchKit.bootstrap مرة واحدة، واستدعِ Ensure و CatchKit.run داخل خدماتك بدون try/catch.'
                  : 'Bootstrap once at startup, then use Ensure and CatchKit.run inside your services.'
              }
            >
              <CopyCodeBlock
                lang={lang}
                title="Bootstrap & Service Usage"
                code={`// Startup (Core Java / JavaFX start() / Spring Boot main())
CatchKit.bootstrap(new CatchKitSetup(), new AppErrors());
JavaIntegration.install();

// Optional listener (great for JavaFX Alerts)
CatchKit.setOnError(err -> System.out.println("Alert: " + err.getCode()));

// Inside OrderService.java
CatchKit.setContext("orderId", orderId);
CatchKit.addBreadcrumb("orders", "Checking stock");
Ensure.that(stock > 0, AppErrors.Order.OUT_OF_STOCK);

// Safe execution without try/catch
CatchKit.run(() -> orderService.placeOrder("ORD-77", 0));`}
              />
            </StepCard>

            <StepCard
              step="04"
              title={
                isAr
                  ? 'أدوات الكود المتقدمة (Retry, Fallback, Scope, Measure, Ensure)'
                  : 'Advanced Code Helpers (Retry, Fallback, Scope, Measure, Ensure)'
              }
              description={
                isAr
                  ? 'اختصارات ذكية أثناء كتابة الكود: إعادة المحاولة، القيمة البديلة، السياق المعزول، قياس الأداء، وفحوصات Ensure الجاهزة.'
                  : 'Developer ergonomics for resilient code: automatic retries, safe fallbacks, isolated scopes, timing, and rich Ensure checks.'
              }
            >
              <CopyCodeBlock
                lang={lang}
                title="AdvancedHelpers.java"
                code={`// 1. Rich Ensure checks + throwIf shortcut
Ensure.positive(qty, AppErrors.Order.OUT_OF_STOCK);
Ensure.range(discount, 0, 100, AppErrors.Order.OUT_OF_STOCK);
Ensure.email(toEmail, AppErrors.Email.SEND_FAILED);
Ensure.notEmpty(items, AppErrors.Order.NOT_FOUND);
Ensure.matches(phone, "^05\\\\d{8}$", AppErrors.Auth.INVALID_TOKEN);
AppErrors.Order.NOT_FOUND.throwIf(order == null, "orderId", orderId);

// 2. Scoped context (auto-cleared on close, safe for multi-threading)
try (var scope = CatchKit.scope("orderId", orderId)) {
    scope.tag("step", "payment");
    orderService.placeOrder(orderId, qty);
}

// 3. Retry (3 attempts, 500ms delay) & Fallback
String tx = CatchKit.retry(3, 500, () -> gateway.charge(orderId));
List<String> recs = CatchKit.fallback(() -> api.recommendations(), List.of());

// 4. Performance measurement (alerts if slower than 1000ms)
Order saved = CatchKit.measure("db.saveOrder", 1000, () -> repo.save(order));

// 5. Fluent Result chaining (map / recover / orElse)
String summary = CatchKit.trySync(() -> orderService.placeOrder("ORD-1", 2))
    .map(id -> "Confirmed: " + id)
    .recover(err -> "Failed: " + err.getCode());`}
              />
            </StepCard>
          </div>
        )}

        {/* Tab 3: CLI & Dashboard */}
        {activeTab === 'cli' && (
          <div className="mt-8 space-y-6">
            <StepCard
              step="01"
              title={isAr ? 'تشغيل السيرفر المحلي والداشبورد (v1.1.3)' : 'Standalone CLI & Local Dashboard (v1.1.3)'}
              description={
                isAr
                  ? 'أمر واحد يشغّل السيرفر المحلي (4318) ولوحة التحكم (4319) لأي لغة (TypeScript أو Java).'
                  : 'One command launches both the Local Server (4318) and Dashboard (4319) for any SDK.'
              }
            >
              <CopyCodeBlock
                lang={lang}
                title="Terminal"
                code={`# Run directly without global install
npx @catchkit-dev/cli start

# Or install globally
npm install -g @catchkit-dev/cli
catchkit start`}
              />

              <div className="overflow-hidden rounded-xl border border-zinc-800/80 bg-[#09090B]">
                <div className="divide-y divide-zinc-800/70">
                  {docsData.cliCommands.map((row) => (
                    <div
                      key={row.cmd}
                      className="flex flex-col gap-1 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <code dir="ltr" className="font-mono text-xs font-semibold text-rose-400 sm:text-sm">
                        {row.cmd}
                      </code>
                      <span className="text-xs text-zinc-400 sm:text-sm">{row.desc}</span>
                    </div>
                  ))}
                </div>
              </div>
            </StepCard>
          </div>
        )}
      </div>
    </div>
  );
}
