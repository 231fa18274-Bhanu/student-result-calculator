import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import ResultForm from '../components/ResultForm';

const AddResult = () => {
  const navigate = useNavigate();
  const [results, setResults] = useState([]);

  useEffect(() => {
    // Load existing results from localStorage
    const storedResults = localStorage.getItem('studentResults');
    if (storedResults) {
      setResults(JSON.parse(storedResults));
    }
  }, []);

  const handleSubmit = (resultData) => {
    // Check if roll number already exists
    const existingResult = results.find(r => r.rollNumber === resultData.rollNumber);
    
    if (existingResult) {
      toast.error('A result with this roll number already exists!');
      return;
    }

    // Add new result
    const updatedResults = [...results, resultData];
    localStorage.setItem('studentResults', JSON.stringify(updatedResults));
    
    toast.success('Result added successfully!');
    navigate('/view-results');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="page-container"
    >
      <div className="page-header">
        <h1 className="page-title">Add New Result</h1>
        <p className="page-subtitle">
          Fill in the student details and subject marks to calculate the result
        </p>
      </div>
      
      <ResultForm onSubmit={handleSubmit} />
    </motion.div>
  );
};

export default AddResult;