import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

export function NotFound({ children }) {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center gap-4 px-5 py-24 text-center">
      <p className="font-display text-6xl leading-none tracking-[-0.02em]">404</p>
      <p className="text-[14px] text-foreground/65">
        {children ?? "Такой страницы нет — возможно, ссылка устарела."}
      </p>
      <div className="flex gap-2">
        <Button variant="outline" onClick={() => window.history.back()}>
          Назад
        </Button>
        <Button asChild>
          <Link to="/">На главную</Link>
        </Button>
      </div>
    </div>
  );
}