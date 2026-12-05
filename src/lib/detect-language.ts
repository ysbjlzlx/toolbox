import hljs from "highlight.js/lib/core";
import bash from "highlight.js/lib/languages/bash";
import clojure from "highlight.js/lib/languages/clojure";
import coffeescript from "highlight.js/lib/languages/coffeescript";
import cpp from "highlight.js/lib/languages/cpp";
import csharp from "highlight.js/lib/languages/csharp";
import csp from "highlight.js/lib/languages/csp";
import css from "highlight.js/lib/languages/css";
import dart from "highlight.js/lib/languages/dart";
import dockerfile from "highlight.js/lib/languages/dockerfile";
import elixir from "highlight.js/lib/languages/elixir";
import fsharp from "highlight.js/lib/languages/fsharp";
import go from "highlight.js/lib/languages/go";
import graphql from "highlight.js/lib/languages/graphql";
import groovy from "highlight.js/lib/languages/groovy";
import handlebars from "highlight.js/lib/languages/handlebars";
import ini from "highlight.js/lib/languages/ini";
import java from "highlight.js/lib/languages/java";
import javascript from "highlight.js/lib/languages/javascript";
import json from "highlight.js/lib/languages/json";
import julia from "highlight.js/lib/languages/julia";
import kotlin from "highlight.js/lib/languages/kotlin";
import less from "highlight.js/lib/languages/less";
import lua from "highlight.js/lib/languages/lua";
import markdown from "highlight.js/lib/languages/markdown";
import mipsasm from "highlight.js/lib/languages/mipsasm";
import objectivec from "highlight.js/lib/languages/objectivec";
import perl from "highlight.js/lib/languages/perl";
import pgsql from "highlight.js/lib/languages/pgsql";
import php from "highlight.js/lib/languages/php";
import powershell from "highlight.js/lib/languages/powershell";
import protobuf from "highlight.js/lib/languages/protobuf";
import python from "highlight.js/lib/languages/python";
import r from "highlight.js/lib/languages/r";
import ruby from "highlight.js/lib/languages/ruby";
import rust from "highlight.js/lib/languages/rust";
import scala from "highlight.js/lib/languages/scala";
import scheme from "highlight.js/lib/languages/scheme";
import scss from "highlight.js/lib/languages/scss";
import sql from "highlight.js/lib/languages/sql";
import swift from "highlight.js/lib/languages/swift";
import tcl from "highlight.js/lib/languages/tcl";
import twig from "highlight.js/lib/languages/twig";
import typescript from "highlight.js/lib/languages/typescript";
import vbnet from "highlight.js/lib/languages/vbnet";
import verilog from "highlight.js/lib/languages/verilog";
import xml from "highlight.js/lib/languages/xml";
import yaml from "highlight.js/lib/languages/yaml";

/**
 * 注册时直接用 monaco 的语言 id 作为 hljs 语言名，
 * 这样 `highlightAuto` 的返回可直接喂给编辑器，不需要额外的映射表。
 * 只注册 monaco 能高亮的语言，识别出无法高亮的语言没有意义。
 */
hljs.registerLanguage("bash", bash);
hljs.registerLanguage("clojure", clojure);
hljs.registerLanguage("coffee", coffeescript);
hljs.registerLanguage("cpp", cpp);
hljs.registerLanguage("csharp", csharp);
hljs.registerLanguage("csp", csp);
hljs.registerLanguage("css", css);
hljs.registerLanguage("dart", dart);
hljs.registerLanguage("dockerfile", dockerfile);
hljs.registerLanguage("elixir", elixir);
hljs.registerLanguage("fsharp", fsharp);
hljs.registerLanguage("go", go);
hljs.registerLanguage("graphql", graphql);
hljs.registerLanguage("groovy", groovy);
hljs.registerLanguage("handlebars", handlebars);
hljs.registerLanguage("ini", ini);
hljs.registerLanguage("java", java);
hljs.registerLanguage("javascript", javascript);
hljs.registerLanguage("json", json);
hljs.registerLanguage("julia", julia);
hljs.registerLanguage("kotlin", kotlin);
hljs.registerLanguage("less", less);
hljs.registerLanguage("lua", lua);
hljs.registerLanguage("markdown", markdown);
hljs.registerLanguage("mips", mipsasm);
hljs.registerLanguage("objective-c", objectivec);
hljs.registerLanguage("perl", perl);
hljs.registerLanguage("pgsql", pgsql);
hljs.registerLanguage("php", php);
hljs.registerLanguage("powershell", powershell);
hljs.registerLanguage("protobuf", protobuf);
hljs.registerLanguage("python", python);
hljs.registerLanguage("r", r);
hljs.registerLanguage("ruby", ruby);
hljs.registerLanguage("rust", rust);
hljs.registerLanguage("scala", scala);
hljs.registerLanguage("scheme", scheme);
hljs.registerLanguage("scss", scss);
hljs.registerLanguage("sql", sql);
hljs.registerLanguage("swift", swift);
hljs.registerLanguage("tcl", tcl);
hljs.registerLanguage("twig", twig);
hljs.registerLanguage("typescript", typescript);
hljs.registerLanguage("vb", vbnet);
hljs.registerLanguage("systemverilog", verilog);
hljs.registerLanguage("xml", xml);
hljs.registerLanguage("yaml", yaml);

/** HTML 与 XML 共用一套语法，靠标签特征区分 */
const HTML_HINT = /<(!doctype\s+html|html|head|body|div|span|p|a|img|script|style|table|form|input|button)\b/i;

/**
 * 第一轮只在常见语言里判定。
 * hljs 的打分衡量的是「高亮信息量」而不是分类置信度，语言集合越大越容易被
 * 关键字密集的语言抢走（实测一段 Python 在全量集合里会被判成 pgsql 8 分、python 仅 5 分）。
 */
const PRIMARY_LANGUAGES = [
  "json",
  "xml",
  "javascript",
  "typescript",
  "python",
  "css",
  "markdown",
  "sql",
  "yaml",
  "bash",
  "go",
  "rust",
  "java",
  "csharp",
  "cpp",
  "php",
  "ruby",
  "kotlin",
  "swift",
];

/** 第一轮的采纳门槛，低于此分数说明命中只是零散符号，不足以下结论 */
const PRIMARY_RELEVANCE = 5;

/** 全量兜底的门槛更高，避免罕见语言靠零散关键字抢走判定 */
const FALLBACK_RELEVANCE = 10;

/** 只取开头一段参与判定，长文本全量打分只会拖慢输入 */
const MAX_SAMPLE = 10000;

export interface DetectedLanguage {
  /** monaco 语言 id */
  language: string;
  /** hljs 的相关性得分，越大越可信 */
  relevance: number;
}

const normalize = (result: { language?: string; relevance: number }, text: string): DetectedLanguage | null => {
  if (!result.language) {
    return null;
  }

  if (result.language === "xml" && HTML_HINT.test(text.slice(0, 2000))) {
    return { language: "html", relevance: result.relevance };
  }

  return { language: result.language, relevance: result.relevance };
};

/**
 * 根据代码内容猜测语言，返回 null 表示判断不可信、应保持当前选择。
 * JSON 走语法解析而不是打分，因为 hljs 对短 JSON 会给出明显错误的结果。
 */
export const detectLanguage = (raw: string): DetectedLanguage | null => {
  const text = raw.trim();
  if (text.length < 8) {
    return null;
  }

  if (text.startsWith("{") || text.startsWith("[")) {
    try {
      JSON.parse(text);
      return { language: "json", relevance: Number.POSITIVE_INFINITY };
    } catch {
      // 不是合法 JSON，继续按语法打分
    }
  }

  const sample = text.slice(0, MAX_SAMPLE);

  const primary = hljs.highlightAuto(sample, PRIMARY_LANGUAGES);
  if (primary.language && primary.relevance >= PRIMARY_RELEVANCE) {
    return normalize(primary, text);
  }

  const fallback = hljs.highlightAuto(sample);
  if (fallback.language && fallback.relevance >= FALLBACK_RELEVANCE) {
    return normalize(fallback, text);
  }

  return null;
};

/** 格式化页真正支持的语言，识别范围收窄到这些，避免「识别出来却格式化不了」 */
export type FormatLanguage = "json" | "json5" | "yaml" | "xml" | "css" | "html" | "markdown" | "groovy";

/** hljs 语言 id 到格式化解析器的映射，scss / less 统一按 css 处理 */
const FORMATTER_LANGUAGE_MAP: Record<string, FormatLanguage> = {
  css: "css",
  groovy: "groovy",
  json: "json",
  less: "css",
  markdown: "markdown",
  scss: "css",
  xml: "xml",
  yaml: "yaml",
};

/** 参与打分的 hljs 语言，集合小，门槛可以比全量识别低一些 */
const FORMATTABLE_LANGUAGES = Object.keys(FORMATTER_LANGUAGE_MAP);

const FORMATTER_RELEVANCE = 5;

/**
 * 面向格式化页的语言判定：结果一定落在支持格式化的语言里，
 * 判不出来返回 null，由调用方保持当前选择。
 */
export const detectFormatLanguage = (raw: string): FormatLanguage | null => {
  const text = raw.trim();
  if (text.length < 8) {
    return null;
  }

  if (text.startsWith("{") || text.startsWith("[")) {
    try {
      JSON.parse(text);
      return "json";
    } catch {
      // 结构像 JSON 但带注释或单引号，按 JSON5 处理
      if (/[}\]]$/.test(text)) {
        return "json5";
      }
    }
  }

  const sample = text.slice(0, MAX_SAMPLE);
  const result = hljs.highlightAuto(sample, FORMATTABLE_LANGUAGES);
  if (result.language && result.relevance >= FORMATTER_RELEVANCE) {
    if (result.language === "xml" && HTML_HINT.test(text.slice(0, 2000))) {
      return "html";
    }

    // hljs 会因为零散的方括号、逗号把普通代码判成 json，这里要求 json 必须有对象或数组结构
    if (result.language === "json" && /^[[{]/.test(text)) {
      return "json";
    }

    // css 同理：没有花括号的代码不可能是样式表，Python 这类缩进代码很容易被误判过来
    if (result.language === "css" && /[{}]/.test(text)) {
      return "css";
    }

    if (result.language !== "json" && result.language !== "css") {
      return FORMATTER_LANGUAGE_MAP[result.language] ?? null;
    }
  }

  // groovy 的关键字密度低，多语言打分里常被 json、yaml 抢走，单独复核一次
  const groovyScore = hljs.highlight(sample, { ignoreIllegals: true, language: "groovy" }).relevance;
  if (groovyScore >= FORMATTER_RELEVANCE) {
    return "groovy";
  }

  // 兜底看 groovy 的 `def x = ...` 写法；不能用闭包箭头，JS 箭头函数也长这样
  if (/\bdef\s+\w+\s*=/.test(sample)) {
    return "groovy";
  }

  return null;
};
