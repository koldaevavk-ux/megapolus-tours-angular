import { Injectable, signal, computed } from '@angular/core';
import {
  User,
  Tour,
  Document,
  Message,
  Notification,
  TourStatus,
  TourStatusConfig,
  DocumentType,
  DocumentTypeConfig,
} from '../models';

@Injectable({
  providedIn: 'root',
})
export class DataService {
  // Mock User Data
  private currentUserSignal = signal<User>({
    id: 1,
    firstName: 'Андрей',
    lastName: 'Иванов',
    email: 'andrey.ivanov@example.com',
    phone: '+7 (916) 123-45-67',
    birthDate: '1985-03-15',
    passport: '4512 123456',
    passportIssueDate: '2015-05-20',
    avatar:
      'https://ui-avatars.com/api/?name=Андрей+Иванов&background=00A99D&color=fff&size=200',
  });

  // Mock Tours Data
  private toursSignal = signal<Tour[]>([
    {
      id: '1',
      destination: 'Дубай, ОАЭ',
      hotel: 'Atlantis The Palm 5*',
      startDate: '2026-02-15',
      endDate: '2026-02-22',
      nights: 7,
      travelers: 2,
      price: 185000,
      paid: 185000,
      remaining: 0,
      status: 'paid',
      bookingNumber: 'MT-2026-0001',
      imageUrl:
        'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&h=600&fit=crop',
      description:
        'Роскошный отдых в знаменитом отеле Atlantis The Palm на искусственном острове Пальма Джумейра. Отель предлагает невероятные виды на Персидский залив, собственный аквапарк Aquaventure, дельфинарий и роскошные рестораны.',
      room: 'Deluxe Room with Ocean View',
      meal: 'BB',
      transfer: true,
    },
    {
      id: '2',
      destination: 'Мальдивы',
      hotel: 'Anantara Veli Maldives Resort 5*',
      startDate: '2026-03-10',
      endDate: '2026-03-20',
      nights: 10,
      travelers: 2,
      price: 425000,
      paid: 212500,
      remaining: 212500,
      status: 'awaiting_payment',
      bookingNumber: 'MT-2026-0002',
      imageUrl:
        'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&h=600&fit=crop',
      description:
        'Романтический отдых в уединенных бунгало над водой на Мальдивах. Прозрачная вода, белоснежные пляжи и незабываемые закаты. Идеально для медового месяца или романтического путешествия.',
      room: 'Over Water Bungalow',
      meal: 'HB',
      transfer: true,
    },
    {
      id: '3',
      destination: 'Бали, Индонезия',
      hotel: 'Mulia Resort Nusa Dua 5*',
      startDate: '2025-11-20',
      endDate: '2025-11-30',
      nights: 10,
      travelers: 2,
      price: 215000,
      paid: 215000,
      remaining: 0,
      status: 'completed',
      bookingNumber: 'MT-2025-0156',
      imageUrl:
        'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&h=600&fit=crop',
      description:
        'Незабываемое путешествие на остров богов Бали. Сочетание роскошного пляжного отдыха, древних храмов, рисовых террас и балийской культуры. Отель расположен в престижном районе Нуса-Дуа.',
      room: 'Premier Ocean View',
      meal: 'BB',
      transfer: true,
    },
    {
      id: '4',
      destination: 'Сочи, Россия',
      hotel: 'Radisson Rosa Khutor 5*',
      startDate: '2026-01-05',
      endDate: '2026-01-12',
      nights: 7,
      travelers: 2,
      price: 98000,
      paid: 98000,
      remaining: 0,
      status: 'travelling',
      bookingNumber: 'MT-2026-0003',
      imageUrl:
        'https://images.unsplash.com/photo-1605540436563-5bca919ae766?w=800&h=600&fit=crop',
      description:
        'Горнолыжный курорт мирового уровня Роза Хутор. Современная инфраструктура, качественные трассы для всех уровней подготовки, живописные горные пейзажи Красной Поляны.',
      room: 'Superior Room Mountain View',
      meal: 'BB',
      transfer: true,
    },
  ]);

  // Mock Documents Data
  private documentsSignal = signal<Document[]>([
    {
      id: 'doc-1',
      relatedTourId: '1',
      type: 'contract',
      name: 'Договор на туристическое обслуживание',
      date: '2026-01-15',
      size: '245 KB',
      url: '#',
    },
    {
      id: 'doc-2',
      relatedTourId: '1',
      type: 'voucher',
      name: 'Туристический ваучер',
      date: '2026-02-01',
      size: '156 KB',
      url: '#',
    },
    {
      id: 'doc-3',
      relatedTourId: '1',
      type: 'insurance',
      name: 'Страховой полис',
      date: '2026-02-01',
      size: '189 KB',
      url: '#',
    },
    {
      id: 'doc-4',
      relatedTourId: '1',
      type: 'memo',
      name: 'Памятка туриста - ОАЭ',
      date: '2026-02-01',
      size: '312 KB',
      url: '#',
    },
    {
      id: 'doc-5',
      relatedTourId: '2',
      type: 'contract',
      name: 'Договор на туристическое обслуживание',
      date: '2026-01-20',
      size: '248 KB',
      url: '#',
    },
    {
      id: 'doc-6',
      relatedTourId: '4',
      type: 'contract',
      name: 'Договор на туристическое обслуживание',
      date: '2025-12-15',
      size: '242 KB',
      url: '#',
    },
    {
      id: 'doc-7',
      relatedTourId: '4',
      type: 'voucher',
      name: 'Туристический ваучер',
      date: '2025-12-28',
      size: '158 KB',
      url: '#',
    },
  ]);

  // Mock Messages Data
  private messagesSignal = signal<Message[]>([
    {
      id: 1,
      from: 'manager',
      fromName: 'Анна Иванова',
      text: 'Добрый день, Андрей! Ваш тур в Дубай подтвержден. Все документы готовы к скачиванию.',
      timestamp: '2026-01-28T10:30:00',
      read: true,
    },
    {
      id: 2,
      from: 'client',
      fromName: 'Андрей Иванов',
      text: 'Здравствуйте! Спасибо большое. Скажите, а трансфер из аэропорта будет встречать с табличкой?',
      timestamp: '2026-01-28T11:15:00',
      read: true,
    },
    {
      id: 3,
      from: 'manager',
      fromName: 'Анна Иванова',
      text: 'Да, конечно! Водитель будет ждать вас с табличкой "Megapolus Tours" в зоне прилета. Номер телефона водителя будет в ваучере.',
      timestamp: '2026-01-28T11:20:00',
      read: true,
    },
    {
      id: 4,
      from: 'client',
      fromName: 'Андрей Иванов',
      text: 'Отлично, спасибо! А по поводу Мальдив - когда нужно доплатить оставшуюся сумму?',
      timestamp: '2026-01-28T14:30:00',
      read: true,
    },
    {
      id: 5,
      from: 'manager',
      fromName: 'Анна Иванова',
      text: 'По Мальдивам оставшуюся сумму необходимо внести до 24 февраля. Я отправлю вам напоминание за неделю. Оплатить можно в личном кабинете или по реквизитам из договора.',
      timestamp: '2026-01-28T14:45:00',
      read: true,
    },
    {
      id: 6,
      from: 'manager',
      fromName: 'Анна Иванова',
      text: 'Кстати, для Мальдив рекомендую оформить дополнительную страховку для водных видов спорта, если планируете дайвинг или серфинг.',
      timestamp: '2026-01-28T14:46:00',
      read: false,
    },
  ]);

  // Mock Notifications Data
  private notificationsSignal = signal<Notification[]>([
    {
      id: 1,
      type: 'document',
      title: 'Документы готовы',
      message: 'Документы для тура в Дубай доступны для скачивания',
      date: '2026-01-28T10:30:00',
      read: false,
      icon: 'description',
    },
    {
      id: 2,
      type: 'payment',
      title: 'Напоминание об оплате',
      message:
        'Не забудьте оплатить оставшуюся сумму по туру на Мальдивы до 24.02.2026',
      date: '2026-01-27T09:00:00',
      read: false,
      icon: 'credit_card',
    },
    {
      id: 3,
      type: 'info',
      title: 'Изменение в расписании рейса',
      message:
        'Время вылета в Дубай изменено на 08:45. Обновленные билеты в разделе документов.',
      date: '2026-01-26T16:20:00',
      read: true,
      icon: 'flight',
    },
    {
      id: 4,
      type: 'promo',
      title: 'Специальное предложение',
      message: 'Раннее бронирование туров на лето 2026 со скидкой до 15%!',
      date: '2026-01-25T10:00:00',
      read: true,
      icon: 'local_offer',
    },
  ]);

  // Status configurations
  readonly statusConfig: Record<TourStatus, TourStatusConfig> = {
    booked: { label: 'Забронирован', color: 'primary', icon: 'bookmark' },
    awaiting_payment: {
      label: 'Ожидает оплаты',
      color: 'warn',
      icon: 'schedule',
    },
    paid: { label: 'Оплачен', color: 'accent', icon: 'check_circle' },
    travelling: {
      label: 'В путешествии',
      color: 'primary',
      icon: 'flight_takeoff',
    },
    completed: { label: 'Завершен', color: '', icon: 'done_all' },
    cancelled: { label: 'Отменен', color: 'warn', icon: 'cancel' },
  };

  // Document type configurations
  readonly documentTypeConfig: Record<DocumentType, DocumentTypeConfig> = {
    contract: { label: 'Договор', icon: 'description', color: 'primary' },
    voucher: {
      label: 'Ваучер',
      icon: 'confirmation_number',
      color: 'accent',
    },
    insurance: {
      label: 'Страховка',
      icon: 'health_and_safety',
      color: 'primary',
    },
    memo: { label: 'Памятка', icon: 'article', color: 'warn' },
    ticket: { label: 'Билет', icon: 'airplane_ticket', color: 'primary' },
  };

  // Public signals
  currentUser = this.currentUserSignal.asReadonly();
  tours = this.toursSignal.asReadonly();
  documents = this.documentsSignal.asReadonly();
  messages = this.messagesSignal.asReadonly();
  notifications = this.notificationsSignal.asReadonly();

  // Computed values
  activeTours = computed(() =>
    this.tours().filter(
      (t) =>
        t.status === 'booked' ||
        t.status === 'awaiting_payment' ||
        t.status === 'paid' ||
        t.status === 'travelling'
    )
  );

  unreadMessages = computed(
    () => this.messages().filter((m) => !m.read && m.from === 'manager').length
  );

  unreadNotifications = computed(
    () => this.notifications().filter((n) => !n.read).length
  );

  // Methods
  markMessageAsRead(messageId: number): void {
    this.messagesSignal.update((messages) =>
      messages.map((m) => (m.id === messageId ? { ...m, read: true } : m))
    );
  }

  markNotificationAsRead(notificationId: number): void {
    this.notificationsSignal.update((notifications) =>
      notifications.map((n) =>
        n.id === notificationId ? { ...n, read: true } : n
      )
    );
  }

  markAllNotificationsAsRead(): void {
    this.notificationsSignal.update((notifications) =>
      notifications.map((n) => ({ ...n, read: true }))
    );
  }

  sendMessage(text: string): void {
    const newMessage: Message = {
      id: this.messagesSignal().length + 1,
      from: 'client',
      fromName: this.currentUser().firstName + ' ' + this.currentUser().lastName,
      text,
      timestamp: new Date().toISOString(),
      read: true,
    };

    this.messagesSignal.update((messages) => [...messages, newMessage]);
  }

  updateUserProfile(updates: Partial<User>): void {
    this.currentUserSignal.update((user) => ({ ...user, ...updates }));
  }
}
