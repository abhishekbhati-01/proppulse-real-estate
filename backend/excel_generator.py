"""
PropPulse Excel Automation Engine - Real Estate Audit Exporter
Generates styled multi-tab Excel workbooks (.xlsx) with formatting rules, 
Agent Commission Calculations, Price/SqFt highlights, and formulas.
"""

import openpyxl
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter

def create_real_estate_excel_report(output_filename="PropPulse_RealEstate_Audit.xlsx"):
    wb = openpyxl.Workbook()
    
    # -------------------------------------------------------------
    # TAB 1: TRANSACTION AUDIT & COMMISSION REGISTER
    # -------------------------------------------------------------
    ws1 = wb.active
    ws1.title = "Sales & Commission Audit"
    ws1.views.sheetView[0].showGridLines = True
    
    # Title Banner
    ws1.merge_cells("A1:G1")
    ws1["A1"] = "PROPPULSE REAL ESTATE TRANSACTION & COMMISSION AUDIT"
    ws1["A1"].font = Font(name="Calibri", size=15, bold=True, color="FFFFFF")
    ws1["A1"].fill = PatternFill(start_color="0F172A", end_color="0F172A", fill_type="solid")
    ws1["A1"].alignment = Alignment(horizontal="center", vertical="center")
    ws1.row_dimensions[1].height = 38

    headers = ["Transaction ID", "Neighborhood", "Property Type", "Sale Price ($)", "Square Feet", "Price/SqFt ($)", "Commission 2.5% ($)"]
    ws1.append([]) # Row 2 blank
    ws1.append(headers) # Row 3
    
    header_fill = PatternFill(start_color="10B981", end_color="10B981", fill_type="solid")
    header_font = Font(name="Calibri", size=11, bold=True, color="FFFFFF")
    
    for c in range(1, 8):
        cell = ws1.cell(row=3, column=c)
        cell.fill = header_fill
        cell.font = header_font
        cell.alignment = Alignment(horizontal="center", vertical="center")
    
    sample_txs = [
        ["TXN-00101", "Waterfront Marina", "LUXURY_VILLA", 1450000, 4200, 345.24, 36250],
        ["TXN-00102", "Tech Valley District", "CONDO", 620000, 1450, 427.59, 15500],
        ["TXN-00103", "Suburban Hills", "SINGLE_FAMILY", 890000, 3100, 287.10, 22250],
        ["TXN-00104", "Downtown Heights", "CONDO", 540000, 1100, 490.91, 13500],
        ["TXN-00105", "Historic Old Town", "TOWNHOUSE", 780000, 2400, 325.00, 19500],
    ]
    
    thin_border = Border(
        left=Side(style='thin', color='E2E8F0'),
        right=Side(style='thin', color='E2E8F0'),
        top=Side(style='thin', color='E2E8F0'),
        bottom=Side(style='thin', color='E2E8F0')
    )
    
    row_idx = 4
    for r in sample_txs:
        ws1.append(r)
        ws1.cell(row=row_idx, column=4).number_format = '$#,##0'
        ws1.cell(row=row_idx, column=5).number_format = '#,##0'
        ws1.cell(row=row_idx, column=6).number_format = '$#,##0.00'
        ws1.cell(row=row_idx, column=7).number_format = '$#,##0'
        
        for c in range(1, 8):
            ws1.cell(row=row_idx, column=c).border = thin_border
        row_idx += 1

    # Total Row with Excel Formulas
    ws1.cell(row=row_idx, column=1, value="Total Sales Volume").font = Font(bold=True)
    ws1.cell(row=row_idx, column=4, value="=SUM(D4:D8)").font = Font(bold=True)
    ws1.cell(row=row_idx, column=4).number_format = '$#,##0'
    ws1.cell(row=row_idx, column=5, value="=SUM(E4:E8)").font = Font(bold=True)
    ws1.cell(row=row_idx, column=5).number_format = '#,##0'
    ws1.cell(row=row_idx, column=6, value="=AVERAGE(F4:F8)").font = Font(bold=True)
    ws1.cell(row=row_idx, column=6).number_format = '$#,##0.00'
    ws1.cell(row=row_idx, column=7, value="=SUM(G4:G8)").font = Font(bold=True)
    ws1.cell(row=row_idx, column=7).number_format = '$#,##0'

    for col in ws1.columns:
        max_len = max(len(str(cell.value or '')) for cell in col)
        col_letter = get_column_letter(col[0].column)
        ws1.column_dimensions[col_letter].width = max(max_len + 4, 16)

    wb.save(output_filename)
    print(f"[Excel Exporter] Real estate audit report saved to {output_filename}")

if __name__ == '__main__':
    create_real_estate_excel_report()
