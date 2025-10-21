
"use client";

import React, { useState } from 'react';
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
import { Input } from "@/components/ui/input";
import { Tag, FilePenLine, Check, X } from "lucide-react";
import { withAuth } from "@/hocs/with-auth";
import { useData } from "@/contexts/auth-context";
import { useToast } from "@/hooks/use-toast";
import type { LabTestItem } from '@/lib/lab-test-data';

function LabPricingPage() {
  const { labTestCategories, updateLabTestPrice } = useData();
  const [editingPrice, setEditingPrice] = useState<{ testName: string; price: number } | null>(null);
  const { toast } = useToast();

  const allTests = labTestCategories.flatMap(category => 
    category.tests.map(test => ({ ...test, category: category.title }))
  );

  const handleEditClick = (test: LabTestItem) => {
    setEditingPrice({ testName: test.name, price: test.price });
  };

  const handleCancelClick = () => {
    setEditingPrice(null);
  };

  const handleSaveClick = () => {
    if (editingPrice) {
      updateLabTestPrice(editingPrice.testName, editingPrice.price);
      toast({
        title: "Price Updated",
        description: `The price for ${editingPrice.testName} has been updated.`,
      });
      setEditingPrice(null);
    }
  };

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (editingPrice) {
      const newPrice = parseFloat(e.target.value);
      setEditingPrice({ ...editingPrice, price: isNaN(newPrice) ? 0 : newPrice });
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <Tag className="w-8 h-8 text-primary" />
        <h1 className="text-3xl font-bold font-headline">Manage Lab Pricing</h1>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Lab Test Price List</CardTitle>
          <CardDescription>
            View and edit the prices for all lab tests offered by the clinic.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Test Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead className="w-[250px]">Price ($)</TableHead>
                <TableHead className="w-[150px] text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {allTests.map((test) => (
                <TableRow key={test.name}>
                  <TableCell className="font-medium">{test.name}</TableCell>
                  <TableCell>{test.category}</TableCell>
                  <TableCell>
                    {editingPrice?.testName === test.name ? (
                      <Input 
                        type="number"
                        value={editingPrice.price}
                        onChange={handlePriceChange}
                        className="w-24"
                      />
                    ) : (
                      <span>${test.price.toFixed(2)}</span>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    {editingPrice?.testName === test.name ? (
                      <div className="flex gap-2 justify-end">
                        <Button variant="ghost" size="icon" onClick={handleSaveClick}>
                          <Check className="w-4 h-4 text-green-600" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={handleCancelClick}>
                          <X className="w-4 h-4 text-destructive" />
                        </Button>
                      </div>
                    ) : (
                      <Button variant="outline" size="sm" onClick={() => handleEditClick(test)}>
                        <FilePenLine className="mr-2 h-4 w-4" /> Edit
                      </Button>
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

export default withAuth(LabPricingPage, ["Super Admin"]);
