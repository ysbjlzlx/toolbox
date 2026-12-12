import { useLocalStorageState } from "ahooks";
import type { FC } from "react";
import { useCallback } from "react";
import type { Content, Mode } from "vanilla-jsoneditor";

import VanillaJSONEditor from "@/components/VanillaJSONEditor.tsx";

import "./json-editor-theme.css";
import {
  DEFAULT_JSON_EDITOR_STATE,
  deserializeJsonEditorState,
  type JsonEditorState,
  jsonEditorStorageKey,
  normalizeJsonEditorState,
} from "./storage.ts";

interface Props {
  /** 标签标识，决定 localStorage 的键名 */
  tabKey: string;
}

const JsonEditor: FC<Props> = ({ tabKey }) => {
  const [state, setState] = useLocalStorageState<JsonEditorState>(jsonEditorStorageKey(tabKey), {
    defaultValue: DEFAULT_JSON_EDITOR_STATE,
    deserializer: deserializeJsonEditorState,
  });

  /** 只改 content，其余字段（mode / askToFormat）原样保留 */
  const handleChange = useCallback(
    (content: Content) => {
      setState((previous) => ({ ...normalizeJsonEditorState(previous), content }));
    },
    [setState],
  );

  const handleChangeMode = useCallback(
    (mode: Mode) => {
      setState((previous) => ({ ...normalizeJsonEditorState(previous), mode }));
    },
    [setState],
  );

  return (
    <VanillaJSONEditor
      mode={state.mode}
      content={state.content}
      onChange={handleChange}
      onChangeMode={handleChangeMode}
    />
  );
};

export default JsonEditor;
