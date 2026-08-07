import {useReactToPrint} from 'react-to-print';

function PdfButton({invoiceRef}:{invoiceRef:React.RefObject<HTMLDivElement>}){
    const handlePrint = useReactToPrint({
        contentRef: invoiceRef,
        documentTitle: 'Invoice',
        onAfterPrint: () => alert('Invoice has been printed!'),
    });

    return (
        <button onClick={handlePrint}
        className="bg-gradient-to-r from-blue-600 to-violet-600 text-white px-6 py-3 rounded-xl
        font-bold shadow-lg hover:from-blue-700 hover:to-violet-700 hover:scale-105 active:scale-95
        transition-all duration-300 no-print">
            📄 Download PDF
        </button>
    )
}

export default PdfButton;