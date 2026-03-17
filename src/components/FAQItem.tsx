import { AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";

interface FAQItemProps {
  value: string;
  question: string;
  answer: string;
}

export function FAQItem({ value, question, answer }: FAQItemProps) {
  return (
    <AccordionItem value={value}>
      <AccordionTrigger className="text-left font-medium text-sm md:text-base">
        {question}
      </AccordionTrigger>
      <AccordionContent className="text-muted-foreground text-sm leading-relaxed">
        {answer}
      </AccordionContent>
    </AccordionItem>
  );
}
