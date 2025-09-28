"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Trophy } from "lucide-react";

export default function Home() {
  const [meritCount, setMeritCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchMeritCount();
  }, []);

  const fetchMeritCount = async () => {
    try {
      const response = await fetch("/api/merit");
      if (response.ok) {
        const data = await response.json();
        setMeritCount(data.count);
      } else {
        setError("Failed to fetch merit count");
      }
    } catch (err) {
      setError("Failed to fetch merit count");
    }
  };

  const handleIncrement = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch("/api/merit/increment", {
        method: "POST",
      });
      
      if (response.ok) {
        const data = await response.json();
        setMeritCount(data.count);
      } else {
        setError("Failed to add merit");
      }
    } catch (err) {
      setError("Failed to add merit");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-8 p-4 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="relative w-24 h-24 md:w-32 md:h-32">
        <img
          src="/logo.svg"
          alt="Z.ai Logo"
          className="w-full h-full object-contain"
        />
      </div>
      
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="text-center">
          <CardTitle className="flex items-center justify-center gap-2 text-2xl">
            <Trophy className="h-6 w-6 text-yellow-500" />
            Shared Merit Box
          </CardTitle>
          <CardDescription>
            Click +1 to add merit to our shared pool
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center">
            <div className="text-sm text-muted-foreground mb-2">Current Merit Count</div>
            <Badge variant="secondary" className="text-3xl font-bold p-4">
              {meritCount}
            </Badge>
          </div>
          
          <Button 
            onClick={handleIncrement}
            disabled={loading}
            className="w-full h-12 text-lg font-semibold"
            size="lg"
          >
            {loading ? (
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current"></div>
            ) : (
              <>
                <Plus className="h-5 w-5 mr-2" />
                Add +1 Merit
              </>
            )}
          </Button>
          
          {error && (
            <div className="text-sm text-red-600 text-center">
              {error}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}