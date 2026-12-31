export type NotificationDto = {
  id: string;
  type: "order" | "reservation" | "menu" | "review";
  title: string;
  body: string;
  link: string;
  read: boolean;
  createdAt: string;
};
