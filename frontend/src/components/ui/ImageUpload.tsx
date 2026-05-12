"use client";

import { useState, useRef } from "react";
import { apiFetch } from "@/lib/api";

interface ImageUploadProps {
  label?: string;
  value?: string;
  onChange: (url: string) => void;
  folder?: string;
  disabled?: boolean;
  accept?: string;
}

export default function ImageUpload({
  label = "Upload Image",
  value,
  onChange,
  folder = 'profile',
  disabled = false,
}: ImageUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState(value || "");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file');
      return;
    }

    // Validate file size (5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('File size must be less than 5MB');
      return;
    }

    // Show preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result as string);
    };
    reader.readAsDataURL(file);

    // Upload to backend
    try {
      setUploading(true);
      const formData = new FormData();
      formData.append('file', file);

      const endpoint = folder === 'profile' 
        ? '/upload/profile-picture' 
        : '/upload/menu-item';

      const res = await apiFetch(endpoint, {
        method: 'POST',
        body: formData,
        headers: {}, // Let browser set Content-Type with boundary
      });

      if (!res.ok) {
        throw new Error('Upload failed');
      }

      const data = await res.json();
      onChange(data.url);
      setPreview(data.url);
    } catch (err) {
      console.error('Upload error:', err);
      alert('Failed to upload image');
      setPreview(value || "");
    } finally {
      setUploading(false);
    }
  };

  const handleRemove = () => {
    setPreview("");
    onChange("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="image-upload">
      <label className="upload-label">{label}</label>
      
      <div className="upload-container">
        {preview ? (
          <div className="preview-container">
            <img src={preview} alt="Preview" className="preview-image" />
            <div className="preview-overlay">
              <button
                type="button"
                className="btn-change"
                onClick={() => fileInputRef.current?.click()}
                disabled={disabled || uploading}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                </svg>
                Change
              </button>
              <button
                type="button"
                className="btn-remove"
                onClick={handleRemove}
                disabled={disabled || uploading}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="3 6 5 6 21 6" />
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                </svg>
                Remove
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            className="upload-button"
            onClick={() => fileInputRef.current?.click()}
            disabled={disabled || uploading}
          >
            {uploading ? (
              <>
                <div className="spinner" />
                <span>Uploading...</span>
              </>
            ) : (
              <>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="17 8 12 3 7 8" />
                  <line x1="12" y1="3" x2="12" y2="15" />
                </svg>
                <span>Click to upload image</span>
                <span className="upload-hint">PNG, JPG, GIF, WEBP up to 5MB</span>
              </>
            )}
          </button>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        style={{ display: 'none' }}
        disabled={disabled || uploading}
      />

      <style jsx>{`
        .image-upload {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .upload-label {
          font-size: 0.875rem;
          font-weight: 500;
          color: var(--foreground);
        }

        .upload-container {
          position: relative;
        }

        .preview-container {
          position: relative;
          width: 200px;
          height: 200px;
          border-radius: var(--radius-lg);
          overflow: hidden;
          border: 2px solid var(--border);
        }

        .preview-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .preview-overlay {
          position: absolute;
          inset: 0;
          background: rgba(0, 0, 0, 0.7);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .preview-container:hover .preview-overlay {
          opacity: 1;
        }

        .btn-change,
        .btn-remove {
          padding: 0.5rem 1rem;
          border: none;
          border-radius: var(--radius-md);
          font-size: 0.875rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .btn-change {
          background: var(--primary);
          color: white;
        }

        .btn-change:hover:not(:disabled) {
          background: var(--primary-600);
          transform: translateY(-2px);
        }

        .btn-remove {
          background: var(--danger-500);
          color: white;
        }

        .btn-remove:hover:not(:disabled) {
          background: var(--danger-600);
          transform: translateY(-2px);
        }

        .btn-change:disabled,
        .btn-remove:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .upload-button {
          width: 100%;
          min-height: 200px;
          border: 2px dashed var(--border);
          border-radius: var(--radius-lg);
          background: var(--surface);
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          padding: 2rem;
          color: var(--foreground-secondary);
        }

        .upload-button:hover:not(:disabled) {
          border-color: var(--primary);
          background: var(--primary-light);
          color: var(--primary);
        }

        .upload-button:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .upload-hint {
          font-size: 0.75rem;
          color: var(--foreground-tertiary);
        }

        .spinner {
          width: 24px;
          height: 24px;
          border: 3px solid var(--border);
          border-top-color: var(--primary);
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
}
