import React from 'react'
import { formatMoney } from '../utils/pdf'

/* This component is rendered off-screen and captured by html2pdf */
export default function InvoicePDF({ invoice, totals }) {
  const { subtotal, taxAmount, discountAmount, total } = totals

  return (
    <div
      id="invoice-pdf-content"
      style={{
        position: 'fixed',
        left: '-9999px',
        top: 0,
        width: '210mm',
        minHeight: '297mm',
        background: '#fff',
        zIndex: -1,
        fontFamily: "'DM Sans', sans-serif",
        color: '#1a1a2e',
        padding: '16mm 14mm',
        boxSizing: 'border-box',
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
        <div>
          {invoice.logoUrl && (
            <img
              src={invoice.logoUrl}
              alt="Logo"
              style={{ width: 90, height: 64, objectFit: 'contain', marginBottom: 8 }}
            />
          )}
        </div>
        <div style={{ textAlign: 'right' }}>
          <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: 28, fontWeight: 800, letterSpacing: '0.1em', margin: 0, color: '#1a1a2e' }}>INVOICE</h1>
          <p style={{ fontFamily: 'Syne, sans-serif', fontSize: 14, fontWeight: 600, color: '#5a5f7a', margin: '4px 0 0' }}>#{invoice.invoiceNumber}</p>
          <p style={{ fontSize: 11, color: '#8890a8', margin: '10px 0 0' }}>Issue Date: {invoice.issueDate}</p>
          <p style={{ fontSize: 11, color: '#cc3333', fontWeight: 700, margin: '2px 0 0' }}>Due: {invoice.dueDate}</p>
        </div>
      </div>

      {/* Addresses */}
      <div style={{ display: 'flex', justifyContent: 'space-between', background: '#f7f8ff', borderRadius: 10, padding: '14px 18px', marginBottom: 20 }}>
        <div>
          <p style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#9098b4', marginBottom: 4, fontFamily: 'Syne, sans-serif' }}>FROM</p>
          <p style={{ fontSize: 13, fontWeight: 700, color: '#1a1a2e', margin: '0 0 3px', fontFamily: 'Syne, sans-serif' }}>{invoice.fromName || 'Your Company'}</p>
          <p style={{ fontSize: 11, color: '#70788a', whiteSpace: 'pre-wrap', margin: 0, lineHeight: 1.6 }}>{invoice.fromAddress}</p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <p style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#9098b4', marginBottom: 4, fontFamily: 'Syne, sans-serif' }}>TO</p>
          <p style={{ fontSize: 13, fontWeight: 700, color: '#1a1a2e', margin: '0 0 3px', fontFamily: 'Syne, sans-serif' }}>{invoice.toName || 'Client'}</p>
          <p style={{ fontSize: 11, color: '#70788a', whiteSpace: 'pre-wrap', margin: 0, lineHeight: 1.6 }}>{invoice.toAddress}</p>
        </div>
      </div>

      {/* Items Table */}
      <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: 20, fontSize: 12 }}>
        <thead>
          <tr style={{ background: '#f0f2ff' }}>
            <th style={{ padding: '8px 12px', textAlign: 'left', fontFamily: 'Syne, sans-serif', fontSize: 9, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#7880a0' }}>Description</th>
            <th style={{ padding: '8px 12px', textAlign: 'center', fontFamily: 'Syne, sans-serif', fontSize: 9, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#7880a0', width: 50 }}>Qty</th>
            <th style={{ padding: '8px 12px', textAlign: 'right', fontFamily: 'Syne, sans-serif', fontSize: 9, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#7880a0', width: 70 }}>Price</th>
            <th style={{ padding: '8px 12px', textAlign: 'right', fontFamily: 'Syne, sans-serif', fontSize: 9, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#7880a0', width: 80 }}>Total</th>
          </tr>
        </thead>
        <tbody>
          {invoice.items.map((item, i) => {
            const qty = parseFloat(item.qty) || 0
            const price = parseFloat(item.price) || 0
            const rowTotal = qty * price
            return (
              <tr key={item.id} style={{ borderBottom: '1px solid #f0f2f8', background: i % 2 === 1 ? '#fafbff' : 'transparent' }}>
                <td style={{ padding: '10px 12px', color: '#3a3e58' }}>{item.description || '—'}</td>
                <td style={{ padding: '10px 12px', textAlign: 'center', color: '#3a3e58' }}>{qty}</td>
                <td style={{ padding: '10px 12px', textAlign: 'right', color: '#3a3e58' }}>{formatMoney(price)}</td>
                <td style={{ padding: '10px 12px', textAlign: 'right', color: '#3a3e58', fontWeight: 600 }}>{formatMoney(rowTotal)}</td>
              </tr>
            )
          })}
        </tbody>
      </table>

      {/* Totals + Notes */}
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 24, alignItems: 'flex-start' }}>
        {/* Notes & Terms */}
        <div style={{ flex: 1 }}>
          {invoice.notes && (
            <div style={{ background: '#f7f8ff', borderRadius: 8, padding: '12px 14px', borderLeft: '3px solid #c0c4e4', marginBottom: 12 }}>
              <p style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#9098b4', marginBottom: 4, fontFamily: 'Syne, sans-serif' }}>Notes</p>
              <p style={{ fontSize: 11, color: '#707890', lineHeight: 1.6, whiteSpace: 'pre-wrap' }}>{invoice.notes}</p>
            </div>
          )}
          {invoice.terms && (
            <div style={{ background: '#f7f8ff', borderRadius: 8, padding: '12px 14px', borderLeft: '3px solid #c0c4e4' }}>
              <p style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#9098b4', marginBottom: 4, fontFamily: 'Syne, sans-serif' }}>Terms & Conditions</p>
              <p style={{ fontSize: 11, color: '#707890', lineHeight: 1.6, whiteSpace: 'pre-wrap' }}>{invoice.terms}</p>
            </div>
          )}
        </div>

        {/* Totals */}
        <div style={{ width: 200, flexShrink: 0 }}>
          {[
            { label: 'Subtotal', value: formatMoney(subtotal) },
            { label: `Tax (${invoice.taxRate}%)`, value: formatMoney(taxAmount) },
            ...(invoice.discount > 0 ? [{ label: `Discount (${invoice.discount}%)`, value: `-${formatMoney(discountAmount)}`, muted: true }] : []),
          ].map(row => (
            <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: row.muted ? '#aaa' : '#5a6070', marginBottom: 6 }}>
              <span>{row.label}</span>
              <span>{row.value}</span>
            </div>
          ))}
          <div style={{ height: 1, background: '#e0e2f0', margin: '8px 0' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, fontWeight: 800, color: '#1a1a2e', fontFamily: 'Syne, sans-serif' }}>
            <span>Amount Due</span>
            <span style={{ color: '#4d49d3' }}>{formatMoney(total)}</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div style={{ marginTop: 32, borderTop: '1px solid #e8eaf4', paddingTop: 14, textAlign: 'center' }}>
        <p style={{ fontSize: 10, color: '#b0b4c8' }}>Generated with Enatega Invoice Generator</p>
      </div>
    </div>
  )
}
