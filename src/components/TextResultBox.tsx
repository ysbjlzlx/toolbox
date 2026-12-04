import type { FC } from "react";
import CopyTextButton from "@/components/CopyTextButton";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";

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
          className="bg-background max-h-60 min-h-32 resize-y font-mono text-sm"
        />
        <p className="text-muted-foreground text-right text-xs tabular-nums">{text.length} 字符</p>
      </CardContent>
    </Card>
  );
};
export default TextResultBox;
