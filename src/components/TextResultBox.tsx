import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@workspace/ui/components/card";
import { Textarea } from "@workspace/ui/components/textarea";
import type { FC } from "react";

import CopyTextButton from "@/components/CopyTextButton";

interface Props {
  title: string;
  text: string;
}

const TextResultBox: FC<Props> = ({ text, title }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm">{title}</CardTitle>
        <CardAction>
          <CopyTextButton text={text} />
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-col gap-2">
        <Textarea
          readOnly
          value={text}
          rows={6}
          className="max-h-60 min-h-32 resize-y bg-background font-mono text-sm"
        />
        <p className="text-right text-xs text-muted-foreground tabular-nums">{text.length} 字符</p>
      </CardContent>
    </Card>
  );
};
export default TextResultBox;
