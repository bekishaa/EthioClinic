
"use client"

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
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { List, MoreHorizontal, FilePenLine, Trash2, DollarSign, FlaskConical, FileClock, User, Eye } from "lucide-react";
import { withAuth } from "@/hocs/with-auth";
import { useAuth, useData } from "@/contexts/auth-context";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger, DialogClose } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type { Patient } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";

function PatientListPage() {
  const { patients } = useData();
  const { currentUser } = useAuth();
  const [searchTerm, setSearchTerm] = React.useState("");

  const filteredPatients = patients.filter(
    (patient) =>
      patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.patientId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.phone?.includes(searchTerm)
  );
  
  const isSuperAdmin = currentUser?.role === 'Super Admin';
  const canEdit = currentUser?.role === 'Super Admin' || currentUser?.role === 'Receptionist + Cashier';

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <List className="w-8 h-8 text-primary" />
          <h1 className="text-3xl font-bold font-headline">Patient List</h1>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Registered Patients</CardTitle>
          <CardDescription>
            Search, view, and manage all patient records in the system.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-4">
            <Input
              placeholder="Search by name, ID, or phone..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="max-w-sm"
            />
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Patient ID</TableHead>
                <TableHead>Full Name</TableHead>
                <TableHead>Age</TableHead>
                <TableHead>Gender</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Last Visit</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPatients.map((patient) => (
                <TableRow key={patient.id}>
                  <TableCell className="font-mono">{patient.patientId}</TableCell>
                  <TableCell className="font-medium">{patient.name}</TableCell>
                  <TableCell>{patient.age || 'N/A'}</TableCell>
                  <TableCell>{patient.gender || 'N/A'}</TableCell>
                  <TableCell>{patient.phone || 'N/A'}</TableCell>
                  <TableCell>
                    {patient.lastVisit
                      ? format(new Date(patient.lastVisit), "MM-dd-yyyy")
                      : "N/A"}
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button aria-haspopup="true" size="icon" variant="ghost">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                         <PatientDetailDialog patient={patient}>
                            <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                                <Eye className="mr-2 h-4 w-4" />
                                View Details
                            </DropdownMenuItem>
                         </PatientDetailDialog>
                        {canEdit && (
                          <EditPatientDialog patient={patient}>
                            <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                              <FilePenLine className="mr-2 h-4 w-4" />
                              Edit Profile
                            </DropdownMenuItem>
                          </EditPatientDialog>
                        )}
                        {isSuperAdmin && (
                            <DropdownMenuItem className="text-destructive">
                                <Trash2 className="mr-2 h-4 w-4" />
                                Delete Patient
                            </DropdownMenuItem>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
           {filteredPatients.length === 0 && (
              <div className="text-center py-12 text-muted-foreground">
                <p>No patients found matching your search.</p>
              </div>
            )}
        </CardContent>
      </Card>
    </div>
  );
}

function EditPatientDialog({ patient, children }: { patient: Patient, children: React.ReactNode }) {
    const { updatePatient } = useData();
    const { toast } = useToast();
    const closeRef = React.useRef<HTMLButtonElement>(null);

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const data = Object.fromEntries(formData.entries());

        const updates = {
            name: data.name as string,
            phone: data.phone as string,
            address: data.address as string,
            age: data.age ? parseInt(data.age as string, 10) : undefined,
            gender: data.gender as string,
        };

        updatePatient(patient.id, updates);
        
        toast({
            title: "Patient Updated",
            description: `${patient.name}'s profile has been updated.`,
        });

        closeRef.current?.click();
    };

    return (
        <Dialog>
            <DialogTrigger asChild>{children}</DialogTrigger>
            <DialogContent>
                <form onSubmit={handleSubmit}>
                    <DialogHeader>
                        <DialogTitle>Edit Patient Profile</DialogTitle>
                        <DialogDescription>Update the details for {patient.name}.</DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="name" className="text-right">Name</Label>
                            <Input id="name" name="name" defaultValue={patient.name} className="col-span-3" />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="age" className="text-right">Age</Label>
                            <Input id="age" name="age" type="number" defaultValue={patient.age} className="col-span-3" />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="gender" className="text-right">Gender</Label>
                             <Select name="gender" defaultValue={patient.gender}>
                                <SelectTrigger className="col-span-3">
                                    <SelectValue placeholder="Select gender" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Male">Male</SelectItem>
                                    <SelectItem value="Female">Female</SelectItem>
                                    <SelectItem value="Other">Other</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="phone" className="text-right">Phone</Label>
                            <Input id="phone" name="phone" defaultValue={patient.phone} className="col-span-3" />
                        </div>
                        <div className="grid grid-cols-4 items-start gap-4">
                            <Label htmlFor="address" className="text-right pt-2">Address</Label>
                            <Textarea id="address" name="address" defaultValue={patient.address} className="col-span-3" />
                        </div>
                    </div>
                    <DialogFooter>
                        <DialogClose asChild ref={closeRef}>
                          <Button type="button" variant="ghost">Cancel</Button>
                        </DialogClose>
                        <Button type="submit">Save Changes</Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}

function PatientDetailDialog({ patient, children }: { patient: Patient, children: React.ReactNode }) {
  const { appointments, labOrders } = useData();
  const { currentUser } = useAuth();
  
  const getAge = (age: number | undefined) => {
    if (!age) return "N/A";
    return age;
  };
  
  const patientAppointments = appointments.filter(app => app.patient.id === patient.id).sort((a,b) => b.time.getTime() - a.time.getTime());
  const patientLabOrders = labOrders.filter(order => order.patient.id === patient.id).sort((a,b) => b.orderDate.getTime() - a.orderDate.getTime());

  const canViewFinancials = currentUser?.role === 'Super Admin' || currentUser?.role === 'Receptionist + Cashier';
  const canViewClinical = currentUser?.role === 'Super Admin' || currentUser?.role === 'Doctor';

  const allTransactions = [
      ...patientAppointments.map(a => ({ type: 'Appointment', date: a.time, description: `Consultation with ${a.doctor.name}`, amount: a.type === 'Walk-in' ? 15 : 100, status: a.status })),
      ...patientLabOrders.map(o => ({ type: 'Lab Order', date: o.orderDate, description: `Order: ${o.tests.map(t => t.name).join(', ')}`, amount: o.totalPrice, status: o.paymentStatus }))
  ].sort((a,b) => b.date.getTime() - a.date.getTime());


  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-4">
             <Avatar className="w-16 h-16">
                <AvatarFallback><User className="w-8 h-8" /></AvatarFallback>
            </Avatar>
            <div>
                {patient.name}
                <DialogDescription>Patient ID: {patient.patientId}</DialogDescription>
            </div>
          </DialogTitle>
        </DialogHeader>
        <div className="py-4 space-y-6 max-h-[60vh] overflow-y-auto pr-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                    <div className="font-medium text-muted-foreground">Age</div>
                    <div>{getAge(patient.age)} years</div>
                </div>
                <div>
                    <div className="font-medium text-muted-foreground">Gender</div>
                    <div>{patient.gender || "N/A"}</div>
                </div>
                <div>
                    <div className="font-medium text-muted-foreground">Phone</div>
                    <div>{patient.phone || "N/A"}</div>
                </div>
                <div>
                    <div className="font-medium text-muted-foreground">Address</div>
                    <div>{patient.address || "N/A"}</div>
                </div>
            </div>
             <Separator />

             {canViewClinical && (
                <div className="space-y-4">
                    <h3 className="font-semibold mb-3 flex items-center gap-2"><FileClock className="w-5 h-5"/> Visit History</h3>
                    {patientAppointments.length > 0 ? (
                    <div className="space-y-2">
                        {patientAppointments.map(app => (
                        <div key={app.id} className="text-sm p-3 bg-muted rounded-md">
                            <div className="font-semibold">{format(new Date(app.time), "MM-dd-yyyy, p")}</div>
                            <div className="text-muted-foreground">Doctor: {app.doctor.name}</div>
                            <div className="text-muted-foreground">Status: <Badge variant={app.status === 'Completed' ? 'default' : 'outline'}>{app.status}</Badge></div>
                        </div>
                        ))}
                    </div>
                    ) : (
                    <div className="text-sm text-muted-foreground text-center py-4">No visit history found.</div>
                    )}
                </div>
             )}

             {canViewClinical && (
                <div className="space-y-4">
                    <h3 className="font-semibold mb-3 flex items-center gap-2"><FlaskConical className="w-5 h-5"/> Lab History</h3>
                    {patientLabOrders.length > 0 ? (
                    <div className="space-y-2">
                        {patientLabOrders.map(order => (
                        <div key={order.id} className="text-sm p-3 bg-muted rounded-md">
                            <div className="font-semibold">{format(new Date(order.orderDate), "MM-dd-yyyy")}</div>
                             <div className="text-muted-foreground">Tests: {order.tests.map(t=>t.name).join(', ')}</div>
                            <div className="text-muted-foreground">Status: <Badge variant={order.status === 'Completed' ? 'default' : 'outline'}>{order.status}</Badge></div>
                        </div>
                        ))}
                    </div>
                    ) : (
                    <div className="text-sm text-muted-foreground text-center py-4">No lab history found.</div>
                    )}
                </div>
             )}

             {canViewFinancials && (
                <div className="space-y-4">
                    <h3 className="font-semibold mb-3 flex items-center gap-2"><DollarSign className="w-5 h-5"/> Financial History</h3>
                    {allTransactions.length > 0 ? (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Date</TableHead>
                                    <TableHead>Description</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="text-right">Amount</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {allTransactions.map((trx, i) => (
                                    <TableRow key={i}>
                                        <TableCell>{format(new Date(trx.date), "MM-dd-yyyy")}</TableCell>
                                        <TableCell>{trx.description}</TableCell>
                                        <TableCell><Badge variant={trx.status === 'Paid' || trx.status === 'Completed' ? 'default' : 'outline'}>{trx.status}</Badge></TableCell>
                                        <TableCell className="text-right font-mono">ETB {trx.amount.toFixed(2)}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    ) : (
                         <div className="text-sm text-muted-foreground text-center py-4">No transactions found.</div>
                    )}
                </div>
             )}
            
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button>Close</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}


export default withAuth(PatientListPage, ["Super Admin", "Receptionist + Cashier", "Doctor"]);

    

    