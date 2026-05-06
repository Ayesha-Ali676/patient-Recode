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

interface PatientDetailsProps {
  patient: Patient;
  onClose: () => void;
  onEdit: (patient: Patient) => void;
}

const PatientDetails = ({ patient, onClose, onEdit }: PatientDetailsProps) => {
  return (
    <div className="patient-details-overlay">
      <div className="patient-details-card">
        <div className="details-header">
          <h2>Patient Details</h2>
          <button onClick={onClose} className="close-button">×</button>
        </div>

        <div className="details-content">
          <div className="patient-info-grid">
            <div className="info-group">
              <h3>Personal Information</h3>
              <div className="info-item">
                <label>Full Name:</label>
                <span>{patient.name}</span>
              </div>
              <div className="info-item">
                <label>Age:</label>
                <span>{patient.age} years old</span>
              </div>
              <div className="info-item">
                <label>Gender:</label>
                <span>{patient.gender}</span>
              </div>
              <div className="info-item">
                <label>Phone:</label>
                <span>{patient.phone}</span>
              </div>
              <div className="info-item">
                <label>Email:</label>
                <span>{patient.email || 'Not provided'}</span>
              </div>
              <div className="info-item">
                <label>Address:</label>
                <span>{patient.address || 'Not provided'}</span>
              </div>
            </div>

            <div className="info-group">
              <h3>Medical Information</h3>
              <div className="info-item">
                <label>Medical History:</label>
                <span>{patient.medicalHistory || 'No history recorded'}</span>
              </div>
              <div className="info-item">
                <label>Current Medication:</label>
                <span>{patient.currentMedication || 'No medication recorded'}</span>
              </div>
              <div className="info-item">
                <label>Emergency Contact:</label>
                <span>{patient.emergencyContact || 'Not provided'}</span>
              </div>
              <div className="info-item">
                <label>Admission Date:</label>
                <span>{new Date(patient.admissionDate).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="details-actions">
          <button onClick={() => onEdit(patient)} className="btn-edit">
            Edit Patient
          </button>
          <button onClick={onClose} className="btn-cancel">
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default PatientDetails;
