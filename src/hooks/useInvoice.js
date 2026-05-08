import { useState, useCallback } from 'react'

const today = () => new Date().toISOString().split('T')[0]
const thirtyDaysLater = () => {
  const d = new Date()
  d.setDate(d.getDate() + 30)
  return d.toISOString().split('T')[0]
}

export const DEFAULT_INVOICE = {
  invoiceNumber: '',
  issueDate: today(),
  dueDate: thirtyDaysLater(),
  fromName: '',
  fromAddress: '',
  toName: '',
  toAddress: '',
  notes: 'Payment instructions, bank details...',
  terms: 'Net 30. Late payments may incur additional fees.',
  taxRate: 0,
  discount: 0,
  logoUrl: '',
  items: [{ id: Date.now(), description: '', qty: 1, price: 0 }],
}

export function useInvoice() {
  const [invoice, setInvoice] = useState(DEFAULT_INVOICE)
  const [logoFile, setLogoFile] = useState(null)

  const update = useCallback((field, value) => {
    setInvoice(prev => ({ ...prev, [field]: value }))
  }, [])

  const addItem = useCallback(() => {
    setInvoice(prev => ({
      ...prev,
      items: [...prev.items, { id: Date.now(), description: '', qty: 1, price: 0 }],
    }))
  }, [])

  const removeItem = useCallback((id) => {
    setInvoice(prev => ({
      ...prev,
      items: prev.items.length > 1
        ? prev.items.filter(item => item.id !== id)
        : prev.items,
    }))
  }, [])

  const updateItem = useCallback((id, field, value) => {
    setInvoice(prev => ({
      ...prev,
      items: prev.items.map(item =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    }))
  }, [])

  const handleLogoUpload = useCallback((file) => {
    if (!file) return
    setLogoFile(file)
    const reader = new FileReader()
    reader.onload = (e) => {
      setInvoice(prev => ({ ...prev, logoUrl: e.target.result }))
    }
    reader.readAsDataURL(file)
  }, [])

  const handleIssueDateChange = useCallback((date) => {
    const issueDate = new Date(date)
    if (!isNaN(issueDate.getTime())) {
      const dueDate = new Date(issueDate)
      dueDate.setDate(dueDate.getDate() + 30)
      setInvoice(prev => ({
        ...prev,
        issueDate: date,
        dueDate: dueDate.toISOString().split('T')[0],
      }))
    }
  }, [])

  const resetInvoice = useCallback(() => {
    setInvoice(DEFAULT_INVOICE)
    setLogoFile(null)
  }, [])

  // Computed totals
  const subtotal = invoice.items.reduce((sum, item) => {
    const qty = parseFloat(item.qty) || 0
    const price = parseFloat(item.price) || 0
    return sum + qty * price
  }, 0)

  const taxAmount = subtotal * (invoice.taxRate / 100)
  const discountAmount = subtotal * (invoice.discount / 100)
  const total = subtotal + taxAmount - discountAmount

  return {
    invoice,
    logoFile,
    update,
    addItem,
    removeItem,
    updateItem,
    handleLogoUpload,
    handleIssueDateChange,
    resetInvoice,
    totals: { subtotal, taxAmount, discountAmount, total },
  }
}
