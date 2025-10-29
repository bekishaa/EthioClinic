
"use client";

import * as React from "react";
import { format } from "date-fns";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Pill, CheckCircle, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { withAuth } from "@/hocs/with-auth";
import { useAuth, useData } from "@/contexts/auth-context";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import type { Prescription } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";

function PharmacyPage() {
  const { prescriptions, dispensePrescription } = useData();
  const { toast } = useToast();

  const handleDispense = (prescription: Prescription) => {
    dispensePrescription(prescription.id);
    toast({
      title: "Medication Dispensed",
      description: `Medication for ${prescription.patient.name} has been dispensed.`,
    });
  };

  const paidPrescriptions = prescriptions.filter(p => p.status === 'Paid');
  const dispensedPrescriptions = prescriptions.filter(p => p.status === 'Dispensed');

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Pill className="w-8 h-8 text-primary" />
          <h1 className="text-3xl font-bold font-headline">Pharmacy</h1>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Pending Prescriptions</CardTitle>
          <CardDescription>
            View and dispense paid prescriptions.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Patient</TableHead>
                <TableHead>Doctor</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paidPrescriptions.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="text-center h-24">
                    No prescriptions waiting for dispensation.
                  </TableCell>
                </TableRow>
              )}
              {paidPrescriptions.map((p) => (
                <TableRow key={p.id}>
                  <TableCell>{format(p.date, "MM-dd-yyyy, p")}</TableCell>
                  <TableCell className="font-medium">{p.patient.name}</TableCell>
                  <TableCell>{p.doctor.name}</TableCell>
                  <TableCell>
                    <Badge variant="default">{p.status}</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <ViewPrescriptionDialog prescription={p} onDispense={handleDispense} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Completed Dispensations</CardTitle>
          <CardDescription>
            Recently dispensed prescriptions.
          </CardDescription>
        </CardHeader>
        <CardContent>
           <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Patient</TableHead>
                <TableHead>Doctor</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
               {dispensedPrescriptions.length === 0 && (
                <TableRow>
                  <TableCell colSpan={4} className="text-center h-24">
                    No dispensed prescriptions yet.
                  </TableCell>
                </TableRow>
              )}
              {dispensedPrescriptions.map((p) => (
                <TableRow key={p.id} className="text-muted-foreground">
                  <TableCell>{format(p.date, "MM-dd-yyyy, p")}</TableCell>
                  <TableCell>{p.patient.name}</TableCell>
                  <TableCell>{p.doctor.name}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="text-green-600 border-green-600">
                        <CheckCircle className="mr-2 h-3 w-3" />
                        {p.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

    </div>
  );
}

function ViewPrescriptionDialog({ prescription, onDispense }: { prescription: Prescription, onDispense: (p: Prescription) => void }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Dispense</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Dispense Medication</DialogTitle>
          <DialogDescription>
            Verify and dispense the following medication for <span className="font-bold">{prescription.patient.name}</span>.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4 space-y-4">
            <p className="text-sm text-muted-foreground">Prescribed by: Dr. {prescription.doctor.name} on {format(prescription.date, "MM-dd-yyyy")}</p>
            <ul className="space-y-3 list-disc list-inside bg-secondary p-4 rounded-md">
                {prescription.medicines.map(med => (
                    <li key={med.id}>
                        <span className="font-semibold">{med.name}</span>
                        <p className="pl-4 text-sm text-muted-foreground">{med.dosage}</p>
                    </li>
                ))}
            </ul>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="ghost">
              Cancel
            </Button>
          </DialogClose>
          <DialogClose asChild>
            <Button onClick={() => onDispense(prescription)}>
              <CheckCircle className="mr-2 h-4 w-4" /> Mark as Dispensed
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default withAuth(PharmacyPage, ["Super Admin", "Stock Manager + Pharmacist"]);

    