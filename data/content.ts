type navLink = {
  name: string;
  href: string;
};

type contactLink = {
  name: string;
  href: string;
};

type orderStep = {
  id: string
  name: string;
  text: string;
};

type companyDetail = {
  name: string
  value: string
}

type contact = {
  label: string
  value: string
  href: string
  description: string
}
type deliveryPaymentItem = {
  title: string;
  description: string;
}

export const navLinks : navLink[] = [
  { name: 'Каталог', href: '/catalog' },
  { name: 'Контакты', href: '/contacts' },
];

export const contactLinks : contactLink[] = [
  { name: 'hello@thewall.studio', href: 'mailto:hello@thewall.studio' },
  { name: '+00 000 000', href: 'tel:+000000000' },
];



export const orderSteps: orderStep[] = [
  {
    id: '01',
    name: 'Выберите снаряды',
    text: 'Добавьте нужные позиции в корзину. Если сомневаетесь в комплектации — напишите, подскажем.'
  },
  {
    id: '02',
    name: 'Оставьте заявку',
    text: 'Добавьте нужные позиции в корзину. Если сомневаетесь в комплектации — напишите, подскажем.'
  },
  {
    id: '03',
    name: 'Согласуем детали',
    text: 'Добавьте нужные позиции в корзину. Если сомневаетесь в комплектации — напишите, подскажем.'
  },
  {
    id: '04',
    name: 'Оплата и отгрузка',
    text: 'Добавьте нужные позиции в корзину. Если сомневаетесь в комплектации — напишите, подскажем.'
  },
 
]

export const companyDetails: companyDetail[] = [
  {
    name: 'Название компании',
    value: 'ООО «ТОП ПОИНТ»'
  },
  {
    name: 'ИНН',
    value: '7816676325'
  },{
    name: 'ОРГН',
    value: '1187847187197'
  },{
    name: 'Фактический адрес',
    value: '192102, г Санкт-Петербург, ул Салова, д 37А, пом 13Н оф 6'
  },
]


export const contacts: contact[] = [
  {
    label: 'TELEGRAM',
    value: '@ninjaworks',
    href: 'https://t.me',
    description: 'Самый быстрый ответ — фото зала, чертежи, вопросы по комплектации.',
  },
  {
    label: 'EMAIL',
    value: 'hello@ninjaworks.ru',
    href: 'mailto:hello@ninjaworks.ru',
    description: 'Для смет, счетов и документов для школ и клубов.',
  },
  {
    label: 'ТЕЛЕФОН',
    value: '+7 900 000-00-00',
    href: 'tel:+79000000000',
    description: 'Пн–Пт, 10:00–19:00 (МСК).',
  },
];

export const delivery_and_payment: deliveryPaymentItem[c] = [
  {
    title: 'ДОСТАВКА ПО РОССИИ',
    description:
      'Транспортными компаниями и курьерскими службами. Стоимость и срок рассчитываем после согласования состава заявки.',
  },
  {
    title: 'САМОВЫВОЗ',
    description:
      'Со склада мастерской по предварительной договорённости. Крупные снаряды можно забрать сразу после готовности.',
  },
  {
    title: 'ОПЛАТА',
    description:
      'Онлайн-оплаты на сайте нет. Сначала подтверждаем комплектацию и сроки, затем выставляем счёт.',
  },
];

