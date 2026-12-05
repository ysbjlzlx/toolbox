import groovyBeautify from "groovy-beautify";
import type { Plugin } from "prettier";
import prettier from "prettier/standalone";
import xmlFormat from "xml-formatter";

export type parser = "json" | "json5" | "yaml" | "xml" | "css" | "html" | "markdown" | "groovy";

/**
 * prettier 的插件按需加载：只有真正用到某类语言时才把对应插件拉下来。
 * babel / estree 是多数 parser 的公共依赖，css / html / markdown 各自还有独立插件。
 */
const loadPrettierPlugins = async (target: parser): Promise<Plugin[]> => {
  const [babel, estree] = await Promise.all([import("prettier/plugins/babel"), import("prettier/plugins/estree")]);
  const base = [babel.default as Plugin, estree.default as Plugin];

  switch (target) {
    case "yaml": {
      return [...base, (await import("prettier/plugins/yaml")).default as Plugin];
    }
    case "css": {
      return [...base, (await import("prettier/plugins/postcss")).default as Plugin];
    }
    case "html": {
      return [...base, (await import("prettier/plugins/html")).default as Plugin];
    }
    case "markdown": {
      return [...base, (await import("prettier/plugins/markdown")).default as Plugin];
    }
    default: {
      return base;
    }
  }
};

export const format = async (value: string, target: parser) => {
  if (target === "groovy") {
    return groovyBeautify(value);
  }
  if (target === "xml") {
    return xmlFormat(value, {
      collapseContent: true,
    });
  }
  try {
    return await prettier.format(value, {
      parser: target,
      plugins: await loadPrettierPlugins(target),
    });
  } catch (e) {
    console.error(e);
  }
  return value;
};
