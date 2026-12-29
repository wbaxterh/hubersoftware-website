"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUp, CheckCircle, Download, Upload, X } from "lucide-react";
import { Kicker } from "@/components/brand/datum";
import { Input } from "@/components/ui/input";
import { SITE } from "@/lib/site";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8002";
const ENDPOINT = API.includes("localhost") ? "/api/merge" : "/pdf-merger/merge";
const TYPES = ["application/pdf", "image/jpeg", "image/jpg", "image/png", "image/gif", "image/bmp", "image/tiff", "image/webp"];
const ACTION = "button-motion inline-flex items-center justify-center gap-2 bg-steel-800 px-7 py-3.5 font-semibold text-white hover:bg-steel-700 disabled:opacity-50";
const CONTROL = "grid size-10 place-items-center text-steel-800 hover:bg-steel-100 disabled:opacity-25";

function sizeLabel(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 ** 2) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 ** 2).toFixed(1)} MB`;
}

export default function PDFMergerPage() {
  const [files, setFiles] = useState<{ id: string; file: File }[]>([]);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState<string>(SITE.name);
  const [busy, setBusy] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState("");
  const [download, setDownload] = useState("");

  useEffect(() => {
    return () => { if (download) URL.revokeObjectURL(download); };
  }, [download]);

  function addFiles(list: FileList) {
    if (busy) return;
    const items = Array.from(list).filter(file => TYPES.includes(file.type))
      .map(file => ({ id: crypto.randomUUID(), file }));
    setError(items.length < list.length ? "We skipped unsupported files. Choose a PDF or a supported image format." : "");
    setFiles(current => [...current, ...items]);
  }

  function move(index: number, to: number) {
    const next = [...files];
    [next[index], next[to]] = [next[to], next[index]];
    setFiles(next);
  }

  async function merge() {
    if (busy || !files.length) return;
    setBusy(true);
    setError("");
    try {
      const body = new FormData();
      files.forEach(({ file }) => body.append("files", file));
      body.append("title", title || "Merged Document");
      body.append("author", author);
      body.append("pageSize", "fit");
      body.append("compress", "false");
      const response = await fetch(`${API}${ENDPOINT}`, { method: "POST", body });
      if (!response.ok) {
        const data = await response.json().catch(() => null);
        setError(response.status === 413 ? "The upload is too large. Try fewer or smaller files." :
          typeof data?.error === "string" ? data.error : "The merge failed. Check your files and try again.");
        return;
      }
      setDownload(URL.createObjectURL(await response.blob()));
    } catch {
      setError("We couldn’t reach the merge service. Your files are still selected. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  function reset() {
    setFiles([]);
    setTitle("");
    setAuthor(SITE.name);
    setDownload("");
  }

  if (download) {
    return (
      <section className="mx-auto max-w-lg px-5 py-20 text-center">
        <CheckCircle size={40} className="mx-auto text-steel-700" aria-hidden />
        <h1 role="status" className="my-6 font-heading text-4xl font-semibold">Your PDF is ready.</h1>
        <a href={download} download={`${title || "merged-document"}.pdf`} className={ACTION}>
          <Download size={18} aria-hidden /> Download PDF
        </a>
        <button type="button" onClick={reset} className="mx-auto mt-6 block text-steel-700 underline underline-offset-4">Merge more files</button>
      </section>
    );
  }

  return (
    <div className="mx-auto w-full max-w-3xl px-5 py-10 md:py-16">
      <header className="mb-7 text-center">
        <Kicker className="text-steel-700">Free tool / No account needed</Kicker>
        <h1 className="my-3 font-heading text-5xl font-semibold md:text-6xl">PDF Merger</h1>
        <p className="text-neutral-700">Combine PDFs and images into one document, in the order you choose.</p>
      </header>
      <fieldset disabled={busy} className="min-w-0">
        <legend className="sr-only">Select and order files</legend>
        <label
          className={`flex cursor-pointer flex-col items-center border-2 border-dashed px-4 text-center transition-colors hover:border-steel-700 focus-within:outline focus-within:outline-steel-700 ${
            dragging ? "border-steel-700 bg-steel-100" : "border-steel-500 bg-white"
          } ${files.length ? "py-5" : "py-9 md:py-14"}`}
          onDragOver={e => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={e => { e.preventDefault(); setDragging(false); addFiles(e.dataTransfer.files); }}
        >
          <input type="file" multiple className="sr-only" accept=".pdf,.png,.jpg,.jpeg,.gif,.bmp,.tiff,.webp"
            aria-label="Choose files" onChange={e => {
              if (e.target.files) addFiles(e.target.files);
              e.target.value = "";
            }} />
          <span className={ACTION}><Upload size={18} aria-hidden /> {files.length ? "Add files" : "Choose files"}</span>
          <span className="mt-3 text-sm text-neutral-700">or drop them here</span>
          <span className="mt-2 text-xs text-neutral-700">PDF, PNG, JPG, JPEG, GIF, BMP, TIFF and WebP</span>
        </label>
        {files.length > 0 && (
          <section className="mt-6 border border-divider bg-white p-4 md:p-6">
            <h2 className="font-heading text-2xl font-semibold">Files to merge ({files.length})</h2>
            <ol className="my-4 divide-y divide-divider border-y border-divider">
              {files.map(({ id, file }, index) => (
                <li key={id} className="flex items-center gap-2 py-3">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium" title={file.name}>{index + 1}. {file.name}</p>
                    <p className="text-xs text-neutral-700">{sizeLabel(file.size)}</p>
                  </div>
                  <div className="flex">
                    <button type="button" className={CONTROL} aria-label={`Move ${file.name} up`} disabled={!index} onClick={() => move(index, index - 1)}><ArrowUp size={18} /></button>
                    <button type="button" className={CONTROL} aria-label={`Move ${file.name} down`} disabled={index === files.length - 1} onClick={() => move(index, index + 1)}><ArrowDown size={18} /></button>
                    <button type="button" className={CONTROL} aria-label={`Remove ${file.name}`} onClick={() => { setError(""); setFiles(files.filter(item => item.id !== id)); }}><X size={18} /></button>
                  </div>
                </li>
              ))}
            </ol>
            <div className="grid gap-4 text-sm font-medium sm:grid-cols-2">
              <label>Document title<Input className="mt-2" value={title} onChange={e => setTitle(e.target.value)} placeholder="My merged document" /></label>
              <label>Author<Input className="mt-2" value={author} onChange={e => setAuthor(e.target.value)} /></label>
            </div>
            <p className="my-5 text-sm text-neutral-700">Merging uploads your files for processing. Only upload documents you are authorized to share.</p>
            <button type="button" onClick={merge} className={`${ACTION} w-full`}>{busy ? "Merging files…" : `Merge files (${files.length})`}</button>
          </section>
        )}
      </fieldset>
      {error && <p className="mt-4 text-sm text-red-800" role="alert">{error}</p>}
      <div className="mt-6 space-y-2 text-sm leading-relaxed text-neutral-700">
        <p>Choose the file order, upload them to the merge service and download the result. Large uploads may exceed service limits.</p>
        <Link href="/privacy" className="inline-block text-steel-700 underline underline-offset-4">How we handle uploaded files</Link>
      </div>
    </div>
  );
}
