const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export interface InvoiceHeader {
  id?: number;
  invoice_number: string;
  invoice_date: string;
  customer_id: string;
  company_name: string;
  company_address: string;
  company_city_state_zip: string;
  company_phone: string;
  company_fax: string;
  company_website: string;
  bill_to_name: string;
  bill_to_company: string;
  bill_to_address: string;
  bill_to_city_state_zip: string;
  bill_to_phone: string;
  ship_to_name: string;
  ship_to_company: string;
  ship_to_address: string;
  ship_to_city_state_zip: string;
  ship_to_phone: string;
  salesperson: string;
  po_number: string;
  ship_date: string;
  ship_via: string;
  fob: string;
  terms: string;
  subtotal: number;
  tax_rate: number;
  tax: number;
  shipping_handling: number;
  other: number;
  total: number;
  payment_instructions: string;
  notes: string;
  created_at?: string;
  updated_at?: string;
  original_file_name?: string;
}

export interface InvoiceDetail {
  id?: number;
  header_id?: number;
  item_number: string;
  description: string;
  quantity: number;
  unit_price: number;
  total: number;
}

export interface InvoiceData {
  header: InvoiceHeader;
  details: InvoiceDetail[];
}

export async function uploadInvoice(file: File): Promise<InvoiceData> {
  const formData = new FormData();
  formData.append('file', file);

  try {
    const response = await fetch(`${API_BASE_URL}/upload`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ error: 'Unknown error' }));
      throw new Error(errorData.error || `Upload failed: ${response.status} ${response.statusText}`);
    }

    const result = await response.json();
    return result.data;
  } catch (error) {
    if (error instanceof TypeError && error.message === 'Failed to fetch') {
      throw new Error(`Cannot connect to backend at ${API_BASE_URL}. Please ensure the backend server is running.`);
    }
    // Re-throw the error with its message (could be from the backend)
    throw error;
  }
}

export async function getInvoices(): Promise<InvoiceHeader[]> {
  const response = await fetch(`${API_BASE_URL}/invoices`);
  if (!response.ok) {
    throw new Error('Failed to fetch invoices');
  }
  return response.json();
}

export async function getInvoice(id: number): Promise<InvoiceData> {
  const response = await fetch(`${API_BASE_URL}/invoices/${id}`);
  if (!response.ok) {
    throw new Error('Failed to fetch invoice');
  }
  return response.json();
}

export async function updateInvoice(id: number, data: InvoiceData): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/invoices/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error('Failed to update invoice');
  }
}

export async function deleteInvoice(id: number): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/invoices/${id}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    throw new Error('Failed to delete invoice');
  }
}
