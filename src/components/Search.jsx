import React from 'react'

const Search = ({search, setSearch}) => {
    return (
        <div>
            <input
                type="text"
                placeholder="Search users..."
                value={search}
                onChange={(e) =>
                    setSearch(e.target.value)
                }
                style={{
                    padding: "8px",
                    marginBottom: "10px",
                    width: "300px"
                }}
            />
        </div>
    )
}

export default Search