export const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
})

export const formatMoney = (value) => currency.format(Number(value) || 0)

export async function downloadInvoicePDF(invoiceNumber, issueDate) {
  if (typeof window.html2pdf === 'undefined') {
    alert('PDF library not loaded. Please refresh the page.')
    return
  }

  const element = document.getElementById('invoice-pdf-content')
  if (!element) {
    alert('Invoice content not found.')
    return
  }

  const fileName = `Invoice-${invoiceNumber || 'draft'}-${issueDate || 'today'}.pdf`

  const options = {
    margin: [8, 8, 8, 8],
    filename: fileName,
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: {
      scale: 2,
      useCORS: true,
      scrollY: 0,
      allowTaint: true,
      backgroundColor: '#ffffff',
    },
    jsPDF: {
      unit: 'mm',
      format: 'a4',
      orientation: 'portrait',
    },
    pagebreak: { mode: ['avoid-all', 'css', 'legacy'] },
  }

  try {
    await window.html2pdf().set(options).from(element).save()
  } catch (err) {
    console.error('PDF generation failed:', err)
    alert('Failed to generate PDF. Check console for details.')
  }
}
