import { md5 as MD5, sha1 as SHA1 } from "@noble/hashes/legacy.js";
import { sha256 as SHA256, sha512 as SHA512 } from "@noble/hashes/sha2.js";
import { bytesToHex } from "@noble/hashes/utils.js";
import type { FC } from "react";
import { useEffect, useState } from "react";

import InputCopyable from "@/components/InputCopyable.tsx";
import PageContainer from "@/components/PageContainer";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";

interface HashResult {
  md5?: string;
  sha1?: string;
  sha256?: string;
  sha512?: string;
}

const emptyResult: HashResult = { md5: "", sha1: "", sha256: "", sha512: "" };

export const Component: FC = () => {
  const [plainText, setPlainText] = useState<string>("");
  const [hashResult, setHashResult] = useState<HashResult>(emptyResult);

  useEffect(() => {
    if (!plainText) {
      setHashResult(emptyResult);
      return;
    }
    const bytes = new TextEncoder().encode(plainText);
    setHashResult({
      md5: bytesToHex(MD5(bytes)),
      sha1: bytesToHex(SHA1(bytes)),
      sha256: bytesToHex(SHA256(bytes)),
      sha512: bytesToHex(SHA512(bytes)),
    });
  }, [plainText]);

  return (
    <PageContainer size="narrow">
      <Card>
        <CardContent className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <Textarea
              value={plainText}
              className="min-h-24 bg-background font-mono text-sm"
              placeholder="输入原文，实时计算摘要"
              onChange={(event) => {
                setPlainText(event.target.value);
              }}
            />
            <p className="text-right text-xs text-muted-foreground tabular-nums">{plainText.length} 字符</p>
          </div>

          <div className="-mx-3 divide-y divide-border">
            <InputCopyable tag="MD5" value={hashResult.md5} />
            <InputCopyable tag="SHA1" value={hashResult.sha1} />
            <InputCopyable tag="SHA256" value={hashResult.sha256} />
            <InputCopyable tag="SHA512" value={hashResult.sha512} />
          </div>
        </CardContent>
      </Card>
    </PageContainer>
  );
};
