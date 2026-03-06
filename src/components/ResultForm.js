import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaUser, FaBook, FaPercentage, FaStar, FaPlus, FaTrash } from 'react-icons/fa';
import toast from 'react-hot-toast';

const ResultForm = ({ onSubmit, initialData = null }) => {
  const [formData, setFormData] = useState(
    initialData || {
      studentName: '',
      rollNumber: '',
      subjects: [{ name: '', marks: '', maxMarks: 100 }],
    }
  );

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubjectChange = (index, field, value) => {
    const updatedSubjects = [...formData.subjects];
    updatedSubjects[index][field] = value;
    setFormData((prev) => ({
      ...prev,
      subjects: updatedSubjects,
    }));
  };

  const addSubject = () => {
    setFormData((prev) => ({
      ...prev,
      subjects: [...prev.subjects, { name: '', marks: '', maxMarks: 100 }],
    }));
  };

  const removeSubject = (index) => {
    if (formData.subjects.length > 1) {
      const updatedSubjects = formData.subjects.filter((_, i) => i !== index);
      setFormData((prev) => ({
        ...prev,
        subjects: updatedSubjects,
      }));
    } else {
      toast.error('At least one subject is required');
    }
  };

  const calculatePercentage = () => {
    let totalMarks = 0;
    let totalMaxMarks = 0;
    
    formData.subjects.forEach(subject => {
      totalMarks += Number(subject.marks) || 0;
      totalMaxMarks += Number(subject.maxMarks) || 0;
    });
    
    return totalMaxMarks > 0 ? ((totalMarks / totalMaxMarks) * 100).toFixed(2) : 0;
  };

  const calculateGrade = (percentage) => {
    if (percentage >= 90) return 'A+';
    if (percentage >= 80) return 'A';
    if (percentage >= 70) return 'B';
    if (percentage >= 60) return 'C';
    if (percentage >= 50) return 'D';
    return 'F';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.studentName || !formData.rollNumber) {
      toast.error('Please fill in all student details');
      return;
    }

    for (let subject of formData.subjects) {
      if (!subject.name || !subject.marks) {
        toast.error('Please fill in all subject details');
        return;
      }
    }

    const percentage = calculatePercentage();
    const grade = calculateGrade(percentage);
    
    const resultData = {
      ...formData,
      percentage,
      grade,
      totalMarks: formData.subjects.reduce((sum, sub) => sum + Number(sub.marks), 0),
      totalMaxMarks: formData.subjects.reduce((sum, sub) => sum + Number(sub.maxMarks), 0),
    };

    onSubmit(resultData);
  };

  const percentage = calculatePercentage();
  const grade = calculateGrade(percentage);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="result-form-container"
    >
      <form onSubmit={handleSubmit} className="result-form">
        <h2 className="form-title">
          {initialData ? 'Edit Result' : 'Add New Result'}
        </h2>

        <div className="form-section">
          <h3 className="section-title">
            <FaUser className="section-icon" />
            Student Details
          </h3>
          
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="studentName">Student Name</label>
              <input
                type="text"
                id="studentName"
                name="studentName"
                value={formData.studentName}
                onChange={handleInputChange}
                placeholder="Enter student name"
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="rollNumber">Roll Number</label>
              <input
                type="text"
                id="rollNumber"
                name="rollNumber"
                value={formData.rollNumber}
                onChange={handleInputChange}
                placeholder="Enter roll number"
                className="form-input"
              />
            </div>
          </div>
        </div>

        <div className="form-section">
          <h3 className="section-title">
            <FaBook className="section-icon" />
            Subjects
          </h3>

          <AnimatePresence>
            {formData.subjects.map((subject, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="subject-row"
              >
                <div className="subject-inputs">
                  <input
                    type="text"
                    placeholder="Subject name"
                    value={subject.name}
                    onChange={(e) => handleSubjectChange(index, 'name', e.target.value)}
                    className="subject-name-input"
                  />
                  <input
                    type="number"
                    placeholder="Marks"
                    value={subject.marks}
                    onChange={(e) => handleSubjectChange(index, 'marks', e.target.value)}
                    className="subject-marks-input"
                    min="0"
                    max={subject.maxMarks}
                  />
                  <input
                    type="number"
                    placeholder="Max marks"
                    value={subject.maxMarks}
                    onChange={(e) => handleSubjectChange(index, 'maxMarks', e.target.value)}
                    className="subject-maxmarks-input"
                    min="1"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => removeSubject(index)}
                  className="remove-subject-btn"
                >
                  <FaTrash />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>

          <button type="button" onClick={addSubject} className="add-subject-btn">
            <FaPlus /> Add Subject
          </button>
        </div>

        {formData.subjects.length > 0 && formData.subjects[0].name && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="live-preview"
          >
            <h4>Live Preview</h4>
            <div className="preview-stats">
              <div className="preview-stat">
                <FaPercentage className="stat-icon" />
                <span>Percentage: <strong>{percentage}%</strong></span>
              </div>
              <div className="preview-stat">
                <FaStar className="stat-icon" />
                <span>Grade: <strong className={`grade-${grade}`}>{grade}</strong></span>
              </div>
            </div>
          </motion.div>
        )}

        <button type="submit" className="submit-btn">
          {initialData ? 'Update Result' : 'Save Result'}
        </button>
      </form>
    </motion.div>
  );
};

export default ResultForm;