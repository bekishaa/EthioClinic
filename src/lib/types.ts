



export type UserRole = "Super Admin" | "Doctor" | "Receptionist + Cashier" | "Lab Tech" | "Stock Manager" | "Stock Manager + Pharmacist";

export type User = {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: UserRole;
  department: string;
  status: "Active" | "Suspended";
  avatarUrl: string;
  sex?: "Male" | "Female" | "Other";
};

export type Patient = {
  id: string;
  name: string;
  patientId: string;
  age?: number;
  gender?: string;
  phone?: string;
  address?: string;
  lastVisit?: string; // ISO date string
};

export type Doctor = {
  id: string;
  name: string;
};

export type Appointment = {
  id: string;
  time: Date;
  patient: Patient;
  doctor: Doctor;
  status: "Scheduled" | "In Consultation" | "Completed" | "Cancelled" | "Waiting";
  type: 'Scheduled' | 'Walk-in'
};

export type Medicine = {
  id:string;
  name: string;
  stock: number;
  category: string;
  supplier: string;
  expiryDate: Date;
  price: number;
};

export type InvoiceItem = {
  id: string;
  description: string;
  quantity: number;
  price: number;
  orderId?: string; // Link to lab order
  prescriptionId?: string;
};

export type LabTestResult = {
  testName: string;
  result: string;
};

export type LabOrder = {
  id: string;
  patient: Patient;
  doctor: Doctor;
  tests: { name: string; price: number }[];
  status: "Pending" | "Processing" | "Completed" | "Cancelled";
  sampleId: string;
  paymentStatus: 'Pending' | 'Paid';
  totalPrice: number;
  results?: LabTestResult[];
  finalComment?: string;
  orderDate: Date;
};

export type PrescribedMedicine = { 
  id: string;
  name: string;
  dosage: string;
  price: number;
};

export type Prescription = {
  id: string;
  patient: Patient;
  doctor: User;
  medicines: PrescribedMedicine[];
  date: Date;
  status: 'Pending Payment' | 'Paid' | 'Dispensed' | 'Printed';
  totalPrice: number;
}


export type PurchaseOrder = {
    id: string;
    supplier: string;
    orderDate: Date;
    expectedDelivery: Date;
    status: "Pending" | "Approved" | "Shipped" | "Completed" | "Cancelled";
    total: number;
}

    