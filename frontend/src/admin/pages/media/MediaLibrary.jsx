import React, { useEffect, useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import api, { API_BASE_URL } from "../../../utils/api";
import { Image, Clipboard, Trash2, UploadCloud, CheckCircle } from "lucide-react";

export default function MediaLibrary() {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState(null);

  const fetchFiles = async () => {
    try {
      setLoading(true);
      const { data } = await api.get("/upload");
      setFiles(data);
    } catch (error) {
      console.error("Error loading media files", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFiles();
  }, []);

  const onDrop = useCallback(async (acceptedFiles) => {
    setUploading(true);
    const uploadPromises = acceptedFiles.map(async (file) => {
      const formData = new FormData();
      formData.append("file", file);
      try {
        await api.post("/upload", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      } catch (error) {
        console.error("Upload failed for file: " + file.name, error);
      }
    });

    await Promise.all(uploadPromises);
    setUploading(false);
    fetchFiles();
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [], "video/*": [] },
  });

  const getFullUrl = (relativeUrl) => {
    if (relativeUrl.startsWith("http")) return relativeUrl;
    // Strip '/api' from base URL to get host path (e.g. http://localhost:5001)
    const host = API_BASE_URL.replace("/api", "");
    return `${host}${relativeUrl}`;
  };

  const handleCopyLink = (url, index) => {
    const fullUrl = getFullUrl(url);
    navigator.clipboard.writeText(fullUrl);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header */}
      <div className="border-b border-slate-800 pb-4">
        <h2 className="text-2xl font-bold text-white">Media Library</h2>
        <p className="text-slate-400 text-sm mt-1">
          Upload and manage images and videos to use across blogs, products, and sliders.
        </p>
      </div>

      {/* Drag & Drop Upload Zone */}
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition ${
          isDragActive
            ? "border-[#B20600] bg-slate-900/40"
            : "border-slate-800 hover:border-slate-700 bg-slate-900/20"
        }`}
      >
        <input {...getInputProps()} />
        <div className="flex flex-col items-center justify-center space-y-3">
          <UploadCloud size={40} className={isDragActive ? "text-[#B20600]" : "text-slate-500"} />
          {uploading ? (
            <p className="text-slate-300 text-sm font-semibold">Uploading media assets...</p>
          ) : isDragActive ? (
            <p className="text-[#B20600] text-sm font-semibold">Drop the files here...</p>
          ) : (
            <div>
              <p className="text-slate-300 text-sm font-semibold">
                Drag & drop files here, or click to browse
              </p>
              <p className="text-slate-500 text-xs mt-1">Images and videos up to 10MB</p>
            </div>
          )}
        </div>
      </div>

      {/* Media Grid */}
      {loading ? (
        <div className="flex items-center justify-center min-h-[30vh]">
          <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-[#B20600]"></div>
        </div>
      ) : files.length === 0 ? (
        <div className="text-center text-slate-500 py-12">
          No files uploaded yet. Drag some images above to get started.
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {files.map((file, index) => {
            const fullUrl = getFullUrl(file.url);
            const isVideo = file.name.endsWith(".mp4");

            return (
              <div
                key={file.name + index}
                className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl overflow-hidden flex flex-col justify-between shadow group transition"
              >
                {/* Preview */}
                <div className="relative h-32 bg-slate-950 flex items-center justify-center overflow-hidden">
                  {isVideo ? (
                    <video src={fullUrl} className="w-full h-full object-cover" muted />
                  ) : (
                    <img src={fullUrl} alt={file.name} className="max-w-full max-h-full object-contain p-2" />
                  )}
                  {/* Copy Link overlay button */}
                  <button
                    onClick={() => handleCopyLink(file.url, index)}
                    className="absolute inset-0 bg-slate-950/75 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white text-xs font-semibold gap-1.5 transition duration-300"
                  >
                    {copiedIndex === index ? (
                      <>
                        <CheckCircle size={14} className="text-green-400" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Clipboard size={14} />
                        Copy Link
                      </>
                    )}
                  </button>
                </div>

                {/* File info */}
                <div className="p-3 border-t border-slate-850">
                  <p className="text-xs text-white truncate font-medium" title={file.name}>
                    {file.name}
                  </p>
                  <span className="text-[10px] text-slate-500 block mt-0.5">
                    {new Date(file.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
