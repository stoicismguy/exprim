import { Card } from "@/components/ui/card";
import { CardHeader } from "@/components/ui/card-header";
import { CardTitle } from "@/components/ui/card-title";
export function Panel({ title, card, children }) {
  if (!card)
    return (
      <section className="min-w-0">
        <h2 className="mb-4 font-semibold text-lg tracking-tight">{title}</h2>
        {children}
      </section>
    );
  return (
    <Card className="min-w-0 gap-0 overflow-hidden py-0 shadow-none">
      <CardHeader className="px-5 py-4">
        <CardTitle className="text-lg">{title}</CardTitle>
      </CardHeader>
      {children}
    </Card>
  );
}
