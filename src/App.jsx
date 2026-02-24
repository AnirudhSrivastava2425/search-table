import { useEffect, useMemo, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Table from './components/Table'
import Search from './components/Search'
import Pagination from './components/Pagination'

import useDebounce from './hooks/UseDebounce'

function App() {

  const ITEM_PER_PAGE = 5

  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [user, setUser] = useState([])
  const [currentPage, setCurrentPage] = useState(1)

  // API call for fetching user data.
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        let result = await fetch('https://jsonplaceholder.typicode.com/users')
        if (!result.ok) {
          throw new Error('Network response was not ok')
        }
        let data = await result.json()
        setUser(data)
      } catch (err) {
        setError('Failed to fetch users.')
      }
      finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])


  // Debounced search
  const debouncedSearch = useDebounce(search,500)

  // search filter logic
  const filteredUsers = useMemo(() => {
    return user.filter((user) =>
      user.name.toLowerCase().includes(debouncedSearch.toLowerCase())
    );
  }, [user, debouncedSearch]);


  // Pagination logic
  const totalPages = Math.ceil(
    filteredUsers.length / ITEM_PER_PAGE
  );

  const paginatedUsers = useMemo(()=>{
    let start = (currentPage-1) * ITEM_PER_PAGE
    return filteredUsers.slice(start,start+ITEM_PER_PAGE)
  },[filteredUsers,currentPage])

  return (
    <>
      <Search search={search} setSearch={setSearch} />
      <br />
      <Table user={paginatedUsers} loading={loading} error={error} />
      <br />
      <Pagination currentPage={currentPage} totalPages={totalPages} setCurrentPage={setCurrentPage}/>
    </>
  )
}

export default App
