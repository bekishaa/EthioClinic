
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
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
  DialogFooter,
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
import { Send, CalendarPlus, Calendar as CalendarIcon, Printer, FileText } from "lucide-react";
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
                    <SickLeaveDialog />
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
      description: `Follow-up for ${selectedPatient.name} with ${selectedDoctor.name} has been booked for ${format(finalAppointmentDate, "MM-dd-yyyy")} at ${format(finalAppointmentDate, "p")}.`,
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
    const [formData, setFormData] = React.useState({
        healthInstitution: "",
        referralDate: format(new Date(), 'yyyy-MM-dd'),
        occupation: "",
        problem: "",
        diagnosis: "",
        actionTaken: "",
        reasonForReferral: ""
    });

    const handlePrint = () => {
        window.print();
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline"><Send className="mr-2" /> Refer to Specialist</Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl h-[90vh] flex flex-col print-hidden">
        <DialogHeader>
          <DialogTitle>Health Referral Form</DialogTitle>
          <DialogDescription>
            Generate a referral form for a patient to another specialist or hospital.
          </DialogDescription>
        </DialogHeader>
        
        <div className="grid md:grid-cols-2 gap-8 flex-1 overflow-hidden">
            {/* Input Form Section */}
            <div className="space-y-4 overflow-y-auto pr-4">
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
                    <Label>Name of Health Institution</Label>
                    <Input name="healthInstitution" value={formData.healthInstitution} onChange={handleInputChange} placeholder="Referred to..."/>
                </div>
                 <div className="space-y-2">
                    <Label>Referral Date</Label>
                    <Input name="referralDate" type="date" value={formData.referralDate} onChange={handleInputChange} />
                </div>
                 <div className="space-y-2">
                    <Label>Occupation</Label>
                    <Input name="occupation" value={formData.occupation} onChange={handleInputChange} />
                </div>
                <div className="space-y-2">
                    <Label>Patient Health Problem Identified in Detail</Label>
                    <Textarea name="problem" value={formData.problem} onChange={handleInputChange} rows={3} />
                </div>
                 <div className="space-y-2">
                    <Label>Enactive Diagnosis</Label>
                    <Textarea name="diagnosis" value={formData.diagnosis} onChange={handleInputChange} rows={2} />
                </div>
                 <div className="space-y-2">
                    <Label>Action Taken</Label>
                    <Textarea name="actionTaken" value={formData.actionTaken} onChange={handleInputChange} rows={2} />
                </div>
                 <div className="space-y-2">
                    <Label>Reasons For Referral</Label>
                    <Textarea name="reasonForReferral" value={formData.reasonForReferral} onChange={handleInputChange} rows={3} />
                </div>
            </div>

            {/* Preview Section */}
            <div className="hidden md:flex flex-col bg-gray-100 dark:bg-gray-900 rounded-md overflow-hidden">
                <div className="flex-1 overflow-y-auto p-4">
                    <div className="bg-white text-black shadow-lg w-full p-6">
                        <ReferralFormPreview patient={selectedPatient} doctor={currentUser} formData={formData}/>
                    </div>
                </div>
            </div>
        </div>

        <DialogFooter className="mt-4">
            <DialogClose asChild>
                <Button type="button" variant="ghost">Close</Button>
            </DialogClose>
            <Button onClick={handlePrint}><Printer className="mr-2 h-4 w-4"/> Print Form</Button>
        </DialogFooter>
         {/* Printable component, hidden from view */}
         <div className="hidden print:block">
            <div id="referral-letter">
                 <ReferralFormPreview patient={selectedPatient} doctor={currentUser} formData={formData}/>
            </div>
        </div>
      </DialogContent>
      <style jsx global>{`
        @media print {
            body * {
                visibility: hidden;
            }
            #referral-letter, #referral-letter *, #sick-leave-cert, #sick-leave-cert * {
                visibility: visible;
            }
            #referral-letter, #sick-leave-cert {
                position: absolute;
                left: 0;
                top: 0;
                width: 100%;
                height: 100%;
                margin: 0;
                padding: 20px;
                background: white;
            }
            .print-hidden {
                display: none;
            }
        }
        @page {
            size: A4;
            margin: 20mm;
        }
    `}</style>
    </Dialog>
    )
}

const FormFieldLine = ({ label, value, amharicLabel, className }: { label: string, value?: string | number | null, amharicLabel?: string, className?: string }) => (
     <div className={cn("flex items-end mt-2 min-w-0", className)}>
        <div className="flex flex-col shrink-0 pr-2">
            {amharicLabel && <span className="font-medium text-xs">{amharicLabel}</span>}
            <span className="font-medium">{label}:</span>
        </div>
        <div className="flex-1 border-b border-dotted border-gray-400 px-2 break-words min-h-[1.25rem]">{value || ""}</div>
    </div>
);

const FormTextArea = ({ label, value, amharicLabel, rows = 2 }: { label: string, value?: string, amharicLabel?: string, rows?: number }) => (
    <div className="mt-4">
        <p className="font-medium flex flex-col">
            <span className="text-xs">{amharicLabel}</span>
            <span>{label}</span>
        </p>
        <div style={{minHeight: `${rows * 1.5}rem`}} className="w-full mt-1 p-1 border-b border-dotted border-gray-400 whitespace-pre-wrap break-words">{value || ""}</div>
    </div>
);


const ReferralFormPreview = ({ patient, doctor, formData }: { patient: Patient | null, doctor: any, formData: any }) => {
    return (
        <div className="bg-white text-black p-6 w-full h-full text-xs flex flex-col">
            <div className="text-center border-b pb-2 border-gray-400">
                <h2 className="text-sm font-bold">አራዳ መካከለኛ ክሊኒክ</h2>
                <h2 className="text-sm font-bold">ARADA MEDIUM CLINIC</h2>
                <p className="text-xs">+251911747608/+251983639998 (Shashemene)</p>
                <h3 className="text-base font-bold underline mt-2">የህሙማን ማስተላለፊያ ቅፅ</h3>
                <h3 className="text-base font-bold underline">Health Referral FORM</h3>
            </div>
            
            <div className="flex flex-wrap w-full">
                <div className="w-full">
                    <FormFieldLine label="Name of Health Institution" amharicLabel="የጤና ድርጅቱ ሙሉ ሥም" value={formData.healthInstitution}/>
                </div>
            </div>
            <div className="mt-2 flex flex-wrap items-baseline">
                <div className="w-full md:w-1/2 pr-2">
                    <FormFieldLine label="Name of Patient" amharicLabel="የታካሚው ሙሉ ሥም" value={patient?.name}/>
                </div>
                <div className="w-full md:w-1/2">
                    <FormFieldLine label="Referral Date" amharicLabel="የተላከበት ቀን" value={formData.referralDate ? format(new Date(formData.referralDate), "MM-dd-yyyy") : ""} />
                </div>
            </div>
            <div className="mt-2 flex flex-wrap items-baseline">
                <div className="w-1/3 pr-2"><FormFieldLine label="Age" amharicLabel="ዕድሜ" value={patient?.age} /></div>
                <div className="w-1/3 pr-2"><FormFieldLine label="Sex" amharicLabel="ፆታ" value={patient?.gender} /></div>
                <div className="w-1/3"><FormFieldLine label="Occupation" amharicLabel="የሥራ ዓይነት" value={formData.occupation} /></div>
            </div>

            <FormTextArea label="Patient Health Problem Identified in Detail" amharicLabel="ታካሚው የተገኘበት የህመም ሁኔታ በዝርዝር" value={formData.problem} rows={4}/>
            <FormTextArea label="Enactive Diagnosis" amharicLabel="የተገኘው የበሽታ ዓይነት" value={formData.diagnosis} />
            <FormTextArea label="Action Taken" amharicLabel="የተወሰደው እርምጃ" value={formData.actionTaken} />
            <FormTextArea label="Reasons For Referral" amharicLabel="타카ሚው የተላከበት ምክንያት" value={formData.reasonForReferral} rows={3}/>

            <div className="flex-grow"></div>

            <div className="pt-8">
                 <div className="flex flex-wrap items-baseline">
                    <div className="w-full md:w-1/2 pr-2"><FormFieldLine label="Referred by" amharicLabel="የላኪው ሥም" value={doctor?.name}/></div>
                    <div className="w-full md:w-1/4 pr-2"><FormFieldLine label="Signature" amharicLabel="ፊርማ"/></div>
                    <div className="w-full md:w-1/4"><FormFieldLine label="Date" amharicLabel="ቀን" value={format(new Date(), "MM-dd-yyyy")}/></div>
                </div>
                
                <div className="mt-8 border-t-2 border-dashed border-gray-500 pt-4">
                     <h3 className="text-center font-bold underline">መልስ መስጫ</h3>
                     <p className="text-xs mt-2">
                        <span className="font-medium">ታካሚው ተፈላጊውን ህክምና ከተደረገለት በኋላ ከዚህ በታች ባለው ቦታ በመጠቀም ታካሚውን ለላከው የጤና ድርጅት መልс ይፃፍ</span><br/>
                        Name of H.I to please detaches and give feedback to the referring Health Institution.
                     </p>
                     <div className="h-24 border-b border-dotted border-gray-400"></div>

                     <div className="mt-8 flex gap-x-8">
                        <FormFieldLine label="Signature" amharicLabel="ፊрማ"/>
                        <FormFieldLine label="Stamp" amharicLabel="마ህተም"/>
                     </div>
                </div>
            </div>
        </div>
    );
};


function SickLeaveDialog() {
    const { patients } = useData();
    const { currentUser } = useAuth();
    const [selectedPatient, setSelectedPatient] = React.useState<Patient | null>(null);
    const [formData, setFormData] = React.useState({
        examinationDate: format(new Date(), 'yyyy-MM-dd'),
        diagnosis: "",
        recommendation: "",
        rest: "",
    });

    const handlePrint = () => {
        window.print();
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline"><FileText className="mr-2" /> Medical Certificate</Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl h-[90vh] flex flex-col print-hidden">
        <DialogHeader>
          <DialogTitle>Medical Certificate (Sick Leave)</DialogTitle>
          <DialogDescription>
            Generate a sick leave certificate for a patient.
          </DialogDescription>
        </DialogHeader>
        
        <div className="grid flex-1 md:grid-cols-2 gap-8 overflow-hidden">
            {/* Input Form Section */}
            <div className="space-y-4 overflow-y-auto pr-4">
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
                    <Label>Date of Examination</Label>
                    <Input name="examinationDate" type="date" value={formData.examinationDate} onChange={handleInputChange} />
                </div>
                <div className="space-y-2">
                    <Label>Diagnosis</Label>
                    <Textarea name="diagnosis" value={formData.diagnosis} onChange={handleInputChange} rows={3} />
                </div>
                 <div className="space-y-2">
                    <Label>Recommendation(s)</Label>
                    <Textarea name="recommendation" value={formData.recommendation} onChange={handleInputChange} rows={4} />
                </div>
                 <div className="space-y-2">
                    <Label>Rest</Label>
                    <Textarea name="rest" value={formData.rest} onChange={handleInputChange} rows={2} placeholder="e.g., for 3 days"/>
                </div>
            </div>

            {/* Preview Section */}
            <div className="hidden md:flex flex-col bg-gray-100 dark:bg-gray-900 rounded-md overflow-hidden">
                 <div className="flex-1 overflow-y-auto p-4">
                    <div className="bg-white text-black shadow-lg w-full p-6">
                        <SickLeaveFormPreview patient={selectedPatient} doctor={currentUser} formData={formData}/>
                    </div>
                </div>
            </div>
        </div>

        <DialogFooter className="mt-4">
            <DialogClose asChild>
                <Button type="button" variant="ghost">Close</Button>
            </DialogClose>
            <Button onClick={handlePrint}><Printer className="mr-2 h-4 w-4"/> Print Certificate</Button>
        </DialogFooter>

         {/* Printable component, hidden from view */}
        <div className="hidden print:block">
            <div id="sick-leave-cert">
                 <SickLeaveFormPreview patient={selectedPatient} doctor={currentUser} formData={formData}/>
            </div>
        </div>
      </DialogContent>
      <style jsx global>{`
        @media print {
            body * {
                visibility: hidden;
            }
            #referral-letter, #referral-letter *, #sick-leave-cert, #sick-leave-cert * {
                visibility: visible;
            }
            #referral-letter, #sick-leave-cert {
                position: absolute;
                left: 0;
                top: 0;
                width: 100%;
                height: auto;
                margin: 0;
                padding: 20px;
                background: white;
            }
            .print-hidden {
                display: none;
            }
        }
        @page {
            size: A4;
            margin: 20mm;
        }
        @page sick-leave {
            size: A5 landscape;
            margin: 10mm;
        }
        #sick-leave-cert {
            page: sick-leave;
        }
    `}</style>
    </Dialog>
    )
}

const SickLeaveFormPreview = ({ patient, doctor, formData }: { patient: Patient | null, doctor: any, formData: any }) => {
    return (
        <div id="sick-leave-cert" className="bg-white text-black p-6 w-full h-full text-xs flex flex-col border-2 border-black">
            <div className="text-center">
                <h2 className="text-sm font-bold">KILINIIKAA GIDDU-GALEESSA ARAADA</h2>
                <h2 className="text-sm font-bold">አራዳ መካከለኛ ክሊኒክ</h2>
                <h2 className="text-sm font-bold">ARADA MEDIUM CLINIC</h2>
                <p className="text-xs">+251911747608(Shashemene)</p>
                <h3 className="text-base font-bold underline mt-4">MEDICAL CERTIFICATE (Sick Leave)</h3>
            </div>
            
            <div className="mt-2 flex flex-wrap justify-end">
                <div className="flex items-baseline">
                   <span className="font-medium shrink-0 pr-2 text-sm">Date of examination</span>
                   <div className="border-b border-dotted border-gray-400 min-h-[1.25rem] min-w-[100px] break-words">{formData.examinationDate ? format(new Date(formData.examinationDate), "MM-dd-yyyy") : ""}</div>
                </div>
            </div>

            <div className="mt-4 grid grid-cols-6 gap-x-4">
                <div className="col-span-3 flex items-baseline"><span className="font-medium pr-2">Name</span><div className="flex-1 border-b border-dotted border-gray-400 min-h-[1.25rem] break-words">{patient?.name || ""}</div></div>
                <div className="col-span-1 flex items-baseline"><span className="font-medium pr-2">Age</span><div className="flex-1 border-b border-dotted border-gray-400 min-h-[1.25rem] break-words">{patient?.age || ""}</div></div>
                <div className="col-span-2 flex items-baseline"><span className="font-medium pr-2">Sex</span><div className="flex-1 border-b border-dotted border-gray-400 min-h-[1.25rem] break-words">{patient?.gender || ""}</div></div>
            </div>

            <div className="mt-1">
                 <div className="flex items-baseline"><span className="font-medium pr-2">Diagnosis</span><div className="flex-1 border-b border-dotted border-gray-400 min-h-[1.25rem] break-words">{formData.diagnosis || ""}</div></div>
                 <div className="min-h-[1.25rem] border-b border-dotted border-gray-400"></div>
            </div>
            <div className="mt-1">
                 <div className="flex items-baseline"><span className="font-medium pr-2">Recommendation(s)</span><div className="flex-1 border-b border-dotted border-gray-400 min-h-[1.25rem] break-words">{formData.recommendation || ""}</div></div>
                 <div className="min-h-[1.25rem] border-b border-dotted border-gray-400"></div>
                 <div className="min-h-[1.25rem] border-b border-dotted border-gray-400"></div>
            </div>
             <div className="mt-1">
                <div className="flex items-baseline"><span className="font-medium pr-2">Rest</span><div className="flex-1 border-b border-dotted border-gray-400 min-h-[1.25rem] break-words">{formData.rest || ""}</div></div>
                 <div className="min-h-[1.25rem] border-b border-dotted border-gray-400"></div>
            </div>
            
            <div className="flex-grow"></div>

            <div className="pt-8 grid grid-cols-3 gap-x-8 items-end">
                <div className="flex items-baseline"><span className="font-medium pr-2">Dr</span><div className="flex-1 border-b border-dotted border-gray-400 min-h-[1.25rem] break-words">{doctor?.name || ""}</div></div>
                <div className="flex items-baseline"><span className="font-medium pr-2">Sign</span><div className="flex-1 border-b border-dotted border-gray-400 min-h-[1.25rem] break-words"></div></div>
                <div className="flex items-baseline"><span className="font-medium pr-2">Date</span><div className="flex-1 border-b border-dotted border-gray-400 min-h-[1.25rem] break-words">{format(new Date(), "MM-dd-yyyy")}</div></div>
            </div>
        </div>
    );
};



export default withAuth(ReferralsPage, ["Super Admin", "Doctor"]);

    
