
import type { User, Patient, Doctor, Appointment, Medicine, UserRole, LabTest, PurchaseOrder } from "@/lib/types";

const today = new Date();
const createAppointmentTime = (hour: number, minute: number) => {
  const date = new Date(today);
  date.setHours(hour, minute, 0, 0);
  return date;
};

export const users: User[] = [
  { id: "1", name: "Dr. Almaz ", email: "almaz@clinic.com", role: "Doctor", department: "Cardiology", status: "Active", avatarUrl: "https://i.pravatar.cc/150?u=a042581f4e29026704d" },
  { id: "2", name: "Abebe Kassahun", email: "abebe@clinic.com", role: "Receptionist", department: "Front Desk", status: "Active", avatarUrl: "https://i.pravatar.cc/150?u=a042581f4e29026704e" },
  { id: "3", name: "Sara Tadesse", email: "sara@clinic.com", role: "Lab Tech", department: "Laboratory", status: "Active", avatarUrl: "https://i.pravatar.cc/150?u=a042581f4e29026704f" },
  { id: "4", name: "Yonas Berhanu", email: "yonas@clinic.com", role: "Stock Manager", department: "Pharmacy", status: "Active", avatarUrl: "https://i.pravatar.cc/150?u=a042581f4e29026704a" },
  { id: "5", name: "Admin User", email: "admin@clinic.com", role: "Super Admin", department: "System", status: "Active", avatarUrl: "https://i.pravatar.cc/150?u=a042581f4e29026704b" },
];

export let patients: Patient[] = [
    { id: "1", name: "Abebe Kebede", patientId: "P001" },
    { id: "2", name: "Bruk Lemma", patientId: "P002" },
    { id: "3", name: "Chaltu Girma", patientId: "P003" },
    { id: "4", name: "Dawit Hailu", patientId: "P004" },
];

export let doctors: Doctor[] = [
    { id: "1", name: "Dr. Almaz" },
    { id: "2", name: "Dr. Fikre" },
    { id: "3", name: "Dr. Hana" },
];

export let appointments: Appointment[] = [
  { id: "1", time: createAppointmentTime(9, 0), patient: patients[0], doctor: doctors[0], type: 'Scheduled', status: "Scheduled" },
  { id: "2", time: createAppointmentTime(9, 30), patient: patients[1], doctor: doctors[1], type: 'Scheduled', status: "Scheduled" },
  { id: "3", time: createAppointmentTime(10, 0), patient: patients[2], doctor: doctors[0], type: 'Scheduled', status: "In Consultation" },
  { id: "4", time: createAppointmentTime(10, 30), patient: patients[3], doctor: doctors[2], type: 'Scheduled', status: "Completed" },
];

export const medicines: Medicine[] = [
    { id: "1", name: "Amoxicillin 500mg", stock: 120, category: "Antibiotics", supplier: "PharmaPlus", expiryDate: new Date("2025-12-31") },
    { id: "2", name: "Paracetamol 500mg", stock: 300, category: "Painkillers", supplier: "MediSupply", expiryDate: new Date("2026-08-15") },
    { id: "3", name: "Ibuprofen 200mg", stock: 80, category: "Painkillers", supplier: "MediSupply", expiryDate: new Date("2024-11-30") },
    { id: "4", name: "Metformin 850mg", stock: 50, category: "Diabetes", supplier: "Global Pharma", expiryDate: new Date("2025-06-01") },
    { id: "5", name: "Lisinopril 10mg", stock: 95, category: "Cardiovascular", supplier: "PharmaPlus", expiryDate: new Date("2026-02-28") },
];

export const labTests: LabTest[] = [
    { id: "1", patient: patients[0], doctor: doctors[0], testName: "Complete Blood Count (CBC)", status: "Completed", sampleId: "BLS-0012A", paymentStatus: 'Paid', price: 150, result: "All values within normal range." },
    { id: "2", patient: patients[1], doctor: doctors[1], testName: "Urinalysis", status: "Processing", sampleId: "URS-0034B", paymentStatus: 'Paid', price: 100 },
    { id: "3", patient: patients[2], doctor: doctors[0], testName: "Lipid Panel", status: "Pending", sampleId: "BLS-0013C", paymentStatus: 'Paid', price: 250 },
    { id: "4", patient: patients[3], doctor: doctors[2], testName: "Thyroid Stimulating Hormone (TSH)", status: "Pending", sampleId: "BLS-0014D", paymentStatus: 'Pending', price: 300 },
];

export const purchaseOrders: PurchaseOrder[] = [
    { id: "PO-001", supplier: "PharmaPlus", orderDate: new Date("2024-05-10"), expectedDelivery: new Date("2024-05-20"), status: "Completed", total: 1500 },
    { id: "PO-002", supplier: "MediSupply", orderDate: new Date("2024-05-15"), expectedDelivery: new Date("2024-05-25"), status: "Shipped", total: 2800 },
    { id: "PO-003", supplier: "Global Pharma", orderDate: new Date("2024-05-20"), expectedDelivery: new Date("2024-06-05"), status: "Pending", total: 850 },
];

// Functions to add new data
export const addPatient = (patient: Omit<Patient, 'id' | 'patientId'>) => {
  const newId = (patients.length + 1).toString();
  const newPatient: Patient = {
    ...patient,
    id: newId,
    patientId: `P${(patients.length + 1).toString().padStart(3, '0')}`,
  };
  patients = [...patients, newPatient];
  return newPatient;
};

export const addAppointment = (appointment: Omit<Appointment, 'id' | 'status'>) => {
    const newId = (appointments.length + 1).toString();
    const newAppointment: Appointment = {
        ...appointment,
        id: newId,
        status: 'Scheduled',
    };
    appointments = [...appointments, newAppointment];
    return newAppointment;
};
