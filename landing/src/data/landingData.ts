export type Lang = 'en' | 'ar';

export interface FeatureItem {
  title: string;
  description: string;
  badge: string;
  accent: 'rose' | 'emerald' | 'sky' | 'amber';
}

export interface PackageItem {
  name: string;
  role: string;
  installCmd: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const GITHUB_URL = 'https://github.com/dreadPaiertDavincci/CatchKitSDK';
export const NPM_ORG_URL = 'https://www.npmjs.com/org/catchkit-dev';

export const CODE_SNIPPETS: Record<
  'node' | 'express' | 'nestjs' | 'browser' | 'java',
  { label: string; install: string; code: string }
> = {
  node: {
    label: 'Node.js',
    install: 'npm install @catchkit-dev/sdk @catchkit-dev/integration-node',
    code: `import { CatchKit } from '@catchkit-dev/sdk';
import { nodeIntegration } from '@catchkit-dev/integration-node';

CatchKit.init({ environment: 'development', release: '1.0.0' });
nodeIntegration.install();

const OrderErrors = CatchKit.defineGroup('orders', {
  NOT_FOUND: {
    code: 'ORD_001',
    message: 'Order was not found',
    severity: 'HIGH',
    httpStatus: 404,
  },
});

await CatchKit.syncRegistry();

CatchKit.ensure.defined(order, OrderErrors.NOT_FOUND, {
  context: { orderId: 'ORD-77' },
});`,
  },
  express: {
    label: 'Express',
    install: 'npm install @catchkit-dev/sdk @catchkit-dev/integration-express',
    code: `import express from 'express';
import { CatchKit } from '@catchkit-dev/sdk';
import { catchKitExpressErrorHandler } from '@catchkit-dev/integration-express';

CatchKit.init({ environment: 'production', release: '1.0.0' });

const app = express();
app.get('/orders/:id', async (req, res) => {
  throw new Error('Unexpected checkout failure');
});

// Register after all routes
app.use(catchKitExpressErrorHandler());`,
  },
  nestjs: {
    label: 'NestJS',
    install: 'npm install @catchkit-dev/sdk @catchkit-dev/integration-nestjs',
    code: `import { NestFactory } from '@nestjs/core';
import { CatchKit } from '@catchkit-dev/sdk';
import { CatchKitExceptionFilter } from '@catchkit-dev/integration-nestjs';
import { AppModule } from './app.module';

async function bootstrap() {
  CatchKit.init({ environment: 'development', release: '1.0.0' });

  const app = await NestFactory.create(AppModule);
  app.useGlobalFilters(new CatchKitExceptionFilter());

  await app.listen(3000);
}`,
  },
  browser: {
    label: 'Browser',
    install: 'npm install @catchkit-dev/sdk @catchkit-dev/integration-browser',
    code: `import { CatchKit } from '@catchkit-dev/sdk';
import { browserIntegration } from '@catchkit-dev/integration-browser';

CatchKit.init({
  environment: 'production',
  release: '1.0.0',
  endpoint: 'http://127.0.0.1:4318',
});

browserIntegration.install();

CatchKit.addBreadcrumb({
  category: 'ui.click',
  message: 'User clicked Checkout button',
  level: 'info',
});`,
  },
  java: {
    label: 'Java 17+',
    install: 'Download catchkit-sdk-1.0.0.jar  # + npx @catchkit-dev/cli start',
    code: `// 1. Dedicated Config & Grouped Error Catalog
CatchKit.bootstrap(new CatchKitSetup(), new AppErrors());
JavaIntegration.install();

// 2. Inside any Service (Core Java, JavaFX, or Spring Boot)
CatchKit.setContext("orderId", "ORD-77");
CatchKit.addBreadcrumb("orders", "Checking stock");
Ensure.that(stock > 0, AppErrors.Order.OUT_OF_STOCK);

// 3. Safe execution without try/catch
CatchKit.run(() -> orderService.placeOrder("ORD-77", 0));`,
  },
};

export const CONTENT: Record<
  Lang,
  {
    nav: {
      features: string;
      howItWorks: string;
      docs: string;
      faq: string;
      getStarted: string;
    };
    hero: {
      pill: string;
      titleStart: string;
      titleHighlight: string;
      subtitle: string;
      ctaDocs: string;
      ctaGithub: string;
      copy: string;
      copied: string;
      trust1: string;
      trust2: string;
      trust3: string;
      windowTitle: string;
      windowStatus: string;
    };
    featuresSection: {
      eyebrow: string;
      title: string;
      subtitle: string;
      items: FeatureItem[];
    };
    howItWorksSection: {
      eyebrow: string;
      title: string;
      copyCode: string;
      copied: string;
      steps: { step: string; title: string; desc: string }[];
    };
    docsSection: {
      eyebrow: string;
      title: string;
      subtitle: string;
      openFull: string;
      cliTitle: string;
      packages: PackageItem[];
      cliCommands: { cmd: string; desc: string }[];
    };
    faqSection: {
      eyebrow: string;
      title: string;
      subtitle: string;
      items: FaqItem[];
    };
    footer: {
      tagline: string;
      npm: string;
      github: string;
      faq: string;
      license: string;
    };
  }
> = {
  en: {
    nav: {
      features: 'Features',
      howItWorks: 'How It Works',
      docs: 'Docs',
      faq: 'FAQ',
      getStarted: 'Get Started',
    },
    hero: {
      pill: 'v1.1.3 Live • Node.js & Java 17+ SDKs + Standalone CLI',
      titleStart: 'Local-First Error Intelligence for ',
      titleHighlight: 'Multi-Language Apps',
      subtitle:
        'Unified error tracking for TypeScript, Node.js, Browser, Java 17+, JavaFX & Spring Boot — with a centralized Exception Registry, ensure() contracts, secret redaction, and a real-time local Dashboard.',
      ctaDocs: 'Get Started & Docs',
      ctaGithub: 'Star on GitHub',
      copy: 'Copy',
      copied: 'Copied',
      trust1: '0 External SDK Dependencies',
      trust2: 'Automatic .env & Token Redaction',
      trust3: 'Standalone Dashboard via npx @catchkit-dev/cli',
      windowTitle: 'localhost:4319 — CatchKit Dashboard',
      windowStatus: 'Local-First',
    },
    featuresSection: {
      eyebrow: 'Features',
      title: 'Everything you need for predictable error handling',
      subtitle:
        'Designed to keep your application code clean while giving you full local visibility into every exception.',
      items: [
        {
          title: 'Centralized Exception Registry',
          description:
            'Define all domain errors in one place with defineGroup() — complete with unique codes, severity levels, and HTTP statuses.',
          badge: 'defineGroup()',
          accent: 'rose',
        },
        {
          title: 'Clean ensure() & Safe Wrappers',
          description:
            'Replace repetitive if/throw boilerplate and nested try/catch blocks with expressive CatchKit.ensure.* assertions and trySync / tryAsync.',
          badge: 'ensure.*',
          accent: 'emerald',
        },
        {
          title: 'Automatic Privacy Redaction',
          description:
            'Built-in PrivacyRedactor automatically masks passwords, tokens, authorization headers, .env secrets, and custom sensitive fields before transport.',
          badge: 'Zero-Leak',
          accent: 'sky',
        },
        {
          title: 'Smart Fingerprinting & Stack Traces',
          description:
            'Normalizes frames across Node.js and Browsers, grouping recurring occurrences into clean Issues with full context and breadcrumbs.',
          badge: 'StackTrace',
          accent: 'amber',
        },
        {
          title: 'Batched & Resilient Transport',
          description:
            'Queues captured events and flushes in batches over HTTP with automatic retries and graceful shutdown support.',
          badge: 'HttpTransport',
          accent: 'emerald',
        },
        {
          title: 'Standalone Dashboard & CLI',
          description:
            'Run npx @catchkit-dev/cli start anywhere to spin up the bundled local ingestion server, SQLite storage, and Next.js Dashboard.',
          badge: 'Localhost',
          accent: 'rose',
        },
      ],
    },
    howItWorksSection: {
      eyebrow: 'How It Works',
      title: 'From zero to structured error tracking in minutes',
      copyCode: 'Copy Code',
      copied: 'Copied',
      steps: [
        {
          step: '01',
          title: 'Install & Initialize',
          desc: 'Install @catchkit-dev/sdk and the integration for your runtime. Call CatchKit.init() once at startup.',
        },
        {
          step: '02',
          title: 'Define & Ensure',
          desc: 'Register domain error groups with defineGroup() and replace manual checks with CatchKit.ensure.*.',
        },
        {
          step: '03',
          title: 'Launch Dashboard Locally',
          desc: 'Run npx @catchkit-dev/cli start and open localhost:4319 to inspect grouped issues, trends, and your registry.',
        },
      ],
    },
    docsSection: {
      eyebrow: 'Documentation',
      title: 'Official npm Packages & CLI Reference',
      subtitle:
        'All packages are published under @catchkit-dev/* with dual ESM/CJS builds, TypeScript types, and a standalone Dashboard CLI.',
      openFull: 'Open Full Documentation',
      cliTitle: 'CLI Commands (@catchkit-dev/cli)',
      packages: [
        {
          name: '@catchkit-dev/sdk',
          role: 'Core SDK (Registry, ensure, Handler, Redactor, Transport)',
          installCmd: 'npm install @catchkit-dev/sdk',
        },
        {
          name: '@catchkit-dev/integration-node',
          role: 'Automatic uncaughtException & unhandledRejection capture for Node.js',
          installCmd: 'npm install @catchkit-dev/sdk @catchkit-dev/integration-node',
        },
        {
          name: '@catchkit-dev/integration-browser',
          role: 'Automatic window.onerror & unhandledrejection capture for Browsers',
          installCmd: 'npm install @catchkit-dev/sdk @catchkit-dev/integration-browser',
        },
        {
          name: '@catchkit-dev/integration-express',
          role: 'Express error-handling middleware with request context extraction',
          installCmd: 'npm install @catchkit-dev/sdk @catchkit-dev/integration-express',
        },
        {
          name: '@catchkit-dev/integration-nestjs',
          role: 'NestJS global exception filter for structured API error capture',
          installCmd: 'npm install @catchkit-dev/sdk @catchkit-dev/integration-nestjs',
        },
        {
          name: '@catchkit-dev/cli',
          role: 'Standalone Local Server & Dashboard CLI (bundled runtime included)',
          installCmd: 'npm install -g @catchkit-dev/cli',
        },
        {
          name: 'dev.catchkit:catchkit-sdk (Java 17+)',
          role: 'Zero-dependency Java SDK for Core Java, JavaFX & Spring Boot',
          installCmd: 'Download catchkit-sdk-1.0.0.jar (/downloads/catchkit-sdk-1.0.0.jar)',
        },
      ],
      cliCommands: [
        { cmd: 'npx @catchkit-dev/cli start', desc: 'Start bundled Local Server (4318) & Dashboard (4319)' },
        { cmd: 'catchkit start [--port 4318 --ui-port 4319]', desc: 'Start servers with optional custom ports' },
        { cmd: 'catchkit open', desc: 'Open the CatchKit Dashboard directly in your browser' },
        { cmd: 'catchkit status', desc: 'Inspect server health, ports, and running state' },
        { cmd: 'catchkit doctor', desc: 'Verify Node.js version, bundled runtime, SQLite DB, and health' },
        { cmd: 'catchkit stop', desc: 'Gracefully stop the running local server and dashboard' },
        { cmd: 'catchkit reset', desc: 'Reset the local SQLite database (clear all issues & events)' },
        { cmd: 'catchkit help', desc: 'Display all available CLI commands and usage flags' },
      ],
    },
    faqSection: {
      eyebrow: '12 — FAQ',
      title: 'Frequently Asked Questions',
      subtitle:
        'Quick answers about CatchKit’s local-first architecture, standalone CLI, and supported runtimes.',
      items: [
        {
          question: 'What is CatchKit?',
          answer:
            'CatchKit is a local-first exception management and error intelligence toolkit for TypeScript and JavaScript applications. It combines a centralized Exception Registry, expressive ensure() contracts, automatic privacy redaction, and a standalone local dashboard & CLI.',
        },
        {
          question: 'How does CatchKit work?',
          answer:
            'You define domain error groups with CatchKit.defineGroup(), validate invariants with CatchKit.ensure.*, and install a lightweight integration (Node.js, Browser, Express, or NestJS). Captured errors are redacted for sensitive fields, enriched with stack traces and breadcrumbs, and batched to your local server.',
        },
        {
          question: 'Does it require a cloud service?',
          answer:
            'No. CatchKit is designed local-first: events are ingested by your local server on port 4318 and stored in a local SQLite database (~/.catchkit/catchkit.db) via Prisma, so your error data never leaves your machine.',
        },
        {
          question: 'Can I run the dashboard locally?',
          answer:
            'Yes! @catchkit-dev/cli v1.1.0 bundles both the local ingestion server and the Next.js Dashboard. Just run "npx @catchkit-dev/cli start" followed by "npx @catchkit-dev/cli open" on any machine.',
        },
        {
          question: 'Which environments are supported?',
          answer:
            'CatchKit provides dedicated zero-bloat npm packages under @catchkit-dev/* for Node.js (@catchkit-dev/integration-node), Browsers (@catchkit-dev/integration-browser), Express (@catchkit-dev/integration-express), and NestJS (@catchkit-dev/integration-nestjs), plus the core ESM/CJS SDK (@catchkit-dev/sdk).',
        },
        {
          question: 'How does CatchKit protect sensitive data?',
          answer:
            'PrivacyRedactor automatically scrubs common secret keys (passwords, tokens, API keys, cookies, authorization headers), masks .env values present in process.env, and supports custom privacy.extraKeys configured in CatchKit.init().',
        },
      ],
    },
    footer: {
      tagline: 'Local-First Error Intelligence',
      npm: 'npm (@catchkit-dev)',
      github: 'GitHub',
      faq: 'FAQ',
      license: 'MIT License',
    },
  },
  ar: {
    nav: {
      features: 'المميزات',
      howItWorks: 'كيف يعمل',
      docs: 'التوثيق',
      faq: 'الأسئلة',
      getStarted: 'ابدأ الآن',
    },
    hero: {
      pill: 'الإصدار v1.1.3 • حزم TypeScript و Java 17+ + لوحة تحكم مدمجة',
      titleStart: 'إدارة أخطاء ذكية ومحلية ',
      titleHighlight: 'لتطبيقات متعددة اللغات',
      subtitle:
        'تتبع أخطاء موحد لتطبيقات TypeScript و Node.js و المتصفح و Java 17+ و JavaFX و Spring Boot — مع سجل أخطاء مركزي، وعقود ensure()، وحماية تلقائية للأسرار، ولوحة تحكم محلية متكاملة.',
      ctaDocs: 'ابدأ والتوثيق الكامل',
      ctaGithub: 'نجوم GitHub',
      copy: 'نسخ',
      copied: 'تم النسخ',
      trust1: '0 اعتماديات خارجية في الـ SDK',
      trust2: 'حماية تلقائية لمفاتيح .env والتوكنات',
      trust3: 'لوحة تحكم جاهزة عبر npx @catchkit-dev/cli',
      windowTitle: 'localhost:4319 — لوحة تحكم CatchKit',
      windowStatus: 'محلي بالكامل',
    },
    featuresSection: {
      eyebrow: 'المميزات',
      title: 'كل ما تحتاجه لإدارة أخطاء منظمة ومتوقعة',
      subtitle:
        'صُمّمت لتبقى شيفرتك البرمجية نظيفة وتمنحك رؤية فورية وشاملة لكل استثناء على جهازك.',
      items: [
        {
          title: 'سجل استثناءات مركزي',
          description:
            'عرّف أخطاء مشروعك في مكان واحد عبر defineGroup() مع كود موحّد، ودرجة الخطورة، وحالة HTTP المناسبة.',
          badge: 'defineGroup()',
          accent: 'rose',
        },
        {
          title: 'عقود ensure() ومعالجة آمنة',
          description:
            'استبدل تكرار if/throw وتداخل try/catch بأسطر واضحة عبر CatchKit.ensure.* ودوال trySync و tryAsync.',
          badge: 'ensure.*',
          accent: 'emerald',
        },
        {
          title: 'إخفاء تلقائي للبيانات الحساسة',
          description:
            'يقوم PrivacyRedactor تلقائياً بإخفاء كلمات المرور والتوكنات وترويسات التفويض وقيم .env قبل إرسال الحدث.',
          badge: 'Zero-Leak',
          accent: 'sky',
        },
        {
          title: 'تحليل Stack Trace وتوليد البصمة',
          description:
            'يحلّل مسارات الأخطاء في Node.js والمتصفح ويجمّع التكرارات تلقائياً في Issues واضحة مع السياق والخطوات السابقة.',
          badge: 'StackTrace',
          accent: 'amber',
        },
        {
          title: 'إرسال مجمّع وموثوق',
          description:
            'يجمّع الأحداث في دفعات ويرسلها عبر HTTP مع إعادة المحاولة التلقائية ودعم الإغلاق الآمن via shutdown().',
          badge: 'HttpTransport',
          accent: 'emerald',
        },
        {
          title: 'لوحة تحكم محلية مدمجة بالـ CLI',
          description:
            'شغّل npx @catchkit-dev/cli start من أي مكان ليشتغل السيرفر المحلي وقاعدة SQLite والـ Dashboard فوراً.',
          badge: 'Localhost',
          accent: 'rose',
        },
      ],
    },
    howItWorksSection: {
      eyebrow: 'كيف يعمل',
      title: 'من الصفر إلى تتبع أخطاء احترافي في دقائق',
      copyCode: 'نسخ الكود',
      copied: 'تم النسخ',
      steps: [
        {
          step: '01',
          title: 'التثبيت والتهيئة',
          desc: 'ثبّت @catchkit-dev/sdk مع حزمة التكامل لبيئتك، واستدعِ CatchKit.init() مرة واحدة عند بدء التطبيق.',
        },
        {
          step: '02',
          title: 'التعريف والتحقق',
          desc: 'سجّل مجموعات الأخطاء عبر defineGroup() واستبدل الشروط اليدوية بعبارات CatchKit.ensure.* النظيفة.',
        },
        {
          step: '03',
          title: 'تشغيل الـ Dashboard محلياً',
          desc: 'نفّذ npx @catchkit-dev/cli start وافتح localhost:4319 لمراقبة الأخطاء والرسوم البيانية وسجل التعريفات.',
        },
      ],
    },
    docsSection: {
      eyebrow: 'التوثيق',
      title: 'حزم npm الرسمية ومرجع أوامر الـ CLI',
      subtitle:
        'جميع الحزم منشورة تحت النطاق @catchkit-dev/* بدعم كامل لـ ESM وCJS وملفات TypeScript مع لوحة تحكم مدمجة.',
      openFull: 'فتح التوثيق الكامل',
      cliTitle: 'أوامر سطر الأوامر (@catchkit-dev/cli)',
      packages: [
        {
          name: '@catchkit-dev/sdk',
          role: 'الحزمة الأساسية (Registry, ensure, Handler, Redactor, Transport)',
          installCmd: 'npm install @catchkit-dev/sdk',
        },
        {
          name: '@catchkit-dev/integration-node',
          role: 'التقاط أخطاء Node.js غير المعالجة تلقائياً',
          installCmd: 'npm install @catchkit-dev/sdk @catchkit-dev/integration-node',
        },
        {
          name: '@catchkit-dev/integration-browser',
          role: 'التقاط أخطاء المتصفح window.onerror و unhandledrejection تلقائياً',
          installCmd: 'npm install @catchkit-dev/sdk @catchkit-dev/integration-browser',
        },
        {
          name: '@catchkit-dev/integration-express',
          role: 'Middleware لتطبيقات Express مع التقاط سياق الطلبات',
          installCmd: 'npm install @catchkit-dev/sdk @catchkit-dev/integration-express',
        },
        {
          name: '@catchkit-dev/integration-nestjs',
          role: 'ExceptionFilter شامل لتطبيقات NestJS',
          installCmd: 'npm install @catchkit-dev/sdk @catchkit-dev/integration-nestjs',
        },
        {
          name: '@catchkit-dev/cli',
          role: 'أداة CLI مدمجة تحتوي على السيرفر المحلي والـ Dashboard جاهزة للتشغيل',
          installCmd: 'npm install -g @catchkit-dev/cli',
        },
        {
          name: 'dev.catchkit:catchkit-sdk (Java 17+)',
          role: 'حزمة Java بدون اعتماديات خارجية لـ Core Java و JavaFX و Spring Boot',
          installCmd: 'تحميل مباشر: /downloads/catchkit-sdk-1.0.0.jar',
        },
      ],
      cliCommands: [
        { cmd: 'npx @catchkit-dev/cli start', desc: 'تشغيل السيرفر المحلي (4318) ولوحة التحكم (4319) مباشرة' },
        { cmd: 'catchkit start [--port 4318 --ui-port 4319]', desc: 'تشغيل المنصة مع إمكانية تخصيص البورتات' },
        { cmd: 'catchkit open', desc: 'فتح لوحة تحكم CatchKit في المتصفح مباشرة' },
        { cmd: 'catchkit status', desc: 'فحص حالة التشغيل والروابط النشطة' },
        { cmd: 'catchkit doctor', desc: 'فحص نسخة Node.js والحزمة المدمجة وقاعدة البيانات وصحة السيرفر' },
        { cmd: 'catchkit stop', desc: 'إيقاف السيرفر المحلي ولوحة التحكم بأمان' },
        { cmd: 'catchkit reset', desc: 'تصفير قاعدة بيانات SQLite المحلية وحذف جميع الأحداث' },
        { cmd: 'catchkit help', desc: 'عرض جميع الأوامر المتاحة وخيارات الاستخدام' },
      ],
    },
    faqSection: {
      eyebrow: '12 — الأسئلة الشائعة',
      title: 'الأسئلة المتكررة',
      subtitle: 'إجابات سريعة حول طريقة عمل CatchKit وتشغيله محلياً والبيئات المدعومة.',
      items: [
        {
          question: 'ما هو CatchKit؟',
          answer:
            'CatchKit هو منصة محلية لإدارة الاستثناءات وتحليل الأخطاء في تطبيقات TypeScript وJavaScript، يجمع بين سجل أخطاء مركزي وعقود ensure() وحماية الخصوصية ولوحة تحكم محلية متكاملة.',
        },
        {
          question: 'كيف يعمل CatchKit؟',
          answer:
            'تعرّف مجموعات الأخطاء عبر CatchKit.defineGroup() وتتحقق من الشروط عبر CatchKit.ensure.* مع تفعيل تكامل بيئتك، ليقوم الـ SDK بتنقية البيانات الحساسة وإرسال الأخطاء بدفعات إلى السيرفر المحلي.',
        },
        {
          question: 'هل يحتاج إلى خدمة سحابية (Cloud)؟',
          answer:
            'لا إطلاقاً. CatchKit يعمل محلياً بالكامل: تُرسل الأحداث إلى سيرفرك المحلي على البورت 4318 وتُحفظ في قاعدة SQLite محلية (~/.catchkit/catchkit.db) بدون مغادرة بياناتك لجهازك.',
        },
        {
          question: 'هل يمكنني تشغيل الـ Dashboard محلياً على أي جهاز؟',
          answer:
            'نعم! الإصدار v1.1.0 من @catchkit-dev/cli يضم السيرفر المحلي والـ Dashboard مدمجين داخله. يكفي تشغيل npx @catchkit-dev/cli start ثم npx @catchkit-dev/cli open.',
        },
        {
          question: 'ما هي البيئات المدعومة؟',
          answer:
            'يدعم CatchKit بيئات Node.js وBrowser وExpress وNestJS عبر حزم مخصصة تحت @catchkit-dev/*، بالإضافة إلى الحزمة الأساسية @catchkit-dev/sdk بصيغتي ESM وCJS.',
        },
        {
          question: 'كيف يحمي CatchKit البيانات الحساسة؟',
          answer:
            'يقوم PrivacyRedactor تلقائياً بإخفاء الحقول الحساسة مثل كلمات المرور والتوكنات وقيم process.env، مع إمكانية إضافة حقول مخصصة عبر خيار privacy.extraKeys في CatchKit.init().',
        },
      ],
    },
    footer: {
      tagline: 'منصة ذكية محلية لإدارة الأخطاء',
      npm: 'npm (@catchkit-dev)',
      github: 'GitHub',
      faq: 'الأسئلة الشائعة',
      license: 'رخصة MIT',
    },
  },
};
