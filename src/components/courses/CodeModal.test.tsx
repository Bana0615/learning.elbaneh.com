// --- React ---
import React, { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';

// --- External ---
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

// --- Components ---
import { CodeModal } from '@/components/courses/CodeModal';

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean | undefined;
}

describe('CodeModal', () => {
  let container: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    globalThis.IS_REACT_ACT_ENVIRONMENT = true;
    container = document.createElement('div');
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => {
      root.unmount();
    });
    container.remove();
    vi.restoreAllMocks();
  });

  it('opens a modal with fetched Go code and a download link', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      text: async () => 'package main\n\nfunc main() {}',
    } as Response);

    act(() => {
      root.render(
        <CodeModal href="/freecodecamp/learn-golang-handbook/chapter-1/main.go">
          Chapter 1 - Why Learn Go?
        </CodeModal>
      );
    });

    const trigger = container.querySelector('button');
    expect(trigger?.textContent).toBe('Chapter 1 - Why Learn Go?');

    await act(async () => {
      trigger?.click();
      await Promise.resolve();
    });

    expect(fetchMock).toHaveBeenCalledWith('/freecodecamp/learn-golang-handbook/chapter-1/main.go');

    const dialog = container.querySelector('[role="dialog"]');
    expect(dialog).not.toBeNull();
    expect(dialog?.textContent).toContain('package main');

    const downloadLink = dialog?.querySelector('a[download]');
    expect(downloadLink?.getAttribute('href')).toBe(
      '/freecodecamp/learn-golang-handbook/chapter-1/main.go'
    );
    expect(downloadLink?.getAttribute('download')).toBe('main.go');
  });

  it('closes when pressing Escape', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      text: async () => 'package main',
    } as Response);

    act(() => {
      root.render(
        <CodeModal href="/freecodecamp/learn-golang-handbook/chapter-3/main.go">
          Chapter 3
        </CodeModal>
      );
    });

    await act(async () => {
      container.querySelector('button')?.click();
      await Promise.resolve();
    });

    expect(container.querySelector('[role="dialog"]')).not.toBeNull();

    act(() => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    });

    expect(container.querySelector('[role="dialog"]')).toBeNull();
  });
});
