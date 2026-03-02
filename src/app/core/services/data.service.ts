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
      id: 1,
      destination: 'Дубай, ОАЭ',
      hotel: 'Atlantis The Palm 5*',
      startDate: '2026-02-15',
      endDate: '2026-02-22',
      nights: 7,
      guests: 2,
      price: 185000,
      paid: 185000,
      status: 'paid',
      bookingNumber: 'MT-2026-0001',
      image:
        'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&h=600&fit=crop',
      description:
        'Роскошный отдых в знаменитом отеле на пальмовом острове',
      room: 'Deluxe Room with Ocean View',
      meals: 'Завтраки (BB)',
      transfer: 'Включен',
    },
    {
      id: 2,
      destination: 'Мальдивы',
      hotel: 'Anantara Veli Maldives Resort 5*',
      startDate: '2026-03-10',
      endDate: '2026-03-20',
      nights: 10,
      guests: 2,
      price: 425000,
      paid: 212500,
      status: 'booked',
      bookingNumber: 'MT-2026-0002',
      image:
        'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&h=600&fit=crop',
      description: 'Романтический отдых в уединенных бунгало над водой',
      room: 'Over Water Bungalow',
      meals: 'Полупансион (HB)',
      transfer: 'Включен (гидросамолет)',
    },
    {
      id: 3,
      destination: 'Бали, Индонезия',
      hotel: 'Mulia Resort Nusa Dua 5*',
      startDate: '2025-11-20',
      endDate: '2025-11-30',
      nights: 10,
      guests: 2,
      price: 215000,
      paid: 215000,
      status: 'completed',
      bookingNumber: 'MT-2025-0156',
      image:
        'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&h=600&fit=crop',
      description: 'Незабываемое путешествие на остров богов',
      room: 'Premier Ocean View',
      meals: 'Завтраки (BB)',
      transfer: 'Включен',
    },
    {
      id: 4,
      destination: 'Сочи, Россия',
      hotel: 'Radisson Rosa Khutor 5*',
      startDate: '2026-01-05',
      endDate: '2026-01-12',
      nights: 7,
      guests: 2,
      price: 98000,
      paid: 98000,
      status: 'in_progress',
      bookingNumber: 'MT-2026-0003',
      image:
        'https://images.unsplash.com/photo-1605540436563-5bca919ae766?w=800&h=600&fit=crop',
      description: 'Горнолыжный курорт мирового уровня',
      room: 'Superior Room Mountain View',
      meals: 'Завтраки (BB)',
      transfer: 'Включен',
    },
  ]);

  // Mock Documents Data
  private documentsSignal = signal<Document[]>([
    {
      id: 1,
      tourId: 1,
      type: 'contract',
      name: 'Договор на туристическое обслуживание',
      date: '2026-01-15',
      size: '245 KB',
      url: '#',
    },
    {
      id: 2,
      tourId: 1,
      type: 'voucher',
      name: 'Туристический ваучер',
      date: '2026-02-01',
      size: '156 KB',
      url: '#',
    },
    {
      id: 3,
      tourId: 1,
      type: 'insurance',
      name: 'Страховой полис',
      date: '2026-02-01',
      size: '189 KB',
      url: '#',
    },
    {
      id: 4,
      tourId: 1,
      type: 'memo',
      name: 'Памятка туриста - ОАЭ',
      date: '2026-02-01',
      size: '312 KB',
      url: '#',
    },
    {
      id: 5,
      tourId: 2,
      type: 'contract',
      name: 'Договор на туристическое обслуживание',
      date: '2026-01-20',
      size: '248 KB',
      url: '#',
    },
    {
      id: 6,
      tourId: 4,
      type: 'contract',
      name: 'Договор на туристическое обслуживание',
      date: '2025-12-15',
      size: '242 KB',
      url: '#',
    },
    {
      id: 7,
      tourId: 4,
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
      fromName: 'Елена Смирнова',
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
      fromName: 'Елена Смирнова',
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
      fromName: 'Елена Смирнова',
      text: 'По Мальдивам оставшуюся сумму необходимо внести до 24 февраля. Я отправлю вам напоминание за неделю. Оплатить можно в личном кабинете или по реквизитам из договора.',
      timestamp: '2026-01-28T14:45:00',
      read: true,
    },
    {
      id: 6,
      from: 'manager',
      fromName: 'Елена Смирнова',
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
    in_progress: {
      label: 'В путешествии',
      color: 'primary',
      icon: 'flight_takeoff',
    },
    completed: { label: 'Завершен', color: '', icon: 'done_all' },
    cancelled: { label: 'Отменен', color: 'warn', icon: 'cancel' },
  };

  // Document type configurations
  readonly documentTypeConfig: Record<DocumentType, DocumentTypeConfig> = {
    contract: { label: 'Договор', icon: 'gavel', color: 'primary' },
    voucher: { label: 'Ваучер', icon: 'confirmation_number', color: 'accent' },
    insurance: { label: 'Страховка', icon: 'shield', color: 'primary' },
    memo: { label: 'Памятка', icon: 'menu_book', color: 'warn' },
    ticket: { label: 'Билет', icon: 'airplane_ticket', color: 'primary' },
  };

  // Public computed signals
  currentUser = this.currentUserSignal.asReadonly();
  tours = this.toursSignal.asReadonly();
  documents = this.documentsSignal.asReadonly();
  messages = this.messagesSignal.asReadonly();
  notifications = this.notificationsSignal.asReadonly();

  // Computed signals
  activeTours = computed(() =>
    this.tours().filter(
      (t) => t.status === 'booked' || t.status === 'paid' || t.status === 'in_progress'
    )
  );

  unreadMessages = computed(
    () => this.messages().filter((m) => !m.read && m.from === 'manager').length
  );

  unreadNotifications = computed(
    () => this.notifications().filter((n) => !n.read).length
  );

  totalCountries = computed(
    () => new Set(this.tours().map((t) => t.destination)).size
  );

  // Methods
  getTourById(id: number): Tour | undefined {
    return this.tours().find((t) => t.id === id);
  }

  getDocumentsByTourId(tourId: number): Document[] {
    return this.documents().filter((d) => d.tourId === tourId);
  }

  markNotificationAsRead(id: number): void {
    this.notificationsSignal.update((notifications) =>
      notifications.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  }

  markMessageAsRead(id: number): void {
    this.messagesSignal.update((messages) =>
      messages.map((m) => (m.id === id ? { ...m, read: true } : m))
    );
  }

  sendMessage(text: string): void {
    const newMessage: Message = {
      id: this.messages().length + 1,
      from: 'client',
      fromName: `${this.currentUser().firstName} ${this.currentUser().lastName}`,
      text,
      timestamp: new Date().toISOString(),
      read: true,
    };
    this.messagesSignal.update((messages) => [...messages, newMessage]);
  }

  updateUser(user: Partial<User>): void {
    this.currentUserSignal.update((current) => ({ ...current, ...user }));
  }
}
