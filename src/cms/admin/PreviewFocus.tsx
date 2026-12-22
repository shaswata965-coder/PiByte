'use client'

import { useLivePreviewContext } from '@payloadcms/ui'
import { useCallback, useEffect } from 'react'

import type { PreviewView } from './preview'

/* At the top of each tab of the Home page and the Site settings (see
   preview.ts): tells the live preview which page this tab is about and
   which part to bring into view, each time the tab is opened and each time
   the preview (re)loads. A button does it again, or opens the preview. */
export function PreviewFocus({ view, target, label }: { view: PreviewView; target?: string; label: string }) {
  const { appIsReady, iframeRef, isLivePreviewing, popupRef, previewWindowType, setIsLivePreviewing, url } =
    useLivePreviewContext()

  const show = useCallback(() => {
    if (!url) return
    const win = previewWindowType === 'popup' ? popupRef?.current : iframeRef.current?.contentWindow
    win?.postMessage({ type: 'pibyte-preview', view, target, label }, new URL(url, window.location.href).origin)
  }, [iframeRef, label, popupRef, previewWindowType, target, url, view])

  useEffect(() => {
    if (isLivePreviewing && appIsReady) show()
  }, [appIsReady, isLivePreviewing, show])

  return (
    <div className="pb-focus">
      <span className="pb-focus__eye" aria-hidden="true" />
      <p className="pb-focus__text">
        {isLivePreviewing ? (
          <>
            The preview shows <strong>{label}</strong> and changes as you type. Save to publish.
          </>
        ) : (
          <>See {label} change as you type in the live preview.</>
        )}
      </p>
      <button type="button" className="pb-focus__btn" onClick={() => (isLivePreviewing ? show() : setIsLivePreviewing(true))}>
        {isLivePreviewing ? 'Show it' : 'Open preview'}
      </button>
    </div>
  )
}
