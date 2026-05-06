import { useState } from 'react';
import '../styles/patient.css';

interface Patient {
  _id: string;
  name: string;
  age: number;
  gender: string;
  phone: string;
  email: string;
  address: string;
  medicalHistory: string;
  currentMedication: string;
  emergencyContact: string;
  admissionDate: string;
}

interface PatientListProps {
  patients: Patient[];
  onEdit: (patient: Patient) => void;
  onDelete: (id: string) => void;
  onView: (patient: Patient) => void;
}

const PatientList = ({ patients, onEdit, onDelete, onView }: PatientListProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('name');

  const filteredPatients = patients
    .filter(patient => 
      patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.phone.includes(searchTerm) ||
      patient.email.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      if (sortBy === 'age') return a.age - b.age;
      if (sortBy === 'admissionDate') return new Date(b.admissionDate).getTime() - new Date(a.admissionDate).getTime();
      return 0;
    });

  const handleDelete = (patient: Patient) => {
    if (window.confirm(`Are you sure you want to delete ${patient.name}'s record?`)) {
      onDelete(patient._id);
    }
  };

  return (
    <div className="patient-list-container">
      <div className="list-header">
        <h2>Patient Records ({patients.length})</h2>
        
        <div className="list-controls">
          <div className="search-box">
            <input
              type="text"
              placeholder="Search by name, phone, or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="sort-box">
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="name">Sort by Name</option>
              <option value="age">Sort by Age</option>
              <option value="admissionDate">Sort by Date</option>
            </select>
          </div>
        </div>
      </div>

      {filteredPatients.length === 0 ? (
        <div className="empty-state">
          <p>No patients found.</p>
        </div>
      ) : (
        <div className="patient-table">
          <div className="table-header">
            <div className="header-cell">Name</div>
            <div className="header-cell">Age</div>
            <div className="header-cell">Gender</div>
            <div className="header-cell">Phone</div>
            <div className="header-cell">Email</div>
            <div className="header-cell">Admission Date</div>
            <div className="header-cell">Actions</div>
          </div>
          
          {filteredPatients.map(patient => (
            <div key={patient._id} className="table-row">
              <div className="table-cell">
                <strong>{patient.name}</strong>
              </div>
              <div className="table-cell">{patient.age}</div>
              <div className="table-cell">{patient.gender}</div>
              <div className="table-cell">{patient.phone}</div>
              <div className="table-cell">{patient.email || 'N/A'}</div>
              <div className="table-cell">
                {new Date(patient.admissionDate).toLocaleDateString()}
              </div>
              <div className="table-cell">
                <div className="action-buttons">
                  <button
                    onClick={() => onView(patient)}
                    className="btn-view"
                    title="View Details"
                  >
                    View
                  </button>
                  <button
                    onClick={() => onEdit(patient)}
                    className="btn-edit"
                    title="Edit Patient"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(patient)}
                    className="btn-delete"
                    title="Delete Patient"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PatientList;

