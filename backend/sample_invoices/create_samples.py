"""
Script to create sample invoice images for testing
This creates multiple invoice templates with different layouts
"""

from PIL import Image, ImageDraw, ImageFont
import os

def create_invoice_template_1(output_path):
    """Create a modern invoice template"""
    img = Image.new('RGB', (800, 1000), color='white')
    draw = ImageDraw.Draw(img)
    
    # Try to use a default font, fallback to basic if not available
    try:
        title_font = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 24)
        header_font = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 14)
        body_font = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 12)
    except:
        title_font = ImageFont.load_default()
        header_font = ImageFont.load_default()
        body_font = ImageFont.load_default()
    
    y = 20
    
    # Title
    draw.text((300, y), "INVOICE", fill='black', font=title_font)
    y += 40
    
    # Company Info
    draw.text((50, y), "TechCorp Solutions", fill='black', font=header_font)
    y += 20
    draw.text((50, y), "123 Business St, Suite 100", fill='black', font=body_font)
    y += 15
    draw.text((50, y), "San Francisco, CA 94105", fill='black', font=body_font)
    y += 15
    draw.text((50, y), "Phone: (415) 555-0123", fill='black', font=body_font)
    y += 30
    
    # Invoice Details
    draw.text((500, 60), "Invoice #: INV-2024-001", fill='black', font=body_font)
    draw.text((500, 80), "Date: 2024-01-15", fill='black', font=body_font)
    draw.text((500, 100), "Customer ID: CUST-12345", fill='black', font=body_font)
    
    y = 150
    
    # Bill To
    draw.text((50, y), "BILL TO:", fill='black', font=header_font)
    y += 20
    draw.text((50, y), "Acme Corporation", fill='black', font=body_font)
    y += 15
    draw.text((50, y), "456 Client Avenue", fill='black', font=body_font)
    y += 15
    draw.text((50, y), "New York, NY 10001", fill='black', font=body_font)
    
    y = 150
    
    # Ship To
    draw.text((400, y), "SHIP TO:", fill='black', font=header_font)
    y += 20
    draw.text((400, y), "Acme Corporation", fill='black', font=body_font)
    y += 15
    draw.text((400, y), "456 Client Avenue", fill='black', font=body_font)
    y += 15
    draw.text((400, y), "New York, NY 10001", fill='black', font=body_font)
    
    y = 250
    
    # Table Header
    draw.rectangle([50, y, 750, y+30], outline='black', fill='lightgray')
    draw.text((60, y+8), "Item #", fill='black', font=header_font)
    draw.text((150, y+8), "Description", fill='black', font=header_font)
    draw.text((400, y+8), "Qty", fill='black', font=header_font)
    draw.text((450, y+8), "Unit Price", fill='black', font=header_font)
    draw.text((550, y+8), "Total", fill='black', font=header_font)
    
    y += 35
    
    # Line Items
    items = [
        ("PROD-001", "Enterprise Software License", 5, 299.99, 1499.95),
        ("PROD-002", "Technical Support Package", 1, 499.00, 499.00),
        ("PROD-003", "Training Sessions", 3, 199.00, 597.00),
    ]
    
    for item_num, desc, qty, price, total in items:
        draw.text((60, y), item_num, fill='black', font=body_font)
        draw.text((150, y), desc, fill='black', font=body_font)
        draw.text((400, y), str(qty), fill='black', font=body_font)
        draw.text((450, y), f"${price:.2f}", fill='black', font=body_font)
        draw.text((550, y), f"${total:.2f}", fill='black', font=body_font)
        y += 25
    
    y = 400
    
    # Totals
    subtotal = 2595.95
    tax_rate = 8.5
    tax = subtotal * tax_rate / 100
    total = subtotal + tax
    
    draw.text((550, y), f"Subtotal: ${subtotal:.2f}", fill='black', font=body_font)
    y += 20
    draw.text((550, y), f"Tax ({tax_rate}%): ${tax:.2f}", fill='black', font=body_font)
    y += 20
    draw.text((550, y), f"TOTAL: ${total:.2f}", fill='black', font=header_font)
    
    img.save(output_path)
    print(f"Created: {output_path}")

def create_invoice_template_2(output_path):
    """Create a different invoice template style"""
    img = Image.new('RGB', (800, 1000), color='white')
    draw = ImageDraw.Draw(img)
    
    try:
        title_font = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 24)
        header_font = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 14)
        body_font = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 12)
    except:
        title_font = ImageFont.load_default()
        header_font = ImageFont.load_default()
        body_font = ImageFont.load_default()
    
    y = 20
    
    # Header with colored background
    draw.rectangle([0, 0, 800, 100], fill='#1e40af', outline='#1e40af')
    draw.text((50, 40), "GLOBAL MANUFACTURING INC.", fill='white', font=title_font)
    
    y = 120
    
    # Invoice Info
    draw.text((50, y), "Invoice Number: INV-2024-002", fill='black', font=header_font)
    draw.text((50, y+20), "Date: 2024-02-20", fill='black', font=body_font)
    draw.text((50, y+40), "Customer ID: CUST-67890", fill='black', font=body_font)
    draw.text((50, y+60), "P.O. Number: PO-2024-456", fill='black', font=body_font)
    
    y = 120
    
    # Company Info
    draw.text((450, y), "123 Industrial Blvd", fill='black', font=body_font)
    draw.text((450, y+20), "Detroit, MI 48201", fill='black', font=body_font)
    draw.text((450, y+40), "Phone: (313) 555-0199", fill='black', font=body_font)
    
    y = 220
    
    # Bill To
    draw.text((50, y), "Bill To:", fill='black', font=header_font)
    y += 25
    draw.text((50, y), "Retail Partners LLC", fill='black', font=body_font)
    y += 15
    draw.text((50, y), "789 Commerce Drive", fill='black', font=body_font)
    y += 15
    draw.text((50, y), "Chicago, IL 60601", fill='black', font=body_font)
    
    y = 220
    
    # Ship To
    draw.text((450, y), "Ship To:", fill='black', font=header_font)
    y += 25
    draw.text((450, y), "Retail Partners LLC - Warehouse", fill='black', font=body_font)
    y += 15
    draw.text((450, y), "890 Distribution Way", fill='black', font=body_font)
    y += 15
    draw.text((450, y), "Chicago, IL 60602", fill='black', font=body_font)
    
    y = 320
    
    # Items
    draw.rectangle([50, y, 750, y+30], outline='black', fill='#e5e7eb')
    draw.text((60, y+8), "Product Code", fill='black', font=header_font)
    draw.text((200, y+8), "Item Description", fill='black', font=header_font)
    draw.text((450, y+8), "Quantity", fill='black', font=header_font)
    draw.text((550, y+8), "Price", fill='black', font=header_font)
    draw.text((650, y+8), "Amount", fill='black', font=header_font)
    
    y += 35
    
    items = [
        ("WIDGET-A", "Premium Widget Model A", 100, 25.50, 2550.00),
        ("WIDGET-B", "Standard Widget Model B", 250, 15.75, 3937.50),
        ("CABLE-X", "Extension Cable Set", 50, 8.99, 449.50),
    ]
    
    for code, desc, qty, price, total in items:
        draw.text((60, y), code, fill='black', font=body_font)
        draw.text((200, y), desc, fill='black', font=body_font)
        draw.text((450, y), str(qty), fill='black', font=body_font)
        draw.text((550, y), f"${price:.2f}", fill='black', font=body_font)
        draw.text((650, y), f"${total:.2f}", fill='black', font=body_font)
        y += 25
    
    y = 500
    
    # Totals
    subtotal = 6937.00
    tax_rate = 6.0
    tax = subtotal * tax_rate / 100
    shipping = 150.00
    total = subtotal + tax + shipping
    
    draw.text((550, y), f"Subtotal: ${subtotal:.2f}", fill='black', font=body_font)
    y += 20
    draw.text((550, y), f"Tax ({tax_rate}%): ${tax:.2f}", fill='black', font=body_font)
    y += 20
    draw.text((550, y), f"Shipping: ${shipping:.2f}", fill='black', font=body_font)
    y += 25
    draw.text((550, y), f"TOTAL: ${total:.2f}", fill='black', font=header_font)
    
    # Terms
    draw.text((50, 600), "Terms: Net 30", fill='black', font=body_font)
    draw.text((50, 620), "Ship Via: FedEx Ground", fill='black', font=body_font)
    
    img.save(output_path)
    print(f"Created: {output_path}")

def create_invoice_template_3(output_path):
    """Create a third invoice template"""
    img = Image.new('RGB', (800, 1000), color='white')
    draw = ImageDraw.Draw(img)
    
    try:
        title_font = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 24)
        header_font = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 14)
        body_font = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 12)
    except:
        title_font = ImageFont.load_default()
        header_font = ImageFont.load_default()
        body_font = ImageFont.load_default()
    
    y = 30
    
    # Simple header
    draw.text((350, y), "SERVICE INVOICE", fill='black', font=title_font)
    y += 50
    
    # Invoice details
    draw.text((50, y), "Invoice #: SRV-2024-003", fill='black', font=header_font)
    draw.text((50, y+25), "Date: 2024-03-10", fill='black', font=body_font)
    draw.text((50, y+45), "Customer: CUST-11111", fill='black', font=body_font)
    
    y = 80
    
    # Service Provider
    draw.text((500, y), "Consulting Services Pro", fill='black', font=header_font)
    draw.text((500, y+20), "555 Service Lane", fill='black', font=body_font)
    draw.text((500, y+40), "Austin, TX 78701", fill='black', font=body_font)
    
    y = 160
    
    # Client
    draw.text((50, y), "Client Information:", fill='black', font=header_font)
    y += 25
    draw.text((50, y), "Startup Innovations Inc.", fill='black', font=body_font)
    y += 15
    draw.text((50, y), "321 Innovation Street", fill='black', font=body_font)
    y += 15
    draw.text((50, y), "Austin, TX 78702", fill='black', font=body_font)
    
    y = 280
    
    # Services table
    draw.rectangle([50, y, 750, y+30], outline='black')
    draw.text((60, y+8), "Service Code", fill='black', font=header_font)
    draw.text((200, y+8), "Service Description", fill='black', font=header_font)
    draw.text((500, y+8), "Hours", fill='black', font=header_font)
    draw.text((550, y+8), "Rate", fill='black', font=header_font)
    draw.text((650, y+8), "Total", fill='black', font=header_font)
    
    y += 35
    
    services = [
        ("CONS-001", "Strategic Planning Consultation", 8, 150.00, 1200.00),
        ("CONS-002", "Technical Architecture Review", 12, 175.00, 2100.00),
        ("CONS-003", "Implementation Support", 20, 125.00, 2500.00),
    ]
    
    for code, desc, hours, rate, total in services:
        draw.text((60, y), code, fill='black', font=body_font)
        draw.text((200, y), desc, fill='black', font=body_font)
        draw.text((500, y), str(hours), fill='black', font=body_font)
        draw.text((550, y), f"${rate:.2f}/hr", fill='black', font=body_font)
        draw.text((650, y), f"${total:.2f}", fill='black', font=body_font)
        y += 25
    
    y = 450
    
    # Summary
    subtotal = 5800.00
    tax_rate = 0  # Services may not have tax
    total = subtotal
    
    draw.text((550, y), f"Subtotal: ${subtotal:.2f}", fill='black', font=body_font)
    y += 30
    draw.text((550, y), f"TOTAL DUE: ${total:.2f}", fill='black', font=header_font)
    
    # Payment terms
    draw.text((50, 550), "Payment Terms: Net 15 days", fill='black', font=body_font)
    draw.text((50, 570), "Thank you for your business!", fill='black', font=body_font)
    
    img.save(output_path)
    print(f"Created: {output_path}")

if __name__ == "__main__":
    os.makedirs("sample_invoices", exist_ok=True)
    
    create_invoice_template_1("sample_invoices/invoice_template_1.png")
    create_invoice_template_2("sample_invoices/invoice_template_2.png")
    create_invoice_template_3("sample_invoices/invoice_template_3.png")
    
    print("\nSample invoices created successfully!")
    print("You can use these files to test the invoice extraction system.")
