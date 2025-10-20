
"use client";

import React, { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow, TableFooter } from "@/components/ui/table";
import { useData } from "@/contexts/auth-context";
import { PlusCircle, Trash2 } from "lucide-react";
import type { InvoiceItem } from '@/lib/types';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { withAuth } from '@/hocs/with-auth';
import { useToast } from '@/hooks/use-toast';

function BillingPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { patients, doctors, addAppointment } = useData();
  const { toast } = useToast();
  
  const [selectedPatientId, setSelectedPatientId] = useState<string>('');
  const [items, setItems] = useState<InvoiceItem[]>([]);

  useEffect(() => {
    const patientId = searchParams.get('patientId');
    if (patientId) {
      const patientExists = patients.some(p => p.id === patientId);
      if (patientExists) {
        setSelectedPatientId(patientId);
        // Pre-fill with registration fee for a new patient registration flow
        if (items.length === 0) {
          setItems([{ id: "1", description: "Registration Fee", quantity: 1, price: 15 }]);
        }
      }
    }
  }, [searchParams, patients, items.length]);

  const handleAddItem = () => {
    setItems([...items, { id: Date.now().toString(), description: "", quantity: 1, price: 0 }]);
  };

  const handleRemoveItem = (id: string) => {
    setItems(items.filter(item => item.id !== id));
  };
  
  const handleItemChange = (id: string, field: keyof InvoiceItem, value: string | number) => {
    setItems(items.map(item => item.id === id ? { ...item, [field]: value } : item));
  };

  const subtotal = items.reduce((acc, item) => acc + item.quantity * item.price, 0);
  const tax = subtotal * 0.15; // 15% tax
  const total = subtotal + tax;
  
  const handleProcessPayment = () => {
    if (!selectedPatientId) {
      toast({
        variant: "destructive",
        title: "Payment Failed",
        description: "Please select a patient first.",
      });
      return;
    }

    const patient = patients.find(p => p.id === selectedPatientId);
    if (!patient) return;
    
    const isRegistration = items.some(item => item.description === 'Registration Fee');

    if (isRegistration) {
       addAppointment({
        patient: patient,
        doctor: doctors[0], // Assign to a default/on-call doctor initially
        time: new Date(), 
        type: 'Walk-in'
      });
      toast({
        title: "Payment Successful & Patient Queued",
        description: `${patient.name} has paid the registration fee and has been added to the queue.`,
      });
      router.push('/appointments');
    } else {
        toast({
        title: "Payment Successful",
        description: `Invoice paid successfully for ${patient.name}.`,
      });
      // Reset form
      setSelectedPatientId('');
      setItems([]);
    }
  };

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold font-headline">Billing & Payments</h1>
      <Card>
        <CardHeader>
          <CardTitle>Create Invoice</CardTitle>
          <CardDescription>Generate a new invoice for a patient.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="w-full max-w-sm">
            <Label htmlFor="patient">Patient</Label>
            <Select value={selectedPatientId} onValueChange={setSelectedPatientId}>
              <SelectTrigger>
                <SelectValue placeholder="Select a patient" />
              </SelectTrigger>
              <SelectContent>
                {patients.map(p => <SelectItem key={p.id} value={p.id}>{p.name} ({p.patientId})</SelectItem>)}
              </SelectContent>
            </Select>
          </div>

          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[50%]">Description</TableHead>
                  <TableHead>Quantity</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Total</TableHead>
                  <TableHead></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {items.map(item => (
                  <TableRow key={item.id}>
                    <TableCell>
                      <Input 
                        value={item.description} 
                        onChange={(e) => handleItemChange(item.id, 'description', e.target.value)}
                        placeholder="Service or item name"
                      />
                    </TableCell>
                    <TableCell>
                      <Input 
                        type="number" 
                        value={item.quantity} 
                        onChange={(e) => handleItemChange(item.id, 'quantity', parseInt(e.target.value))}
                        className="w-20"
                        min="1"
                      />
                    </TableCell>
                    <TableCell>
                       <Input 
                        type="number" 
                        value={item.price} 
                        onChange={(e) => handleItemChange(item.id, 'price', parseFloat(e.target.value))}
                        className="w-24"
                        min="0"
                      />
                    </TableCell>
                    <TableCell className="font-medium">
                      ${(item.quantity * item.price).toFixed(2)}
                    </TableCell>
                    <TableCell>
                      <Button variant="ghost" size="icon" onClick={() => handleRemoveItem(item.id)}>
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
              <TableFooter>
                <TableRow>
                  <TableCell colSpan={4}>
                    <Button variant="outline" size="sm" onClick={handleAddItem}>
                      <PlusCircle className="mr-2 h-4 w-4" /> Add Item
                    </Button>
                  </TableCell>
                  <TableCell/>
                </TableRow>
              </TableFooter>
            </Table>
          </div>

          <div className="flex justify-end">
            <div className="w-full max-w-xs space-y-2">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span className="font-medium">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax (15%):</span>
                <span className="font-medium">${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-lg font-bold">
                <span>Total:</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
          
          <div className="space-y-2">
            <Label>Payment Method</Label>
            <RadioGroup defaultValue="cash" className="flex space-x-4">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="cash" id="cash" />
                <Label htmlFor="cash">Cash</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="card" id="card" />
                <Label htmlFor="card">Bank/Credit Card</Label>
              </div>
               <div className="flex items-center space-x-2">
                <RadioGroupItem value="insurance" id="insurance" />
                <Label htmlFor="insurance">Insurance</Label>
              </div>
            </RadioGroup>
          </div>

        </CardContent>
        <CardFooter className="flex justify-end">
          <Button size="lg" onClick={handleProcessPayment} disabled={items.length === 0 || !selectedPatientId}>Process Payment & Issue Receipt</Button>
        </CardFooter>
      </Card>
    </div>
  );
}

export default withAuth(BillingPage, ["Super Admin", "Receptionist"]);
