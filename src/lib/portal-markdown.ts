import { fromMarkdown } from "mdast-util-from-markdown";
import type { Nodes } from "mdast";

export const escapeText = (s: string) => s.replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;").replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;").replaceAll("'", "&#39;");

function safeTarget(url: string) {
  if (!/^(?:https:\/\/|\/(?!\/))/i.test(url)) return null;
  try {
    const parsed = new URL(url, "https://www.chcomct.cn");
    if (parsed.protocol !== "https:" || parsed.username || parsed.password) return null;
    if (/^\/(?:images|_next\/image)(?:\/|$)|\.(?:gif|webp|png|avif|jpe?g|svg|bmp|tiff?)$/i.test(parsed.pathname)) return null;
    return parsed.href;
  } catch { return null; }
}

// Permit only structural Markdown. No raw HTML, embed, image, image caption,
// referenced image, or author-supplied CSS is carried to the reader or search.
export function publicBody(source: string, plain = false): string {
  const root = fromMarkdown(source);
  const text = (s: string) => plain ? s : escapeText(s);
  function visit(node: Nodes, depth: number): string {
    if (depth > 60) return "";
    const children = () => "children" in node
      ? node.children.map(child => visit(child, depth + 1)).join("") : "";
    const pair = (tag: string, inner: string, block = true) =>
      plain ? inner + (block ? "\n" : "") : "<" + tag + ">" + inner + "</" + tag + ">";
    switch (node.type) {
      case "root": return children();
      case "text": return text(node.value.replaceAll("瑜秀曈芯", "瑜秀瞳芯"));
      case "heading": return pair("h" + Math.max(2, node.depth), children());
      case "paragraph": return pair("p", children());
      case "strong": return pair("strong", children(), false);
      case "emphasis": return pair("em", children(), false);
      case "blockquote": return pair("blockquote", children());
      case "list": return pair(node.ordered ? "ol" : "ul", children());
      case "listItem": return pair("li", children());
      case "code": return pair("pre", pair("code", text(node.value), false));
      case "inlineCode": return pair("code", text(node.value), false);
      case "break": return plain ? "\n" : "<br>";
      case "thematicBreak": return plain ? "\n" : "<hr>";
      case "link": {
        const url = safeTarget(node.url);
        const label = children();
        if (!url && label === text(node.url)) return "";
        return plain || !url ? label :
          '<a rel="noopener noreferrer" href="' + escapeText(url) + '">' + label + "</a>";
      }
      case "linkReference": return children();
      default: return "";
    }
  }
  return visit(root, 0).trim();
}
