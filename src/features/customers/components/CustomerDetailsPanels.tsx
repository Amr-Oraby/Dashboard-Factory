import { useMemo, useState, type JSX } from "react";
import {
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  CreditCard,
  Headphones,
  Mail,
  MapPin,
  MessageCircle,
  Package,
  Pencil,
  Phone,
  Plus,
  Search,
  ShoppingBag,
  Trash2,
  UserCheck,
  X,
  XCircle,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { EmptyState } from "@/components/dashboard/StateFeedback";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { StampBadge } from "@/components/ui/stamp-badge";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { formatCurrency } from "@/lib/formatCurrency";
import type {
  CustomerActivityItem,
  CustomerDetailsExtension,
  CustomerNoteItem,
  CustomerOrderRecord,
  MockOrderStatus,
} from "../detailsMock";
import type { Customer } from "../types";

export function OrderStatusStamp({
  status,
  isArabic,
}: {
  status: MockOrderStatus;
  isArabic: boolean;
}): JSX.Element {
  if (status === "completed") {
    return (
      <StampBadge icon={CheckCircle2} tone="success">
        {isArabic ? "مكتمل" : "Completed"}
      </StampBadge>
    );
  }
  if (status === "processing") {
    return (
      <StampBadge icon={Package} tone="info">
        {isArabic ? "قيد التجهيز" : "Processing"}
      </StampBadge>
    );
  }
  if (status === "pending") {
    return (
      <StampBadge icon={Clock} tone="warning">
        {isArabic ? "قيد الانتظار" : "Pending"}
      </StampBadge>
    );
  }
  return (
    <StampBadge icon={XCircle} tone="destructive">
      {isArabic ? "ملغي" : "Cancelled"}
    </StampBadge>
  );
}

export function CustomerOrdersTab({
  orders,
  isArabic,
}: {
  orders: CustomerOrderRecord[];
  isArabic: boolean;
}): JSX.Element {
  const navigate = useNavigate();
  const locale = isArabic ? "ar" : "en";
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [page, setPage] = useState(1);
  const perPage = 5;

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return orders.filter((order) => {
      const matchesStatus =
        statusFilter === "all" || order.status === statusFilter;
      const matchesSearch =
        !q || order.orderNumber.toLowerCase().includes(q) || order.date.includes(q);
      return matchesStatus && matchesSearch;
    });
  }, [orders, search, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const safePage = Math.min(page, totalPages);
  const slice = filtered.slice((safePage - 1) * perPage, safePage * perPage);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:w-64">
          <Search
            className="pointer-events-none absolute start-3 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder={isArabic ? "ابحث برقم الطلب..." : "Search order #..."}
            className="h-9 rounded-[10px] ps-9 text-xs"
          />
        </div>
        <Select
          value={statusFilter}
          onValueChange={(v) => {
            setStatusFilter(v);
            setPage(1);
          }}
        >
          <SelectTrigger className="h-9 w-full rounded-[10px] text-xs sm:w-44">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="rounded-[10px]">
            <SelectItem value="all">{isArabic ? "كل الحالات" : "All statuses"}</SelectItem>
            <SelectItem value="completed">{isArabic ? "مكتمل" : "Completed"}</SelectItem>
            <SelectItem value="processing">{isArabic ? "قيد التجهيز" : "Processing"}</SelectItem>
            <SelectItem value="pending">{isArabic ? "قيد الانتظار" : "Pending"}</SelectItem>
            <SelectItem value="cancelled">{isArabic ? "ملغي" : "Cancelled"}</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {slice.length === 0 ? (
        <EmptyState
          icon={ShoppingBag}
          title={isArabic ? "لا توجد طلبات مطابقة" : "No matching orders"}
          description={
            isArabic
              ? "جرّب تعديل كلمات البحث أو تصفية الحالة."
              : "Try adjusting your search or status filter."
          }
        />
      ) : (
        <div className="overflow-hidden rounded-2xl border border-border/80 bg-card shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          {/* Desktop table */}
          <div className="hidden overflow-x-auto md:block">
            <Table>
              <TableHeader>
                <TableRow className="border-border/60 bg-muted/30 hover:bg-muted/30">
                  <TableHead className="text-start text-xs">{isArabic ? "الطلب" : "Order"}</TableHead>
                  <TableHead className="text-start text-xs">{isArabic ? "التاريخ" : "Date"}</TableHead>
                  <TableHead className="text-start text-xs">{isArabic ? "الحالة" : "Status"}</TableHead>
                  <TableHead className="text-end text-xs">{isArabic ? "الإجمالي" : "Total"}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {slice.map((order) => (
                  <TableRow
                    key={order.id}
                    tabIndex={0}
                    role="link"
                    onClick={() => navigate(`/orders/show/${order.id}`)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        navigate(`/orders/show/${order.id}`);
                      }
                    }}
                    className="cursor-pointer border-border/50 transition-colors hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                  >
                    <TableCell className="text-start">
                      <span dir="ltr" className="font-mono-id text-xs font-semibold text-primary">
                        {order.orderNumber}
                      </span>
                    </TableCell>
                    <TableCell className="text-start">
                      <span dir="ltr" className="font-mono-id text-xs text-muted-foreground">
                        {order.date}
                      </span>
                    </TableCell>
                    <TableCell className="text-start">
                      <OrderStatusStamp status={order.status} isArabic={isArabic} />
                    </TableCell>
                    <TableCell className="text-end">
                      <span dir={isArabic ? "rtl" : "ltr"} className="font-mono-id text-xs font-semibold text-foreground">
                        {formatCurrency(order.total, "SAR", locale)}
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Mobile cards */}
          <div className="divide-y divide-border/60 md:hidden">
            {slice.map((order) => (
              <button
                key={`m-${order.id}`}
                type="button"
                onClick={() => navigate(`/orders/show/${order.id}`)}
                className="flex w-full items-center justify-between gap-3 p-4 text-start transition-colors hover:bg-muted/35"
              >
                <div className="space-y-1">
                  <p dir="ltr" className="font-mono-id text-xs font-semibold text-primary">
                    {order.orderNumber}
                  </p>
                  <p dir="ltr" className="font-mono-id text-[11px] text-muted-foreground">
                    {order.date}
                  </p>
                  <OrderStatusStamp status={order.status} isArabic={isArabic} />
                </div>
                <span dir={isArabic ? "rtl" : "ltr"} className="font-mono-id text-sm font-bold text-foreground">
                  {formatCurrency(order.total, "SAR", locale)}
                </span>
              </button>
            ))}
          </div>

          {totalPages > 1 ? (
            <div className="flex items-center justify-between border-t border-border/60 bg-muted/20 px-4 py-2.5 text-xs">
              <span className="tabular-nums text-muted-foreground">
                {safePage} / {totalPages}
              </span>
              <div className="flex items-center gap-1.5">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={safePage <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="h-7 rounded-lg px-2 text-xs"
                >
                  <ChevronLeft className="size-3.5 rtl:rotate-180" />
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={safePage >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="h-7 rounded-lg px-2 text-xs"
                >
                  <ChevronRight className="size-3.5 rtl:rotate-180" />
                </Button>
              </div>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}

const ACTIVITY_ICON: Record<CustomerActivityItem["kind"], typeof ShoppingBag> = {
  order: ShoppingBag,
  payment: CreditCard,
  support: Headphones,
  account: UserCheck,
};

export function CustomerActivityTab({
  items,
  isArabic,
}: {
  items: CustomerActivityItem[];
  isArabic: boolean;
}): JSX.Element {
  if (items.length === 0) {
    return (
      <EmptyState
        icon={Clock}
        title={isArabic ? "لا يوجد نشاط بعد" : "No activity yet"}
      />
    );
  }

  return (
    <Card className="rounded-2xl border-border/80 bg-card shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
      <CardContent className="p-5">
        <ol className="space-y-4">
          {items.map((item, idx) => {
            const Icon = ACTIVITY_ICON[item.kind];
            const isLast = idx === items.length - 1;
            const dateStr = new Date(item.date).toLocaleDateString(
              isArabic ? "ar-SA-u-nu-latn" : "en-US",
              { year: "numeric", month: "short", day: "numeric" },
            );
            return (
              <li key={item.id} className="relative flex gap-3.5">
                {!isLast ? (
                  <span
                    aria-hidden="true"
                    className="absolute start-[15px] top-8 bottom-[-12px] w-px bg-border"
                  />
                ) : null}
                <span className="relative z-10 flex size-8 shrink-0 items-center justify-center rounded-xl bg-muted text-muted-foreground">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1 space-y-0.5 text-start">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-medium text-foreground">
                      {isArabic ? item.titleAr : item.titleEn}
                    </p>
                    <span dir="ltr" className="font-mono-id text-[11px] text-muted-foreground">
                      {dateStr}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {isArabic ? item.detailAr : item.detailEn}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </CardContent>
    </Card>
  );
}

export function CustomerNotesTab({
  initialNotes,
  isArabic,
}: {
  initialNotes: CustomerNoteItem[];
  isArabic: boolean;
}): JSX.Element {
  const [notes, setNotes] = useState<CustomerNoteItem[]>(initialNotes);
  const [draft, setDraft] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState("");

  const addNote = (): void => {
    const trimmed = draft.trim();
    if (!trimmed) return;
    setNotes((prev) => [
      {
        id: `n-${Date.now()}`,
        author: isArabic ? "المشرف الحالي" : "Current Admin",
        content: trimmed,
        updatedAt: new Date().toISOString(),
      },
      ...prev,
    ]);
    setDraft("");
  };

  const saveEdit = (id: string): void => {
    const trimmed = editingText.trim();
    if (!trimmed) return;
    setNotes((prev) =>
      prev.map((n) =>
        n.id === id
          ? { ...n, content: trimmed, updatedAt: new Date().toISOString() }
          : n,
      ),
    );
    setEditingId(null);
    setEditingText("");
  };

  return (
    <div className="space-y-4">
      <Card className="rounded-2xl border-border/80 bg-card shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
        <CardContent className="space-y-3 p-4">
          <Textarea
            rows={2}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={
              isArabic
                ? "أضف ملاحظة داخلية عن العميل..."
                : "Write an internal note about this customer..."
            }
            className="resize-none rounded-[10px] text-sm"
          />
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] text-muted-foreground">
              {isArabic ? "بيانات تجريبية (محلية)" : "Local demo data"}
            </span>
            <Button
              type="button"
              size="sm"
              disabled={!draft.trim()}
              onClick={addNote}
              className="h-8 gap-1.5 rounded-[10px] text-xs font-semibold"
            >
              <Plus className="size-3.5" aria-hidden="true" />
              <span>{isArabic ? "إضافة ملاحظة" : "Add note"}</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {notes.length === 0 ? (
        <EmptyState
          title={isArabic ? "لا توجد ملاحظات بعد" : "No internal notes yet"}
        />
      ) : (
        <div className="space-y-3">
          {notes.map((note) => (
            <Card
              key={note.id}
              className="rounded-2xl border-border/80 bg-card shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
            >
              <CardContent className="space-y-2.5 p-4 text-start">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-semibold text-foreground">{note.author}</span>
                    <span dir="ltr" className="font-mono-id text-[11px] text-muted-foreground">
                      {new Date(note.updatedAt).toLocaleDateString(
                        isArabic ? "ar-SA-u-nu-latn" : "en-US",
                        { month: "short", day: "numeric", year: "numeric" },
                      )}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => {
                        setEditingId(note.id);
                        setEditingText(note.content);
                      }}
                      aria-label={isArabic ? "تعديل الملاحظة" : "Edit note"}
                      className="size-7 rounded-lg"
                    >
                      <Pencil className="size-3.5" aria-hidden="true" />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() =>
                        setNotes((prev) => prev.filter((n) => n.id !== note.id))
                      }
                      aria-label={isArabic ? "حذف الملاحظة" : "Delete note"}
                      className="size-7 rounded-lg text-muted-foreground hover:text-destructive"
                    >
                      <Trash2 className="size-3.5" aria-hidden="true" />
                    </Button>
                  </div>
                </div>

                {editingId === note.id ? (
                  <div className="space-y-2">
                    <Textarea
                      rows={2}
                      value={editingText}
                      onChange={(e) => setEditingText(e.target.value)}
                      className="resize-none rounded-[10px] text-sm"
                    />
                    <div className="flex justify-end gap-1.5">
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => setEditingId(null)}
                        className="h-7 gap-1 rounded-lg text-xs"
                      >
                        <X className="size-3" />
                        <span>{isArabic ? "إلغاء" : "Cancel"}</span>
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        onClick={() => saveEdit(note.id)}
                        className="h-7 gap-1 rounded-lg text-xs"
                      >
                        <Check className="size-3" />
                        <span>{isArabic ? "حفظ" : "Save"}</span>
                      </Button>
                    </div>
                  </div>
                ) : (
                  <p className="text-sm leading-relaxed text-foreground/90">
                    {note.content}
                  </p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

function CopyButton({ value, label }: { value: string; label: string }): JSX.Element {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      aria-label={label}
      onClick={() => {
        void navigator.clipboard.writeText(value).then(() => {
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1600);
        });
      }}
      className="inline-flex size-7 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {copied ? (
        <Check className="size-3.5 text-emerald-600" aria-hidden="true" />
      ) : (
        <Copy className="size-3.5" aria-hidden="true" />
      )}
    </button>
  );
}

export function CustomerSideRail({
  customer,
  ext,
  isArabic,
  isToggling,
  onToggleActive,
}: {
  customer: Customer;
  ext: CustomerDetailsExtension;
  isArabic: boolean;
  isToggling: boolean;
  onToggleActive: (next: boolean) => void;
}): JSX.Element {
  const waNumber = customer.phone.replace(/[^\d]/g, "");
  const tags = isArabic ? ext.tagsAr : ext.tagsEn;

  return (
    <aside className="min-w-0 space-y-5">
      {/* Contact */}
      <Card className="rounded-2xl border-border/80 bg-card shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
        <CardHeader className="pb-3 text-start">
          <CardTitle className="text-sm font-semibold">
            {isArabic ? "معلومات التواصل" : "Contact"}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2.5 text-xs">
          <div className="flex items-center justify-between gap-2 rounded-xl bg-muted/35 px-3 py-2">
            <a
              href={`mailto:${customer.email}`}
              className="flex min-w-0 items-center gap-2 text-foreground hover:text-primary"
            >
              <Mail className="size-3.5 shrink-0 text-muted-foreground" />
              <span dir="ltr" className="truncate font-mono-id">
                {customer.email}
              </span>
            </a>
            <CopyButton value={customer.email} label="Copy email" />
          </div>

          <div className="flex items-center justify-between gap-2 rounded-xl bg-muted/35 px-3 py-2">
            <a
              href={`tel:${customer.phone.replace(/\s+/g, "")}`}
              className="flex min-w-0 items-center gap-2 text-foreground hover:text-primary"
            >
              <Phone className="size-3.5 shrink-0 text-muted-foreground" />
              <span dir="ltr" className="truncate font-mono-id">
                {customer.phone}
              </span>
            </a>
            <CopyButton value={customer.phone} label="Copy phone" />
          </div>

          <div className="flex items-center justify-between gap-2 rounded-xl bg-muted/35 px-3 py-2">
            <a
              href={`https://wa.me/${waNumber}`}
              target="_blank"
              rel="noreferrer"
              className="flex min-w-0 items-center gap-2 text-emerald-700 hover:underline dark:text-emerald-300"
            >
              <MessageCircle className="size-3.5 shrink-0" />
              <span>{isArabic ? "مراسلة عبر واتساب" : "Chat on WhatsApp"}</span>
            </a>
            <CopyButton value={`https://wa.me/${waNumber}`} label="Copy WhatsApp link" />
          </div>
        </CardContent>
      </Card>

      {/* Addresses */}
      <Card className="rounded-2xl border-border/80 bg-card shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
        <CardHeader className="flex flex-row items-center justify-between pb-3">
          <CardTitle className="text-sm font-semibold">
            {isArabic ? "العناوين" : "Addresses"}
          </CardTitle>
          <span className="text-[10px] font-medium text-muted-foreground">
            {isArabic ? "تجريبي" : "Mock"}
          </span>
        </CardHeader>
        <CardContent className="space-y-3 text-start">
          {ext.addresses.map((addr) => (
            <div
              key={addr.id}
              className="space-y-1 rounded-xl border border-border/60 bg-muted/20 p-3 text-xs"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-semibold text-foreground">
                  <MapPin className="size-3.5 text-muted-foreground" />
                  {isArabic ? addr.labelAr : addr.labelEn}
                </span>
                {addr.isDefault ? (
                  <Badge variant="secondary" className="rounded-full text-[10px]">
                    {isArabic ? "افتراضي" : "Default"}
                  </Badge>
                ) : null}
              </div>
              <p className="text-muted-foreground">
                {isArabic ? addr.lineAr : addr.lineEn}
              </p>
              <p className="text-muted-foreground">
                {isArabic ? addr.cityAr : addr.cityEn}
              </p>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Account */}
      <Card className="rounded-2xl border-border/80 bg-card shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
        <CardHeader className="pb-3 text-start">
          <CardTitle className="text-sm font-semibold">
            {isArabic ? "الحساب" : "Account"}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3.5 text-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="text-muted-foreground">
              {isArabic ? "الفئة" : "Tier"}
            </span>
            <Badge variant="secondary" className="capitalize">
              {customer.tier}
            </Badge>
          </div>

          <div className="flex items-center justify-between gap-2 border-t border-border/50 pt-3">
            <span className="text-muted-foreground">
              {isArabic ? "حالة الحساب" : "Account status"}
            </span>
            <Switch
              checked={customer.is_active}
              disabled={isToggling}
              onCheckedChange={onToggleActive}
              aria-label={isArabic ? "تبديل حالة العميل" : "Toggle customer status"}
            />
          </div>

          <div className="flex items-center justify-between gap-2 border-t border-border/50 pt-3">
            <span className="text-muted-foreground">
              {isArabic ? "الدفع المفضل" : "Preferred payment"}
            </span>
            <span className="text-end font-medium text-foreground">
              {isArabic ? ext.preferredPaymentAr : ext.preferredPaymentEn}
            </span>
          </div>

          <div className="space-y-2 border-t border-border/50 pt-3 text-start">
            <p className="text-muted-foreground">{isArabic ? "الوسوم" : "Tags"}</p>
            <div className="flex flex-wrap gap-1.5">
              {tags.map((tag) => (
                <Badge key={tag} variant="outline" className="rounded-full text-[11px]">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </aside>
  );
}
