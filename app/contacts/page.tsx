import { companyDetails, contacts, delivery_and_payment } from "@/data/content";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Контакты — заказать снаряды и оборудование для ниндзя-залов",
  description:
    "Свяжитесь с NINJA MARKET для заказа снарядов для ниндзя-спорта и OCR, расчёта стоимости оборудования ниндзя-зала или консультации по доставке по России.",
  alternates: {
    canonical: "/contacts",
  },
};

const Contacts = () => {
  return (
    <section className="section">
      <div className="container">
       
            <div className="mb-xl flex flex-col items-center  lg:items-start gap-md lg:gap-lg text-center lg:text-start">
                <h1 className="h1 uppercase">Контакты</h1>
                <p className="">Ответим на вопросы по снарядам, посчитаем комплект под ваш зал и подскажем, что подойдёт под задачу и бюджет.</p>
            </div>


            <div className="mb-xl grid grid-cols-1 lg:grid-cols-3 gap-md">
                {
                  contacts.map((item) => {
                    return <Link key={item.label} href={item.href} className="p-xl flex flex-col items-center lg:items-start gap-md  rounded-md text-center lg:text-start bg-accent hover:bg-muted-accent duration-300">
                      <span>{item.label}</span>
                      <h4 className="h5 uppercase">{item.value}</h4>
                      <p>{item.description}</p>
                    </Link>
                  })
                }
            </div>


            <div className="mb-xl">
              <h2 className="mb-xl h2 text-center lg:text-start uppercase">Доставка и оплата</h2>

              <div className="mb-xl grid grid-cols-1 lg:grid-cols-3 gap-md">
                {
                  delivery_and_payment.map((item) => {
                    return <div key={item.title} className="p-xl flex flex-col items-center lg:items-start gap-md bg-accent rounded-md text-center lg:text-start">
                      <h4 className="h4 uppercase">{item.title}</h4>
                      <p>{item.description}</p>
                    </div>
                  })
                }
              </div>
              <p>Адрес самовывоза: г Санкт-Петербург, ул Салова, д 37А</p>
            </div>

            <div className="flex flex-col items-center lg:items-start text-center lg:text-start">
              <h2 className="mb-xl h2 uppercase">Реквизиты компании</h2>

              <div>
                {
                  companyDetails.map((detail) => {
                    return <p key={detail.name}>{detail.name}: {detail.value}</p>
                  })
                }
              </div>
            </div>
      </div>
    </section>
  )
};

export default Contacts;
