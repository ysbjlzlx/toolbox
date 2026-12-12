import * as LosslessJSON from "lossless-json";
import { useEffect, useRef } from "react";
import {
  createJSONEditor,
  type JSONEditorPropsOptional,
  type JsonEditor,
  javascriptQueryLanguage,
  lodashQueryLanguage,
  type MenuItem,
  Mode,
  type RenderMenuContext,
  type TextContent,
} from "vanilla-jsoneditor";

/** 工具栏里的「JSON.parse」按钮图标，代码较长，单独提出来 */
const parseIcon: NonNullable<Extract<MenuItem, { type: "button" }>["icon"]> = {
  prefix: "fas",
  icon: [
    512,
    512,
    [],
    "",
    "m320,488c0,9.5 -5.6,18.1 -14.2,21.9s-18.8,2.3 -25.8,-4.1l-80,-72c-5.1,-4.6 -7.9,-11 -7.9,-17.8s2.9,-13.3 7.9,-17.8l80,-72c7,-6.3 17.2,-7.9 25.8,-4.1s14.2,12.4 14.2,21.9l0,40l16,0c35.3,0 64,-28.7 64,-64l0,-166.7c-28.3,-12.3 -48,-40.5 -48,-73.3c0,-44.2 35.8,-80 80,-80s80,35.8 80,80c0,32.8 -19.7,61 -48,73.3l0,166.7c0,70.7 -57.3,128 -128,128l-16,0l0,40zm136,-408a24,24 0 1 0 -48,0a24,24 0 1 0 48,0zm-264,-56c0,-9.5 5.6,-18.1 14.2,-21.9s18.8,-2.3 25.8,4.1l80,72c5.1,4.6 7.9,11 7.9,17.8s-2.9,13.3 -7.9,17.8l-80,72c-7,6.3 -17.2,7.9 -25.8,4.1s-14.2,-12.4 -14.2,-21.9l0,-40l-16,0c-35.3,0 -64,28.7 -64,64l0,166.7c28.3,12.3 48,40.5 48,73.3c0,44.2 -35.8,80 -80,80s-80,-35.8 -80,-80c0,-32.8 19.7,-61 48,-73.3l0,-166.7c0,-70.7 57.3,-128 128,-128l16,0l0,-40zm-136,408a24,24 0 1 0 48,0a24,24 0 1 0 -48,0z",
  ],
  iconName: "code-compare",
};

/** 取文本模式下的纯文本；其他模式返回 undefined */
const readText = (editor: JsonEditor | undefined) => {
  if (!editor) {
    return undefined;
  }
  const content = editor.get() as TextContent;
  return typeof content.text === "string" ? content.text : undefined;
};

/** 文本内容是带引号的 JSON 字符串时，才允许点「JSON.parse」 */
const canParse = (editor: JsonEditor | undefined, mode: Mode) => {
  const text = readText(editor);
  return mode === Mode.text && !!text && text.startsWith('"') && text.endsWith('"');
};

const VanillaJSONEditor = ({ mode, content, onChange, onChangeMode }: JSONEditorPropsOptional) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const editorRef = useRef<JsonEditor>(undefined);
  // 编辑器实例只创建一次，回调要拿最新的一份
  const onChangeRef = useRef(onChange);

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  // 编辑器实例只创建一次，之后靠 updateProps 同步，避免每次渲染都重建
  useEffect(() => {
    const target = containerRef.current;
    if (!target) {
      return;
    }

    const editor = createJSONEditor({
      target,
      props: {
        parser: LosslessJSON,
        queryLanguages: [javascriptQueryLanguage, lodashQueryLanguage],
        onRenderMenu: (items: MenuItem[], context: RenderMenuContext) => {
          const parseButton: MenuItem = {
            type: "button",
            title: "JSON.parse",
            icon: parseIcon,
            disabled: context.readOnly || !canParse(editorRef.current, context.mode),
            onClick: () => {
              const text = readText(editorRef.current);
              if (!text) {
                return;
              }
              // 解析后把外层引号去掉，同时通知外部，否则持久化拿不到这次变更
              const next: TextContent = { text: String(LosslessJSON.parse(text)) };
              const previous = editorRef.current?.get() ?? { text };
              editorRef.current?.updateProps({ content: next });
              onChangeRef.current?.(next, previous, { contentErrors: undefined, patchResult: undefined });
            },
          };

          return [...items, parseButton];
        },
      },
    });

    editorRef.current = editor;

    return () => {
      editor.destroy();
      editorRef.current = undefined;
    };
  }, []);

  // 只跟随真正需要的 props 同步，父组件因其他状态重渲染时不做多余的 updateProps
  useEffect(() => {
    editorRef.current?.updateProps({ mode, content, onChange, onChangeMode });
  }, [mode, content, onChange, onChangeMode]);

  return <div className="json-editor h-full w-full" ref={containerRef} />;
};

export default VanillaJSONEditor;
