export const metadata = {
  title: "Политика конфиденциальности",
  description: "Политика обработки персональных данных",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="py-12 md:py-16">
      <div className="container mx-auto px-4 max-w-3xl">
        <h1 className="text-3xl font-bold text-foreground mb-8">
          Политика конфиденциальности
        </h1>
        <div className="prose prose-lg text-muted space-y-6">
          <p>
            Настоящая политика обработки персональных данных составлена в
            соответствии с требованиями Федерального закона от 27.07.2006
            №152-ФЗ «О персональных данных».
          </p>
          <h2 className="text-xl font-semibold text-foreground">
            1. Общие положения
          </h2>
          <p>
            Оператор ставит своей важнейшей целью и условием осуществления своей
            деятельности соблюдение прав и свобод человека и гражданина при
            обработке его персональных данных.
          </p>
          <h2 className="text-xl font-semibold text-foreground">
            2. Персональные данные
          </h2>
          <p>
            Обрабатываются следующие персональные данные: имя, номер телефона,
            адрес электронной почты, информация, указанная в формах заявок на
            сайте.
          </p>
          <h2 className="text-xl font-semibold text-foreground">
            3. Цели обработки
          </h2>
          <p>
            Персональные данные используются для связи с пользователем,
            записи на приём, обработки заявок.
          </p>
          <p className="text-sm">
            Имеются противопоказания. Необходима консультация специалиста.
          </p>
        </div>
      </div>
    </div>
  );
}
