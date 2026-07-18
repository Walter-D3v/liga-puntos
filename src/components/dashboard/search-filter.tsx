"use client";

import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { SeccionFilter } from "@/types/alumno";

interface SearchFilterProps {
  search: string;
  onSearchChange: (value: string) => void;
  section: SeccionFilter;
  onSectionChange: (value: SeccionFilter) => void;
}

export function SearchFilter({
  search,
  onSearchChange,
  section,
  onSectionChange,
}: SearchFilterProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative w-full sm:max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Buscar estudiante..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-10"
          aria-label="Buscar estudiante"
        />
      </div>

      <Tabs
        value={section}
        onValueChange={(value) => onSectionChange(value as SeccionFilter)}
      >
        <TabsList>
          <TabsTrigger value="all">Todos</TabsTrigger>
          <TabsTrigger value="A">Sección A</TabsTrigger>
          <TabsTrigger value="B">Sección B</TabsTrigger>
        </TabsList>
      </Tabs>
    </div>
  );
}
