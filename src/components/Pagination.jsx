import React from 'react'

const Pagination = ({currentPage,totalPages,setCurrentPage}) => {
    return (
        <div>
            <div style={{ marginTop: "10px" }}>
                <button
                    disabled={currentPage === 1}
                    onClick={() =>
                        setCurrentPage((prev) => prev - 1)
                    }
                >
                    Prev
                </button>

                <span style={{ margin: "0 10px" }}>
                    Page {currentPage} of {totalPages}
                </span>

                <button
                    disabled={currentPage === totalPages}
                    onClick={() =>
                        setCurrentPage((prev) => prev + 1)
                    }
                >
                    Next
                </button>
            </div>
        </div>
    )
}

export default Pagination