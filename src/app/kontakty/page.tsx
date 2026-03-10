import { MapSection } from "@/components/sections/MapSection";

export const metadata = {
  title: "Контакты",
  description: "Адрес, телефон, режим работы стоматологической клиники",
};

export default function ContactsPage() {
  return (
    <div className="py-12 md:py-16">
      <MapSection />
    </div>
  );
}
