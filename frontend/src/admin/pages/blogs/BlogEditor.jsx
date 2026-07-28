import React, { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { useEditor, EditorContent } from "@tiptap/react";
import { StarterKit } from "@tiptap/starter-kit";
import { Table } from "@tiptap/extension-table";
import { TableRow } from "@tiptap/extension-table-row";
import { TableHeader } from "@tiptap/extension-table-header";
import { TableCell } from "@tiptap/extension-table-cell";
import { Image } from "@tiptap/extension-image";
import { Link as LinkExtension } from "@tiptap/extension-link";
import { Youtube } from "@tiptap/extension-youtube";
import { Color } from "@tiptap/extension-color";
import { TextStyle } from "@tiptap/extension-text-style";
import { TextAlign } from "@tiptap/extension-text-align";
import { Highlight } from "@tiptap/extension-highlight";
import { Underline } from "@tiptap/extension-underline";
import { CharacterCount } from "@tiptap/extension-character-count";
import { Placeholder } from "@tiptap/extension-placeholder";
import api from "../../../utils/api";
import {
  ArrowLeft,
  Bold,
  Italic,
  Underline as UnderlineIcon,
  Strikethrough,
  Heading1,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Quote,
  Code,
  Undo,
  Redo,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  Grid,
  Youtube as YoutubeIcon,
  Image as ImageIcon,
  Link as LinkIcon,
  Highlighter,
  Trash2,
  Plus,
  ArrowRight,
  Save,
} from "lucide-react";

export default function BlogEditor() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const isEditMode = !!slug;

  const [title, setTitle] = useState("");
  const [tag, setTag] = useState("NEWS");
  const [img, setImg] = useState("");
  const [author, setAuthor] = useState("Tycod Autotech");
  const [date, setDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split("T")[0];
  });
  const [time, setTime] = useState("3 min read");
  const [isPublished, setIsPublished] = useState(true);
  const [metaTitle, setMetaTitle] = useState("");
  const [headerScripts, setHeaderScripts] = useState("");
  const [canonicalUrl, setCanonicalUrl] = useState("");
  const [keywords, setKeywords] = useState("");
  const [customSlug, setCustomSlug] = useState("");
  const [whyChooseInput, setWhyChooseInput] = useState("");
  const [whyChooseList, setWhyChooseList] = useState([]);
  const [highlightTitle, setHighlightTitle] = useState("");
  const [highlightDesc, setHighlightDesc] = useState("");
  const [highlightsList, setHighlightsList] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(isEditMode);

  // 12 Extensions Configured
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: { levels: [1, 2, 3] },
        codeBlock: false, // Turn off basic to avoid conflicts with code block extensions
      }),
      Table.configure({ resizable: true }),
      TableRow,
      TableHeader,
      TableCell,
      Image.configure({
        allowBase64: true,
        HTMLAttributes: {
          class: "editor-img",
        },
      }),
      LinkExtension.configure({ openOnClick: false }),
      Youtube.configure({ width: 640, height: 480 }),
      TextStyle,
      Color,
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      Highlight.configure({ multicolor: true }),
      Underline,
      CharacterCount,
      Placeholder.configure({ placeholder: "Write your blog content here..." }),
    ],
    content: "",
    editorProps: {
      handlePaste(view, event) {
        const items = event.clipboardData?.items;
        if (!items) return false;

        for (const item of items) {
          if (item.type.startsWith("image/")) {
            event.preventDefault();
            const file = item.getAsFile();
            if (!file) continue;

            const formData = new FormData();
            formData.append("file", file);

            // Use the statically imported api client
            api
              .post("/upload", formData, {
                headers: { "Content-Type": "multipart/form-data" },
              })
              .then(({ data }) => {
                view.dispatch(
                  view.state.tr.replaceSelectionWith(
                    view.state.schema.nodes.image.create({ src: data.url })
                  )
                );
              })
              .catch(() => alert("Pasted image upload failed"));
            return true;
          }
        }
        return false;
      },
    },
  });

  // Load existing blog data in edit mode
  useEffect(() => {
    if (!isEditMode) return;

    const fetchBlogDetails = async () => {
      try {
        const { data } = await api.get(`/blogs/${slug}`);
        setTitle(data.title);
        setTag(data.tag);
        setImg(data.img);
        setAuthor(data.author);
        
        // Normalize date to YYYY-MM-DD format for HTML date picker compatibility
        if (data.date) {
          if (/^\d{4}$/.test(data.date)) {
            setDate(`${data.date}-01-01`);
          } else {
            const parsedDate = new Date(data.date);
            if (!isNaN(parsedDate.getTime())) {
              setDate(parsedDate.toISOString().split("T")[0]);
            } else {
              setDate(data.date);
            }
          }
        } else {
          setDate("");
        }

        setTime(data.time);
        setIsPublished(data.isPublished);
        setMetaTitle(data.metaTitle || "");
        setHeaderScripts(data.headerScripts || "");
        setCanonicalUrl(data.canonicalUrl || "");
        setKeywords(data.keywords || "");
        setCustomSlug(data.customSlug || data.slug || "");
        setWhyChooseList(data.whyChoose || []);
        setHighlightsList(data.highlights || []);

        if (editor && data.content) {
          // If it was an array (original data structure), convert to paragraphs html
          if (Array.isArray(data.content)) {
            const html = data.content.map((p) => `<p>${p}</p>`).join("");
            editor.commands.setContent(html);
          } else {
            editor.commands.setContent(data.content);
          }
        }
      } catch (error) {
        console.error("Error loading blog details", error);
      } finally {
        setLoading(false);
      }
    };

    if (editor) {
      fetchBlogDetails();
    }
  }, [slug, editor, isEditMode]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-[#B20600]"></div>
      </div>
    );
  }

  // Upload blog thumbnail
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const { data } = await api.post("/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setImg(data.url);
    } catch (error) {
      alert("Image upload failed");
      console.error(error);
    } finally {
      setUploading(false);
    }
  };

  // Editor Inline Image Insertion
  const handleInsertEditorImage = async () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.onchange = async (e) => {
      const file = e.target.files[0];
      if (!file) return;

      const formData = new FormData();
      formData.append("file", file);

      try {
        const { data } = await api.post("/upload", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        editor.chain().focus().setImage({ src: data.url }).run();
      } catch (error) {
        alert("Image upload failed");
      }
    };
    input.click();
  };

  // YouTube Video Embed
  const handleInsertYoutube = () => {
    const url = prompt("Enter YouTube Video URL:");
    if (url) {
      editor.commands.setYoutubeVideo({ src: url });
    }
  };

  // Hyperlink Insertion
  const handleInsertLink = () => {
    const url = prompt("Enter Link URL (e.g. https://google.com):");
    if (url) {
      editor.chain().focus().setLink({ href: url }).run();
    }
  };

  // Save/Publish Blog
  const handleSave = async () => {
    if (!title) {
      alert("Title is required");
      return;
    }

    if (!editor) return;
    const contentHtml = editor.getHTML();

    setSaving(true);
    const blogPayload = {
      title,
      tag,
      img,
      author,
      date,
      time,
      content: contentHtml,
      whyChoose: whyChooseList,
      highlights: highlightsList,
      isPublished,
      metaTitle,
      headerScripts,
      canonicalUrl,
      keywords,
      customSlug,
    };

    try {
      if (isEditMode) {
        await api.put(`/blogs/${slug}`, blogPayload);
      } else {
        await api.post("/blogs", blogPayload);
      }
      navigate("/admin/blogs");
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Failed to save blog post");
    } finally {
      setSaving(false);
    }
  };

  // Why Choose List management
  const addWhyChooseItem = () => {
    if (!whyChooseInput.trim()) return;
    setWhyChooseList([...whyChooseList, whyChooseInput.trim()]);
    setWhyChooseInput("");
  };

  const removeWhyChooseItem = (index) => {
    setWhyChooseList(whyChooseList.filter((_, i) => i !== index));
  };

  // Highlights list management
  const addHighlightItem = () => {
    if (!highlightTitle.trim()) return;
    setHighlightsList([...highlightsList, { title: highlightTitle.trim(), desc: highlightDesc.trim() }]);
    setHighlightTitle("");
    setHighlightDesc("");
  };

  const removeHighlightItem = (index) => {
    setHighlightsList(highlightsList.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <Link to="/admin/blogs" className="p-2 hover:bg-slate-800 rounded-lg transition text-slate-400 hover:text-white">
            <ArrowLeft size={20} />
          </Link>
          <h2 className="text-2xl font-bold text-white">
            {isEditMode ? "Edit Blog Post" : "Create New Blog Post"}
          </h2>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-2 bg-[#B20600] hover:bg-red-700 text-white font-semibold py-2 px-5 rounded-lg text-sm transition shadow-lg disabled:opacity-50"
        >
          <Save size={16} />
          {saving ? "Saving..." : "Save Post"}
        </button>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Side: Rich Text Editor */}
        <div className="lg:col-span-2 space-y-6 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
          <div>
            <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
              Post Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Modern Casting Techniques Revolutionizing the Industry"
              className="w-full bg-slate-950 border border-slate-800 focus:border-slate-700 rounded-xl py-3 px-4 text-white text-base font-bold focus:outline-none focus:ring-1 focus:ring-[#B20600]"
            />
          </div>

          {/* TipTap Custom Toolbar */}
          {editor && (
            <div className="border border-slate-800 rounded-xl overflow-hidden bg-slate-950">
              <div className="flex flex-wrap items-center gap-1 p-2 bg-slate-900 border-b border-slate-800">
                {/* Text Formatting */}
                <button
                  onClick={() => editor.chain().focus().toggleBold().run()}
                  className={`p-2 rounded hover:bg-slate-800 text-slate-300 ${editor.isActive("bold") ? "bg-slate-800 text-white" : ""}`}
                  title="Bold"
                >
                  <Bold size={16} />
                </button>
                <button
                  onClick={() => editor.chain().focus().toggleItalic().run()}
                  className={`p-2 rounded hover:bg-slate-800 text-slate-300 ${editor.isActive("italic") ? "bg-slate-800 text-white" : ""}`}
                  title="Italic"
                >
                  <Italic size={16} />
                </button>
                <button
                  onClick={() => editor.chain().focus().toggleUnderline().run()}
                  className={`p-2 rounded hover:bg-slate-800 text-slate-300 ${editor.isActive("underline") ? "bg-slate-800 text-white" : ""}`}
                  title="Underline"
                >
                  <UnderlineIcon size={16} />
                </button>
                <button
                  onClick={() => editor.chain().focus().toggleStrike().run()}
                  className={`p-2 rounded hover:bg-slate-800 text-slate-300 ${editor.isActive("strike") ? "bg-slate-800 text-white" : ""}`}
                  title="Strikethrough"
                >
                  <Strikethrough size={16} />
                </button>

                <div className="w-px h-6 bg-slate-800 mx-1" />

                {/* Headings */}
                <button
                  onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
                  className={`p-2 rounded hover:bg-slate-800 text-slate-300 ${editor.isActive("heading", { level: 1 }) ? "bg-slate-800 text-white" : ""}`}
                  title="Heading 1"
                >
                  <Heading1 size={16} />
                </button>
                <button
                  onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
                  className={`p-2 rounded hover:bg-slate-800 text-slate-300 ${editor.isActive("heading", { level: 2 }) ? "bg-slate-800 text-white" : ""}`}
                  title="Heading 2"
                >
                  <Heading2 size={16} />
                </button>
                <button
                  onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
                  className={`p-2 rounded hover:bg-slate-800 text-slate-300 ${editor.isActive("heading", { level: 3 }) ? "bg-slate-800 text-white" : ""}`}
                  title="Heading 3"
                >
                  <Heading3 size={16} />
                </button>

                <div className="w-px h-6 bg-slate-800 mx-1" />

                {/* Lists & Quotes */}
                <button
                  onClick={() => editor.chain().focus().toggleBulletList().run()}
                  className={`p-2 rounded hover:bg-slate-800 text-slate-300 ${editor.isActive("bulletList") ? "bg-slate-800 text-white" : ""}`}
                  title="Bullet List"
                >
                  <List size={16} />
                </button>
                <button
                  onClick={() => editor.chain().focus().toggleOrderedList().run()}
                  className={`p-2 rounded hover:bg-slate-800 text-slate-300 ${editor.isActive("orderedList") ? "bg-slate-800 text-white" : ""}`}
                  title="Ordered List"
                >
                  <ListOrdered size={16} />
                </button>
                <button
                  onClick={() => editor.chain().focus().toggleBlockquote().run()}
                  className={`p-2 rounded hover:bg-slate-800 text-slate-300 ${editor.isActive("blockquote") ? "bg-slate-800 text-white" : ""}`}
                  title="Blockquote"
                >
                  <Quote size={16} />
                </button>

                <div className="w-px h-6 bg-slate-800 mx-1" />

                {/* Text Alignment */}
                <button
                  onClick={() => editor.chain().focus().setTextAlign("left").run()}
                  className={`p-2 rounded hover:bg-slate-800 text-slate-300 ${editor.isActive({ textAlign: "left" }) ? "bg-slate-800 text-white" : ""}`}
                  title="Align Left"
                >
                  <AlignLeft size={16} />
                </button>
                <button
                  onClick={() => editor.chain().focus().setTextAlign("center").run()}
                  className={`p-2 rounded hover:bg-slate-800 text-slate-300 ${editor.isActive({ textAlign: "center" }) ? "bg-slate-800 text-white" : ""}`}
                  title="Align Center"
                >
                  <AlignCenter size={16} />
                </button>
                <button
                  onClick={() => editor.chain().focus().setTextAlign("right").run()}
                  className={`p-2 rounded hover:bg-slate-800 text-slate-300 ${editor.isActive({ textAlign: "right" }) ? "bg-slate-800 text-white" : ""}`}
                  title="Align Right"
                >
                  <AlignRight size={16} />
                </button>
                <button
                  onClick={() => editor.chain().focus().setTextAlign("justify").run()}
                  className={`p-2 rounded hover:bg-slate-800 text-slate-300 ${editor.isActive({ textAlign: "justify" }) ? "bg-slate-800 text-white" : ""}`}
                  title="Align Justify"
                >
                  <AlignJustify size={16} />
                </button>

                <div className="w-px h-6 bg-slate-800 mx-1" />

                {/* Color, Marker & Links */}
                <input
                  type="color"
                  onInput={(e) => editor.chain().focus().setColor(e.target.value).run()}
                  className="w-6 h-6 border-0 bg-transparent cursor-pointer"
                  title="Text Color"
                />
                <button
                  onClick={() => editor.chain().focus().toggleHighlight().run()}
                  className={`p-2 rounded hover:bg-slate-800 text-slate-300 ${editor.isActive("highlight") ? "bg-slate-800 text-white" : ""}`}
                  title="Highlight Text"
                >
                  <Highlighter size={16} />
                </button>
                <button
                  onClick={handleInsertLink}
                  className={`p-2 rounded hover:bg-slate-800 text-slate-300 ${editor.isActive("link") ? "bg-slate-800 text-white" : ""}`}
                  title="Insert Link"
                >
                  <LinkIcon size={16} />
                </button>

                <div className="w-px h-6 bg-slate-800 mx-1" />

                {/* Media Inserts */}
                <button
                  onClick={handleInsertEditorImage}
                  className="p-2 rounded hover:bg-slate-800 text-slate-300"
                  title="Insert Image"
                >
                  <ImageIcon size={16} />
                </button>
                <button
                  onClick={handleInsertYoutube}
                  className="p-2 rounded hover:bg-slate-800 text-slate-300"
                  title="Embed YouTube Video"
                >
                  <YoutubeIcon size={16} />
                </button>

                <div className="w-px h-6 bg-slate-800 mx-1" />

                {/* Table Control Extension */}
                <button
                  onClick={() =>
                    editor
                      .chain()
                      .focus()
                      .insertTable({ rows: 3, cols: 3, withHeaderRow: true })
                      .run()
                  }
                  className="p-2 rounded hover:bg-slate-800 text-slate-300"
                  title="Insert Table (3x3)"
                >
                  <Grid size={16} />
                </button>

                {editor.isActive("table") && (
                  <div className="flex bg-slate-900 border border-slate-700 rounded px-1 py-0.5 text-xs text-slate-400 gap-1 items-center ml-2">
                    <button
                      onClick={() => editor.chain().focus().addColumnBefore().run()}
                      className="hover:text-white px-1"
                    >
                      +Col Left
                    </button>
                    <button
                      onClick={() => editor.chain().focus().addColumnAfter().run()}
                      className="hover:text-white px-1"
                    >
                      +Col Right
                    </button>
                    <button
                      onClick={() => editor.chain().focus().addRowBefore().run()}
                      className="hover:text-white px-1"
                    >
                      +Row Above
                    </button>
                    <button
                      onClick={() => editor.chain().focus().addRowAfter().run()}
                      className="hover:text-white px-1"
                    >
                      +Row Below
                    </button>
                    <button
                      onClick={() => editor.chain().focus().deleteTable().run()}
                      className="hover:text-red-400 px-1 text-red-500"
                    >
                      Delete Tab
                    </button>
                  </div>
                )}

                <div className="flex-grow" />

                {/* Undo / Redo */}
                <button
                  onClick={() => editor.chain().focus().undo().run()}
                  className="p-2 rounded hover:bg-slate-800 text-slate-300"
                  title="Undo"
                >
                  <Undo size={16} />
                </button>
                <button
                  onClick={() => editor.chain().focus().redo().run()}
                  className="p-2 rounded hover:bg-slate-800 text-slate-300"
                  title="Redo"
                >
                  <Redo size={16} />
                </button>
              </div>

              {/* Editor Workspace */}
              <div className="p-4 min-h-[950px] text-slate-200 prose max-w-none focus:outline-none bg-slate-950">
                <EditorContent editor={editor} />
              </div>

              {/* Character & Word Counts */}
              <div className="p-2 bg-slate-900 text-xs text-slate-500 border-t border-slate-800 flex justify-between">
                <span>
                  Words: {editor.storage.characterCount.words()}
                </span>
                <span>
                  Characters: {editor.storage.characterCount.characters()}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Right Side: Metadata / Form Fields */}
        <div className="space-y-6">
          {/* Post Settings */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
            <h3 className="text-lg font-bold text-white border-b border-slate-800 pb-3">
              Post Settings
            </h3>

            {/* Tag */}
            <div>
              <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
                Category Tag
              </label>
              <select
                value={tag}
                onChange={(e) => setTag(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#B20600]"
              >
                <option value="NEWS">NEWS</option>
                <option value="DIE CASTING">DIE CASTING</option>
                <option value="MANUFACTURING">MANUFACTURING</option>
                <option value="AUTOMATION">AUTOMATION</option>
                <option value="AUTO PARTS">AUTO PARTS</option>
                <option value="DESIGN">DESIGN</option>
                <option value="QUALITY CONTROL">QUALITY CONTROL</option>
                <option value="INNOVATION">INNOVATION</option>
              </select>
            </div>

            {/* Thumbnail */}
            <div>
              <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
                Featured Image
              </label>
              <div className="space-y-3">
                {img && (
                  <img
                    src={img}
                    alt="Thumbnail preview"
                    className="w-full h-36 object-cover rounded-xl border border-slate-800"
                  />
                )}
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={img}
                    onChange={(e) => setImg(e.target.value)}
                    placeholder="Image URL or upload"
                    className="flex-grow bg-slate-950 border border-slate-800 rounded-xl py-2 px-3 text-white text-xs focus:outline-none"
                  />
                  <label className="bg-slate-800 hover:bg-slate-700 text-white cursor-pointer px-4 py-2 rounded-xl text-xs flex items-center justify-center font-semibold">
                    {uploading ? "..." : "Upload"}
                    <input
                      type="file"
                      onChange={handleImageUpload}
                      accept="image/*"
                      className="hidden"
                    />
                  </label>
                </div>
              </div>
            </div>

            {/* Author */}
            <div>
              <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
                Author
              </label>
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 px-4 text-white text-sm focus:outline-none"
              />
            </div>

            {/* Date & Time */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
                  Publish Date
                </label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#B20600]"
                />
              </div>
              <div>
                <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
                  Read Time
                </label>
                <input
                  type="text"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 px-4 text-white text-sm focus:outline-none"
                />
              </div>
            </div>

            {/* Status toggle */}
            <div className="flex items-center justify-between bg-slate-950 p-4 rounded-xl border border-slate-850">
              <span className="text-slate-300 text-sm font-semibold">Published</span>
              <input
                type="checkbox"
                checked={isPublished}
                onChange={(e) => setIsPublished(e.target.checked)}
                className="w-4 h-4 cursor-pointer accent-[#B20600]"
              />
            </div>
          </div>

          {/* SEO & Header Discussion Metadata */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            <div className="border-b border-slate-800 pb-2 flex items-center justify-between">
              <h3 className="text-md font-bold text-white">SEO & Custom Scripts</h3>
            </div>

            {/* Custom Slug */}
            <div>
              <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
                Custom URL Slug <span className="text-slate-500 lowercase font-normal">(optional - auto-generated if empty)</span>
              </label>
              <input
                type="text"
                value={customSlug}
                onChange={(e) => setCustomSlug(e.target.value)}
                placeholder="e.g. custom-blog-url"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3.5 text-white text-xs focus:outline-none focus:ring-1 focus:ring-[#B20600]"
              />
            </div>

            {/* Meta Title */}
            <div>
              <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
                Meta Title
              </label>
              <input
                type="text"
                value={metaTitle}
                onChange={(e) => setMetaTitle(e.target.value)}
                placeholder="Custom SEO Title"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3.5 text-white text-xs focus:outline-none focus:ring-1 focus:ring-[#B20600]"
              />
            </div>

            {/* Keywords */}
            <div>
              <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
                SEO Keywords
              </label>
              <input
                type="text"
                value={keywords}
                onChange={(e) => setKeywords(e.target.value)}
                placeholder="die casting, autotech, manufacturing"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3.5 text-white text-xs focus:outline-none focus:ring-1 focus:ring-[#B20600]"
              />
            </div>

            {/* Canonical URL */}
            <div>
              <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
                Canonical URL
              </label>
              <input
                type="url"
                value={canonicalUrl}
                onChange={(e) => setCanonicalUrl(e.target.value)}
                placeholder="https://tycod.in/blogs/original-post"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3.5 text-white text-xs focus:outline-none focus:ring-1 focus:ring-[#B20600]"
              />
            </div>

            {/* Header Discussion / Scripts */}
            <div>
              <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
                Header Discussion / Custom Scripts
              </label>
              <textarea
                rows={3}
                value={headerScripts}
                onChange={(e) => setHeaderScripts(e.target.value)}
                placeholder="<!-- Custom meta tags, schema JSON-LD, or header code -->"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3.5 text-white text-xs focus:outline-none focus:ring-1 focus:ring-[#B20600] font-mono resize-y"
              />
            </div>
          </div>

          {/* Why Choose Section (Custom fields for Tycod details) */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            <h3 className="text-md font-bold text-white border-b border-slate-800 pb-2">
              Why Choose Points
            </h3>
            <div className="flex gap-2">
              <input
                type="text"
                value={whyChooseInput}
                onChange={(e) => setWhyChooseInput(e.target.value)}
                placeholder="Add why choose item..."
                className="flex-grow bg-slate-950 border border-slate-800 rounded-xl py-2 px-3 text-white text-xs focus:outline-none"
              />
              <button
                onClick={addWhyChooseItem}
                className="bg-slate-800 hover:bg-slate-700 text-white p-2 rounded-xl text-xs flex items-center justify-center font-bold"
              >
                <Plus size={16} />
              </button>
            </div>
            <ul className="space-y-2 max-h-40 overflow-y-auto pr-1">
              {whyChooseList.map((item, index) => (
                <li
                  key={index}
                  className="flex items-center justify-between text-xs bg-slate-950 p-2 rounded border border-slate-850"
                >
                  <span className="truncate flex-grow mr-2 text-slate-300">{item}</span>
                  <button onClick={() => removeWhyChooseItem(index)} className="text-red-400 hover:text-red-500">
                    <Trash2 size={14} />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Highlights Section */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            <h3 className="text-md font-bold text-white border-b border-slate-800 pb-2">
              Highlights
            </h3>
            <div className="space-y-2">
              <input
                type="text"
                value={highlightTitle}
                onChange={(e) => setHighlightTitle(e.target.value)}
                placeholder="Highlight Title (e.g. Efficiency)"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 px-3 text-white text-xs focus:outline-none"
              />
              <input
                type="text"
                value={highlightDesc}
                onChange={(e) => setHighlightDesc(e.target.value)}
                placeholder="Description (e.g. Reduced waste)"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 px-3 text-white text-xs focus:outline-none"
              />
              <button
                onClick={addHighlightItem}
                className="w-full bg-slate-800 hover:bg-slate-700 text-white py-2 rounded-xl text-xs flex items-center justify-center font-bold"
              >
                Add Highlight
              </button>
            </div>
            <ul className="space-y-2 max-h-40 overflow-y-auto pr-1">
              {highlightsList.map((item, index) => (
                <li
                  key={index}
                  className="flex items-start justify-between text-xs bg-slate-950 p-2 rounded border border-slate-850"
                >
                  <div className="flex-grow mr-2">
                    <strong className="text-[#B20600]">{item.title}:</strong>
                    <span className="text-slate-400 block mt-0.5">{item.desc}</span>
                  </div>
                  <button onClick={() => removeHighlightItem(index)} className="text-red-400 hover:text-red-500 mt-0.5">
                    <Trash2 size={14} />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Editor CSS overrides — full prose rendering */}
      <style>{`
        /* ── Base ── */
        .ProseMirror {
          min-height: 950px;
          outline: none;
          font-family: 'Inter', system-ui, -apple-system, sans-serif;
          font-size: 0.95rem;
          line-height: 1.75;
          word-break: break-word;
        }

        /* ── Placeholder ── */
        .ProseMirror p.is-editor-empty:first-child::before {
          content: attr(data-placeholder);
          float: left;
          color: #475569;
          pointer-events: none;
          height: 0;
        }

        /* ── Headings ── */
        .ProseMirror h1 {
          font-size: 2rem;
          font-weight: 800;
          line-height: 1.2;
          margin: 1.4em 0 0.4em;
          letter-spacing: -0.02em;
        }
        .ProseMirror h2 {
          font-size: 1.5rem;
          font-weight: 700;
          line-height: 1.3;
          margin: 1.2em 0 0.4em;
        }
        .ProseMirror h3 {
          font-size: 1.2rem;
          font-weight: 600;
          line-height: 1.4;
          margin: 1em 0 0.4em;
        }

        /* ── Paragraph ── */
        .ProseMirror p {
          margin: 0.6em 0;
        }

        /* ── Bold / Italic / Strike / Underline ── */
        .ProseMirror strong { font-weight: 700; }
        .ProseMirror em { font-style: italic; }
        .ProseMirror s { text-decoration: line-through; opacity: 0.7; }
        .ProseMirror u { text-decoration: underline; }

        /* ── Lists ── */
        .ProseMirror ul,
        .ProseMirror ol {
          margin: 0.6em 0 0.6em 1.6em;
          padding: 0;
        }
        .ProseMirror ul { list-style-type: disc; }
        .ProseMirror ol { list-style-type: decimal; }
        .ProseMirror li {
          margin: 0.25em 0;
        }
        .ProseMirror li > p { margin: 0; }

        /* ── Blockquote ── */
        .ProseMirror blockquote {
          border-left: 4px solid #B20600;
          padding: 0.5em 1em;
          margin: 1em 0;
          color: #94a3b8;
          font-style: italic;
          background: rgba(178,6,0,0.06);
          border-radius: 0 6px 6px 0;
        }

        /* ── Code (inline) ── */
        .ProseMirror code {
          font-family: 'Fira Code', 'Courier New', monospace;
          background: #1e293b;
          color: #f472b6;
          padding: 0.15em 0.4em;
          border-radius: 4px;
          font-size: 0.875em;
        }

        /* ── Code Block ── */
        .ProseMirror pre {
          background: #0f172a;
          border: 1px solid #334155;
          border-radius: 8px;
          padding: 1em;
          margin: 1em 0;
          overflow-x: auto;
        }
        .ProseMirror pre code {
          background: transparent;
          color: #e2e8f0;
          padding: 0;
          font-size: 0.875rem;
        }

        /* ── Highlight ── */
        .ProseMirror mark {
          background: #fbbf24;
          color: #1e293b;
          border-radius: 3px;
          padding: 0 0.15em;
        }

        /* ── Horizontal Rule ── */
        .ProseMirror hr {
          border: none;
          border-top: 2px solid #334155;
          margin: 1.5em 0;
        }

        /* ── Links ── */
        .ProseMirror a {
          color: #B20600;
          text-decoration: underline;
          cursor: pointer;
        }
        .ProseMirror a:hover { opacity: 0.8; }

        /* ── Images ── */
        .ProseMirror img,
        .ProseMirror .editor-img {
          max-width: 100%;
          height: auto;
          display: block;
          margin: 1em auto;
          border-radius: 8px;
          border: 1px solid #334155;
          object-fit: contain;
        }
        .ProseMirror img.ProseMirror-selectednode {
          outline: 3px solid #B20600;
        }

        /* ── Tables ── */
        .ProseMirror table {
          border-collapse: collapse;
          table-layout: fixed;
          width: 100%;
          margin: 1em 0;
          overflow: hidden;
          border-radius: 6px;
        }
        .ProseMirror td,
        .ProseMirror th {
          min-width: 3em;
          border: 1px solid #334155;
          padding: 8px 12px;
          vertical-align: top;
          box-sizing: border-box;
          position: relative;
          font-size: 0.9rem;
        }
        .ProseMirror th {
          font-weight: 700;
          text-align: left;
          background-color: #1e293b;
          color: #f1f5f9;
        }
        .ProseMirror td {
          background-color: #0f172a;
          color: #cbd5e1;
        }
        .ProseMirror tr:nth-child(even) td {
          background-color: #111827;
        }
        /* Table cell selected */
        .ProseMirror .selectedCell:after {
          content: "";
          position: absolute;
          left: 0; right: 0; top: 0; bottom: 0;
          background: rgba(178,6,0,0.15);
          pointer-events: none;
        }
        /* Table resize handle */
        .ProseMirror .column-resize-handle {
          position: absolute;
          right: -2px;
          top: 0; bottom: 0;
          width: 4px;
          background: #B20600;
          cursor: col-resize;
          z-index: 20;
        }

        /* ── YouTube embed ── */
        .ProseMirror iframe {
          max-width: 100%;
          border-radius: 8px;
          margin: 1em 0;
          border: 1px solid #334155;
        }
      `}</style>
    </div>
  );
}
