import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaSearch, FaFilter, FaSortAmountDown, FaSortAmountUp } from 'react-icons/fa';
import toast from 'react-hot-toast';
import ResultCard from '../components/ResultCard';

const ViewResults = () => {
  const [results, setResults] = useState([]);
  const [filteredResults, setFilteredResults] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState('desc');
  const [filterGrade, setFilterGrade] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadResults();
  }, []);

  useEffect(() => {
    filterAndSortResults();
  }, [results, searchTerm, sortOrder, filterGrade]);

  const loadResults = () => {
    setLoading(true);
    const storedResults = localStorage.getItem('studentResults');
    if (storedResults) {
      setResults(JSON.parse(storedResults));
    }
    setLoading(false);
  };

  const filterAndSortResults = () => {
    let filtered = [...results];

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(
        result =>
          result.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          result.rollNumber.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply grade filter
    if (filterGrade !== 'all') {
      filtered = filtered.filter(result => result.grade === filterGrade);
    }

    // Apply sorting
    filtered.sort((a, b) => {
      if (sortOrder === 'desc') {
        return parseFloat(b.percentage) - parseFloat(a.percentage);
      } else {
        return parseFloat(a.percentage) - parseFloat(b.percentage);
      }
    });

    setFilteredResults(filtered);
  };

  const handleEdit = (result) => {
    // Implement edit functionality
    toast.success(`Edit functionality for ${result.studentName} will be implemented`);
  };

  const handleDelete = (rollNumber) => {
    if (window.confirm('Are you sure you want to delete this result?')) {
      const updatedResults = results.filter(r => r.rollNumber !== rollNumber);
      localStorage.setItem('studentResults', JSON.stringify(updatedResults));
      setResults(updatedResults);
      toast.success('Result deleted successfully!');
    }
  };

  const uniqueGrades = ['all', ...new Set(results.map(r => r.grade))];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="page-container"
    >
      <div className="page-header">
        <h1 className="page-title">View Results</h1>
        <p className="page-subtitle">
          Browse and manage all student results
        </p>
      </div>

      <div className="filters-section">
        <div className="search-box">
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search by name or roll number..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filter-controls">
          <div className="filter-group">
            <FaFilter className="filter-icon" />
            <select
              value={filterGrade}
              onChange={(e) => setFilterGrade(e.target.value)}
              className="filter-select"
            >
              {uniqueGrades.map(grade => (
                <option key={grade} value={grade}>
                  {grade === 'all' ? 'All Grades' : `Grade ${grade}`}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={() => setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc')}
            className="sort-button"
          >
            {sortOrder === 'desc' ? <FaSortAmountDown /> : <FaSortAmountUp />}
            <span>Sort by Percentage</span>
          </button>
        </div>
      </div>

      {loading ? (
        <div className="loading-container">
          <div className="loading-spinner"></div>
        </div>
      ) : filteredResults.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="no-results"
        >
          {results.length === 0 ? (
            <>
              <h3>No results found</h3>
              <p>Start by adding your first student result</p>
            </>
          ) : (
            <>
              <h3>No matching results</h3>
              <p>Try adjusting your search or filters</p>
            </>
          )}
        </motion.div>
      ) : (
        <div className="results-grid">
          <AnimatePresence>
            {filteredResults.map((result) => (
              <ResultCard
                key={result.rollNumber}
                result={result}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </AnimatePresence>
        </div>
      )}

      {filteredResults.length > 0 && (
        <div className="results-footer">
          <p className="results-count">
            Showing {filteredResults.length} of {results.length} results
          </p>
        </div>
      )}
    </motion.div>
  );
};

export default ViewResults;