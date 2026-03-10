import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-primary mb-4">404</h1>
        <h2 className="text-xl font-semibold text-foreground mb-2">
          Страница не найдена
        </h2>
        <p className="text-muted mb-8 max-w-md mx-auto">
          Запрашиваемая страница не существует или была перемещена
        </p>
        <Link href="/">
          <Button>На главную</Button>
        </Link>
        <div className="mt-8 flex justify-center gap-6">
          <Link href="/uslugi" className="text-primary hover:underline text-sm">
            Услуги
          </Link>
          <Link href="/vrachi" className="text-primary hover:underline text-sm">
            Врачи
          </Link>
          <Link href="/kontakty" className="text-primary hover:underline text-sm">
            Контакты
          </Link>
        </div>
      </div>
    </div>
  );
}
