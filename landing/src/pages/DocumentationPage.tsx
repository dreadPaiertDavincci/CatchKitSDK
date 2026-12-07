import { useState } from 'react';
import {
  Activity,
  ArrowLeft,
  BookOpen,
  Check,
  Code2,
  Copy,
  Download,
  Layers,
  Lock,
  Package,
  Send,
  Settings,
  ShieldAlert,
  Terminal,
} from 'lucide-react';
import { CODE_SNIPPETS, CONTENT, type Lang } from '../data/landingData';

interface DocumentationPageProps {
  lang: Lang;
  onBackHome: () => void;
}

function CopyCodeBlock({ code, title, lang }: { code: string; title?: string; lang: Lang }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Ignore clipboard error
    }
  };

  return (
    <div dir="ltr" className="overflow-hidden rounded-xl border border-zinc-800/90 bg-[#09090B]">
      <div className="flex items-center justify-between border-b border-zinc-800/80 bg-[#0C0C10] px-4 py-2">
        <span className="font-mono text-xs text-zinc-400">{title ?? 'TypeScript'}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-md border border-zinc-800 bg-[#111116] px-2.5 py-1 text-[11px] font-medium text-zinc-300 hover:border-zinc-700 hover:text-white"
        >
          {copied ? (
            <>
              <Check className="h-3 w-3 text-emerald-400" />
              {lang === 'ar' ? 'تم النسخ' : 'Copied'}
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" />
              {lang === 'ar' ? 'نسخ' : 'Copy'}
            </>
          )}
        </button>
      </div>
      <pre className="whitespace-pre-wrap break-words p-4 text-left font-mono text-xs leading-6 text-zinc-200">
        <code>{code}</code>
      </pre>
    </div>
  );
}

function MethodSignature({
  signature,
  returns,
  summary,
}: {
  signature: string;
  returns: string;
  summary: string;
}) {
  return (
    <div className="rounded-xl border border-zinc-800/80 bg-[#0C0C10] p-4">
      <div dir="ltr" className="flex flex-wrap items-center justify-between gap-2">
        <code className="font-mono text-xs font-semibold text-rose-400 sm:text-[13px]">
          {signature}
        </code>
        <span className="rounded bg-zinc-900 px-2 py-0.5 font-mono text-[11px] text-emerald-400">
          → {returns}
        </span>
      </div>
      <p className="mt-2 text-xs leading-relaxed text-zinc-400 sm:text-sm">{summary}</p>
    </div>
  );
}

export function DocumentationPage({ lang, onBackHome }: DocumentationPageProps) {
  const isAr = lang === 'ar';
  const docsData = CONTENT[lang].docsSection;

  const sidebarSections = [
    { id: 'doc-quickstart', label: isAr ? '1. البداية والحزم' : '1. Quick Start & Packages', icon: Package },
    { id: 'doc-init', label: isAr ? '2. التهيئة (CatchKit.init)' : '2. Configuration (init)', icon: Settings },
    { id: 'doc-registry', label: isAr ? '3. سجل الأخطاء (defineGroup)' : '3. Exception Registry', icon: ShieldAlert },
    { id: 'doc-ensure', label: isAr ? '4. عقود التحقق (ensure.*)' : '4. Contracts (ensure.*)', icon: Code2 },
    { id: 'doc-wrappers', label: isAr ? '5. المعالجة (trySync / Async)' : '5. trySync & tryAsync', icon: Activity },
    { id: 'doc-capture', label: isAr ? '6. الالتقاط اليدوي (capture)' : '6. Manual Capture', icon: Send },
    { id: 'doc-privacy', label: isAr ? '7. السياق والخصوصية' : '7. Context & Privacy', icon: Lock },
    { id: 'doc-lifecycle', label: isAr ? '8. النقل والإغلاق (flush)' : '8. Lifecycle & Transport', icon: Terminal },
    { id: 'doc-integrations', label: isAr ? '9. التكاملات وأوامر CLI' : '9. Integrations & CLI', icon: Layers },
    { id: 'doc-java', label: isAr ? '10. حزمة Java (Java 17+)' : '10. Java SDK (17+ & Spring)', icon: Code2 },
  ];

  return (
    <div className="min-h-screen border-b border-zinc-800/80 bg-[#09090B]">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        {/* Top Breadcrumb / Back */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800/80 pb-6">
          <div>
            <button
              type="button"
              onClick={onBackHome}
              className="mb-3 inline-flex items-center gap-1.5 text-xs font-semibold text-rose-400 hover:text-rose-300"
            >
              <ArrowLeft className={`h-3.5 w-3.5 ${isAr ? 'rotate-180' : ''}`} />
              {isAr ? 'العودة إلى الصفحة الرئيسية' : 'Back to Landing Page'}
            </button>
            <div className="flex items-center gap-2.5">
              <BookOpen className="h-6 w-6 text-rose-500" />
              <h1 className="text-3xl font-extrabold tracking-tight text-white">
                {isAr ? 'المرجع الكامل والشامل لـ CatchKit SDK' : 'CatchKit Complete API Reference'}
              </h1>
            </div>
            <p className="mt-2 max-w-3xl text-sm text-zinc-400">
              {isAr
                ? 'شرح تفصيلي لكل دالة، معاملاتها، القيم المرجعة، أفضل ممارسات الاستخدام الاحترافي، والفرق عن أسلوب معالجة الأخطاء التقليدي.'
                : 'Detailed reference for every CatchKit method, parameters, return types, privacy redaction, production patterns, and framework integrations.'}
            </p>
          </div>
          <span
            dir="ltr"
            className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-semibold text-emerald-400"
          >
            @catchkit-dev/sdk v1.0.1 • CLI v1.1.3 • Java SDK v1.0.0
          </span>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Mobile Horizontal Quick-Jump Bar */}
          <div className="lg:hidden">
            <div className="flex gap-2 overflow-x-auto pb-2">
              {sidebarSections.map((sec) => {
                const Icon = sec.icon;
                return (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-zinc-800 bg-[#0C0C10] px-3 py-1.5 text-xs font-medium text-zinc-300 hover:border-zinc-700 hover:text-white"
                  >
                    <Icon className="h-3.5 w-3.5 text-rose-400" />
                    <span>{sec.label}</span>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Left Sticky Sidebar (Desktop) */}
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-24 rounded-2xl border border-zinc-800/80 bg-[#0C0C10] p-4">
              <p className="mb-3 px-2 text-[11px] font-bold uppercase tracking-wider text-zinc-500">
                {isAr ? 'فهرس التوثيق' : 'API Contents'}
              </p>
              <nav className="space-y-1">
                {sidebarSections.map((sec) => {
                  const Icon = sec.icon;
                  return (
                    <a
                      key={sec.id}
                      href={`#${sec.id}`}
                      className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-medium text-zinc-300 transition-colors hover:bg-zinc-900 hover:text-white"
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0 text-rose-400" />
                      <span>{sec.label}</span>
                    </a>
                  );
                })}
              </nav>
            </div>
          </aside>

          {/* Main Content */}
          <div className="min-w-0 space-y-14 lg:col-span-9 lg:space-y-16">
            {/* 1. Quick Start & Packages */}
            <section id="doc-quickstart" className="scroll-mt-24 space-y-4">
              <h2 className="text-2xl font-bold text-white">
                {isAr ? '1. البداية السريع وحزم npm' : '1. Quick Start & npm Packages'}
              </h2>
              <p className="text-sm leading-relaxed text-zinc-400">
                {isAr
                  ? 'تتكون منصة CatchKit من حزمة أساسية (@catchkit-dev/sdk) بدون أي اعتماديات خارجية، وحزم تكامل مخصصة لكل بيئة، بالإضافة إلى أداة CLI مستقلة (@catchkit-dev/cli) تضم السيرفر المحلي ولوحة التحكم معاً.'
                  : 'CatchKit ships a zero-dependency Core SDK (@catchkit-dev/sdk), lightweight runtime integrations, and a standalone CLI (@catchkit-dev/cli) bundling both the Local Server and Dashboard.'}
              </p>

              <div className="grid gap-3 sm:grid-cols-2">
                {docsData.packages.map((pkg) => (
                  <div
                    key={pkg.name}
                    className="rounded-xl border border-zinc-800/80 bg-[#0C0C10] p-4"
                  >
                    <p dir="ltr" className="font-mono text-xs font-bold text-rose-400">
                      {pkg.name}
                    </p>
                    <p className="mt-1 text-xs text-zinc-400">{pkg.role}</p>
                    <pre
                      dir="ltr"
                      className="mt-3 whitespace-pre-wrap break-all rounded-lg border border-zinc-800 bg-[#09090B] px-3 py-2 font-mono text-[11px] text-zinc-200"
                    >
                      {pkg.installCmd}
                    </pre>
                  </div>
                ))}
              </div>
            </section>

            {/* 2. Configuration (CatchKit.init) */}
            <section id="doc-init" className="scroll-mt-24 space-y-4">
              <h2 className="text-2xl font-bold text-white">
                {isAr ? '2. التهيئة والإعدادات: CatchKit.init(config?)' : '2. Configuration: CatchKit.init(config?)'}
              </h2>
              <p className="text-sm leading-relaxed text-zinc-400">
                {isAr
                  ? 'تُستدعى هذه الدالة مرة واحدة عند نقطة بدء التطبيق (Entry Point). جميع الحقول داخل كائن SdkConfig اختيارية؛ إذا استدعيت CatchKit.init() بدون معاملات، سيتصل تلقائياً بالسيرفر المحلي على المنفذ 4318 ويكتشف البيئة واسم المشروع تلقائياً.'
                  : 'Call CatchKit.init() once at application startup. Every field in SdkConfig is optional — calling CatchKit.init() with zero arguments automatically connects to http://127.0.0.1:4318 and auto-detects runtime platform and projectId.'}
              </p>

              <MethodSignature
                signature="CatchKit.init(config?: SdkConfig)"
                returns="void"
                summary={
                  isAr
                    ? 'تهيّئ محرك الالتقاط، طبقة الخصوصية، وطابور الإرسال (HttpTransport). يمكن فحص حالة التهيئة عبر خاصية CatchKit.isInitialized.'
                    : 'Initializes the capture engine, privacy redactor, and batched HttpTransport. Check CatchKit.isInitialized at any time.'
                }
              />

              <CopyCodeBlock
                lang={lang}
                title="src/bootstrap.ts — Full SdkConfig Example"
                code={`import { CatchKit } from '@catchkit-dev/sdk';

CatchKit.init({
  projectId: 'orders-api',           // Optional: auto-detected from package.json
  endpoint: 'http://127.0.0.1:4318', // Default local server URL
  environment: process.env.NODE_ENV ?? 'development',
  platform: 'node',                  // Auto-detected ('node' | 'browser')
  release: '1.2.0',
  enabled: true,                     // Set false in unit tests if needed
  maxBreadcrumbs: 30,                // Max breadcrumbs kept in memory
  batchSize: 10,                     // Flush immediately every 10 events
  flushIntervalMs: 2000,             // Periodic background flush interval
  privacy: {
    extraKeys: ['creditCard', 'cvv', 'nationalId'], // Merged with defaults
    redactEnv: true,                 // Auto-mask values matching process.env
    replacement: '[REDACTED]',       // Replacement string
  },
});`}
              />

              <div className="overflow-x-auto rounded-xl border border-zinc-800/80 bg-[#0C0C10]">
                <table className="w-full text-start text-xs">
                  <thead className="border-b border-zinc-800/80 bg-[#111116] text-zinc-300">
                    <tr>
                      <th className="px-4 py-3 font-semibold">{isAr ? 'المعامل' : 'Field'}</th>
                      <th className="px-4 py-3 font-semibold">{isAr ? 'النوع والافتراضي' : 'Type & Default'}</th>
                      <th className="px-4 py-3 font-semibold">{isAr ? 'الشرح التفصيلي' : 'Detailed Description'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800/70 text-zinc-400">
                    <tr>
                      <td dir="ltr" className="px-4 py-2.5 font-mono text-rose-400">endpoint</td>
                      <td dir="ltr" className="px-4 py-2.5 font-mono">'http://127.0.0.1:4318'</td>
                      <td className="px-4 py-2.5">
                        {isAr ? 'رابط سيرفر CatchKit المحلي المستقبل للأحداث وسجل التعريفات.' : 'CatchKit ingestion server URL.'}
                      </td>
                    </tr>
                    <tr>
                      <td dir="ltr" className="px-4 py-2.5 font-mono text-rose-400">environment</td>
                      <td dir="ltr" className="px-4 py-2.5 font-mono">'development'</td>
                      <td className="px-4 py-2.5">
                        {isAr ? 'بيئة التشغيل (development / staging / production) وتظهر في كل حدث.' : 'Deployment environment tag attached to every event.'}
                      </td>
                    </tr>
                    <tr>
                      <td dir="ltr" className="px-4 py-2.5 font-mono text-rose-400">release</td>
                      <td dir="ltr" className="px-4 py-2.5 font-mono">string</td>
                      <td className="px-4 py-2.5">
                        {isAr ? 'رقم إصدار تطبيقك لمتابعة الأخطاء التي تظهر بعد كل تحديث.' : 'Application release version for regression tracking.'}
                      </td>
                    </tr>
                    <tr>
                      <td dir="ltr" className="px-4 py-2.5 font-mono text-rose-400">batchSize / flushIntervalMs</td>
                      <td dir="ltr" className="px-4 py-2.5 font-mono">10 / 2000</td>
                      <td className="px-4 py-2.5">
                        {isAr ? 'تجميع الأحداث في دفعات لتقليل استهلاك الشبكة وإرسالها تلقائياً.' : 'Controls event batching threshold and periodic flush interval.'}
                      </td>
                    </tr>
                    <tr>
                      <td dir="ltr" className="px-4 py-2.5 font-mono text-rose-400">privacy</td>
                      <td dir="ltr" className="px-4 py-2.5 font-mono">RedactionConfig</td>
                      <td className="px-4 py-2.5">
                        {isAr
                          ? 'يدعم extraKeys، sensitiveKeys، patterns (RegExp)، redactEnv، وreplacement.'
                          : 'Supports extraKeys, sensitiveKeys, regex patterns, redactEnv, and replacement.'}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* 3. Exception Registry */}
            <section id="doc-registry" className="scroll-mt-24 space-y-4">
              <h2 className="text-2xl font-bold text-white">
                {isAr
                  ? '3. سجل الأخطاء المركزي: defineGroup() و syncRegistry()'
                  : '3. Centralized Registry: defineGroup() & syncRegistry()'}
              </h2>
              <p className="text-sm leading-relaxed text-zinc-400">
                {isAr
                  ? 'في المشاريع الكبيرة، كتابة throw new Error("...") تجعل الأخطاء مبعثرة بدون كود موحّد أو تصنيف خطورة. دالة defineGroup() تُسجّل أخطاء كل وحدة برمجية (Module) وتمنع تكرار الأكواد برمجياً، ثم تُزامنها دالة syncRegistry() مع لوحة التحكم.'
                  : 'Instead of scattering raw error strings across controllers, defineGroup() registers typed domain exceptions per module, prevents duplicate error codes at runtime, and syncRegistry() publishes them to the Dashboard.'}
              </p>

              <div className="space-y-3">
                <MethodSignature
                  signature="CatchKit.defineGroup(groupName: string, config: ExceptionGroupConfig)"
                  returns="ExceptionGroup<TConfig>"
                  summary={
                    isAr
                      ? 'تنشئ مجموعة أخطاء لموديول معين. كل عنصر في المجموعة يحتوي على metadata ودالة .create(options?) لإنشاء CatchKitException.'
                      : 'Registers a group of exception definitions under groupName. Each returned entry exposes .metadata and .create(options?).'
                  }
                />
                <MethodSignature
                  signature="CatchKit.syncRegistry()"
                  returns="Promise<void>"
                  summary={
                    isAr
                      ? 'ترسل جميع التعريفات المسجلة إلى السيرفر المحلي (/api/v1/registry/sync) لتظهر فوراً في صفحة Exception Registry.'
                      : 'Sends all registered definitions to /api/v1/registry/sync so they appear in the Dashboard Exception Registry.'
                  }
                />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div dir="ltr" className="rounded-xl border border-rose-500/30 bg-[#0C0C10] p-4">
                  <p className="mb-2 text-xs font-bold uppercase tracking-wider text-rose-400">
                    {isAr ? 'قبل: الطريقة التقليدية' : 'Before: Traditional Approach'}
                  </p>
                  <pre className="whitespace-pre-wrap break-words font-mono text-[11px] leading-5 text-zinc-400">
{`// Scattered strings, no codes, no severity
if (!order) {
  throw new Error('Order not found!');
}
if (order.paid) {
  throw new Error('Already paid');
}`}
                  </pre>
                </div>

                <div dir="ltr" className="rounded-xl border border-emerald-500/30 bg-[#0C0C10] p-4">
                  <p className="mb-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
                    {isAr ? 'بعد: استخدام CatchKit Registry' : 'After: CatchKit Registry'}
                  </p>
                  <pre className="whitespace-pre-wrap break-words font-mono text-[11px] leading-5 text-zinc-200">
{`const OrderErrors = CatchKit.defineGroup('orders', {
  NOT_FOUND: {
    code: 'ORD_001',
    message: 'Order not found',
    severity: 'HIGH',
    httpStatus: 404,
  },
  ALREADY_PAID: {
    code: 'ORD_002',
    message: 'Order already paid',
    severity: 'MEDIUM',
    httpStatus: 409,
  },
});

await CatchKit.syncRegistry();

// Throw manually when needed with extra runtime context:
throw OrderErrors.NOT_FOUND.create({
  context: { orderId: 'ORD-77' },
  tags: { region: 'eu-west' },
});`}
                  </pre>
                </div>
              </div>
            </section>

            {/* 4. Contracts (ensure.*) */}
            <section id="doc-ensure" className="scroll-mt-24 space-y-4">
              <h2 className="text-2xl font-bold text-white">
                {isAr
                  ? '4. عقود التحقق النظيفة: CatchKit.ensure.*'
                  : '4. Clean Validation Contracts: CatchKit.ensure.*'}
              </h2>
              <p className="text-sm leading-relaxed text-zinc-400">
                {isAr
                  ? 'توفر أداة ensure ثلاث دوال تحقق ذكية (TypeScript Assertion Functions) لا تكتفي برمي CatchKitException منظم عند الفشل فحسب، بل تُضيّق النوع (Type Narrowing) تلقائياً في TypeScript للسطور التي تليها!'
                  : 'CatchKit.ensure provides three TypeScript assertion helpers that throw a structured CatchKitException on failure and automatically narrow types in TypeScript afterwards.'}
              </p>

              <div className="space-y-3">
                <MethodSignature
                  signature="CatchKit.ensure.defined<T>(value: T | null | undefined, exception, options?)"
                  returns="asserts value is T"
                  summary={
                    isAr
                      ? 'يتحقق أن القيمة ليست null ولا undefined؛ وبعد هذا السطر يعرف TypeScript أن value مضمونة الوجود.'
                      : 'Asserts that value is neither null nor undefined, narrowing value to T for subsequent lines.'
                  }
                />
                <MethodSignature
                  signature="CatchKit.ensure.nonEmpty(value: string | null | undefined, exception, options?)"
                  returns="asserts value is string"
                  summary={
                    isAr
                      ? 'يتحقق أن النص غير فارغ بعد إزالة المسافات (trim)، ويطلق الاستثناء المحدد إذا كان فارغاً.'
                      : 'Asserts that a string is defined and non-empty after trimming whitespace.'
                  }
                />
                <MethodSignature
                  signature="CatchKit.ensure.that(condition: boolean, exception, options?)"
                  returns="asserts condition"
                  summary={
                    isAr
                      ? 'يتحقق من أي شرط منطقي عام (مثل الرصيد كافٍ أو الصلاحية متوفرة) ويرمي الاستثناء عند false.'
                      : 'Asserts any boolean business invariant (e.g., balance >= total) and throws on false.'
                  }
                />
              </div>

              <CopyCodeBlock
                lang={lang}
                title="services/checkout.service.ts — Using ensure.*"
                code={`async function processCheckout(userId: string, couponCode?: string) {
  // 1. Ensure userId is not empty
  CatchKit.ensure.nonEmpty(userId, AuthErrors.INVALID_USER_ID);

  const user = await db.users.findById(userId);
  // 2. Ensure user exists — TypeScript now knows "user" is non-null!
  CatchKit.ensure.defined(user, AuthErrors.USER_NOT_FOUND, {
    context: { userId },
  });

  // 3. Ensure business rule holds
  CatchKit.ensure.that(user.balance >= 100, BillingErrors.INSUFFICIENT_FUNDS, {
    message: \`User \${user.id} needs at least $100\`,
    context: { balance: user.balance },
  });
}`}
              />
            </section>

            {/* 5. Safe Wrappers (trySync & tryAsync) */}
            <section id="doc-wrappers" className="scroll-mt-24 space-y-4">
              <h2 className="text-2xl font-bold text-white">
                {isAr
                  ? '5. المعالجة الآمنة: trySync() و tryAsync()'
                  : '5. Safe Execution Wrappers: trySync() & tryAsync()'}
              </h2>
              <p className="text-sm leading-relaxed text-zinc-400">
                {isAr
                  ? 'بدلاً من تداخل try/catch وفقدان تتبع الأخطاء، تقوم trySync و tryAsync بتنفيذ الدالة، وإذا وقع أي خطأ يتم تحويله والتقاطه وإرساله تلقائياً للسيرفر ثم إرجاع كائن Result<T> آمن ({ ok: true, value } أو { ok: false, error }).'
                  : 'Execute synchronous or async functions safely without nested try/catch blocks. Any thrown error is normalized, captured to CatchKit automatically, and returned as a typed Result<T>.'}
              </p>

              <div className="space-y-3">
                <MethodSignature
                  signature="CatchKit.trySync<T>(fn: () => T, options?: TryCatchOptions)"
                  returns="Result<T>"
                  summary={
                    isAr
                      ? 'تنفّذ دالة متزامنة بأمان. خيار options.onError يستدعى عند الفشل، وخيار options.rethrow يعيد رمي الخطأ بعد التقاطه.'
                      : 'Runs a synchronous function safely. Supports onError callback and rethrow: true.'
                  }
                />
                <MethodSignature
                  signature="CatchKit.tryAsync<T>(fn: () => Promise<T>, options?: TryCatchOptions)"
                  returns="Promise<Result<T>>"
                  summary={
                    isAr
                      ? 'تنتظر Promise بأمان، وتلتقط أي خطأ (سواء CatchKitException أو Error عادي) وترسله تلقائياً.'
                      : 'Awaits an async function safely and captures any thrown or rejected error.'
                  }
                />
              </div>

              <CopyCodeBlock
                lang={lang}
                title="safe-execution.ts"
                code={`// Synchronous safe parsing
const parsed = CatchKit.trySync(() => JSON.parse(rawBody));
if (!parsed.ok) {
  console.error('Parse failed:', parsed.error.code, parsed.error.message);
  return;
}
console.log('Parsed value:', parsed.value);

// Asynchronous API call with onError hook
const charge = await CatchKit.tryAsync(
  () => stripe.charges.create({ amount: 2500 }),
  {
    onError: (err) => console.warn('Captured payment error:', err.code),
  },
);`}
              />
            </section>

            {/* 6. Manual Capture */}
            <section id="doc-capture" className="scroll-mt-24 space-y-4">
              <h2 className="text-2xl font-bold text-white">
                {isAr
                  ? '6. الالتقاط اليدوي: captureException() و captureMessage()'
                  : '6. Manual Capture: captureException() & captureMessage()'}
              </h2>
              <p className="text-sm leading-relaxed text-zinc-400">
                {isAr
                  ? 'عندما تريد التقاط خطأ داخل كتلة catch خاصة بك أو تسجيل رسالة تنبيه مخصصة دون إيقاف تنفيذ الكود، استخدم هاتين الدالتين:'
                  : 'When you handle an exception manually or want to record a diagnostic message without interrupting control flow, use captureException() and captureMessage().'}
              </p>

              <div className="space-y-3">
                <MethodSignature
                  signature="CatchKit.captureException(error: unknown, options?: CaptureOptions)"
                  returns="string | null"
                  summary={
                    isAr
                      ? 'تحوّل أي خطأ (Error / CatchKitException / string) إلى حدث كامل وترسله ثم تُرجع eventId.'
                      : 'Normalizes any thrown value into a structured ErrorEvent, enqueues it, and returns the generated eventId.'
                  }
                />
                <MethodSignature
                  signature="CatchKit.captureMessage(message: string, options?: CaptureOptions)"
                  returns="string | null"
                  summary={
                    isAr
                      ? 'ترسل رسالة تشخيصية مخصصة مع context وtags وfingerprint اختياري، وتُرجع eventId.'
                      : 'Sends a custom message event with optional context, tags, and custom grouping fingerprint.'
                  }
                />
              </div>

              <CopyCodeBlock
                lang={lang}
                title="manual-capture.ts"
                code={`try {
  await externalWebhook.send(payload);
} catch (err) {
  const eventId = CatchKit.captureException(err, {
    context: { webhookUrl: payload.url, attempt: 3 },
    tags: { subsystem: 'webhooks' },
    fingerprint: 'webhook-delivery-failure',
  });
  console.log('Logged event:', eventId);
}

CatchKit.captureMessage('Cache fallback triggered for catalog', {
  tags: { cache: 'redis-miss' },
});`}
              />
            </section>

            {/* 7. Context, Tags, Breadcrumbs & Privacy */}
            <section id="doc-privacy" className="scroll-mt-24 space-y-4">
              <h2 className="text-2xl font-bold text-white">
                {isAr
                  ? '7. السياق، الوسوم، Breadcrumbs، وحماية الخصوصية'
                  : '7. Context, Tags, Breadcrumbs & PrivacyRedactor'}
              </h2>
              <p className="text-sm leading-relaxed text-zinc-400">
                {isAr
                  ? 'أثرِ كل خطأ بمعلومات تساعدك على إعادة إنتاجه بسرعة. يقوم PrivacyRedactor تلقائياً بتنقية جميع القيم الحساسة (password, token, secret, authorization, apiKey, cookie) وكذلك أي أسرار موجودة في process.env قبل مغادرة الحدث.'
                  : 'Enrich events with shared metadata and user trails. PrivacyRedactor automatically scrubs sensitive keys and process.env secret values before any event leaves your app.'}
              </p>

              <div className="space-y-3">
                <MethodSignature
                  signature="CatchKit.setContext(context: Record<string, unknown>)"
                  returns="void"
                  summary={
                    isAr
                      ? 'تدمج بيانات سياق عامة (مثل tenant أو userId أو plan) لتُرفق تلقائياً مع كل حدث لاحق.'
                      : 'Merges shared context fields attached automatically to every subsequent captured event.'
                  }
                />
                <MethodSignature
                  signature="CatchKit.setTag(key: string, value: string)"
                  returns="void"
                  summary={
                    isAr
                      ? 'تضيف وسماً نصياً قابلاً للبحث والفلترة (مثل region أو service).'
                      : 'Sets a searchable key-value string tag attached to subsequent events.'
                  }
                />
                <MethodSignature
                  signature="CatchKit.addBreadcrumb({ category, message, level?, data? })"
                  returns="void"
                  summary={
                    isAr
                      ? 'تسجّل خطوة زمنية حدثت قبل الخطأ (مثل نقرة زر أو استعلام قاعدة بيانات) لتعرف تسلسل الأحداث.'
                      : 'Records a chronological trail step leading up to an error.'
                  }
                />
              </div>

              <CopyCodeBlock
                lang={lang}
                title="context-and-redaction.ts"
                code={`CatchKit.setContext({ tenantId: 'acme-01', plan: 'pro' });
CatchKit.setTag('region', 'eu-central');

CatchKit.addBreadcrumb({
  category: 'auth',
  message: 'Verified JWT signature',
  level: 'info',
  data: { token: 'eyJhbGciOi...' }, // Automatically masked to "[REDACTED]"
});`}
              />
            </section>

            {/* 8. Lifecycle & Transport */}
            <section id="doc-lifecycle" className="scroll-mt-24 space-y-4">
              <h2 className="text-2xl font-bold text-white">
                {isAr
                  ? '8. دورة حياة الإرسال: flush() و shutdown() و getStatus()'
                  : '8. Transport Lifecycle: flush(), shutdown(), sendHeartbeat(), getStatus()'}
              </h2>
              <p className="text-sm leading-relaxed text-zinc-400">
                {isAr
                  ? 'في السكربتات القصيرة أو قبل إغلاق السيرفر (SIGTERM)، استدعِ flush() أو shutdown() لضمان إرسال كل الأحداث المتبقية في الطابور قبل انتهاء العملية.'
                  : 'In short-lived scripts or graceful server shutdown hooks, call flush() or shutdown() to drain queued events before the Node.js process exits.'}
              </p>

              <div className="space-y-3">
                <MethodSignature
                  signature="CatchKit.flush(timeoutMs?: number)"
                  returns="Promise<void>"
                  summary={
                    isAr
                      ? 'ترسل فوراً جميع الأحداث المنتظرة في طابور الإرسال وتنتظر اكتمالها ضمن المهلة.'
                      : 'Immediately flushes all queued events to the server.'
                  }
                />
                <MethodSignature
                  signature="CatchKit.shutdown(timeoutMs?: number)"
                  returns="Promise<void>"
                  summary={
                    isAr
                      ? 'تفرغ الطابور وتغلق المؤقتات الدورية بأمان قبل إيقاف التطبيق.'
                      : 'Flushes remaining events and cleanly stops background transport timers.'
                  }
                />
                <MethodSignature
                  signature="CatchKit.getStatus() / CatchKit.sendHeartbeat()"
                  returns="SdkStatus / Promise<void>"
                  summary={
                    isAr
                      ? 'تفحص حالة الاتصال والتهيئة وحجم الطابور، وترسل نبضة صحة للسيرفر.'
                      : 'Inspects SDK initialization/connection state and sends a health heartbeat.'
                  }
                />
              </div>
            </section>

            {/* 9. Integrations & CLI */}
            <section id="doc-integrations" className="scroll-mt-24 space-y-5">
              <h2 className="text-2xl font-bold text-white">
                {isAr
                  ? '9. مقارنة التكاملات وجميع أوامر الـ CLI'
                  : '9. Framework Integrations & Full CLI Reference'}
              </h2>

              <div className="overflow-x-auto rounded-xl border border-zinc-800/80 bg-[#0C0C10]">
                <table className="w-full text-start text-xs">
                  <thead className="border-b border-zinc-800/80 bg-[#111116] text-zinc-300">
                    <tr>
                      <th className="px-4 py-3 font-semibold">{isAr ? 'البيئة' : 'Environment'}</th>
                      <th className="px-4 py-3 font-semibold">{isAr ? 'الحزمة' : 'Package'}</th>
                      <th className="px-4 py-3 font-semibold">{isAr ? 'ما الذي تلتقطه' : 'What it Captures'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800/70 text-zinc-400">
                    <tr>
                      <td className="px-4 py-2.5 font-semibold text-white">Node.js</td>
                      <td dir="ltr" className="px-4 py-2.5 font-mono text-rose-400">
                        @catchkit-dev/integration-node
                      </td>
                      <td className="px-4 py-2.5">uncaughtException &amp; unhandledRejection</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 font-semibold text-white">Express</td>
                      <td dir="ltr" className="px-4 py-2.5 font-mono text-rose-400">
                        @catchkit-dev/integration-express
                      </td>
                      <td className="px-4 py-2.5">
                        {isAr ? 'أخطاء المسارات، نوع الطلب، الرابط، وحالة HTTP' : 'Route errors, HTTP method, URL, status code'}
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 font-semibold text-white">NestJS</td>
                      <td dir="ltr" className="px-4 py-2.5 font-mono text-rose-400">
                        @catchkit-dev/integration-nestjs
                      </td>
                      <td className="px-4 py-2.5">
                        {isAr ? 'مرشّح أخطاء شامل (Global ExceptionFilter)' : 'Global ExceptionFilter for HTTP controllers'}
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 font-semibold text-white">Browser</td>
                      <td dir="ltr" className="px-4 py-2.5 font-mono text-rose-400">
                        @catchkit-dev/integration-browser
                      </td>
                      <td className="px-4 py-2.5">window.onerror &amp; unhandledrejection</td>
                    </tr>
                  </tbody>
                </table>
              </div>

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

              <div className="overflow-hidden rounded-xl border border-zinc-800/80 bg-[#0C0C10]">
                <div className="border-b border-zinc-800/80 bg-[#111116] px-5 py-3 text-sm font-semibold text-white">
                  {docsData.cliTitle}
                </div>
                <div className="divide-y divide-zinc-800/70">
                  {docsData.cliCommands.map((row) => (
                    <div
                      key={row.cmd}
                      className="flex flex-col gap-1 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <code
                        dir="ltr"
                        className="font-mono text-xs font-semibold text-rose-400 sm:text-sm"
                      >
                        {row.cmd}
                      </code>
                      <span className="text-sm text-zinc-400">{row.desc}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 10. Java SDK (Java 17+, JavaFX & Spring Boot) */}
            <section id="doc-java" className="scroll-mt-24 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-white">
                    {isAr
                      ? '10. حزمة Java الرسمية (Java 17+, JavaFX & Spring Boot)'
                      : '10. CatchKit Java SDK (Java 17+, JavaFX & Spring Boot)'}
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-zinc-400">
                    {isAr
                      ? 'مكتبة Java خفيفة بدون أي اعتماديات خارجية (Zero-Dependency)، تفرض فصل الإعدادات وكتالوج الأخطاء عن منطق العمل وترسل الأخطاء مباشرة إلى لوحة التحكم المحلية.'
                      : 'Zero-dependency Java 17+ library enforcing clean separation between configuration, grouped error catalogs, and your business services.'}
                  </p>
                </div>

                <a
                  href="/downloads/catchkit-sdk-1.0.0.jar"
                  download="catchkit-sdk-1.0.0.jar"
                  className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-rose-500"
                >
                  <Download className="h-4 w-4" />
                  {isAr ? 'تحميل catchkit-sdk-1.0.0.jar' : 'Download catchkit-sdk-1.0.0.jar'}
                </a>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <div className="rounded-xl border border-zinc-800/80 bg-[#0C0C10] p-4">
                  <p className="text-xs font-bold text-white">
                    {isAr ? '1. مباشر (IntelliJ / Eclipse / JavaFX)' : '1. Direct JAR (IntelliJ / Eclipse)'}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                    {isAr
                      ? 'حمّل ملف catchkit-sdk-1.0.0.jar وأضفه في Project Structure → Libraries أو Build Path → Add External JARs.'
                      : 'Download catchkit-sdk-1.0.0.jar and attach it via Project Structure → Libraries or Build Path → Add External JARs.'}
                  </p>
                </div>
                <div className="rounded-xl border border-zinc-800/80 bg-[#0C0C10] p-4">
                  <p className="text-xs font-bold text-white">2. Maven (pom.xml)</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                    {isAr
                      ? 'ثبّت الـ JAR محلياً بأمر mvn install:install-file أو أشر إليه داخل مجلد libs/.'
                      : 'Install locally via mvn install:install-file or reference it from your project libs/ folder.'}
                  </p>
                </div>
                <div className="rounded-xl border border-zinc-800/80 bg-[#0C0C10] p-4">
                  <p className="text-xs font-bold text-white">3. Gradle (build.gradle)</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                    {isAr
                      ? 'ضع الملف داخل مجلد libs/ وأضف implementation files(\'libs/catchkit-sdk-1.0.0.jar\').'
                      : 'Place the JAR in libs/ and add implementation files(\'libs/catchkit-sdk-1.0.0.jar\').'}
                  </p>
                </div>
              </div>

              <CopyCodeBlock
                lang={lang}
                title="Maven & Gradle Setup"
                code={`# 1. Start CatchKit Local Server & Dashboard first
npx @catchkit-dev/cli start

# 2. Maven: install downloaded JAR to your local ~/.m2 repository
mvn install:install-file -Dfile=catchkit-sdk-1.0.0.jar -DgroupId=dev.catchkit -DartifactId=catchkit-sdk -Dversion=1.0.0 -Dpackaging=jar

# Then add to pom.xml:
<dependency>
    <groupId>dev.catchkit</groupId>
    <artifactId>catchkit-sdk</artifactId>
    <version>1.0.0</version>
</dependency>

# Or in Gradle (build.gradle):
dependencies {
    implementation files('libs/catchkit-sdk-1.0.0.jar')
}`}
              />

              <CopyCodeBlock
                lang={lang}
                title="CatchKitSetup.java & AppErrors.java (Enforced Configuration + Grouped Catalog)"
                code={`// 1. Dedicated Configuration Class
public final class CatchKitSetup implements CatchKitConfiguration {
    @Override
    public void configure(CatchKitConfig.Builder config) {
        config.projectId("orders-java-service")
              .environment("development")
              .endpoint("http://127.0.0.1:4318")
              .release("1.0.0");
    }
}

// 2. Dedicated Error Catalog Class (Auth, Order, Email groups)
public final class AppErrors implements CatchKitErrorCatalog {
    public static final class Auth {
        public static ExceptionDefinition INVALID_TOKEN;
    }
    public static final class Order {
        public static ExceptionDefinition NOT_FOUND;
        public static ExceptionDefinition OUT_OF_STOCK;
    }
    public static final class Email {
        public static ExceptionDefinition SEND_FAILED;
    }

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

              <CopyCodeBlock
                lang={lang}
                title="Usage in Core Java, JavaFX & Spring Boot"
                code={`// Bootstrap once at startup (enforces both classes + syncs Registry automatically)
CatchKit.bootstrap(new CatchKitSetup(), new AppErrors());
JavaIntegration.install();

// Inside any Service (clean business logic):
CatchKit.setContext("orderId", orderId);
CatchKit.addBreadcrumb("orders", "Checking stock");
Ensure.that(stock > 0, AppErrors.Order.OUT_OF_STOCK);

// Execute safely without try/catch (Core Java / JavaFX button handlers):
CatchKit.setOnError(err -> System.out.println("Alert: " + err.getCode()));
CatchKit.run(() -> orderService.placeOrder("ORD-77", 0));`}
              />
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
