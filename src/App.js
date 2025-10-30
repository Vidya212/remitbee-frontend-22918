import React, { useEffect, useState, useMemo } from "react";
import axios from "axios";
import SearchBar from "./components/SearchBar";
import UserCard from "./components/UserCard";
import Pagination from "./components/Pagination";
import UserDetailsModal from "./components/UserDetailsModal";
import "./index.css";

export default function App() {
  const [users, setUsers] = useState([]);
  const [fetchError, setFetchError] = useState(null);
  const [loadingFetch, setLoadingFetch] = useState(true);

  const [searchTerm, setSearchTerm] = useState("");
  const [searchLoading, setSearchLoading] = useState(false); // for animated search
  const [sortOption, setSortOption] = useState("none");

  const [page, setPage] = useState(1);
  const USERS_PER_PAGE = 5;

  // modal
  const [selectedUser, setSelectedUser] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  // Fetch users
  useEffect(() => {
    let mounted = true;
    setLoadingFetch(true);
    axios.get("https://jsonplaceholder.typicode.com/users")
      .then(res => {
        if (!mounted) return;
        setUsers(res.data);
        setFetchError(null);
      })
      .catch(err => {
        if (!mounted) return;
        setFetchError("Failed to fetch users. Please try again.");
      })
      .finally(() => {
        if (mounted) setLoadingFetch(false);
      });
    return () => mounted = false;
  }, []);

  // Debounce search input (animated search behavior)
  useEffect(() => {
    setSearchLoading(true);
    const t = setTimeout(() => {
      setSearchLoading(false);
      setPage(1); // reset page when search updated
    }, 450); // 450ms debounce
    return () => clearTimeout(t);
  }, [searchTerm]);

  // Filtered
  const filtered = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return users;
    return users.filter(u => u.name.toLowerCase().includes(q));
  }, [users, searchTerm]);

  // Sort
  const sorted = useMemo(() => {
    const arr = [...filtered];
    switch (sortOption) {
      case "name-asc":
        return arr.sort((a,b)=> a.name.localeCompare(b.name));
      case "name-desc":
        return arr.sort((a,b)=> b.name.localeCompare(a.name));
      case "company-asc":
        return arr.sort((a,b)=> (a.company?.name||"").localeCompare(b.company?.name||""));
      case "company-desc":
        return arr.sort((a,b)=> (b.company?.name||"").localeCompare(a.company?.name||""));
      case "city-asc":
        return arr.sort((a,b)=> (a.address?.city||"").localeCompare(b.address?.city||""));
      case "city-desc":
        return arr.sort((a,b)=> (b.address?.city||"").localeCompare(a.address?.city||""));
      default:
        return arr;
    }
  }, [filtered, sortOption]);

  // Pagination computations
  const pageCount = Math.max(1, Math.ceil(sorted.length / USERS_PER_PAGE));
  const currentUsers = useMemo(() => {
    const start = (page -1) * USERS_PER_PAGE;
    return sorted.slice(start, start + USERS_PER_PAGE);
  }, [sorted, page]);

  // Reset page when search or sort changes
  useEffect(() => { setPage(1); }, [searchTerm, sortOption]);

  const handleCardClick = (user) => {
    setSelectedUser(user);
    setModalOpen(true);
  };

  if (loadingFetch) {
    return (
      <div className="app-container">
        <h1 className="header-title">Users Directory </h1>
        <p className="header-sub">Loading users...</p>
      </div>
    );
  }

  return (
    <div className="app-container">
      <h1 className="header-title">Users Directory</h1>
      <p className="header-sub">Browse users fetched from jsonplaceholder.typicode.com</p>

      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        searchLoading={searchLoading}
        sortOption={sortOption}
        setSortOption={setSortOption}
      />

      {fetchError ? (
        <div style={{color:'#c62828', textAlign:'center', marginTop:16}}>{fetchError}</div>
      ) : (
        <>
          <div style={{textAlign:'left'}} className="results-info">
            Showing {sorted.length === 0 ? 0 : currentUsers.length} of {sorted.length} users
          </div>

          {sorted.length === 0 ? (
            <div style={{textAlign:'center', color:'#555', marginTop:24}}>
              No users found for "{searchTerm}"
            </div>
          ) : (
            <div className="cards-grid">
              {currentUsers.map(u => (
                <div key={u.id} className="card" onClick={() => handleCardClick(u)}>
                  <UserCard user={u} />
                </div>
              ))}
            </div>
          )}

          <div className="pagination-container" style={{marginTop:18}}>
            <Pagination
              currentPage={page}
              totalPages={pageCount}
              setCurrentPage={setPage}
            />
          </div>

          <div className="footer">Developed by G. Venkata Sai Vidya</div>
        </>
      )}

      <UserDetailsModal open={modalOpen} onClose={() => setModalOpen(false)} user={selectedUser} />
    </div>
  );
}
