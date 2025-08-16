import React, { useState, useEffect } from 'react';
import { DataGrid } from '@mui/x-data-grid';
import { Button, IconButton } from '@mui/material';
import TuneIcon from '@mui/icons-material/Tune';
import SearchIcon from '@mui/icons-material/Search';
import { utils as XLSXUtils, write as XLSXWrite } from 'xlsx';
import { jsPDF } from "jspdf";
import { autoTable } from 'jspdf-autotable';

const Invoice = () => {
    const [invoices, setInvoices] = useState([]);
    const [selectedRows, setSelectedRows] = useState([]);

    const rawColumns = [
        {
            field: 'serialNo',
            headerName: 'S.No',
            width: 70,
            renderCell: (params) => params.id,
        },
        { field: 'companyName', headerName: 'Company Name', width: 200 },
        { field: 'gst', headerName: 'GST', width: 170 },
        { field: 'orderId', headerName: 'Order ID', width: 130 },
        { field: 'invoiceId', headerName: 'Invoice ID', width: 110 },
        { field: 'issuedDate', headerName: 'Issued Date', width: 100 },
        { field: 'invoiceAmount', headerName: 'Amount', width: 130 },
        { field: 'department', headerName: 'Department', width: 130 },
    ];

    const columns = rawColumns.map(col => ({
        ...col,
        renderHeader: (params) => <strong>{col.headerName}</strong>,
    }));

    useEffect(() => {
        fetchInvoices();
    }, []);

    const fetchInvoices = async () => {
        try {
            const response = await fetch('http://localhost:8080/api/invoices');
            const data = await response.json();

            const formattedData = data.map((invoice) => ({
                ...invoice,
                id: invoice.id.toString()
            }));
            console.log(formattedData[0].invoiceAmount, formattedData[0].issuedDate)
            setInvoices(formattedData);
        } catch (error) {
            console.error('Error fetching invoices:', error);
        }
    };

    const exportSelectedData = () => {
        let selectedData = [];

        if (selectedRows?.type === 'exclude') {
            // Handle "select all" with exclusions
            const excludedIds = selectedRows?.ids ? Array.from(selectedRows.ids) : [];
            selectedData = invoices.filter(row => !excludedIds.includes(row.id));
        } else {
            // Handle normal selection
            const selectedIds = selectedRows?.ids ? Array.from(selectedRows.ids) : [];
            if (selectedIds.length === 0) {
                alert('Please select at least one row to export');
                return null;
            }
            selectedData = invoices.filter(row => selectedIds.includes(row.id));
        }

        console.log("Selected Data:", selectedData);
        return selectedData;
    };

    const exportToExcel = () => {
        const selectedData = exportSelectedData();
        if (!selectedData) return;

        const ws = XLSXUtils.json_to_sheet(selectedData);
        const wb = XLSXUtils.book_new();
        XLSXUtils.book_append_sheet(wb, ws, 'Invoices');
        const excelBuffer = XLSXWrite(wb, { bookType: 'xlsx', type: 'array' });
        const data = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
        const url = window.URL.createObjectURL(data);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'invoices.xlsx';
        link.click();
    };

    const exportToPDF = () => {
        const selectedData = exportSelectedData();
        if (!selectedData) return;

        try {
            const doc = new jsPDF();

            const tableColumns = columns.map(col => col.headerName);
            const tableRows = selectedData.map(row => [
                row.id,
                row.companyName,
                row.gst,
                row.orderId,
                row.invoiceId,
                row.issuedDate ? new Date(row.issuedDate).toLocaleDateString('en-IN') : '',
                row.invoiceAmount != null ? row.invoiceAmount.toLocaleString('en-IN') : '',
                row.department,
            ]);

            autoTable(doc, {
                head: [tableColumns],
                body: tableRows,
                margin: { top: 20 },
            });

            doc.save('invoices.pdf');
        } catch (error) {
            console.error('PDF Generation Error:', error);
        }
    };


    return (
        <div className="invoice-page">
            <div className="invoice-header">
                <div className="status-buttons">
                    <p className='btn'>Approvel</p>
                    <p className='btn'>Rejected</p>
                    <p className='btn'>Pending</p>
                </div>
                <div className="search-section">
                    <div className="search-bar">
                        <SearchIcon className="search-icon" />
                        <input
                            type="text"
                            placeholder="Search..."
                            className="search-input"
                        />
                    </div>
                    <IconButton>
                        <TuneIcon />
                    </IconButton>

                </div>
            </div>

            <div className="invoice-table">
                <DataGrid
                    rows={invoices}
                    columns={columns}
                    pageSize={10}
                    rowsPerPageOptions={[10]}
                    checkboxSelection
                    onRowSelectionModelChange={(newSelectionModel) => {
                        console.log("Selection changed:", newSelectionModel);
                        setSelectedRows(newSelectionModel);
                    }}
                    selectionModel={selectedRows}
                    className="myCustomGrid"
                />
            </div>
            <div style={{ marginTop: '20px', display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                <Button
                    variant="contained"
                    onClick={exportToPDF}
                >
                    Export as PDF
                </Button>
                <Button
                    variant="contained"
                    onClick={exportToExcel}
                >
                    Export as Excel
                </Button>
            </div>

        </div>
    );
};

export default Invoice;
