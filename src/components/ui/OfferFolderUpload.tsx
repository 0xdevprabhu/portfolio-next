/*
 * From Uiverse.io by 3bdel3ziz-T - https://uiverse.io/3bdel3ziz-T/short-warthog-21
 * MIT License, Copyright (c) Ma7moud344, 3bdel3ziz-T (3bdel3zizT)
 */

"use client";

import React, { useRef, useState } from "react";
import { UploadCloud, FileText, X, CheckCircle2 } from "lucide-react";
import styles from "./OfferFolderUpload.module.css";

interface OfferFolderUploadProps {
  file: File | null;
  onFileSelect: (file: File) => void;
  onClearFile: () => void;
}

export function OfferFolderUpload({
  file,
  onFileSelect,
  onClearFile,
}: OfferFolderUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleOpenPicker = () => {
    inputRef.current?.click();
  };

  return (
    <div className="pt-6">
      <div
        role="button"
        tabIndex={0}
        aria-label="Upload offer letter document"
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            onFileSelect(e.dataTransfer.files[0]);
          }
        }}
        onClick={handleOpenPicker}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleOpenPicker();
          }
        }}
        className={`${styles.folderDropzone} ${isDragging ? styles.isDragging : ""} ${
          file ? styles.hasFile : ""
        }`}
      >
        <div className={styles.dashedFrame} aria-hidden="true" />

        {/* Floating 3D Animated Folder */}
        <div className={styles.folder} aria-hidden="true">
          <div className={styles.frontSide}>
            <div className={styles.tip} />
            <div className={styles.cover}>
              <span className={styles.coverBadge}>
                {file ? "LOADED" : "OFFER"}
              </span>
            </div>
          </div>

          <div className={`${styles.backSide} ${styles.cover}`}>
            {/* Inner peeking document sheet */}
            <div className={styles.docSheet}>
              <span className={styles.docLineAccent} />
              <span className={styles.docLine} style={{ width: "85%" }} />
              <span className={styles.docLine} style={{ width: "65%" }} />
            </div>
          </div>
        </div>

        {/* Bottom Glass Upload Bar */}
        <div className={styles.uploadBar}>
          <input
            ref={inputRef}
            id="offer-file-input"
            type="file"
            accept=".pdf,.doc,.docx"
            className={styles.hiddenFileInput}
            onChange={(e) => {
              if (e.target.files && e.target.files[0]) {
                onFileSelect(e.target.files[0]);
              }
            }}
          />

          {file ? (
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-xl bg-white/95 dark:bg-slate-900/95 text-slate-900 dark:text-white shadow-lg"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-8 h-8 rounded-lg bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                  <FileText className="w-4 h-4" />
                </span>
                <div className="min-w-0 text-left">
                  <p className="text-xs sm:text-sm font-bold truncate flex items-center gap-1.5">
                    <span className="truncate">{file.name}</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  </p>
                  <p className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                    {(file.size / 1024 / 1024).toFixed(2)} MB &bull; Ready for express delivery
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={handleOpenPicker}
                  className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors"
                >
                  Change
                </button>
                <button
                  type="button"
                  aria-label="Remove selected offer file"
                  onClick={() => {
                    if (inputRef.current) inputRef.current.value = "";
                    onClearFile();
                  }}
                  className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500 text-rose-600 dark:text-rose-400 hover:text-white transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className={styles.customFileUpload}>
                <UploadCloud className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                <span>
                  {isDragging
                    ? "Drop your Offer Letter inside!"
                    : "Choose Offer File or Drag & Drop"}
                </span>
              </div>
              <p className="text-[11px] font-medium text-white/90 tracking-wide text-center">
                Confidential transit &bull; PDF, DOC, DOCX (Max 5MB)
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
