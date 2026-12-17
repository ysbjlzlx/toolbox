import { TiptapEditor } from "@workspace/tiptap-editor";
import type { FC } from "react";

import { ToolPage } from "@/components/ToolPage";

const content = `
  <h2>
    Hi there,
  </h2>
  <p>
    this is a <em>basic</em> example of <strong>tiptap</strong>. Sure, there are all kind of basic text styles you’d
    probably expect from a text editor. But wait until you see the lists:
  </p>
  <ul>
    <li>
      That’s a bullet list with one …
    </li>
    <li>
      … or two list items.
    </li>
  </ul>
  <p>
    Isn’t that great? And all of that is editable. But wait, there’s more. Let’s try a code block:
  </p>
  <pre><code class="language-css">body {
    display: none;
  }</code></pre>
  <p>
    <u>I know</u>, I know, this is impressive. It’s only the tip of the iceberg though. Give it a try and click a little bit
    around. Don’t forget to check the other examples too.
  </p>
  <blockquote>
    Wow, that’s amazing. Good work, boy! 👏
    <br/>
    — Mom
  </blockquote>
`;

export const Component: FC = () => (
  <ToolPage size="wide" fill title="Tiptap 编辑器" description="代码块高亮、上下标与文本标记的富文本编辑器">
    <TiptapEditor content={content} />
  </ToolPage>
);
