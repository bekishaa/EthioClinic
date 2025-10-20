
"use client";

import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { withAuth } from "@/hocs/with-auth";
import { FileBarChart, History, FileX2, Truck } from "lucide-react";


function StockReportsPage() {
    return (
        <div className="space-y-8">
            <div className="flex items-center gap-4">
                <FileBarChart className="w-8 h-8 text-primary" />
                <h1 className="text-3xl font-bold font-headline">Stock Reports</h1>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Inventory Reports</CardTitle>
                    <CardDescription>Generate and view inventory-related reports.</CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                    <Button variant="outline"><History className="mr-2" /> Stock In/Out Report</Button>
                    <Button variant="outline"><FileX2 className="mr-2" /> Expiry Stock Report</Button>
                    <Button variant="outline"><Truck className="mr-2" /> Supplier History</Button>
                </CardContent>
            </Card>
        </div>
    );
}

export default withAuth(StockReportsPage, ["Super Admin", "Stock Manager"]);
