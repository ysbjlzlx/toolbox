import { loader } from "@monaco-editor/react";
import * as monaco from "monaco-editor";

// 让 Monaco 使用随站点打包的实例与 worker，避免运行时从 CDN 拉取
self.MonacoEnvironment = {
  getWorker(_moduleId, label) {
    switch (label) {
      case "json": {
        return new Worker(new URL("monaco-editor/languages/features/json/json.worker.js", import.meta.url), {
          type: "module",
        });
      }
      case "css":
      case "scss":
      case "less": {
        return new Worker(new URL("monaco-editor/languages/features/css/css.worker.js", import.meta.url), {
          type: "module",
        });
      }
      case "html":
      case "handlebars":
      case "razor": {
        return new Worker(new URL("monaco-editor/languages/features/html/html.worker.js", import.meta.url), {
          type: "module",
        });
      }
      case "typescript":
      case "javascript": {
        return new Worker(new URL("monaco-editor/languages/features/typescript/ts.worker.js", import.meta.url), {
          type: "module",
        });
      }
      default: {
        return new Worker(new URL("monaco-editor/editor/editor.worker.js", import.meta.url), { type: "module" });
      }
    }
  },
};

loader.config({ monaco });
