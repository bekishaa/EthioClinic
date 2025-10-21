
export type UserRole = "Super Admin" | "Doctor" | "Receptionist" | "Lab Tech" | "Stock Manager";

export type User = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department: string;
  status: "Active" | "Suspended";
  avatarUrl: string;
};

export type Patient = {
  id: string;
  name: string;
  patientId: string;
  dob?: string;
  gender?: string;
  phone?: string;
  address?: string;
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
};

export type InvoiceItem = {
  id: string;
  description: string;
  quantity: number;
  price: number;
  testId?: string; // Link to lab test
};

export type LabTest = {
  id: string;
  patient: Patient;
  doctor: Doctor;
  testName: string;
  status: "Pending" | "Processing" | "Completed" | "Cancelled";
  sampleId: string;
  paymentStatus: 'Pending' | 'Paid';
  price: number;
  result?: string; // Added to store lab results
};

export type PurchaseOrder = {
    id: string;
    supplier: string;
    orderDate: Date;
    expectedDelivery: Date;
    status: "Pending" | "Approved" | "Shipped" | "Completed" | "Cancelled";
    total: number;
}
