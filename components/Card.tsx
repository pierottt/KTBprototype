import { ReactNode } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface FeatureCardProps {
  title: string;
  description: string;
  action?: ReactNode;
  children?: ReactNode;
}

export function FeatureCard({ title, description, action, children }: FeatureCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-col gap-3">
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
        {action}
      </CardHeader>
      {children && <CardContent>{children}</CardContent>}
    </Card>
  );
}
