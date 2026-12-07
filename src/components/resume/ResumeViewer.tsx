import { trapDialogFocus } from '../dialogFocus'
import {
  Component,
  lazy,
  Suspense,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { Download, ExternalLink, Minus, Plus, X } from 'lucide-react'
import './resume.css'
const PDFDocument = lazy(() => import('./PDFDocument'))
export const resumeUrl = `${import.meta.env.BASE_URL}Bhargav_Chataut_Resume.pdf`
function Fallback() {
  return (
    <div className="pdf-fallback" role="status">
      <h2>The inline preview isn’t available.</h2>
      <p>
        You can still read the original résumé by downloading the PDF or opening
        it in a new tab.
      </p>
      <a
        className="primary-btn"
        href={resumeUrl}
        download="Bhargav_Chataut_Resume.pdf"
      >
        Download PDF
      </a>
      <a href={resumeUrl} target="_blank" rel="noreferrer">
        Open in new tab
      </a>
    </div>
  )
}
class PreviewBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? <Fallback /> : this.props.children
  }
}
export default function ResumeViewer({ onClose }: { onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [zoom, setZoom] = useState(1)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    const active = document.activeElement as HTMLElement | null
    const previous =
      active && active !== document.body
        ? active
        : document.querySelector<HTMLElement>('.menu-btn')
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const element = dialog.current!
    element.showModal()
    return () => {
      element.close()
      document.body.style.overflow = overflow
      previous?.focus({ preventScroll: true })
    }
  }, [])
  return (
    <dialog
      className="resume-dialog"
      ref={dialog}
      onKeyDown={trapDialogFocus}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      aria-labelledby="resume-title"
    >
      <header className="resume-toolbar">
        <div className="resume-identity">
          <span className="mini-label">Résumé</span>
          <h2 id="resume-title">Bhargav Chataut</h2>
        </div>
        <div className="resume-zoom" role="group" aria-label="PDF zoom">
          <button
            onClick={() =>
              setZoom((z) => Math.max(0.5, Math.round((z - 0.25) * 100) / 100))
            }
            disabled={zoom <= 0.5}
            aria-label="Zoom out"
          >
            <Minus size={17} />
          </button>
          <button
            className="zoom-value"
            onClick={() => setZoom(1)}
            aria-label={`Zoom ${Math.round(zoom * 100)} percent. Reset to fit width.`}
            title="Reset to fit width"
          >
            {Math.round(zoom * 100)}%
          </button>
          <button
            onClick={() =>
              setZoom((z) => Math.min(2.5, Math.round((z + 0.25) * 100) / 100))
            }
            disabled={zoom >= 2.5}
            aria-label="Zoom in"
          >
            <Plus size={17} />
          </button>
        </div>
        <div className="resume-tools">
          <a
            href={resumeUrl}
            download="Bhargav_Chataut_Resume.pdf"
            aria-label="Download PDF"
          >
            <Download size={17} />
            <span>Download PDF</span>
          </a>
          <a
            href={resumeUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Open PDF in new tab"
          >
            <ExternalLink size={17} />
            <span>Open in new tab</span>
          </a>
          <button
            onClick={onClose}
            aria-label="Close résumé preview"
            title="Close (Escape)"
          >
            <X size={21} />
          </button>
        </div>
      </header>
      <div
        className="resume-scroll"
        tabIndex={0}
        aria-label="Résumé document, scroll to read"
      >
        <PreviewBoundary>
          {failed ? (
            <Fallback />
          ) : (
            <Suspense
              fallback={
                <div className="pdf-loading" role="status">
                  Opening your résumé…
                  <a href={resumeUrl} download="Bhargav_Chataut_Resume.pdf">
                    Download PDF instead
                  </a>
                </div>
              }
            >
              <PDFDocument zoom={zoom} onError={() => setFailed(true)} />
            </Suspense>
          )}
        </PreviewBoundary>
      </div>
      <footer className="resume-footer">
        <span>Original PDF · {Math.round(zoom * 100)}% of fitted width</span>
        <a href={resumeUrl} download="Bhargav_Chataut_Resume.pdf">
          Preview not working? Download the PDF
        </a>
        <span>Esc to close</span>
      </footer>
    </dialog>
  )
}
