/** 首页输入框识别出的「直接打开对应工具」动作 */
export interface SmartAction {
  path: string;
  label: string;
  /** 打开目标页前写入 localStorage 的键值，沿用各工具页现有的持久化键 */
  storage?: Record<string, string>;
}

const BASE64_RE = /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/;

/** 根据粘贴或输入的内容推断该用哪个工具，识别不了返回 null */
export const detectSmartAction = (value: string): SmartAction | null => {
  const text = value.trim();

  if (text.length === 0) {
    return null;
  }

  if (/^https?:\/\//i.test(text)) {
    return { path: "/url", label: "用 URL 编解码工具打开", storage: { "url:input": text } };
  }

  if (/^(?:\d{10}|\d{13})$/.test(text)) {
    return { path: "/timestamp", label: "按时间戳解析", storage: { "timestamp:input": text } };
  }

  if (text.length >= 8 && text.length % 4 === 0 && /[A-Za-z]/.test(text) && BASE64_RE.test(text)) {
    return {
      path: "/base64",
      label: "用 Base-X 解码",
      storage: { "base64:input": text, "base64:direction": "decode" },
    };
  }

  return null;
};

/** 执行智能动作前，把内容写进目标页使用的本地存储键 */
export const applySmartAction = (action: SmartAction) => {
  if (!action.storage) {
    return;
  }

  for (const [key, value] of Object.entries(action.storage)) {
    try {
      // ahooks 的 useLocalStorageState 以 JSON 格式读写
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // 忽略无痕模式下的写入失败，目标页仍会正常打开
    }
  }
};
