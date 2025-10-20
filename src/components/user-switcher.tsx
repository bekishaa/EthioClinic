"use client";

import * as React from "react";
import { UserCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/auth-context";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

export function UserSwitcher() {
  const { currentUser, login, users } = useAuth();

  if (!currentUser) return null;

  return (
    <Card className="mt-4">
        <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
                <UserCircle />
                Switch User
            </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
            <p className="text-sm text-muted-foreground">Currently logged in as: <span className="font-bold text-foreground">{currentUser.name} ({currentUser.role})</span></p>
            <div className="flex flex-wrap gap-2">
                {users.map((user) => (
                    <Button
                        key={user.id}
                        variant={currentUser.id === user.id ? "default" : "outline"}
                        size="sm"
                        onClick={() => login(user.id)}
                        disabled={currentUser.id === user.id}
                    >
                    {user.name}
                    </Button>
                ))}
            </div>
        </CardContent>
    </Card>
  );
}
