
"use client";

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import type { User, UserRole, Patient, Appointment, Medicine, LabOrder, Doctor, PurchaseOrder, LabTestResult, Prescription, PrescribedMedicine } from '@/lib/types';
import { 
  users as initialUsers, 
  patients as initialPatients, 
  appointments as initialAppointments,
  medicines as initialMedicines,
  labOrders as initialLabOrders,
  doctors as initialDoctors,
  purchaseOrders as initialPurchaseOrders,
  prescriptions as initialPrescriptions
} from '@/lib/data';
import { LabTestItem, labTestCategories as initialLabTestCategories } from "@/lib/lab-test-data";

interface AuthContextType {
  currentUser: User | null;
  users: User[];
  login: (email: string, password?: string) => boolean;
  logout: () => void;
  addUser: (user: Omit<User, 'id' | 'avatarUrl' | 'status'>) => User;
  updateUserStatus: (userId: string, status: User['status']) => void;
  deleteUser: (userId: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface DataContextType {
  patients: Patient[];
  appointments: Appointment[];
  medicines: Medicine[];
  labOrders: LabOrder[];
  doctors: Doctor[];
  purchaseOrders: PurchaseOrder[];
  prescriptions: Prescription[];
  labTestCategories: typeof initialLabTestCategories;
  addPatient: (patient: Omit<Patient, 'id' | 'patientId'>) => Patient;
  updatePatient: (patientId: string, updates: Partial<Omit<Patient, 'id' | 'patientId'>>) => void;
  addAppointment: (appointment: Omit<Appointment, 'id' | 'status'>) => Appointment;
  updateAppointmentStatus: (appointmentId: string, status: Appointment['status']) => void;
  updateAppointmentDoctor: (appointmentId: string, doctor: Doctor) => void;
  addLabOrder: (order: Omit<LabOrder, 'id' | 'status' | 'sampleId' | 'paymentStatus' | 'totalPrice' | 'orderDate'>) => LabOrder;
  updateLabOrderStatus: (orderId: string, status: LabOrder['status']) => void;
  markLabOrderAsPaid: (orderId: string) => void;
  updateLabOrderResult: (orderId: string, results: LabTestResult[], finalComment: string) => void;
  updateLabTestPrice: (testName: string, newPrice: number) => void;
  addLabTestItem: (categoryTitle: string, test: LabTestItem) => void;
  addPrescription: (prescription: Omit<Prescription, 'id' | 'status' | 'totalPrice' | 'date'>) => Prescription;
  markPrescriptionAsPaid: (prescriptionId: string) => void;
  dispensePrescription: (prescriptionId: string) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function AppProviders({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState<User[]>(() => initialUsers);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const [patients, setPatients] = useState<Patient[]>(() => initialPatients);
  const [appointments, setAppointments] = useState<Appointment[]>(() => initialAppointments);
  const [medicines, setMedicines] = useState<Medicine[]>(() => initialMedicines);
  const [labOrders, setLabOrders] = useState<LabOrder[]>(() => initialLabOrders);
  const [doctors, setDoctors] = useState<Doctor[]>(() => initialDoctors);
  const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>(() => initialPurchaseOrders);
  const [prescriptions, setPrescriptions] = useState<Prescription[]>(() => initialPrescriptions);
  const [labTestCategories, setLabTestCategories] = useState(initialLabTestCategories);

  useEffect(() => {
    const storedUserId = localStorage.getItem('currentUser');
    if (storedUserId) {
      const user = users.find(u => u.id === storedUserId);
      setCurrentUser(user || null);
    }
  }, [users]);
  
  const login = (email: string, password?: string) => {
    const user = users.find(u => u.email === email);
    // In a real app, you'd also validate the password.
    // For this mock app, we'll allow login if the user exists.
    if (user) {
      setCurrentUser(user);
      localStorage.setItem('currentUser', user.id);
      return true;
    }
    return false;
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
    // The redirect will be handled by AuthGuard
  };
  
  const addUser = (user: Omit<User, 'id' | 'avatarUrl' | 'status'>) => {
    const newId = `user-${Date.now()}`;
    const newUser: User = {
      ...user,
      id: newId,
      avatarUrl: `https://i.pravatar.cc/150?u=${newId}`,
      status: "Active",
    };
    setUsers(prevUsers => [...prevUsers, newUser]);
    return newUser;
  };

  const updateUserStatus = (userId: string, status: User['status']) => {
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, status } : u));
  };

  const deleteUser = (userId: string) => {
    setUsers(prev => prev.filter(u => u.id !== userId));
  };

  const addPatient = (patient: Omit<Patient, 'id' | 'patientId'>) => {
    const newId = `patient-${Date.now()}`;
    const newPatient: Patient = {
      ...patient,
      id: newId,
      patientId: `P${(patients.length + 1).toString().padStart(3, '0')}`,
      lastVisit: new Date().toISOString(), // Set last visit on creation
    };
    setPatients(prev => [...prev, newPatient]);
    return newPatient;
  };
  
  const updatePatient = (patientId: string, updates: Partial<Omit<Patient, 'id' | 'patientId'>>) => {
    setPatients(prevPatients =>
      prevPatients.map(p =>
        p.id === patientId ? { ...p, ...updates } : p
      )
    );
  };

  const addAppointment = (appointment: Omit<Appointment, 'id' | 'status'>) => {
    const newId = `appt-${Date.now() + Math.random()}`;
    const initialStatus = appointment.type === 'Walk-in' ? 'Waiting' : 'Scheduled';
    const newAppointment: Appointment = {
        ...appointment,
        id: newId,
        status: initialStatus,
    };
    
    setPatients(prev => prev.map(p => 
      p.id === appointment.patient.id 
      ? { ...p, lastVisit: newAppointment.time.toISOString() } 
      : p
    ));

    setAppointments(prev => [...prev, newAppointment].sort((a, b) => new Date(a.time).getTime() - new Date(b.time).getTime()));
    return newAppointment;
  };
  
  const updateAppointmentStatus = (appointmentId: string, status: Appointment['status']) => {
    if (status === 'Cancelled') {
        setAppointments(prev => prev.filter(app => app.id !== appointmentId));
    } else {
        setAppointments(prev => prev.map(app => app.id === appointmentId ? { ...app, status } : app));
    }
  };

  const updateAppointmentDoctor = (appointmentId: string, doctor: Doctor) => {
    setAppointments(prev => prev.map(app => app.id === appointmentId ? { ...app, doctor: doctor } : app));
  };
  
  const addLabOrder = (order: Omit<LabOrder, 'id' | 'status' | 'sampleId' | 'paymentStatus' | 'totalPrice' | 'orderDate'>) => {
    const newId = `lab-order-${Date.now()}-${Math.random()}`;
    const totalPrice = order.tests.reduce((sum, test) => sum + test.price, 0);
    const newOrder: LabOrder = {
      ...order,
      id: newId,
      status: "Pending",
      paymentStatus: "Pending",
      totalPrice: totalPrice,
      sampleId: `SMPL-${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
      orderDate: new Date(),
    };
    setLabOrders(prev => [newOrder, ...prev]);
    return newOrder;
  };

  const updateLabOrderStatus = (orderId: string, status: LabOrder['status']) => {
    setLabOrders(prev => prev.map(order => order.id === orderId ? { ...order, status: status } : order));
  };

  const updateLabOrderResult = (orderId: string, results: LabTestResult[], finalComment: string) => {
    setLabOrders(prev => prev.map(order => 
      order.id === orderId 
      ? { ...order, results, finalComment, status: 'Completed' } 
      : order
    ));
  }
  
  const markLabOrderAsPaid = (orderId: string) => {
    setLabOrders(prev => prev.map(order => 
      (order.id === orderId && order.paymentStatus === 'Pending') 
      ? { ...order, paymentStatus: 'Paid' } 
      : order
    ));
  };

  const updateLabTestPrice = (testName: string, newPrice: number) => {
    setLabTestCategories(prevCategories => 
      prevCategories.map(category => ({
        ...category,
        tests: category.tests.map(test => 
          test.name === testName ? { ...test, price: newPrice } : test
        )
      }))
    );
  };
  
  const addLabTestItem = (categoryTitle: string, test: LabTestItem) => {
    setLabTestCategories(prevCategories =>
      prevCategories.map(category =>
        category.title === categoryTitle
          ? { ...category, tests: [...category.tests, test] }
          : category
      )
    );
  };

  const addPrescription = (prescription: Omit<Prescription, 'id' | 'status' | 'totalPrice' | 'date'>) => {
    const newId = `presc-${Date.now()}`;
    const totalPrice = prescription.medicines.reduce((acc, med) => acc + med.price, 0);
    const newPrescription: Prescription = {
        ...prescription,
        id: newId,
        status: 'Pending Payment',
        totalPrice: totalPrice,
        date: new Date(),
    };
    setPrescriptions(prev => [newPrescription, ...prev]);
    return newPrescription;
  };

  const markPrescriptionAsPaid = (prescriptionId: string) => {
    setPrescriptions(prev => prev.map(p => p.id === prescriptionId ? { ...p, status: 'Paid' } : p));
  };

  const dispensePrescription = (prescriptionId: string) => {
    let prescribedMeds: PrescribedMedicine[] = [];

    setPrescriptions(prev => prev.map(p => {
        if (p.id === prescriptionId) {
            prescribedMeds = p.medicines;
            return { ...p, status: 'Dispensed' };
        }
        return p;
    }));

    setMedicines(currentMeds => {
        const updatedMeds = [...currentMeds];
        prescribedMeds.forEach(prescribedMed => {
            const medIndex = updatedMeds.findIndex(m => m.id === prescribedMed.id);
            if (medIndex !== -1) {
                updatedMeds[medIndex].stock -= 1; // Assuming quantity of 1 for each prescribed med
            }
        });
        return updatedMeds;
    });
  };


  const authValue = { currentUser, users, login, logout, addUser, updateUserStatus, deleteUser };
  const dataValue = { 
    patients, 
    appointments, 
    medicines, 
    labOrders,
    doctors,
    purchaseOrders,
    prescriptions,
    labTestCategories,
    addPatient, 
    updatePatient,
    addAppointment,
    updateAppointmentStatus,
    updateAppointmentDoctor,
    addLabOrder,
    updateLabOrderStatus,
    markLabOrderAsPaid,
    updateLabOrderResult,
    updateLabTestPrice,
    addLabTestItem,
    addPrescription,
    markPrescriptionAsPaid,
    dispensePrescription,
  };

  return (
    <AuthContext.Provider value={authValue}>
      <DataContext.Provider value={dataValue}>
        {children}
      </DataContext.Provider>
    </AuthContext.Provider>
  );
}


export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export function useData() {
    const context = useContext(DataContext);
    if (context === undefined) {
        throw new Error('useData must be used within a DataProvider');
    }
    return context;
}

    
