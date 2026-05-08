import React from 'react'
import { formatMoney } from '../utils/pdf'
import styles from './Preview.module.css'

export default function Preview({ invoice, totals }) {
  const { subtotal, taxAmount, discountAmount, total } = totals

  return (
    <aside className={styles.previewWrap}>
      <div className={styles.previewHeader}>
        <h2 className={styles.previewTitle}>Live Preview</h2>
        <span className={styles.badge}>A4</span>
      </div>

      <div className={styles.paper}>
        {/* PDF-renderable content — hidden off-screen for actual PDF */}
        <div className={styles.paperInner}>

          {/* Invoice header */}
          <div className={styles.invoiceTop}>
            <div className={styles.logoArea}>
              {invoice.logoUrl ? (
                <img src={invoice.logoUrl} alt="Logo" className={styles.logo} />
              ) : (
                <span className={`material-symbols-outlined ${styles.logoIcon}`}>architecture</span>
              )}
            </div>
            <div className={styles.invoiceMeta}>
              <h1 className={styles.invoiceTitle}>INVOICE</h1>
              <p className={styles.invoiceNum}>#{invoice.invoiceNumber || '—'}</p>
              <p className={styles.dateText}>{invoice.issueDate || '—'}</p>
              {invoice.dueDate && (
                <p className={styles.dueDate}>Due: {invoice.dueDate}</p>
              )}
            </div>
          </div>

          {/* Addresses */}
          <div className={styles.addressGrid}>
            <AddressBlock label="From" name={invoice.fromName} address={invoice.fromAddress} />
            <AddressBlock label="To" name={invoice.toName} address={invoice.toAddress} align="right" />
          </div>

          {/* Items table */}
          <div className={styles.tableWrap}>
            <div className={styles.tableHead}>
              <span className={styles.colDesc}>Description</span>
              <span className={styles.colQty}>Qty</span>
              <span className={styles.colTotal}>Total</span>
            </div>
            <div className={styles.tableBody}>
              {invoice.items.map((item) => {
                const qty = parseFloat(item.qty) || 0
                const price = parseFloat(item.price) || 0
                const rowTotal = qty * price
                return (
                  <div key={item.id} className={styles.tableRow}>
                    <span className={styles.colDesc}>{item.description || '—'}</span>
                    <span className={styles.colQty}>{qty}</span>
                    <span className={styles.colTotal}>{formatMoney(rowTotal)}</span>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Totals */}
          <div className={styles.totals}>
            <TotalRow label="Subtotal" value={formatMoney(subtotal)} />
            <TotalRow label={`Tax (${invoice.taxRate}%)`} value={formatMoney(taxAmount)} />
            {invoice.discount > 0 && (
              <TotalRow label={`Discount (${invoice.discount}%)`} value={`-${formatMoney(discountAmount)}`} muted />
            )}
            <div className={styles.totalDivider} />
            <div className={styles.totalFinal}>
              <span>Amount Due</span>
              <span className={styles.totalAmount}>{formatMoney(total)}</span>
            </div>
          </div>

          {/* Footer note */}
          {invoice.notes && (
            <div className={styles.noteBox}>
              <p className={styles.noteLabel}>Notes</p>
              <p className={styles.noteText}>{invoice.notes}</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  )
}

function AddressBlock({ label, name, address, align }) {
  return (
    <div className={`${styles.address} ${align === 'right' ? styles.addressRight : ''}`}>
      <p className={styles.addressKicker}>{label}</p>
      <p className={styles.addressName}>{name || '—'}</p>
      {address && (
        <p className={styles.addressText}>
          {address.split('\n').map((line, i) => (
            <React.Fragment key={i}>{line}{i < address.split('\n').length - 1 && <br />}</React.Fragment>
          ))}
        </p>
      )}
    </div>
  )
}

function TotalRow({ label, value, muted }) {
  return (
    <div className={styles.totalRow}>
      <span style={{ color: muted ? 'var(--text-dim)' : undefined }}>{label}</span>
      <span style={{ color: muted ? 'var(--text-dim)' : undefined }}>{value}</span>
    </div>
  )
}
