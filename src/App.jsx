import React, { useState } from 'react'
import { useInvoice } from './hooks/useInvoice'
import { downloadInvoicePDF } from './utils/pdf'
import Editor from './components/Editor'
import Preview from './components/Preview'
import InvoicePDF from './components/InvoicePDF'
import styles from './App.module.css'

export default function App() {
  const {
    invoice,
    update,
    addItem,
    removeItem,
    updateItem,
    handleLogoUpload,
    handleIssueDateChange,
    resetInvoice,
    totals,
  } = useInvoice()

  const [downloading, setDownloading] = useState(false)
  const [toast, setToast] = useState(null)

  const showToast = (message, type = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }

  const handleDownload = async () => {
    setDownloading(true)
    try {
      await downloadInvoicePDF(invoice.invoiceNumber, invoice.issueDate)
      showToast('Invoice downloaded successfully!')
    } catch (e) {
      showToast('Failed to generate PDF', 'error')
    } finally {
      setDownloading(false)
    }
  }

  const handleReset = () => {
    if (window.confirm('Reset all invoice data? This cannot be undone.')) {
      resetInvoice()
      showToast('Invoice cleared.')
    }
  }

  return (
    <div className={styles.appRoot}>
      {/* Background texture */}
      <div className={styles.bgGlow} aria-hidden />

      {/* Header */}
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div className={styles.brand}>
            <span className="material-symbols-outlined" style={{ fontSize: 22, color: 'var(--primary)' }}>receipt_long</span>
            <span className={styles.brandName}>Invoice Generator</span>
            <span className={styles.brandBadge}>Open Source</span>
          </div>

          <div className={styles.headerActions}>
            <button className={styles.btnGhost} onClick={handleReset}>
              <span className="material-symbols-outlined" style={{ fontSize: 16 }}>restart_alt</span>
              Reset
            </button>
            <button
              className={`${styles.btnPrimary} ${downloading ? styles.loading : ''}`}
              onClick={handleDownload}
              disabled={downloading}
            >
              <span className="material-symbols-outlined" style={{ fontSize: 16 }}>
                {downloading ? 'hourglass_empty' : 'download'}
              </span>
              {downloading ? 'Generating…' : 'Download PDF'}
            </button>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className={styles.main}>
        <div className={styles.layout}>
          <Editor
            invoice={invoice}
            update={update}
            addItem={addItem}
            removeItem={removeItem}
            updateItem={updateItem}
            handleLogoUpload={handleLogoUpload}
            handleIssueDateChange={handleIssueDateChange}
          />
          <Preview invoice={invoice} totals={totals} />
        </div>
      </main>

      {/* Hidden PDF target */}
      <InvoicePDF invoice={invoice} totals={totals} />

      {/* Toast */}
      {toast && (
        <div className={`${styles.toast} ${styles[`toast_${toast.type}`]}`}>
          <span className="material-symbols-outlined" style={{ fontSize: 16 }}>
            {toast.type === 'success' ? 'check_circle' : 'error'}
          </span>
          {toast.message}
        </div>
      )}
    </div>
  )
}
