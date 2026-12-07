import { useEffect, useRef, useState } from 'react'
import {
  getDocument,
  GlobalWorkerOptions,
  TextLayer,
  type PDFDocumentProxy,
  type RenderTask,
} from 'pdfjs-dist'
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'
import './pdf-text-layer.css'
GlobalWorkerOptions.workerSrc = workerUrl
const pdfUrl = `${import.meta.env.BASE_URL}Bhargav_Chataut_Resume.pdf`
function PDFPage({
  document,
  number,
  width,
  onError,
}: {
  document: PDFDocumentProxy
  number: number
  width: number
  onError: () => void
}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const layer = useRef<HTMLDivElement>(null)
  const [height, setHeight] = useState(width * 1.3)
  useEffect(() => {
    let disposed = false
    let render: RenderTask | undefined
    let text: TextLayer | undefined
    const textContainer = layer.current!
    textContainer.replaceChildren()
    document
      .getPage(number)
      .then(async (page) => {
        if (disposed) return
        const original = page.getViewport({ scale: 1 })
        const viewport = page.getViewport({ scale: width / original.width })
        setHeight(viewport.height)
        const target = canvas.current!
        const ratio = Math.min(devicePixelRatio, 2)
        target.width = Math.floor(viewport.width * ratio)
        target.height = Math.floor(viewport.height * ratio)
        target.style.width = `${viewport.width}px`
        target.style.height = `${viewport.height}px`
        textContainer.style.setProperty(
          '--scale-factor',
          String(viewport.scale),
        )
        textContainer.style.setProperty(
          '--total-scale-factor',
          String(viewport.scale),
        )
        render = page.render({
          canvas: target,
          viewport,
          transform: [ratio, 0, 0, ratio, 0, 0],
        })
        await render.promise
        if (disposed) return
        const content = await page.getTextContent()
        if (disposed) return
        text = new TextLayer({
          textContentSource: content,
          container: textContainer,
          viewport,
        })
        await text.render()
      })
      .catch((error) => {
        if (!disposed && error?.name !== 'RenderingCancelledException')
          onError()
      })
    return () => {
      disposed = true
      render?.cancel()
      text?.cancel()
    }
  }, [document, number, width, onError])
  return (
    <section
      className="pdf-page"
      style={{ width, height }}
      aria-label={`Résumé page ${number}`}
    >
      <canvas
        ref={canvas}
        aria-label={`Original résumé, page ${number}`}
        role="img"
      />
      <div className="textLayer" ref={layer} />
    </section>
  )
}
export default function PDFDocument({
  zoom,
  onError,
}: {
  zoom: number
  onError: () => void
}) {
  const [document, setDocument] = useState<PDFDocumentProxy>()
  const [width, setWidth] = useState(700)
  const container = useRef<HTMLDivElement>(null)
  const errorRef = useRef(onError)
  errorRef.current = onError
  const stableError = useRef(() => errorRef.current()).current
  useEffect(() => {
    let disposed = false
    const loading = getDocument({ url: pdfUrl })
    loading.promise
      .then((pdf) => {
        if (!disposed) setDocument(pdf)
      })
      .catch(() => {
        if (!disposed) errorRef.current()
      })
    return () => {
      disposed = true
      void loading.destroy()
    }
  }, [])
  useEffect(() => {
    const resize = new ResizeObserver(([entry]) =>
      setWidth(Math.max(240, Math.min(900, entry.contentRect.width - 40))),
    )
    resize.observe(container.current!)
    return () => resize.disconnect()
  }, [])
  return (
    <div className="pdf-document" ref={container}>
      {document ? (
        <>
          <p className="sr-only">
            Original PDF résumé. {document.numPages}{' '}
            {document.numPages === 1 ? 'page' : 'pages'}. Use the toolbar to
            zoom, download, or open the PDF.
          </p>
          {Array.from({ length: document.numPages }, (_, index) => (
            <PDFPage
              key={index}
              document={document}
              number={index + 1}
              width={Math.round(width * zoom)}
              onError={stableError}
            />
          ))}
        </>
      ) : (
        <p className="pdf-loading" role="status">
          Rendering the original PDF…
        </p>
      )}
    </div>
  )
}
