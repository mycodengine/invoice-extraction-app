'use client';

import { useState, useEffect } from 'react';
import { type InvoiceData, type InvoiceHeader, type InvoiceDetail } from '@/lib/api';

interface InvoiceFormProps {
  invoice: InvoiceData;
  onSave: (data: InvoiceData) => void;
  saving: boolean;
}

export default function InvoiceForm({ invoice, onSave, saving }: InvoiceFormProps) {
  const [header, setHeader] = useState<InvoiceHeader>(invoice.header);
  const [details, setDetails] = useState<InvoiceDetail[]>(invoice.details);

  useEffect(() => {
    setHeader(invoice.header);
    setDetails(invoice.details);
  }, [invoice]);

  const updateHeader = (field: keyof InvoiceHeader, value: any) => {
    setHeader({ ...header, [field]: value });
  };

  const updateDetail = (index: number, field: keyof InvoiceDetail, value: any) => {
    const newDetails = [...details];
    newDetails[index] = { ...newDetails[index], [field]: value };
    
    // Recalculate total if quantity or unit_price changed
    if (field === 'quantity' || field === 'unit_price') {
      const qty = field === 'quantity' ? value : newDetails[index].quantity;
      const price = field === 'unit_price' ? value : newDetails[index].unit_price;
      newDetails[index].total = qty * price;
    }
    
    setDetails(newDetails);
  };

  const addDetail = () => {
    setDetails([...details, {
      item_number: '',
      description: '',
      quantity: 0,
      unit_price: 0,
      total: 0
    }]);
  };

  const removeDetail = (index: number) => {
    setDetails(details.filter((_, i) => i !== index));
  };

  const calculateTotals = () => {
    const subtotal = details.reduce((sum, d) => sum + (d.total || 0), 0);
    const tax = subtotal * (header.tax_rate || 0) / 100;
    const total = subtotal + tax + (header.shipping_handling || 0) + (header.other || 0);
    
    return { subtotal, tax, total };
  };

  const handleSave = () => {
    const { subtotal, tax, total } = calculateTotals();
    const updatedHeader = {
      ...header,
      subtotal,
      tax,
      total
    };
    onSave({ header: updatedHeader, details });
  };

  const { subtotal, tax, total } = calculateTotals();

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Company Information */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Company Information</h2>
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700">Company Name</label>
              <input
                type="text"
                value={header.company_name || ''}
                onChange={(e) => updateHeader('company_name', e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Address</label>
              <input
                type="text"
                value={header.company_address || ''}
                onChange={(e) => updateHeader('company_address', e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">City, ST ZIP</label>
              <input
                type="text"
                value={header.company_city_state_zip || ''}
                onChange={(e) => updateHeader('company_city_state_zip', e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Phone</label>
              <input
                type="text"
                value={header.company_phone || ''}
                onChange={(e) => updateHeader('company_phone', e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        {/* Invoice Metadata */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Invoice Details</h2>
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700">Invoice Number</label>
              <input
                type="text"
                value={header.invoice_number || ''}
                onChange={(e) => updateHeader('invoice_number', e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Invoice Date</label>
              <input
                type="date"
                value={header.invoice_date || ''}
                onChange={(e) => updateHeader('invoice_date', e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Customer ID</label>
              <input
                type="text"
                value={header.customer_id || ''}
                onChange={(e) => updateHeader('customer_id', e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">P.O. Number</label>
              <input
                type="text"
                value={header.po_number || ''}
                onChange={(e) => updateHeader('po_number', e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        {/* Bill To */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Bill To</h2>
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700">Name</label>
              <input
                type="text"
                value={header.bill_to_name || ''}
                onChange={(e) => updateHeader('bill_to_name', e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Company</label>
              <input
                type="text"
                value={header.bill_to_company || ''}
                onChange={(e) => updateHeader('bill_to_company', e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Address</label>
              <input
                type="text"
                value={header.bill_to_address || ''}
                onChange={(e) => updateHeader('bill_to_address', e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        {/* Ship To */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Ship To</h2>
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700">Name</label>
              <input
                type="text"
                value={header.ship_to_name || ''}
                onChange={(e) => updateHeader('ship_to_name', e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Company</label>
              <input
                type="text"
                value={header.ship_to_company || ''}
                onChange={(e) => updateHeader('ship_to_company', e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Address</label>
              <input
                type="text"
                value={header.ship_to_address || ''}
                onChange={(e) => updateHeader('ship_to_address', e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Line Items */}
      <div className="mt-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Line Items</h2>
          <button
            onClick={addDetail}
            className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
          >
            Add Item
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Item #</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Description</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Qty</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Unit Price</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {details.map((detail, index) => (
                <tr key={index}>
                  <td className="px-4 py-3">
                    <input
                      type="text"
                      value={detail.item_number || ''}
                      onChange={(e) => updateDetail(index, 'item_number', e.target.value)}
                      className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                    />
                  </td>
                  <td className="px-4 py-3">
                    <input
                      type="text"
                      value={detail.description || ''}
                      onChange={(e) => updateDetail(index, 'description', e.target.value)}
                      className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                    />
                  </td>
                  <td className="px-4 py-3">
                    <input
                      type="number"
                      value={detail.quantity || 0}
                      onChange={(e) => updateDetail(index, 'quantity', parseInt(e.target.value) || 0)}
                      className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                    />
                  </td>
                  <td className="px-4 py-3">
                    <input
                      type="number"
                      step="0.01"
                      value={detail.unit_price || 0}
                      onChange={(e) => updateDetail(index, 'unit_price', parseFloat(e.target.value) || 0)}
                      className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                    />
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-sm font-medium">${(detail.total || 0).toFixed(2)}</span>
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => removeDetail(index)}
                      className="text-red-600 hover:text-red-900"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Totals */}
      <div className="mt-6 flex justify-end">
        <div className="w-full max-w-md">
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="font-medium">Subtotal:</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Tax Rate (%):</span>
              <input
                type="number"
                step="0.01"
                value={header.tax_rate || 0}
                onChange={(e) => updateHeader('tax_rate', parseFloat(e.target.value) || 0)}
                className="w-24 rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              />
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Tax:</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Shipping & Handling:</span>
              <input
                type="number"
                step="0.01"
                value={header.shipping_handling || 0}
                onChange={(e) => updateHeader('shipping_handling', parseFloat(e.target.value) || 0)}
                className="w-24 rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              />
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Other:</span>
              <input
                type="number"
                step="0.01"
                value={header.other || 0}
                onChange={(e) => updateHeader('other', parseFloat(e.target.value) || 0)}
                className="w-24 rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              />
            </div>
            <div className="flex justify-between text-lg font-bold border-t pt-2">
              <span>Total:</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="mt-6 flex justify-end">
        <button
          onClick={handleSave}
          disabled={saving}
          className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </div>
    </div>
  );
}
