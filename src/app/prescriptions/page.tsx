
"use client";

import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Textarea } from '@/components/ui/textarea';
import { useData } from "@/contexts/auth-context";
import { Send, Trash2, Check, ChevronsUpDown } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import type { Medicine } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { withAuth } from '@/hocs/with-auth';
import { useToast } from '@/hooks/use-toast';

type PrescribedMedicine = Medicine & { dosage: string; frequency: string };

function PrescriptionsPage() {
  const [prescribed, setPrescribed] = useState<PrescribedMedicine[]>([]);
  const { patients, medicines } = useData();
  const { toast } = useToast();

  const handleAddMedicine = (medicine: Medicine) => {
    // Avoid adding duplicates
    if (prescribed.find(m => m.id === medicine.id)) return;
    setPrescribed([...prescribed, { ...medicine, dosage: '1 tablet', frequency: 'Twice a day' }]);
  };

  const handleRemoveMedicine = (id: string) => {
    setPrescribed(prescribed.filter(med => med.id !== id));
  };

  const handlePrescriptionChange = (id: string, field: 'dosage' | 'frequency', value: string) => {
    setPrescribed(prescribed.map(med => med.id === id ? { ...med, [field]: value } : med));
  };
  
  const handleFinalize = () => {
    toast({
      title: "Prescription Sent",
      description: "The prescription has been sent to the pharmacy.",
    });
    setPrescribed([]);
  };

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold font-headline">Prescription Management</h1>
      <Card>
        <CardHeader>
          <CardTitle>New Prescription</CardTitle>
          <CardDescription>Create and send a new prescription for a patient.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="patient">Patient</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select a patient" />
                </SelectTrigger>
                <SelectContent>
                  {patients.map(p => <SelectItem key={p.id} value={p.id}>{p.name} ({p.patientId})</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Search & Add Medicine</Label>
              <MedicineCombobox onSelect={handleAddMedicine} allMedicines={medicines} />
            </div>
          </div>

          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Medicine</TableHead>
                  <TableHead>Dosage</TableHead>
                  <TableHead>Frequency</TableHead>
                  <TableHead></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {prescribed.length === 0 && (
                    <TableRow>
                        <TableCell colSpan={4} className="text-center text-muted-foreground">No medicines added yet.</TableCell>
                    </TableRow>
                )}
                {prescribed.map(med => (
                  <TableRow key={med.id}>
                    <TableCell className="font-medium">{med.name}</TableCell>
                    <TableCell>
                      <Input 
                        value={med.dosage}
                        onChange={(e) => handlePrescriptionChange(med.id, 'dosage', e.target.value)}
                        className="w-32"
                      />
                    </TableCell>
                    <TableCell>
                       <Input 
                        value={med.frequency} 
                        onChange={(e) => handlePrescriptionChange(med.id, 'frequency', e.target.value)}
                        className="w-40"
                      />
                    </TableCell>
                    <TableCell>
                      <Button variant="ghost" size="icon" onClick={() => handleRemoveMedicine(med.id)}>
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          <div className="space-y-2">
            <Label htmlFor="notes">Additional Notes</Label>
            <Textarea id="notes" placeholder="e.g., Take after meals. Avoid alcohol." />
          </div>
        </CardContent>
        <CardFooter className="flex justify-end">
          <Button size="lg" onClick={handleFinalize} disabled={prescribed.length === 0}>
            <Send className="mr-2 h-4 w-4" />
            Finalize and Send to Pharmacy
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}

function MedicineCombobox({ onSelect, allMedicines }: { onSelect: (medicine: Medicine) => void, allMedicines: Medicine[] }) {
  const [open, setOpen] = React.useState(false)
  const [value, setValue] = React.useState("")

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
            ? allMedicines.find((med) => med.name.toLowerCase() === value)?.name
            : "Select medicine..."}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[--radix-popover-trigger-width] p-0">
        <Command>
          <CommandInput placeholder="Search medicine..." />
          <CommandList>
            <CommandEmpty>No medicine found.</CommandEmpty>
            <CommandGroup>
              {allMedicines.map((med) => (
                <CommandItem
                  key={med.id}
                  value={med.name.toLowerCase()}
                  onSelect={(currentValue) => {
                    const selectedMed = allMedicines.find(m => m.name.toLowerCase() === currentValue);
                    if (selectedMed) {
                      onSelect(selectedMed);
                    }
                    setValue(""); // Reset input after selection
                    setOpen(false)
                  }}
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      value === med.name.toLowerCase() ? "opacity-100" : "opacity-0"
                    )}
                  />
                  {med.name} <span className="text-xs text-muted-foreground ml-auto">{med.stock} in stock</span>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}

export default withAuth(PrescriptionsPage, ["Super Admin", "Doctor"]);
