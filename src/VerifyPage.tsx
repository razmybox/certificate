import { useEffect, useRef, useState } from 'react'
import '@fontsource-variable/inter'
import './VerifyPage.css'
import logoUrl from './assets/logo.png'
import certificateImageUrl from './assets/certificate.jpg'
import certificatePdfUrl from './assets/certificate.pdf?url'

const SHEET_WIDTH = 794
const SHEET_HEIGHT = 1123

const SHARE_BASE_URL = 'https://arbrit-certifcates.vercel.app/#/verify/'

const CERTIFICATE = {
  code: 'NZ54Y5AA76',
  number: 'ARB/QTR/23/CT-12/20451-45712',
  holder: 'BASHIR BABAYUSUF',
  course: 'LIFTING SUPERVISOR',
  expiry: new Date(2026, 6, 26, 23, 59, 59),
  pdfName: 'ARB-QTR-23-CT-12-20451-45712.pdf',
}

// Codes that resolve to the certificate above.
const KNOWN_CODES = new Set(['NZ54Y5AA76', 'NZ55Y5AA69'])

type Status = 'valid' | 'expired' | 'invalid'

const STATUS_COPY: Record<Status, { title: string; text: string }> = {
  valid: {
    title: 'Genuine certificate',
    text: 'Issued by Arbrit and currently valid.',
  },
  expired: {
    title: 'Genuine — but expired',
    text: 'Issued by Arbrit; the validity period has ended.',
  },
  invalid: {
    title: 'Certificate not found',
    text: 'We could not find a certificate for this verification code.',
  },
}

function openWhatsApp(text: string) {
  window.open(
    `https://wa.me/?text=${encodeURIComponent(text)}`,
    '_blank',
    'noopener,noreferrer',
  )
}

function StatusIcon({ status }: { status: Status }) {
  const common = {
    xmlns: 'http://www.w3.org/2000/svg',
    width: 44,
    height: 44,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
    className: 'status-icon',
  }

  if (status === 'expired') {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </svg>
    )
  }

  if (status === 'valid') {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="10" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    )
  }

  return (
    <svg {...common}>
      <circle cx="12" cy="12" r="10" />
      <path d="m15 9-6 6" />
      <path d="m9 9 6 6" />
    </svg>
  )
}

function VerifyPage({ code }: { code: string }) {
  const frameRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)

  const found = KNOWN_CODES.has(code)
  const status: Status = !found
    ? 'invalid'
    : CERTIFICATE.expiry.getTime() < Date.now()
      ? 'expired'
      : 'valid'

  useEffect(() => {
    document.title = 'Arbrit Certificates'
  }, [])

  useEffect(() => {
    const frame = frameRef.current
    if (!frame) return

    const update = () => setScale(Math.min(1, frame.clientWidth / SHEET_WIDTH))
    update()

    const observer = new ResizeObserver(update)
    observer.observe(frame)
    return () => observer.disconnect()
  }, [found])

  const verifyUrl = `${SHARE_BASE_URL}${CERTIFICATE.code}`
  const copy = STATUS_COPY[status]

  const shareCertificate = () =>
    openWhatsApp(
      `Arbrit Safety & Engineering — certificate ${CERTIFICATE.number}\n` +
        `${CERTIFICATE.holder} · ${CERTIFICATE.course}\n` +
        `Verify & download: ${verifyUrl}`,
    )

  return (
    <div className="verify-page">
      <header className="verify-header">
        <img
          className="verify-logo"
          src={logoUrl}
          alt="Arbrit Safety & Engineering Solutions"
        />
        <span className="verify-tag">Certificate verification</span>
      </header>

      <main className="verify-main">
        <section className={`status-banner status-${status}`} role="status">
          <StatusIcon status={status} />
          <div>
            <h1>{copy.title}</h1>
            <p>{copy.text}</p>
          </div>
        </section>

        {found && (
          <>
            <div
              ref={frameRef}
              className="certificate-frame"
              style={{ height: SHEET_HEIGHT * scale }}
            >
              <div
                className="certificate-scaler"
                style={{ transform: `scale(${scale})`, width: SHEET_WIDTH }}
              >
                <div
                  className="certificate-sheet"
                  role="img"
                  aria-label={`Certificate of Training — ${CERTIFICATE.holder}, ${CERTIFICATE.course}`}
                  style={{
                    width: SHEET_WIDTH,
                    height: SHEET_HEIGHT,
                    backgroundImage: `url(${certificateImageUrl})`,
                  }}
                />
              </div>
            </div>

            <div className="verify-actions">
              <a
                className="btn btn-primary"
                href={certificatePdfUrl}
                download={CERTIFICATE.pdfName}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 15V3" />
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <path d="m7 10 5 5 5-5" />
                </svg>
                Download PDF
              </a>

              <button
                type="button"
                className="btn btn-whatsapp"
                onClick={shareCertificate}
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                  <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.57.93.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.23-9.43 9.43-9.43a9.36 9.36 0 0 1 6.66 2.76 9.36 9.36 0 0 1 2.75 6.66c0 5.2-4.23 9.44-9.41 9.44m8.02-17.46A11.27 11.27 0 0 0 12.05.72C5.8.72.72 5.8.72 12.04c0 2 .52 3.94 1.51 5.66L.62 23.28l5.7-1.5a11.3 11.3 0 0 0 5.72 1.46h.01c6.25 0 11.33-5.08 11.33-11.32 0-3.03-1.18-5.87-3.32-8.01" />
                </svg>
                Share on WhatsApp
              </button>

              <button
                type="button"
                className="btn btn-ghost btn-wide"
                onClick={() => openWhatsApp(verifyUrl)}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="18" cy="5" r="3" />
                  <circle cx="6" cy="12" r="3" />
                  <circle cx="18" cy="19" r="3" />
                  <line x1="8.59" x2="15.42" y1="13.51" y2="17.49" />
                  <line x1="15.41" x2="8.59" y1="6.51" y2="10.49" />
                </svg>
                Send only the verification link on WhatsApp
              </button>
            </div>
          </>
        )}
      </main>
    </div>
  )
}

export default VerifyPage
