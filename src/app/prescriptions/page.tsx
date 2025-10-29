
"use client";

import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { useAuth, useData } from "@/contexts/auth-context";
import { Send, Plus, Trash2, Printer, Check, ChevronsUpDown } from "lucide-react";
import type { Medicine, Patient, PrescribedMedicine } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { withAuth } from '@/hocs/with-auth';
import { useToast } from '@/hooks/use-toast';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { format } from 'date-fns';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { useRouter } from 'next/navigation';

function PrescriptionsPage() {
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [prescribed, setPrescribed] = useState<PrescribedMedicine[]>([]);
  const [customMedicine, setCustomMedicine] = useState('');
  const [customDosage, setCustomDosage] = useState('');

  const { patients, medicines, addPrescription } = useData();
  const { currentUser } = useAuth();
  const { toast } = useToast();
  const router = useRouter();

  const handleAddMedicine = () => {
    if (!customMedicine || !customDosage) {
        toast({ variant: 'destructive', title: 'Error', description: 'Please enter both medicine and dosage.' });
        return;
    }
    const selectedMed = medicines.find(m => m.name.toLowerCase() === customMedicine.toLowerCase());

    const newMed: PrescribedMedicine = {
        id: selectedMed ? selectedMed.id : `custom-${Date.now()}`,
        name: customMedicine,
        dosage: customDosage,
        price: selectedMed ? selectedMed.price : 0,
    };
    setPrescribed([...prescribed, newMed]);
    setCustomMedicine('');
    setCustomDosage('');
  };

  const handleRemoveMedicine = (id: string) => {
    setPrescribed(prescribed.filter(med => med.id !== id));
  };
  
  const handleFinalize = () => {
    if (!selectedPatient || !currentUser) {
        toast({ variant: 'destructive', title: 'Error', description: 'Please select a patient.' });
        return;
    }
    if (prescribed.length === 0) {
        toast({ variant: 'destructive', title: 'Error', description: 'Please add at least one medicine.' });
        return;
    }
    
    const newPrescription = addPrescription({
        patient: selectedPatient,
        doctor: currentUser,
        medicines: prescribed,
    });

    toast({
      title: "Prescription Created",
      description: `Prescription for ${selectedPatient.name} sent to billing.`,
    });
    
    setSelectedPatient(null);
    setPrescribed([]);

    router.push(`/billing?prescriptionId=${newPrescription.id}`);
  };

  const handlePatientSelect = (patientId: string) => {
    const patient = patients.find(p => p.id === patientId);
    setSelectedPatient(patient || null);
  };
  
  if (!currentUser) {
    return (
        <div className="flex items-center justify-center h-screen">
            <p>Loading user data...</p>
        </div>
    );
  }


  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold font-headline">Prescription Management</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
            <div className="space-y-2">
                <label className="text-sm font-medium">Patient</label>
                <Select onValueChange={handlePatientSelect} value={selectedPatient?.id || ''}>
                    <SelectTrigger>
                        <SelectValue placeholder="Select a patient" />
                    </SelectTrigger>
                    <SelectContent>
                    {patients.map(p => <SelectItem key={p.id} value={p.id}>{p.name} ({p.patientId})</SelectItem>)}
                    </SelectContent>
                </Select>
            </div>
            <div className="space-y-4 border p-4 rounded-lg">
                <h3 className="font-semibold">Add Medicine</h3>
                <div className="space-y-2">
                    <label className="text-sm font-medium">Medicine Name</label>
                     <MedicineCombobox 
                        medicines={medicines}
                        value={customMedicine}
                        onValueChange={setCustomMedicine}
                     />
                </div>
                 <div className="space-y-2">
                    <label className="text-sm font-medium">Dosage / Instruction</label>
                    <Input 
                        placeholder="e.g., 1 tab 3 times a day for 7 days"
                        value={customDosage}
                        onChange={(e) => setCustomDosage(e.target.value)}
                    />
                </div>
                <Button onClick={handleAddMedicine} className="w-full">
                    <Plus className="mr-2" /> Add to Prescription
                </Button>
            </div>
            <div className="flex gap-4">
                 <Button size="lg" onClick={handleFinalize} disabled={prescribed.length === 0 || !selectedPatient} className="flex-1">
                    <Send className="mr-2 h-4 w-4" />
                    Finalize and Send
                </Button>
                 <Button size="lg" variant="outline" onClick={() => window.print()} className="flex-1">
                    <Printer className="mr-2 h-4 w-4" />
                    Print
                </Button>
            </div>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-white text-black p-8 rounded-lg shadow-lg max-w-2xl mx-auto printable-area">
            <div className="text-center border-b pb-4 border-gray-300">
                <h2 className="text-lg font-bold">KILINIIKAA GIDDU-GALEESSA ARAADA</h2>
                <h2 className="text-lg font-bold">አራዳ መካከለኛ ክሊኒክ</h2>
                <h2 className="text-lg font-bold">ARADA MEDIUM CLINIC</h2>
                <p className="text-sm">+251911747608 (Shashemene)</p>
                <h3 className="text-xl font-bold tracking-wider mt-4">PRESCRIPTION</h3>
            </div>
            <div className="flex justify-end my-2 text-sm">
                <p><span className="font-bold">Card No:</span> {selectedPatient?.patientId || '__________'}</p>
            </div>
            <div className="grid grid-cols-5 gap-x-4 gap-y-2 items-end text-sm">
                <div className="col-span-3">
                    <span className="font-bold">Name:</span> {selectedPatient?.name || '___________________________'}
                </div>
                <div>
                     <span className="font-bold">Age:</span> {selectedPatient?.age || '_____'}
                </div>
                 <div>
                     <span className="font-bold">Sex:</span> {selectedPatient?.gender || '_____'}
                </div>
            </div>
             <div className="mt-4">
                <p className="text-2xl font-serif font-bold text-left">Rx</p>
                <div className="min-h-[250px] mt-2 p-2 border-t border-gray-300">
                    {prescribed.length > 0 ? (
                        <ol className="list-decimal list-inside space-y-3">
                            {prescribed.map((med) => (
                                <li key={med.id} className="flex justify-between items-start group">
                                    <div>
                                        <p className="font-semibold text-base">{med.name}</p>
                                        <p className="text-sm ml-4">{med.dosage}</p>
                                    </div>
                                     <Button variant="ghost" size="icon" className="invisible group-hover:visible text-red-500 hover:text-red-700 print:hidden" onClick={() => handleRemoveMedicine(med.id)}>
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </li>
                            ))}
                        </ol>
                    ) : (
                         <div className="flex items-center justify-center h-full text-gray-400">
                            <p>Medicines will be listed here.</p>
                        </div>
                    )}
                </div>
            </div>
            <div className="mt-16 flex justify-between items-end text-sm">
                 <div className="w-2/3">
                    <span className="font-bold">Dr:</span> {currentUser.name}
                 </div>
                 <div className="w-1/3 text-center">
                    <p>___________________</p>
                    <span className="font-bold">Sign</span>
                </div>
            </div>
             <div className="mt-2 text-sm">
                <span className="font-bold">Date:</span> {format(new Date(), 'MM-dd-yyyy')}
            </div>
          </div>
        </div>
      </div>
       <style jsx global>{`
        @media print {
            body * {
                visibility: hidden;
            }
            .printable-area, .printable-area * {
                visibility: visible;
            }
            .printable-area {
                position: absolute;
                left: 0;
                top: 0;
                width: 100%;
                height: auto;
                margin: 0;
                padding: 20px;
                border: none;
                box-shadow: none;
            }
            .print\\:hidden {
                display: none;
            }
            /* Hide non-printable elements */
            body > div:not(.printable-area),
            header,
            main > div > div:first-child {
                display: none !important;
            }
        }
    `}</style>
    </div>
  );
}

function MedicineCombobox({ medicines, value, onValueChange }: { medicines: Medicine[], value: string, onValueChange: (value: string) => void }) {
  const [open, setOpen] = React.useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full justify-between"
        >
          {value
            ? medicines.find((med) => med.name.toLowerCase() === value.toLowerCase())?.name || value
            : "Select or type medicine..."}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[--radix-popover-trigger-width] p-0">
        <Command shouldFilter={true}>
          <CommandInput 
            placeholder="Search medicine..."
            onValueChange={onValueChange}
            value={value}
           />
           <CommandList>
            <CommandEmpty>No medicine found. Type to add custom.</CommandEmpty>
            <CommandGroup>
              {medicines.map((med) => (
                <CommandItem
                  key={med.id}
                  value={med.name}
                  onSelect={(currentValue) => {
                    onValueChange(currentValue === value ? "" : currentValue);
                    setOpen(false);
                  }}
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      value.toLowerCase() === med.name.toLowerCase() ? "opacity-100" : "opacity-0"
                    )}
                  />
                  {med.name}
                </CommandItem>
              ))}
            </CommandGroup>
           </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}



export default withAuth(PrescriptionsPage, ["Super Admin", "Doctor", "Stock Manager + Pharmacist"]);

    