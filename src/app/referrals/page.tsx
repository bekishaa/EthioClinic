
"use client";

import * as React from "react";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { withAuth } from "@/hocs/with-auth";
import { useAuth, useData } from "@/contexts/auth-context";
import type { Patient } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";
import { Send, CalendarPlus, Calendar as CalendarIcon, Printer } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { Calendar } from "@/components/ui/calendar";


function ReferralsPage() {
    return (
        <div className="space-y-8">
            <div className="flex items-center gap-4">
                <Send className="w-8 h-8 text-primary" />
                <h1 className="text-3xl font-bold font-headline">Follow-Up & Referrals</h1>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Patient Follow-up and Referrals</CardTitle>
                    <CardDescription>Schedule follow-up appointments and refer patients to other specialists.</CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    <FollowUpDialog />
                    <ReferralDialog />
                </CardContent>
            </Card>
        </div>
    );
}

function FollowUpDialog() {
  const [appointmentDate, setAppointmentDate] = React.useState<Date>();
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
        description: "Please fill all fields to book a follow-up.",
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
      title: "Follow-up Scheduled",
      description: `Follow-up for ${selectedPatient.name} with ${selectedDoctor.name} has been booked for ${format(finalAppointmentDate, "PPP")} at ${format(finalAppointmentDate, "p")}.`,
    });

    event.currentTarget.reset();
    setAppointmentDate(undefined);
    closeRef.current?.click();
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline"><CalendarPlus className="mr-2" /> Schedule Follow-up</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Schedule Follow-up</DialogTitle>
            <DialogDescription>
              Book a follow-up appointment for an existing patient.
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
             <DialogClose asChild ref={closeRef}>
                <Button type="button" variant="ghost">Cancel</Button>
            </DialogClose>
            <Button type="submit">Schedule</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function ReferralDialog() {
    const { patients } = useData();
    const { currentUser } = useAuth();
    const [selectedPatient, setSelectedPatient] = React.useState<Patient | null>(null);
    const [referralTo, setReferralTo] = React.useState("");
    const [reason, setReason] = React.useState("");

    const handlePrint = () => {
        window.print();
    };

    return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline"><Send className="mr-2" /> Refer to Specialist</Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle>Create Referral Letter</DialogTitle>
          <DialogDescription>
            Generate a referral letter for a patient to another specialist or hospital.
          </DialogDescription>
        </DialogHeader>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-4">
            <div className="md:col-span-1 space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="patient">Patient</Label>
                    <Select onValueChange={(id) => setSelectedPatient(patients.find(p => p.id === id) || null)}>
                        <SelectTrigger>
                            <SelectValue placeholder="Select a patient" />
                        </SelectTrigger>
                        <SelectContent>
                        {patients.map(p => <SelectItem key={p.id} value={p.id}>{p.name} ({p.patientId})</SelectItem>)}
                        </SelectContent>
                    </Select>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="referralTo">Referred To (Hospital/Specialist)</Label>
                    <Input id="referralTo" value={referralTo} onChange={e => setReferralTo(e.target.value)} placeholder="e.g., Black Lion Hospital, Cardiologist"/>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="reason">Reason for Referral / Clinical Findings</Label>
                    <Textarea id="reason" value={reason} onChange={e => setReason(e.target.value)} rows={8} placeholder="Brief summary of clinical findings and reason for referral..."/>
                </div>
            </div>
            <div className="md:col-span-2">
                <div id="referral-letter" className="bg-white text-black p-8 rounded-lg shadow-lg aspect-[8.5/11] flex flex-col">
                    <div className="text-center border-b pb-4 border-gray-300">
                        <h2 className="text-lg font-bold">KILINIIKAA GIDDU-GALEESSA ARAADA</h2>
                        <h2 className="text-lg font-bold">አራዳ መካከለኛ ክሊኒክ</h2>
                        <h2 className="text-xl font-bold">ARADA MEDIUM CLINIC</h2>
                    </div>
                    <div className="text-center my-4">
                        <h3 className="text-lg font-semibold underline">REFERRAL LETTER</h3>
                    </div>
                    <div className="space-y-4 text-sm flex-grow">
                        <p><strong>To:</strong> {referralTo || '____________________________'}</p>
                        <p><strong>Date:</strong> {format(new Date(), 'PPP')}</p>
                        <p><strong>Patient Name:</strong> {selectedPatient?.name || '________________'}</p>
                        <p><strong>Age:</strong> {selectedPatient?.age || '___'} &nbsp;&nbsp;&nbsp; <strong>Sex:</strong> {selectedPatient?.gender || '___'}</p>
                        <p><strong>Card No:</strong> {selectedPatient?.patientId || '__________'}</p>
                        
                        <div className="pt-4">
                            <p className="font-semibold">Dear Sir/Madam,</p>
                            <p className="mt-2">The above patient has been seen at our clinic. We would be grateful if you could kindly evaluate and manage for the following reason:</p>
                            <div className="min-h-[100px] mt-2 p-2 border-t border-b border-dashed border-gray-400">
                                <p>{reason || "Reason for referral not specified."}</p>
                            </div>
                        </div>
                    </div>
                    <div className="mt-16 text-sm">
                        <p>Thank you for your cooperation.</p>
                        <p className="mt-12">Sincerely,</p>
                        <p className="mt-8">_________________________</p>
                        <p><strong>Dr. {currentUser?.name}</strong></p>
                        <p>Arada Medium Clinic</p>
                    </div>
                </div>
            </div>
        </div>

        <DialogFooter className="mt-4">
          <DialogClose asChild>
            <Button type="button" variant="ghost">Close</Button>
          </DialogClose>
          <Button onClick={handlePrint}><Printer className="mr-2 h-4 w-4"/> Print Letter</Button>
        </DialogFooter>
      </DialogContent>
      <style jsx global>{`
        @media print {
            body * {
                visibility: hidden;
            }
            #referral-letter, #referral-letter * {
                visibility: visible;
            }
            #referral-letter {
                position: absolute;
                left: 0;
                top: 0;
                width: 100%;
                height: 100%;
                margin: 0;
                padding: 20px;
                border: none;
                box-shadow: none;
            }
            .print-hidden {
                display: none;
            }
        }
    `}</style>
    </Dialog>
    )
}

export default withAuth(ReferralsPage, ["Super Admin", "Doctor"]);

    
