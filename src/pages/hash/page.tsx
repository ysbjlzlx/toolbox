import { md5 as MD5, sha1 as SHA1 } from "@noble/hashes/legacy.js";
import { sha256 as SHA256, sha512 as SHA512 } from "@noble/hashes/sha2.js";
import { bytesToHex } from "@noble/hashes/utils.js";
import { Textarea } from "@workspace/ui/components/textarea";
import { useLocalStorageState } from "ahooks";
import type { FC } from "react";
import { useMemo } from "react";

import InputCopyable from "@/components/InputCopyable.tsx";
import { ConversionLayout, ToolPage, ToolPanel } from "@/components/ToolPage";

interface HashResult {
  md5?: string;
  sha1?: string;
  sha256?: string;
  sha512?: string;
}

const emptyResult: HashResult = { md5: "", sha1: "", sha256: "", sha512: "" };

export const Component: FC = () => {
  // 刷新后保留上次输入，方便对照同一条内容
  const [plainText, setPlainText] = useLocalStorageState<string>("hash:input", { defaultValue: "" });

  const hashResult = useMemo<HashResult>(() => {
    if (!plainText) {
      return emptyResult;
    }
    const bytes = new TextEncoder().encode(plainText);
    return {
      md5: bytesToHex(MD5(bytes)),
      sha1: bytesToHex(SHA1(bytes)),
      sha256: bytesToHex(SHA256(bytes)),
      sha512: bytesToHex(SHA512(bytes)),
    };
  }, [plainText]);

  return (
    <ToolPage title="Hashing 摘要" description="计算 MD5 / SHA1 / SHA256 / SHA512，全部在浏览器本地完成">
      <ConversionLayout>
        <ToolPanel title="原文">
          <Textarea
            value={plainText}
            className="min-h-56 font-mono text-sm"
            placeholder="输入原文，实时计算摘要"
            onChange={(event) => {
              setPlainText(event.target.value);
            }}
          />
          <p className="text-right text-xs text-muted-foreground tabular-nums">{plainText.length} 字符</p>
        </ToolPanel>

        <ToolPanel title="摘要">
          <div className="-mx-2 divide-y divide-border">
            <InputCopyable
              tag="MD5"
              value={hashResult.md5}
              emptyText="输入原文后实时计算"
              className="hover:bg-transparent"
            />
            <InputCopyable
              tag="SHA1"
              value={hashResult.sha1}
              emptyText="输入原文后实时计算"
              className="hover:bg-transparent"
            />
            <InputCopyable
              tag="SHA256"
              value={hashResult.sha256}
              emptyText="输入原文后实时计算"
              className="hover:bg-transparent"
            />
            <InputCopyable
              tag="SHA512"
              value={hashResult.sha512}
              emptyText="输入原文后实时计算"
              className="hover:bg-transparent"
            />
          </div>
        </ToolPanel>
      </ConversionLayout>
    </ToolPage>
  );
};
