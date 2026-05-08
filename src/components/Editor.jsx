import React, { useRef } from 'react'
import styles from './Editor.module.css'

export default function Editor({ invoice, update, addItem, removeItem, updateItem, handleLogoUpload, handleIssueDateChange }) {
  const fileRef = useRef(null)

  return (
    <section className={styles.editor}>

      {/* Top: Logo + Invoice Meta */}
      <div className={styles.topGrid}>
        {/* Logo Upload */}
        <div className={styles.logoBlock}>
          <label className={styles.label}>Brand Logo</label>
          <div
            className={`${styles.logoUpload} ${invoice.logoUrl ? styles.hasLogo : ''}`}
            onClick={() => fileRef.current?.click()}
            role="button"
            tabIndex={0}
            onKeyDown={e => e.key === 'Enter' && fileRef.current?.click()}
          >
            {invoice.logoUrl ? (
              <img src={invoice.logoUrl} alt="Logo" className={styles.logoImg} />
            ) : (
              <>
                <span className="material-symbols-outlined" style={{ fontSize: 40, color: 'var(--text-dim)' }}>add_photo_alternate</span>
                <span className={styles.uploadText}>Upload Logo</span>
                <span className={styles.uploadHint}>PNG, JPG, SVG</span>
              </>
            )}
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              style={{ display: 'none' }}
              onChange={e => handleLogoUpload(e.target.files[0])}
            />
          </div>
          {invoice.logoUrl && (
            <button
              className={styles.removeLogoBtn}
              onClick={() => update('logoUrl', '')}
            >
              <span className="material-symbols-outlined" style={{ fontSize: 14 }}>close</span>
              Remove
            </button>
          )}
        </div>

        {/* Invoice Number & Dates */}
        <div className={styles.metaStack}>
          <Field label="Invoice Number">
            <input
              className={styles.input}
              type="text"
              placeholder="INV-0001"
              value={invoice.invoiceNumber}
              onChange={e => update('invoiceNumber', e.target.value)}
            />
          </Field>
          <Field label="Issue Date">
            <input
              className={styles.input}
              type="date"
              value={invoice.issueDate}
              onChange={e => handleIssueDateChange(e.target.value)}
            />
          </Field>
          <Field label="Due Date">
            <input
              className={styles.input}
              type="date"
              value={invoice.dueDate}
              onChange={e => update('dueDate', e.target.value)}
            />
          </Field>
        </div>
      </div>

      {/* From / To */}
      <div className={styles.panel}>
        <div className={styles.twoCol}>
          <div>
            <h3 className={styles.sectionTitle}>From</h3>
            <input
              className={styles.input}
              style={{ marginBottom: 10 }}
              type="text"
              placeholder="Your Name / Company"
              value={invoice.fromName}
              onChange={e => update('fromName', e.target.value)}
            />
            <textarea
              className={styles.textarea}
              placeholder="Address, Contact, Tax ID"
              value={invoice.fromAddress}
              onChange={e => update('fromAddress', e.target.value)}
            />
          </div>
          <div>
            <h3 className={styles.sectionTitle}>To</h3>
            <input
              className={styles.input}
              style={{ marginBottom: 10 }}
              type="text"
              placeholder="Client Name / Company"
              value={invoice.toName}
              onChange={e => update('toName', e.target.value)}
            />
            <textarea
              className={styles.textarea}
              placeholder="Billing Address, Contact"
              value={invoice.toAddress}
              onChange={e => update('toAddress', e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Line Items */}
      <div className={styles.itemsArea}>
        <div className={styles.itemsHeader}>
          <h3 className={styles.sectionTitle}>Line Items</h3>
          <div className={styles.itemsHeaderMeta}>
            <span>Qty</span>
            <span>Price</span>
            <span></span>
          </div>
        </div>

        <div className={styles.itemsList}>
          {invoice.items.map((item, index) => (
            <div key={item.id} className={styles.itemRow} style={{ animationDelay: `${index * 0.05}s` }}>
              <input
                className={styles.input}
                style={{ flex: 1 }}
                type="text"
                placeholder={`Item ${index + 1} description`}
                value={item.description}
                onChange={e => updateItem(item.id, 'description', e.target.value)}
              />
              <input
                className={`${styles.input} ${styles.inputSmall}`}
                type="number"
                min="0"
                value={item.qty}
                onChange={e => updateItem(item.id, 'qty', e.target.value)}
              />
              <input
                className={`${styles.input} ${styles.inputSmall}`}
                type="number"
                min="0"
                step="0.01"
                placeholder="0.00"
                value={item.price}
                onChange={e => updateItem(item.id, 'price', e.target.value)}
              />
              <button
                className={styles.removeBtn}
                onClick={() => removeItem(item.id)}
                title="Remove item"
              >
                <span className="material-symbols-outlined" style={{ fontSize: 18 }}>delete</span>
              </button>
            </div>
          ))}
        </div>

        <button className={styles.addItemBtn} onClick={addItem}>
          <span className="material-symbols-outlined" style={{ fontSize: 18 }}>add</span>
          Add Line Item
        </button>
      </div>

      {/* Tax & Discount */}
      <div className={styles.panel}>
        <div className={styles.twoCol}>
          <Field label="Tax Rate">
            <div className={styles.inputGroup}>
              <input
                className={styles.input}
                type="number"
                min="0"
                max="100"
                value={invoice.taxRate}
                onChange={e => update('taxRate', parseFloat(e.target.value) || 0)}
              />
              <span className={styles.inputSuffix}>%</span>
            </div>
          </Field>
          <Field label="Discount">
            <div className={styles.inputGroup}>
              <input
                className={styles.input}
                type="number"
                min="0"
                max="100"
                value={invoice.discount}
                onChange={e => update('discount', parseFloat(e.target.value) || 0)}
              />
              <span className={styles.inputSuffix}>%</span>
            </div>
          </Field>
        </div>
      </div>

      {/* Notes & Terms */}
      <div className={styles.panel}>
        <div className={styles.twoCol}>
          <Field label="Notes">
            <textarea
              className={`${styles.textarea} ${styles.textareaLarge}`}
              placeholder="Payment instructions, bank details..."
              value={invoice.notes}
              onChange={e => update('notes', e.target.value)}
            />
          </Field>
          <Field label="Terms & Conditions">
            <textarea
              className={`${styles.textarea} ${styles.textareaLarge}`}
              placeholder="Net 30, Late fees, etc."
              value={invoice.terms}
              onChange={e => update('terms', e.target.value)}
            />
          </Field>
        </div>
      </div>

    </section>
  )
}

function Field({ label, children }) {
  return (
    <div>
      <label style={{
        display: 'block',
        marginBottom: 8,
        fontSize: 11,
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        fontWeight: 600,
        color: 'var(--text-muted)',
        fontFamily: 'var(--font-display)',
      }}>
        {label}
      </label>
      {children}
    </div>
  )
}
