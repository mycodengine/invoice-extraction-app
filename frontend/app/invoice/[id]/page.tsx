'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { getInvoice, updateInvoice, type InvoiceData } from '@/lib/api';
import InvoiceForm from '@/components/InvoiceForm';

export default function InvoiceDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [invoice, setInvoice] = useState<InvoiceData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (params.id) {
      loadInvoice(Number(params.id));
    }
  }, [params.id]);

  const loadInvoice = async (id: number) => {
    try {
      setLoading(true);
      const data = await getInvoice(id);
      setInvoice(data);
    } catch (error) {
      console.error('Error loading invoice:', error);
      alert('Failed to load invoice');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (data: InvoiceData) => {
    if (!params.id) return;

    try {
      setSaving(true);
      await updateInvoice(Number(params.id), data);
      setInvoice(data);
      alert('Invoice updated successfully!');
    } catch (error) {
      console.error('Error saving invoice:', error);
      alert('Failed to save invoice');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600">Loading invoice...</p>
        </div>
      </div>
    );
  }

  if (!invoice) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Invoice not found</p>
          <button
            onClick={() => router.push('/')}
            className="text-blue-600 hover:text-blue-800"
          >
            Back to Invoices
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <button
            onClick={() => router.push('/')}
            className="text-blue-600 hover:text-blue-800 mb-4 inline-flex items-center"
          >
            ← Back to Invoices
          </button>
          <h1 className="text-3xl font-bold text-gray-900">
            Invoice #{invoice.header.invoice_number || 'N/A'}
          </h1>
          <p className="text-gray-600 mt-1">
            {invoice.header.original_file_name && `From: ${invoice.header.original_file_name}`}
          </p>
        </div>

        <InvoiceForm invoice={invoice} onSave={handleSave} saving={saving} />
      </div>
    </div>
  );
}
