
"use client"

import * as React from "react"
import { format, differenceInYears } from "date-fns"
import { useAuth, useData } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar as CalendarIcon, PlusCircle, User, FileClock, DollarSign, FlaskConical } from "lucide-react"
import { cn } from "@/lib/utils"
import { Input } from "@/components/ui/input"
import { withAuth } from "@/hocs/with-auth"
import type { Patient, Doctor, Appointment } from "@/lib/types"
import { useToast } from "@/hooks/use-toast"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"


function AppointmentsPage() {
  const [date, setDate] = React.useState<Date | undefined>(new Date())
  const { appointments, updateAppointmentStatus, doctors, updateAppointmentDoctor } = useData();
  const { currentUser } = useAuth();
  
  const isDoctor = currentUser?.role === 'Doctor';
  const canEdit = currentUser?.role === 'Super Admin' || currentUser?.role === 'Receptionist + Cashier';

  const handleStatusChange = (appointmentId: string, newStatus: Appointment['status']) => {
    updateAppointmentStatus(appointmentId, newStatus);
  };
  
  const handleDoctorChange = (appointmentId: string, newDoctorId: string) => {
    const doctor = doctors.find(d => d.id === newDoctorId);
    if(doctor) {
        updateAppointmentDoctor(appointmentId, doctor);
    }
  };


  const getStatusVariant = (status: Appointment['status']) => {
    switch (status) {
      case "Scheduled": return "outline";
      case "Waiting": return "secondary";
      case "In Consultation": return "default";
      case "Completed": return "default";
      case "Cancelled": return "destructive";
      default: return "outline";
    }
  };


  const filteredAppointments = appointments.filter(app => {
    const isToday = date && format(new Date(app.time), "yyyy-MM-dd") === format(date, "yyyy-MM-dd");
    if (!isToday) return false;

    if (isDoctor) {
      return app.doctor.id === currentUser.id;
    }
    
    return true; // Show all for other roles
  });

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold font-headline">Appointments</h1>
        <NewAppointmentDialog />
      </div>
      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-1">
          <Card>
            <CardContent className="p-2">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                className="rounded-md"
              />
            </CardContent>
          </Card>
        </div>
        <div className="md:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Appointments for {date ? format(date, "MM-dd-yyyy") : "..."}</CardTitle>
              {isDoctor && <CardDescription>Showing appointments assigned to you.</CardDescription>}
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Time</TableHead>
                    <TableHead>Patient</TableHead>
                    <TableHead>Doctor</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredAppointments.length > 0 ? filteredAppointments.map((appointment) => (
                    <TableRow key={appointment.id}>
                      <TableCell>{appointment.type === 'Walk-in' ? 'Walk-in' : format(new Date(appointment.time), "p")}</TableCell>
                      <TableCell className="font-medium">
                        <PatientDetailDialog patient={appointment.patient}>
                            <span className="cursor-pointer hover:underline">{appointment.patient.name}</span>
                        </PatientDetailDialog>
                      </TableCell>
                      <TableCell>
                         <Select
                            value={appointment.doctor.id}
                            onValueChange={(value: string) => handleDoctorChange(appointment.id, value)}
                            disabled={!canEdit}
                          >
                            <SelectTrigger className="w-[150px]">
                                <SelectValue placeholder="Assign Doctor" />
                            </SelectTrigger>
                            <SelectContent>
                              {doctors.map(d => <SelectItem key={d.id} value={d.id}>{d.name}</SelectItem>)}
                            </SelectContent>
                          </Select>
                      </TableCell>
                      <TableCell>
                         <Select
                            value={appointment.status}
                            onValueChange={(value: Appointment["status"]) => handleStatusChange(appointment.id, value)}
                            disabled={isDoctor && appointment.status === 'Scheduled'}
                          >
                            <SelectTrigger className="w-[150px]">
                              <SelectValue>
                                <Badge variant={getStatusVariant(appointment.status)}>{appointment.status}</Badge>
                              </SelectValue>
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="Scheduled">Scheduled</SelectItem>
                                <SelectItem value="In Consultation">In Consultation</SelectItem>
                                <SelectItem value="Completed">Completed</SelectItem>
                                <SelectItem value="Cancelled">Cancelled</SelectItem>
                            </SelectContent>
                          </Select>
                      </TableCell>
                    </TableRow>
                  )) : (
                    <TableRow>
                        <TableCell colSpan={4} className="text-center">No appointments for this date.</TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

function NewAppointmentDialog() {
  const [appointmentDate, setAppointmentDate] = React.useState<Date>()
  const { toast } = useToast();
  const { patients, doctors, addAppointment } = useData();
  const { currentUser } = useAuth();
  const closeRef = React.useRef<HTMLButtonElement>(null);

  const isDoctor = currentUser?.role === 'Doctor';

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const data = Object.fromEntries(formData.entries());

    const doctorId = isDoctor ? currentUser?.id : data.doctorId;

    if (!data.patientId || !doctorId || !appointmentDate || !data.time) {
       toast({
        variant: "destructive",
        title: "Booking Failed",
        description: "Please fill all fields to book an appointment.",
      });
      return;
    }
    
    const selectedPatient = patients.find(p => p.id === data.patientId);
    const selectedDoctor = doctors.find(d => d.id === doctorId);

    if (!selectedPatient || !selectedDoctor) {
         toast({
            variant: "destructive",
            title: "Booking Failed",
            description: "Invalid patient or doctor selected.",
        });
        return;
    }
    
    const [hours, minutes] = (data.time as string).split(':');
    const finalAppointmentDate = new Date(appointmentDate);
    finalAppointmentDate.setHours(parseInt(hours));
    finalAppointmentDate.setMinutes(parseInt(minutes));


    addAppointment({
      patient: selectedPatient,
      doctor: selectedDoctor,
      time: finalAppointmentDate,
      type: 'Scheduled',
    });

    toast({
      title: "Appointment Booked",
      description: `Appointment for ${selectedPatient.name} with ${selectedDoctor.name} has been booked for ${format(finalAppointmentDate, "MM-dd-yyyy")} at ${format(finalAppointmentDate, "p")}.`,
    });

    event.currentTarget.reset();
    setAppointmentDate(undefined);
    closeRef.current?.click();
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          New Appointment
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>New Appointment</DialogTitle>
            <DialogDescription>
              Book a new appointment for a patient.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="patient" className="text-right">
                Patient
              </Label>
              <Select name="patientId">
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Select a patient" />
                </SelectTrigger>
                <SelectContent>
                  {patients.map(p => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            {!isDoctor && (
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="doctor" className="text-right">
                  Doctor
                </Label>
                <Select name="doctorId">
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Select a doctor" />
                  </SelectTrigger>
                  <SelectContent>
                    {doctors.map(d => <SelectItem key={d.id} value={d.id}>{d.name}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            )}
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="date" className="text-right">
                Date
              </Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant={"outline"}
                    className={cn(
                      "col-span-3 justify-start text-left font-normal",
                      !appointmentDate && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {appointmentDate ? format(appointmentDate, "MM-dd-yyyy") : <span>Pick a date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={appointmentDate}
                    onSelect={setAppointmentDate}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="time" className="text-right">
                Time
              </Label>
              <Input id="time" name="time" type="time" defaultValue="10:00" className="col-span-3" />
            </div>
          </div>
          <DialogFooter>
             <DialogClose asChild>
                <Button type="button" variant="ghost">Cancel</Button>
            </DialogClose>
            <Button type="submit">Book Appointment</Button>
          </DialogFooter>
          <DialogClose ref={closeRef} className="hidden" />
        </form>
      </DialogContent>
    </Dialog>
  )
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


export default withAuth(AppointmentsPage, ["Super Admin", "Receptionist + Cashier", "Doctor"]);

    

    

    