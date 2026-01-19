// Import with `import * as Sentry from "@sentry/node"` if you are using ESM
import * as Sentry from "@sentry/node";
import {nodeProfilingIntegration} from "@sentry/profiling-node"
Sentry.init({
  dsn: "https://e75620bdc2dfde37fe060d5edc7564c9@o4510722721644544.ingest.us.sentry.io/4510722728984576",
  // Setting this option to true will send default PII data to Sentry.
  // For example, automatic IP address collection on events
  sendDefaultPii: true,
  integrations: [
    nodeProfilingIntegration(),
    Sentry.mongooseIntegration()
  ],
});