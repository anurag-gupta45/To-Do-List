import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export type Filter = "all" | "completed" | "pending";

interface FiltersProps {
  value: Filter;
  onChange: (value: Filter) => void;
}

export default function Filters({ value, onChange }: FiltersProps) {
  return (
    <Tabs value={value} onValueChange={(v) => onChange(v as Filter)}>
      <TabsList>
        <TabsTrigger value="all">All</TabsTrigger>
        <TabsTrigger value="pending">Pending</TabsTrigger>
        <TabsTrigger value="completed">Completed</TabsTrigger>
      </TabsList>
    </Tabs>
  );
}
