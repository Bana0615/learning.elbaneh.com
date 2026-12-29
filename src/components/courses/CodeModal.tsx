'use client';

// --- React ---
import React, { useEffect, useState } from 'react';

interface CodeModalProps {
  href: string;
  children: React.ReactNode;
}

function getFileName(href: string): string {
  const parts = href.split('/').filter(Boolean);
  return parts[parts.length - 1] ?? 'code.go';
}

function getDisplayPath(href: string): string {
  return href.replace(/^\/+/, '');
}

/**
 * Interactive link that previews a local code file inside a modal with copy and download actions.
 */
export function CodeModal({ href, children }: CodeModalProps): React.JSX.Element {
  const [isOpen, setIsOpen] = useState(false);
  const [code, setCode] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const fileName = getFileName(href);
  const displayPath = getDisplayPath(href);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent): void {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || code !== null) {
      return;
    }

    let cancelled = false;

    async function loadFile(): Promise<void> {
      setIsLoading(true);
      setError(null);
      try {
        const response = await fetch(href);
        if (!response.ok) {
          throw new Error(`Failed to load file (${response.status})`);
        }
        const text = await response.text();
        if (!cancelled) {
          setCode(text);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          const message = err instanceof Error ? err.message : 'Unable to load code file.';
          setError(message);
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    void loadFile();

    return () => {
      cancelled = true;
    };
  }, [isOpen, code, href]);

  async function handleCopy(): Promise<void> {
    if (code === null) {
      return;
    }
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="cursor-pointer text-left font-medium text-blue-600 underline underline-offset-4 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300">
        {children}
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={fileName}
          onClick={() => setIsOpen(false)}>
          <div
            className="flex max-h-[85vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950"
            onClick={(event) => event.stopPropagation()}>
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 px-5 py-3.5 dark:border-zinc-800">
              <div className="min-w-0">
                <p className="truncate font-mono text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                  {fileName}
                </p>
                <p className="truncate font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  {displayPath}
                </p>
              </div>

              <div className="flex items-center gap-2">
                {code !== null && (
                  <button
                    type="button"
                    onClick={() => void handleCopy()}
                    className="cursor-pointer rounded-md border border-zinc-300 px-3 py-1.5 text-xs font-medium text-zinc-800 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-900">
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                )}

                <a
                  href={href}
                  download={fileName}
                  className="rounded-md bg-zinc-950 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200">
                  Download
                </a>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close modal"
                  className="cursor-pointer rounded-md border border-zinc-300 px-2.5 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-900">
                  &times;
                </button>
              </div>
            </div>

            <div className="overflow-auto bg-zinc-950 p-5">
              {isLoading && (
                <p className="font-mono text-sm text-zinc-400">Loading {fileName}...</p>
              )}

              {error && (
                <p className="font-mono text-sm text-red-400">
                  {error}. Use Download to open the file directly.
                </p>
              )}

              {!isLoading && !error && code !== null && (
                <pre className="font-mono text-sm leading-6 text-zinc-100">
                  <code>{code}</code>
                </pre>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
