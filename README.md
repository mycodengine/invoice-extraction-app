# Invoice Extraction Application

A full-stack document extraction application built with Next.js (React) frontend and Flask backend, designed to extract structured data from invoices using AI/LLM capabilities.

## Features

- **Document Upload**: Upload invoice images (PNG, JPG, JPEG) or PDFs
- **AI-Powered Extraction**: Uses OpenAI GPT-4 Vision API to extract structured data from invoices
- **Structured Data Storage**: Stores data in SQLite database with SalesOrderHeader and SalesOrderDetail tables
- **Interactive UI**: View, edit, and save extracted invoice data
- **Real-time Processing**: Fast document processing with immediate UI updates
- **Multiple Invoice Templates**: Includes sample invoices with different layouts for testing

## Project Structure

```
invoice-extraction-app/
├── backend/
│   ├── app.py                 # Flask backend application
│   ├── requirements.txt       # Python dependencies
│   ├── .env.example           # Environment variables template
│   ├── uploads/               # Uploaded invoice files (created at runtime)
│   ├── invoices.db            # SQLite database (created at runtime)
│   └── sample_invoices/       # Sample invoice templates
│       └── create_samples.py  # Script to generate sample invoices
├── frontend/
│   ├── app/                   # Next.js app directory
│   │   ├── page.tsx          # Main invoice list page
│   │   └── invoice/[id]/      # Invoice detail/edit page
│   ├── components/            # React components
│   │   ├── FileUpload.tsx    # File upload component
│   │   └── InvoiceForm.tsx   # Invoice editing form
│   ├── lib/
│   │   └── api.ts            # API client functions
│   └── package.json          # Node.js dependencies
└── README.md                  # This file
```

## Prerequisites

- Python 3.8+
- Node.js 18+
- npm or yarn
- OpenAI API key (optional - app works with sample data if not provided)

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a virtual environment (recommended):
```bash
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` and add your OpenAI API key:
```
OPENAI_API_KEY=your_openai_api_key_here
```

**Note**: If you don't have an OpenAI API key, the app will still work but will use sample data for extraction.

5. Create sample invoices (optional):
```bash
cd sample_invoices
python create_samples.py
cd ..
```

6. Run the Flask server:
```bash
python app.py
```

The backend will be available at `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env.local` file (optional, if backend is on different URL):
```bash
echo "NEXT_PUBLIC_API_URL=http://localhost:5000/api" > .env.local
```

4. Run the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:3000`

## Usage

1. **Start both servers**: Backend (port 5000) and Frontend (port 3000)

2. **Upload an Invoice**:
   - Click "Upload Invoice" on the main page
   - Select an invoice image (PNG, JPG) or PDF
   - Click "Upload & Extract"
   - The system will process the invoice and extract structured data

3. **View Invoices**:
   - All uploaded invoices appear in the table on the main page
   - Click "View" to see full invoice details

4. **Edit Invoice Data**:
   - Navigate to an invoice detail page
   - Edit any field in the form
   - Add or remove line items
   - Click "Save Changes" to update the database

5. **Delete Invoices**:
   - Click "Delete" on any invoice row to remove it

## Database Schema

### SalesOrderHeader
Stores invoice header information:
- Invoice metadata (number, date, customer ID)
- Company information
- Bill To and Ship To addresses
- Financial totals (subtotal, tax, shipping, total)
- Payment terms and notes

### SalesOrderDetail
Stores line items for each invoice:
- Item number
- Description
- Quantity
- Unit price
- Total (calculated)

## API Endpoints

- `GET /api/health` - Health check
- `POST /api/upload` - Upload and process invoice
- `GET /api/invoices` - Get all invoices
- `GET /api/invoices/<id>` - Get specific invoice with details
- `PUT /api/invoices/<id>` - Update invoice
- `DELETE /api/invoices/<id>` - Delete invoice

## Scaling Strategies

### For Higher Volume

1. **Database Migration**:
   - Migrate from SQLite to PostgreSQL or MySQL for better concurrency
   - Add database connection pooling
   - Implement read replicas for heavy read workloads

2. **Caching Layer**:
   - Implement Redis for frequently accessed invoices
   - Cache extracted data to avoid re-processing

3. **Queue System**:
   - Use Celery or RabbitMQ for asynchronous processing
   - Process invoices in background to avoid blocking API requests
   - Implement job status tracking

4. **File Storage**:
   - Move from local storage to cloud storage (S3, Azure Blob, GCS)
   - Implement CDN for faster file delivery
   - Add file versioning and retention policies

### For Additional Document Types

1. **Document Type Detection**:
   - Add document classification before extraction
   - Route to specialized extraction models based on type

2. **Template-Based Extraction**:
   - Create templates for common invoice formats
   - Use template matching before LLM extraction for faster processing
   - Maintain a template library

3. **Multi-Model Support**:
   - Support multiple LLM providers (OpenAI, Anthropic, Google)
   - Implement fallback mechanisms
   - A/B test different models for accuracy

4. **OCR Enhancement**:
   - Integrate advanced OCR (Tesseract, Google Vision, AWS Textract)
   - Pre-process images (deskew, denoise, enhance contrast)
   - Support handwritten text recognition

### For Production Deployment

1. **Containerization**:
   - Dockerize both frontend and backend
   - Use Docker Compose for local development
   - Deploy to Kubernetes for production

2. **API Gateway**:
   - Implement rate limiting
   - Add authentication and authorization
   - API versioning

3. **Monitoring & Logging**:
   - Integrate logging (ELK stack, CloudWatch)
   - Add application performance monitoring (APM)
   - Set up alerts for errors and performance issues

4. **Security**:
   - Implement JWT authentication
   - Add file upload validation and virus scanning
   - Encrypt sensitive data at rest
   - Implement HTTPS/TLS

5. **Testing**:
   - Unit tests for extraction logic
   - Integration tests for API endpoints
   - End-to-end tests for UI workflows
   - Load testing for scalability

6. **CI/CD Pipeline**:
   - Automated testing on pull requests
   - Automated deployment to staging/production
   - Database migration automation

## Technology Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Backend**: Flask, Python, SQLite
- **AI/ML**: OpenAI GPT-4 Vision API
- **Database**: SQLite (easily migratable to PostgreSQL/MySQL)

## Future Enhancements

- [ ] Support for batch uploads
- [ ] Export to Excel/CSV
- [ ] Invoice comparison and duplicate detection
- [ ] Advanced search and filtering
- [ ] User authentication and multi-tenancy
- [ ] Webhook support for integrations
- [ ] Mobile-responsive design improvements
- [ ] Real-time collaboration on invoice editing

## License

This project is created for the case study assessment.

## Contact

For questions or issues, please refer to the case study instructions.
