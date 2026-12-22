import { useSyncExternalStore } from "react";
import type { AlertNotificationItem } from "@/features/auth/components/AlertsBellPopover";

export interface LiveNotificationItem extends AlertNotificationItem {
  url?: string;
}

type Listener = () => void;

let notificationsState: LiveNotificationItem[] = [
  {
    id: "welcome-1",
    title: "Dashboard-Factory v3 Ready",
    body: "Cupertino Studio UI, Orders, and Customers modules are live.",
    createdAt: "Just now",
    isRead: false,
    variant: "info",
    url: "/orders",
  },
  {
    id: "order-1001",
    title: "New Order #ORD-1001",
    body: "Order #ORD-1001 was completed via Apple Pay.",
    createdAt: "12m ago",
    isRead: false,
    variant: "success",
    url: "/orders/show/1001",
  },
];

const listeners = new Set<Listener>();

function emit(): void {
  for (const listener of listeners) {
    listener();
  }
}

function subscribe(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): LiveNotificationItem[] {
  return notificationsState;
}

export function pushLiveNotification(item: LiveNotificationItem): void {
  notificationsState = [item, ...notificationsState].slice(0, 25);
  emit();
}

export function markNotificationRead(id: string | number): void {
  notificationsState = notificationsState.map((item) =>
    item.id === id ? { ...item, isRead: true } : item
  );
  emit();
}

export function markAllNotificationsRead(): void {
  notificationsState = notificationsState.map((item) => ({
    ...item,
    isRead: true,
  }));
  emit();
}

export function useLiveNotifications(): LiveNotificationItem[] {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}
