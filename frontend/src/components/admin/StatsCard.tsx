import { Card, CardContent, CardTitle } from "@/components/ui/card";

interface StatsCardProps {
  title: string;
  value: string;
  change: string;
  changeColor: string;
}

const StatsCard = ({ title, value, change, changeColor }: StatsCardProps) => {
  return (
    <Card>
      <CardContent className="p-4">
        <CardTitle className="text-sm font-medium text-muted-foreground mb-1">
          {title}
        </CardTitle>
        <div className="text-2xl font-bold mb-1">{value}</div>
        <div className={`text-xs ${changeColor}`}>{change}</div>
      </CardContent>
    </Card>
  );
};

export default StatsCard;
