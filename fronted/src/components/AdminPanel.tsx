import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext.tsx';
import PatientList from './PatientList.tsx';
import PatientForm from './PatientForm.tsx';
import PatientDetails from './PatientDetails.tsx';
import '../styles/admin.css';

interface Patient {
  _id: string; // MongoDB uses _id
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

const AdminPanel = () => {
  const { user, token, logout } = useAuth();
  const [patients, setPatients] = useState<Patient[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingPatient, setEditingPatient] = useState<Patient | undefined>();
  const [viewingPatient, setViewingPatient] = useState<Patient | undefined>();
  const [activeTab, setActiveTab] = useState('patients');

  // Load patients from backend after login
  useEffect(() => {
    if (user && token) {
      fetch('http://localhost:5000/api/patients', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
        .then(res => res.json())
        .then(data => {
          if (Array.isArray(data)) {
            setPatients(data);
          } else {
            console.error('Invalid response data:', data);
            setPatients([]);
          }
        })
        .catch(err => {
          console.error('Error fetching patients:', err);
          setPatients([]);
        });
    }
  }, [user, token]);

  //  Save or update patient in backend
  const handleSavePatient = async (data: Omit<Patient, '_id'>) => {
    if (!token) return;
    
    if (editingPatient) {
      const res = await fetch(`http://localhost:5000/api/patients/${editingPatient._id}`, {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(data),
      });
      const updated = await res.json();
      setPatients(prev =>
        prev.map(p => (p._id === updated._id ? updated : p))
      );
    } else {
      const res = await fetch('http://localhost:5000/api/patients', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(data),
      });
      const created = await res.json();
      setPatients(prev => [...prev, created]);
    }

    setShowForm(false);
    setEditingPatient(undefined);
  };

  //  Delete patient from backend
  const handleDeletePatient = async (id: string) => {
    if (!token) return;
    
    await fetch(`http://localhost:5000/api/patients/${id}`, { 
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    setPatients(prev => prev.filter(p => p._id !== id));
  };

  const handleAddPatient = () => {
    setEditingPatient(undefined);
    setShowForm(true);
  };

  const handleEditPatient = (patient: Patient) => {
    setEditingPatient(patient);
    setShowForm(true);
    setViewingPatient(undefined);
  };

  const handleViewPatient = (patient: Patient) => {
    setViewingPatient(patient);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingPatient(undefined);
  };

  const handleCloseDetails = () => {
    setViewingPatient(undefined);
  };

  if (!user) return <div>Please login to view the Admin Panel.</div>;

  return (
    <div className="admin-panel">
      <header className="admin-header">
        <div className="header-content">
          <h1>Hospital Admin Panel</h1>
          <div className="user-info">
            <span>Welcome, {user.name}</span>
            <button onClick={logout} className="logout-btn">Logout</button>
          </div>
        </div>
      </header>

      <nav className="admin-nav">
        <button
          className={`nav-button ${activeTab === 'patients' ? 'active' : ''}`}
          onClick={() => setActiveTab('patients')}
        >
          Patient Records
        </button>
        <button
          className={`nav-button ${activeTab === 'dashboard' ? 'active' : ''}`}
          onClick={() => setActiveTab('dashboard')}
        >
          Dashboard
        </button>
      </nav>

      <main className="admin-main">
        {activeTab === 'patients' && (
          <div className="patients-section">
            <div className="section-header">
              <h2>Patient Management</h2>
              <button onClick={handleAddPatient} className="add-patient-btn">
                Add New Patient
              </button>
            </div>

            {patients.length === 0 ? (
              <p>No patients found. Please add a new patient.</p>
            ) : (
              <PatientList
                patients={patients}
                onEdit={handleEditPatient}
                onDelete={handleDeletePatient}
                onView={handleViewPatient}
              />
            )}
          </div>
        )}

        {activeTab === 'dashboard' && (
          <div className="dashboard-section">
            <h2>Dashboard</h2>
            <div className="stats-grid">
              <div className="stat-card">
                <h3>Total Patients</h3>
                <div className="stat-number">{patients.length}</div>
              </div>
              <div className="stat-card">
                <h3>New This Month</h3>
                <div className="stat-number">
                  {patients.filter(p => {
                    const admissionDate = new Date(p.admissionDate);
                    const now = new Date();
                    return (
                      admissionDate.getMonth() === now.getMonth() &&
                      admissionDate.getFullYear() === now.getFullYear()
                    );
                  }).length}
                </div>
              </div>
              <div className="stat-card">
                <h3>Male Patients</h3>
                <div className="stat-number">
                  {patients.filter(p => p.gender === 'male').length}
                </div>
              </div>
              <div className="stat-card">
                <h3>Female Patients</h3>
                <div className="stat-number">
                  {patients.filter(p => p.gender === 'female').length}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {showForm && (
        <PatientForm
          patient={editingPatient}
          onSave={handleSavePatient}
          onCancel={handleCloseForm}
        />
      )}

      {viewingPatient && (
        <PatientDetails
          patient={viewingPatient}
          onClose={handleCloseDetails}
          onEdit={handleEditPatient}
        />
      )}
    </div>
  );
};

export default AdminPanel;
