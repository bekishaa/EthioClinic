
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
import {
  ShoppingCart,
  PlusCircle,
  Truck,
  CheckCircle,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { withAuth } from "@/hocs/with-auth";
import type { PurchaseOrder } from "@/lib/types";
import { purchaseOrders as initialPurchaseOrders } from "@/lib/data";

function PurchaseOrdersPage() {
  const [purchaseOrders, setPurchaseOrders] = React.useState<PurchaseOrder[]>(initialPurchaseOrders);

  const getStatusVariant = (status: PurchaseOrder["status"]) => {
    switch (status) {
      case "Pending": return "outline";
      case "Shipped": return "secondary";
      case "Completed": return "default";
      case "Cancelled": return "destructive";
      default: return "outline";
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <ShoppingCart className="w-8 h-8 text-primary" />
          <h1 className="text-3xl font-bold font-headline">Purchase Orders</h1>
        </div>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" /> Create New PO
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Manage Purchase Orders</CardTitle>
          <CardDescription>
            Create, track, and receive purchase orders from suppliers.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>PO Number</TableHead>
                <TableHead>Supplier</TableHead>
                <TableHead>Order Date</TableHead>
                <TableHead>Expected Delivery</TableHead>
                <TableHead>Total</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {purchaseOrders.map((po) => (
                <TableRow key={po.id}>
                  <TableCell className="font-medium">{po.id}</TableCell>
                  <TableCell>{po.supplier}</TableCell>
                  <TableCell>{format(po.orderDate, "PPP")}</TableCell>
                  <TableCell>{format(po.expectedDelivery, "PPP")}</TableCell>
                   <TableCell>${po.total.toFixed(2)}</TableCell>
                  <TableCell>
                     <Badge variant={getStatusVariant(po.status)}>{po.status}</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    {po.status === "Shipped" && (
                        <Button variant="outline" size="sm">
                            <Truck className="mr-2 h-4 w-4" /> Receive Shipment
                        </Button>
                    )}
                     {po.status === "Completed" && (
                        <div className="flex justify-end items-center gap-2 text-green-600">
                           <CheckCircle className="h-4 w-4" /> Received
                        </div>
                    )}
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

export default withAuth(PurchaseOrdersPage, ["Super Admin", "Stock Manager"]);
