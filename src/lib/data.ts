



import type { User, Patient, Doctor, Appointment, Medicine, UserRole, LabOrder, PurchaseOrder, Prescription } from "@/lib/types";

const today = new Date();
const createAppointmentTime = (hour: number, minute: number) => {
  const date = new Date(today);
  date.setHours(hour, minute, 0, 0);
  return date;
};

export const users: User[] = [
  { id: "1", name: "Dr. Almaz ", email: "almaz@clinic.com", role: "Doctor", department: "Cardiology", status: "Active", avatarUrl: "https://i.pravatar.cc/150?u=a042581f4e29026704d" },
  { id: "2", name: "Abebe Kassahun", email: "abebe@clinic.com", role: "Receptionist + Cashier", department: "Front Desk", status: "Active", avatarUrl: "https://i.pravatar.cc/150?u=a042581f4e29026704e" },
  { id: "3", name: "Sara Tadesse", email: "sara@clinic.com", role: "Lab Tech", department: "Laboratory", status: "Active", avatarUrl: "https://i.pravatar.cc/150?u=a042581f4e29026704f" },
  { id: "4", name: "Yonas Berhanu", email: "yonas@clinic.com", role: "Stock Manager + Pharmacist", department: "Pharmacy", status: "Active", avatarUrl: "https://i.pravatar.cc/150?u=a042581f4e29026704a" },
  { id: "5", name: "Admin User", email: "admin@clinic.com", role: "Super Admin", department: "System", status: "Active", avatarUrl: "https://i.pravatar.cc/150?u=a042581f4e29026704b" },
];

export let patients: Patient[] = [
    { id: "1", name: "Abebe Kebede", patientId: "P001", age: 36, gender: "Male", lastVisit: new Date('2024-05-10').toISOString() },
    { id: "2", name: "Bruk Lemma", patientId: "P002", age: 29, gender: "Male", lastVisit: new Date('2024-03-15').toISOString() },
    { id: "3", name: "Chaltu Girma", patientId: "P003", age: 32, gender: "Female", lastVisit: new Date().toISOString() },
    { id: "4", name: "Dawit Hailu", patientId: "P004", age: 23, gender: "Male", lastVisit: new Date('2023-01-20').toISOString() },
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
    { id: "1", name: "Amoxicillin 500mg", stock: 120, category: "Antibiotics", supplier: "PharmaPlus", expiryDate: new Date("2025-12-31"), price: 150 },
    { id: "2", name: "Paracetamol 500mg", stock: 300, category: "Painkillers", supplier: "MediSupply", expiryDate: new Date("2026-08-15"), price: 50 },
    { id: "3", name: "Ibuprofen 200mg", stock: 80, category: "Painkillers", supplier: "MediSupply", expiryDate: new Date("2024-11-30"), price: 65 },
    { id: "4", name: "Metformin 850mg", stock: 50, category: "Diabetes", supplier: "Global Pharma", expiryDate: new Date("2025-06-01"), price: 120 },
    { id: "5", name: "Lisinopril 10mg", stock: 95, category: "Cardiovascular", supplier: "PharmaPlus", expiryDate: new Date("2026-02-28"), price: 80 },
];

export const labOrders: LabOrder[] = [
    { 
        id: "1", 
        patient: patients[0], 
        doctor: doctors[0], 
        tests: [{ name: "Complete Blood Count (CBC)", price: 150 }, { name: "Uric Acid", price: 90 }],
        status: "Completed", 
        sampleId: "BLS-0012A", 
        paymentStatus: 'Paid', 
        totalPrice: 240, 
        orderDate: new Date("2024-05-22T10:00:00Z"),
        results: [
            { testName: "Complete Blood Count (CBC)", result: "All values within normal range." },
            { testName: "Uric Acid", result: "Slightly elevated at 7.1 mg/dL." }
        ],
        finalComment: "Uric acid levels should be monitored. Recommend dietary adjustments."
    },
    { 
        id: "2", 
        patient: patients[1], 
        doctor: doctors[1], 
        tests: [{ name: "Urinalysis", price: 100 }],
        status: "Processing", 
        sampleId: "URS-0034B", 
        paymentStatus: 'Paid', 
        totalPrice: 100,
        orderDate: new Date("2024-05-22T11:30:00Z")
    },
    { 
        id: "3", 
        patient: patients[2], 
        doctor: doctors[0], 
        tests: [{ name: "Lipid Profile", price: 250 }],
        status: "Pending", 
        sampleId: "BLS-0013C", 
        paymentStatus: 'Paid', 
        totalPrice: 250,
        orderDate: new Date("2024-05-23T09:15:00Z")
    },
    { 
        id: "4", 
        patient: patients[3], 
        doctor: doctors[2], 
        tests: [{ name: "TSH, T3, T4", price: 300 }],
        status: "Pending", 
        sampleId: "BLS-0014D", 
        paymentStatus: 'Pending', 
        totalPrice: 300,
        orderDate: new Date("2024-05-23T14:00:00Z")
    },
];

export const prescriptions: Prescription[] = [
    {
        id: 'presc-001',
        patient: patients[0],
        doctor: doctors[0],
        medicines: [{ id: '1', name: 'Amoxicillin 500mg', dosage: '1 tab 3 times a day', price: 150 }],
        date: new Date('2024-05-22T10:05:00Z'),
        status: 'Dispensed',
        totalPrice: 150,
    },
    {
        id: 'presc-002',
        patient: patients[3],
        doctor: doctors[2],
        medicines: [{ id: '2', name: 'Paracetamol 500mg', dosage: '2 tabs as needed for pain', price: 50 }],
        date: new Date('2024-05-23T14:10:00Z'),
        status: 'Paid',
        totalPrice: 50,
    }
];


export const purchaseOrders: PurchaseOrder[] = [
    { id: "PO-001", supplier: "PharmaPlus", orderDate: new Date("2024-05-10"), expectedDelivery: new Date("2024-05-20"), status: "Completed", total: 1500 },
    { id: "PO-002", supplier: "MediSupply", orderDate: new Date("2024-05-15"), expectedDelivery: new Date("2024-05-25"), status: "Shipped", total: 2800 },
    { id: "PO-003", supplier: "Global Pharma", orderDate: new Date("2024-05-20"), expectedDelivery: new Date("2024-06-05"), status: "Pending", total: 850 },
];

    