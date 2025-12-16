# Backend API

Flask-based REST API for invoice extraction and management.

## Setup

1. Install dependencies:
```bash
pip install -r requirements.txt
```

2. Set environment variables:
```bash
export OPENAI_API_KEY=your_key_here
```

Or create a `.env` file:
```
OPENAI_API_KEY=your_key_here
```

3. Run the server:
```bash
python app.py
```

## API Endpoints

- `GET /api/health` - Health check
- `POST /api/upload` - Upload invoice file (multipart/form-data with 'file' field)
- `GET /api/invoices` - List all invoices
- `GET /api/invoices/<id>` - Get invoice with details
- `PUT /api/invoices/<id>` - Update invoice
- `DELETE /api/invoices/<id>` - Delete invoice

## Database

SQLite database (`invoices.db`) is created automatically on first run with:
- `SalesOrderHeader` table
- `SalesOrderDetail` table

## Notes

- If OpenAI API key is not set, the app will return sample data for testing
- Supported file formats: PNG, JPG, JPEG, PDF
- Maximum file size: 16MB
