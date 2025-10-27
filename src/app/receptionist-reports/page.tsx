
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

// Mock data, in a real app this would come from your context or an API call
const mockTransactions = [
    { id: 'trx1', date: new Date(), patient: 'Abebe Kebede', description: 'Registration Fee', amount: 15.00 },
    { id: 'trx2', date: new Date(), patient: 'Chaltu Girma', description: 'Lab Order: Lipid Profile', amount: 250.00 },
    { id: 'trx3', date: new Date(new Date().setDate(new Date().getDate() - 1)), patient: 'Bruk Lemma', description: 'Consultation Fee', amount: 100.00 },
    { id: 'trx4', date: new Date(new Date().setDate(new Date().getDate() - 2)), patient: 'Dawit Hailu', description: 'Registration Fee', amount: 15.00 },
];

function ReceptionistReportsPage() {
    const [date, setDate] = React.useState<DateRange | undefined>({
        from: new Date(new Date().setDate(new Date().getDate() - 7)),
        to: new Date(),
    });

    const [transactions, setTransactions] = React.useState(mockTransactions);
    
    // In a real app, you'd filter transactions based on the selected date range here
    const totalRevenue = transactions.reduce((sum, trx) => sum + trx.amount, 0);
    const newRegistrations = transactions.filter(t => t.description.includes('Registration')).length;
    const servicesBilled = transactions.length;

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
                                            {format(date.from, "LLL dd, y")} -{" "}
                                            {format(date.to, "LLL dd, y")}
                                        </>
                                    ) : (
                                        format(date.from, "LLL dd, y")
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
                    <Button><Download className="mr-2 h-4 w-4" /> Download Report (CSV)</Button>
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
                            {transactions.map((trx) => (
                                <TableRow key={trx.id}>
                                    <TableCell>{format(trx.date, "PPP")}</TableCell>
                                    <TableCell className="font-medium">{trx.patient}</TableCell>
                                    <TableCell>{trx.description}</TableCell>
                                    <TableCell className="text-right">{trx.amount.toFixed(2)}</TableCell>
                                </TableRow>
                            ))}
                             {transactions.length === 0 && (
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
