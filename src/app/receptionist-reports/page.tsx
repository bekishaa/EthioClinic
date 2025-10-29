
"use client";

import * as React from "react";
import { format } from "date-fns";
import type { DateRange } from "react-day-picker";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { withAuth } from "@/hocs/with-auth";
import { FileBarChart, Banknote, Users, Download, Calendar as CalendarIcon } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { Calendar } from "@/components/ui/calendar";
import { useData } from "@/contexts/auth-context";
import type { Appointment, LabOrder } from "@/lib/types";

type Transaction = {
    id: string;
    date: Date;
    patient: string;
    description: string;
    amount: number;
    type: 'Appointment' | 'Lab Order' | 'Registration';
};

function ReceptionistReportsPage() {
    const { appointments, labOrders, patients } = useData();
    const [date, setDate] = React.useState<DateRange | undefined>({
        from: new Date(new Date().setDate(new Date().getDate() - 7)),
        to: new Date(),
    });

    const allTransactions: Transaction[] = React.useMemo(() => {
        const appointmentTransactions = appointments
            .filter(a => a.status === 'Completed')
            .map(a => ({
                id: `app-${a.id}`,
                date: new Date(a.time),
                patient: a.patient.name,
                description: `Consultation with ${a.doctor.name}`,
                amount: a.type === 'Walk-in' ? 15 : 100, // Assuming walk-in is registration fee
                type: a.type === 'Walk-in' ? 'Registration' : 'Appointment'
            }));

        const labTransactions = labOrders
            .filter(o => o.paymentStatus === 'Paid')
            .map(o => ({
                id: `lab-${o.id}`,
                date: new Date(o.orderDate),
                patient: o.patient.name,
                description: `Lab Order: ${o.tests.map(t => t.name).join(', ')}`,
                amount: o.totalPrice,
                type: 'Lab Order'
            }));
        
        return [...appointmentTransactions, ...labTransactions].sort((a,b) => b.date.getTime() - a.date.getTime());

    }, [appointments, labOrders]);

    const filteredTransactions = React.useMemo(() => {
        if (!date?.from) return allTransactions;
        const fromDate = date.from;
        const toDate = date.to || fromDate; // If no 'to' date, use 'from' date for single day selection

        return allTransactions.filter(trx => {
            const trxDate = new Date(trx.date);
            return trxDate >= fromDate && trxDate <= new Date(toDate.setHours(23, 59, 59, 999)); // include whole 'to' day
        });
    }, [allTransactions, date]);
    
    const totalRevenue = filteredTransactions.reduce((sum, trx) => sum + trx.amount, 0);
    const newRegistrations = filteredTransactions.filter(t => t.type === 'Registration').length;
    const servicesBilled = filteredTransactions.length;

    const downloadCSV = () => {
        const headers = ["ID", "Date", "Patient", "Description", "Amount", "Type"];
        const rows = filteredTransactions.map(trx => 
            [
                trx.id,
                format(trx.date, 'yyyy-MM-dd HH:mm'),
                `"${trx.patient.replace(/"/g, '""')}"`,
                `"${trx.description.replace(/"/g, '""')}"`,
                trx.amount.toFixed(2),
                trx.type
            ].join(',')
        );

        const csvContent = "data:text/csv;charset=utf-8," + [headers.join(','), ...rows].join("\n");
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", `report_${format(new Date(), 'yyyy-MM-dd')}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                    <FileBarChart className="w-8 h-8 text-primary" />
                    <h1 className="text-3xl font-bold font-headline">Daily Reports</h1>
                </div>
                <div className="flex items-center gap-2">
                    <Popover>
                        <PopoverTrigger asChild>
                            <Button
                                id="date"
                                variant={"outline"}
                                className={cn(
                                    "w-full sm:w-[300px] justify-start text-left font-normal",
                                    !date && "text-muted-foreground"
                                )}
                            >
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {date?.from ? (
                                    date.to ? (
                                        <>
                                            {format(date.from, "MM-dd-yyyy")} -{" "}
                                            {format(date.to, "MM-dd-yyyy")}
                                        </>
                                    ) : (
                                        format(date.from, "MM-dd-yyyy")
                                    )
                                ) : (
                                    <span>Pick a date</span>
                                )}
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="end">
                            <Calendar
                                initialFocus
                                mode="range"
                                defaultMonth={date?.from}
                                selected={date}
                                onSelect={setDate}
                                numberOfMonths={2}
                            />
                        </PopoverContent>
                    </Popover>
                    <Button onClick={downloadCSV}><Download className="mr-2 h-4 w-4" /> Download Report (CSV)</Button>
                </div>
            </div>
            
            <div className="grid gap-4 md:grid-cols-3">
                 <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                        <Banknote className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">ETB {totalRevenue.toFixed(2)}</div>
                        <p className="text-xs text-muted-foreground">For the selected period</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">New Registrations</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">+{newRegistrations}</div>
                        <p className="text-xs text-muted-foreground">Patients registered in period</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Services Billed</CardTitle>
                        <FileBarChart className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{servicesBilled}</div>
                         <p className="text-xs text-muted-foreground">Individual transactions</p>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Transaction Details</CardTitle>
                    <CardDescription>A detailed log of all financial activities for the selected date range.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Date</TableHead>
                                <TableHead>Patient</TableHead>
                                <TableHead>Description</TableHead>
                                <TableHead className="text-right">Amount (ETB)</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredTransactions.map((trx) => (
                                <TableRow key={trx.id}>
                                    <TableCell>{format(trx.date, "MM-dd-yyyy")}</TableCell>
                                    <TableCell className="font-medium">{trx.patient}</TableCell>
                                    <TableCell>{trx.description}</TableCell>
                                    <TableCell className="text-right">{trx.amount.toFixed(2)}</TableCell>
                                </TableRow>
                            ))}
                             {filteredTransactions.length === 0 && (
                                <TableRow>
                                    <TableCell colSpan={4} className="text-center text-muted-foreground py-8">No transactions for this period.</TableCell>
                                </TableRow>
                             )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}

export default withAuth(ReceptionistReportsPage, ["Super Admin", "Receptionist + Cashier"]);

    

    