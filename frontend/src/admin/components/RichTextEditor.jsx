import React, { useEffect } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import { StarterKit } from "@tiptap/starter-kit";
import { Underline } from "@tiptap/extension-underline";
import { Color } from "@tiptap/extension-color";
import { TextStyle } from "@tiptap/extension-text-style";
import { TextAlign } from "@tiptap/extension-text-align";
import { Highlight } from "@tiptap/extension-highlight";
import { Placeholder } from "@tiptap/extension-placeholder";
import {
  Bold,
  Italic,
  Underline as UnderlineIcon,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Highlighter,
  Undo,
  Redo,
} from "lucide-react";

export default function RichTextEditor({ value, onChange, placeholder = "Enter text..." }) {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: false, // Turn off headings to keep text inline/paragraph focused
      }),
      Underline,
      TextStyle,
      Color,
      TextAlign.configure({ types: ["paragraph"] }),
      Highlight.configure({ multicolor: true }),
      Placeholder.configure({ placeholder }),
    ],
    content: value || "",
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
  });

  // Sync value from props if changed externally (e.g. on reset or editing a different item)
  useEffect(() => {
    if (editor && value !== editor.getHTML()) {
      editor.commands.setContent(value || "");
    }
  }, [value, editor]);

  if (!editor) return null;

  return (
    <div className="border border-[#D6CFC0] rounded-xl overflow-hidden bg-white shadow-sm">
      {/* Mini Toolbar */}
      <div className="flex flex-wrap items-center gap-1 p-2 bg-[#F8F5EC] border-b border-[#EFEADC]">
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={`p-1.5 rounded hover:bg-[#EFEADC] text-slate-600 ${
            editor.isActive("bold") ? "bg-[#E5DFCE] text-[#B20600]" : ""
          }`}
          title="Bold"
        >
          <Bold size={14} />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={`p-1.5 rounded hover:bg-[#EFEADC] text-slate-600 ${
            editor.isActive("italic") ? "bg-[#E5DFCE] text-[#B20600]" : ""
          }`}
          title="Italic"
        >
          <Italic size={14} />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          className={`p-1.5 rounded hover:bg-[#EFEADC] text-slate-600 ${
            editor.isActive("underline") ? "bg-[#E5DFCE] text-[#B20600]" : ""
          }`}
          title="Underline"
        >
          <UnderlineIcon size={14} />
        </button>

        <div className="w-px h-5 bg-[#EFEADC] mx-1" />

        <button
          type="button"
          onClick={() => editor.chain().focus().setTextAlign("left").run()}
          className={`p-1.5 rounded hover:bg-[#EFEADC] text-slate-600 ${
            editor.isActive({ textAlign: "left" }) ? "bg-[#E5DFCE] text-[#B20600]" : ""
          }`}
          title="Align Left"
        >
          <AlignLeft size={14} />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().setTextAlign("center").run()}
          className={`p-1.5 rounded hover:bg-[#EFEADC] text-slate-600 ${
            editor.isActive({ textAlign: "center" }) ? "bg-[#E5DFCE] text-[#B20600]" : ""
          }`}
          title="Align Center"
        >
          <AlignCenter size={14} />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().setTextAlign("right").run()}
          className={`p-1.5 rounded hover:bg-[#EFEADC] text-slate-600 ${
            editor.isActive({ textAlign: "right" }) ? "bg-[#E5DFCE] text-[#B20600]" : ""
          }`}
          title="Align Right"
        >
          <AlignRight size={14} />
        </button>

        <div className="w-px h-5 bg-[#EFEADC] mx-1" />

        <input
          type="color"
          onInput={(e) => editor.chain().focus().setColor(e.target.value).run()}
          className="w-5 h-5 border-0 bg-transparent cursor-pointer"
          title="Text Color"
        />
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleHighlight().run()}
          className={`p-1.5 rounded hover:bg-[#EFEADC] text-slate-600 ${
            editor.isActive("highlight") ? "bg-[#E5DFCE] text-[#B20600]" : ""
          }`}
          title="Highlight Text"
        >
          <Highlighter size={14} />
        </button>

        <div className="flex-grow" />

        <button
          type="button"
          onClick={() => editor.chain().focus().undo().run()}
          className="p-1.5 rounded hover:bg-[#EFEADC] text-slate-600 hover:text-slate-900"
          title="Undo"
        >
          <Undo size={14} />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().redo().run()}
          className="p-1.5 rounded hover:bg-[#EFEADC] text-slate-600 hover:text-slate-900"
          title="Redo"
        >
          <Redo size={14} />
        </button>
      </div>

      {/* Editor Content */}
      <div className="p-3 min-h-[120px] max-h-[250px] overflow-y-auto text-slate-800 text-sm focus:outline-none bg-white">
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}
