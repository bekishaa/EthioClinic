
"use client"

import * as React from "react"
import { format, differenceInYears } from "date-fns"
import { useAuth, useData } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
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
import { Calendar as CalendarIcon, PlusCircle, User } from "lucide-react"
import { cn } from "@/lib/utils"
import { Input } from "@/components/ui/input"
import { withAuth } from "@/hocs/with-auth"
import type { Patient, Doctor, Appointment } from "@/lib/types"
import { useToast } from "@/hooks/use-toast"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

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


  const filteredAppointments = appointments.filter(app => date && format(date, "yyyy-MM-dd") === format(new Date(app.time), "yyyy-MM-dd"));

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
              <CardTitle>Appointments for {date ? format(date, "PPP") : "..."}</CardTitle>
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
                            disabled={isDoctor && appointment.status !== 'In Consultation'}
                          >
                            <SelectTrigger className="w-[150px]">
                              <SelectValue>
                                <Badge variant={getStatusVariant(appointment.status)}>{appointment.status}</Badge>
                              </SelectValue>
                            </SelectTrigger>
                            <SelectContent>
                                {canEdit && <SelectItem value="Scheduled">Scheduled</SelectItem>}
                                {canEdit && <SelectItem value="Waiting">Waiting for Doctor</SelectItem>}
                                <SelectItem value="In Consultation">In Consultation</SelectItem>
                                <SelectItem value="Completed">Completed</SelectItem>
                                {canEdit && <SelectItem value="Cancelled">Cancelled</SelectItem>}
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
  const closeRef = React.useRef<HTMLButtonElement>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const data = Object.fromEntries(formData.entries());

    if (!data.patientId || !data.doctorId || !appointmentDate || !data.time) {
       toast({
        variant: "destructive",
        title: "Booking Failed",
        description: "Please fill all fields to book an appointment.",
      });
      return;
    }
    
    const selectedPatient = patients.find(p => p.id === data.patientId);
    const selectedDoctor = doctors.find(d => d.id === data.doctorId);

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
      description: `Appointment for ${selectedPatient.name} with ${selectedDoctor.name} has been booked for ${format(finalAppointmentDate, "PPP")} at ${format(finalAppointmentDate, "p")}.`,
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
                    {appointmentDate ? format(appointmentDate, "PPP") : <span>Pick a date</span>}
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
  const getAge = (dob: string | undefined) => {
    if (!dob) return "N/A";
    return differenceInYears(new Date(), new Date(dob));
  };

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-md">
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
        <div className="py-4 space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                    <p className="font-medium text-muted-foreground">Age</p>
                    <p>{getAge(patient.dob)} years</p>
                </div>
                <div>
                    <p className="font-medium text-muted-foreground">Gender</p>
                    <p>{patient.gender || "N/A"}</p>
                </div>
                <div>
                    <p className="font-medium text-muted-foreground">Phone</p>
                    <p>{patient.phone || "N/A"}</p>
                </div>
                <div>
                    <p className="font-medium text-muted-foreground">Address</p>
                    <p>{patient.address || "N/A"}</p>
                </div>
            </div>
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

    

    
