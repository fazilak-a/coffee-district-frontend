
import "./Pagination.css";


interface PaginationProps {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
}


function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {


    function goToPage(page: number) {

        if (page < 0 || page >= totalPages) return;

        onPageChange(page);
    }

    if (totalPages <= 1) {
        return null;
    }


    return (
        <div className="pagination">

            <button onClick={() => goToPage(currentPage - 1)} disabled={currentPage === 0}>
                ←
            </button>

            {Array.from({ length: totalPages }, (_, i) => (
                <button
                    key={i}
                    className={i === currentPage ? "page-active" : ""}
                    onClick={() => goToPage(i)}
                >
                    {i + 1}
                </button>
            ))}

            <button onClick={() => goToPage(currentPage + 1)} disabled={currentPage === totalPages - 1}>
                →
            </button>
        </div>
    );


}


export default Pagination;
