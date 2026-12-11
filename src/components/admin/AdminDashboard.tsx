"use client";

import React, { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { signOut } from "firebase/auth";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import {
  LayoutDashboard,
  ShoppingBag,
  BookOpen,
  Package,
  Mail,
  Image as ImageIcon,
  Settings,
  LogOut,
  Plus,
  Pencil,
  Trash2,
  Database,
  Search,
} from "lucide-react";
import { auth, storage } from "@/lib/firebase/client";
import type { AdminUser } from "@/lib/auth/adminSession";
import type {
  BookProduct,
  MerchProduct,
  OrderRecord,
  ContactMessage,
  FulfillmentStatus,
  ShirtSize,
} from "@/types";

type TabKey =
  | "dashboard"
  | "merch"
  | "books"
  | "orders"
  | "messages"
  | "subscribers"
  | "media"
  | "settings";

const ALL_SIZES: ShirtSize[] = ["S", "M", "L", "XL", "XXL"];

export function AdminDashboard({ admin }: { admin: AdminUser }) {
  const router = useRouter();
  const [tab, setTab] = useState<TabKey>("dashboard");
  const [books, setBooks] = useState<BookProduct[]>([]);
  const [merch, setMerch] = useState<MerchProduct[]>([]);
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [subscribers, setSubscribers] = useState<Array<{ id: string; email: string; createdAt: string; source?: string }>>([]);
  const [loading, setLoading] = useState(true);
  const [statusNote, setStatusNote] = useState<string | null>(null);

  // Search & filters
  const [merchSearch, setMerchSearch] = useState("");
  const [orderSearch, setOrderSearch] = useState("");
  const [orderStatusFilter, setOrderStatusFilter] = useState("all");
  const [msgSearch, setMsgSearch] = useState("");

  // Selected items for detail modals
  const [selectedOrder, setSelectedOrder] = useState<OrderRecord | null>(null);
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null);

  // Merch form state
  const [editingMerchId, setEditingMerchId] = useState<string | null>(null);
  const [merchForm, setMerchForm] = useState({
    name: "",
    description: "",
    price: "25.00",
    category: "apparel",
    image: "/assets/images/merch_journey_shirt.jpg",
    sizes: ["S", "M", "L", "XL", "XXL"] as ShirtSize[],
    requiresSize: true,
    stock: "50",
    available: true,
    featured: false,
  });
  const [uploadingMerchImg, setUploadingMerchImg] = useState(false);

  // Book form state
  const [editingBookId, setEditingBookId] = useState<string | null>(null);
  const [bookForm, setBookForm] = useState({
    title: "",
    subtitle: "",
    format: "",
    description: "",
    price: "38.95",
    coverImage: "/assets/images/book_mockup_3d.jpg",
    externalUrl: "",
    isExternalOnly: false,
    available: true,
    featured: false,
  });
  const [uploadingBookImg, setUploadingBookImg] = useState(false);

  const notify = (msg: string) => {
    setStatusNote(msg);
    setTimeout(() => setStatusNote(null), 4000);
  };

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [bRes, mRes, oRes, msgRes, subRes] = await Promise.all([
        fetch("/api/admin/books"),
        fetch("/api/admin/merch"),
        fetch("/api/admin/orders"),
        fetch("/api/admin/messages"),
        fetch("/api/admin/subscribers"),
      ]);
      if (bRes.ok) setBooks((await bRes.json()).books || []);
      if (mRes.ok) setMerch((await mRes.json()).merchandise || []);
      if (oRes.ok) setOrders((await oRes.json()).orders || []);
      if (msgRes.ok) setMessages((await msgRes.json()).messages || []);
      if (subRes.ok) setSubscribers((await subRes.json()).subscribers || []);
    } catch {
      notify("Error loading admin data.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    await signOut(auth);
    router.push("/admin/login");
    router.refresh();
  };

  const handleSeed = async () => {
    const res = await fetch("/api/admin/seed", { method: "POST" });
    const data = await res.json();
    if (res.ok) {
      notify(`Seeded ${data.seededBooks} books & ${data.seededMerch} merch items.`);
      loadAll();
    } else {
      notify(data.error || "Seed failed.");
    }
  };

  const uploadImageToStorage = async (
    file: File,
    folder: "products" | "books"
  ): Promise<string> => {
    const safeName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
    const storageRef = ref(storage, `${folder}/${safeName}`);
    await uploadBytes(storageRef, file);
    return await getDownloadURL(storageRef);
  };

  // Merch CRUD
  const saveMerch = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      ...merchForm,
      price: Number(merchForm.price),
      stock: Number(merchForm.stock),
    };

    const url = editingMerchId
      ? `/api/admin/merch/${editingMerchId}`
      : "/api/admin/merch";
    const method = editingMerchId ? "PATCH" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      notify(editingMerchId ? "Merchandise updated!" : "Merchandise created!");
      setEditingMerchId(null);
      setMerchForm({
        name: "",
        description: "",
        price: "25.00",
        category: "apparel",
        image: "/assets/images/merch_journey_shirt.jpg",
        sizes: ["S", "M", "L", "XL", "XXL"],
        requiresSize: true,
        stock: "50",
        available: true,
        featured: false,
      });
      loadAll();
    } else {
      const err = await res.json();
      notify(err.error || "Failed to save merchandise.");
    }
  };

  const deleteMerch = async (id: string, name: string) => {
    if (!window.confirm(`Delete "${name}"? This cannot be undone.`)) return;
    const res = await fetch(`/api/admin/merch/${id}`, { method: "DELETE" });
    if (res.ok) {
      notify("Merchandise deleted.");
      loadAll();
    }
  };

  // Book CRUD
  const saveBook = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      ...bookForm,
      price: bookForm.isExternalOnly ? 0 : Number(bookForm.price),
    };

    const url = editingBookId
      ? `/api/admin/books/${editingBookId}`
      : "/api/admin/books";
    const method = editingBookId ? "PATCH" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      notify(editingBookId ? "Book updated!" : "Book created!");
      setEditingBookId(null);
      setBookForm({
        title: "",
        subtitle: "",
        format: "",
        description: "",
        price: "38.95",
        coverImage: "/assets/images/book_mockup_3d.jpg",
        externalUrl: "",
        isExternalOnly: false,
        available: true,
        featured: false,
      });
      loadAll();
    } else {
      const err = await res.json();
      notify(err.error || "Failed to save book.");
    }
  };

  const deleteBook = async (id: string, title: string) => {
    if (!window.confirm(`Delete "${title}"? This cannot be undone.`)) return;
    const res = await fetch(`/api/admin/books/${id}`, { method: "DELETE" });
    if (res.ok) {
      notify("Book deleted.");
      loadAll();
    }
  };

  // Orders
  const updateOrderStatus = async (id: string, fulfillmentStatus: FulfillmentStatus) => {
    const res = await fetch(`/api/admin/orders/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fulfillmentStatus }),
    });
    if (res.ok) {
      notify(`Order marked as ${fulfillmentStatus}.`);
      loadAll();
      if (selectedOrder?.id === id) {
        setSelectedOrder({ ...selectedOrder, fulfillmentStatus });
      }
    }
  };

  // Messages
  const toggleMessageRead = async (msg: ContactMessage) => {
    const res = await fetch(`/api/admin/messages/${msg.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ read: !msg.read }),
    });
    if (res.ok) {
      loadAll();
      if (selectedMessage?.id === msg.id) {
        setSelectedMessage({ ...msg, read: !msg.read });
      }
    }
  };

  const deleteMessage = async (id: string) => {
    if (!window.confirm("Delete this contact message?")) return;
    const res = await fetch(`/api/admin/messages/${id}`, { method: "DELETE" });
    if (res.ok) {
      notify("Message deleted.");
      setSelectedMessage(null);
      loadAll();
    }
  };

  // KPI calculations
  const totalRevenue = orders
    .filter((o) => o.paymentStatus === "paid")
    .reduce((sum, o) => sum + Number(o.total || 0), 0);
  const pendingOrders = orders.filter(
    (o) => o.fulfillmentStatus === "pending" || o.fulfillmentStatus === "processing"
  ).length;
  const completedOrders = orders.filter(
    (o) => o.fulfillmentStatus === "delivered"
  ).length;

  const filteredMerch = merch.filter((m) =>
    `${m.name} ${m.category}`.toLowerCase().includes(merchSearch.toLowerCase())
  );

  const filteredOrders = orders.filter((o) => {
    const matchStatus =
      orderStatusFilter === "all" || o.fulfillmentStatus === orderStatusFilter;
    const matchText = `${o.orderNumber} ${o.customerName} ${o.customerEmail}`
      .toLowerCase()
      .includes(orderSearch.toLowerCase());
    return matchStatus && matchText;
  });

  const filteredMessages = messages.filter((m) =>
    `${m.name} ${m.email} ${m.subject}`
      .toLowerCase()
      .includes(msgSearch.toLowerCase())
  );

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#0A0A0C", color: "#FFFDF8" }}>
      {/* Sidebar */}
      <aside
        style={{
          width: "260px",
          flexShrink: 0,
          background: "#111015",
          borderRight: "1px solid var(--color-border-dark)",
          padding: "28px 18px",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div style={{ marginBottom: "28px", paddingLeft: "8px" }}>
          <div className="brand-signature" style={{ fontSize: "1.9rem" }}>
            <span>Tanya Harris</span>
            <span className="brand-heart">♡</span>
          </div>
          <div style={{ fontSize: "0.7rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--color-gold)" }}>
            Admin Dashboard
          </div>
        </div>

        <nav style={{ display: "flex", flexDirection: "column", gap: "6px", flex: 1 }}>
          {[
            { key: "dashboard", label: "Dashboard", icon: <LayoutDashboard size={18} /> },
            { key: "merch", label: "Manage Merchandise", icon: <ShoppingBag size={18} /> },
            { key: "books", label: "Manage Books", icon: <BookOpen size={18} /> },
            { key: "orders", label: "Orders", icon: <Package size={18} /> },
            { key: "messages", label: "Contact Messages", icon: <Mail size={18} /> },
            { key: "subscribers", label: "Stay Connected", icon: <Mail size={18} /> },
            { key: "media", label: "Media Management", icon: <ImageIcon size={18} /> },
            { key: "settings", label: "Settings", icon: <Settings size={18} /> },
          ].map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setTab(item.key as TabKey)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "12px 14px",
                borderRadius: "10px",
                fontSize: "0.88rem",
                fontWeight: 600,
                textAlign: "left",
                background:
                  tab === item.key ? "rgba(212, 175, 55, 0.16)" : "transparent",
                color:
                  tab === item.key ? "var(--color-gold-light)" : "var(--color-cream-muted)",
                border:
                  tab === item.key
                    ? "1px solid rgba(212, 175, 55, 0.35)"
                    : "1px solid transparent",
              }}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <button
          type="button"
          onClick={handleLogout}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            padding: "12px 14px",
            borderRadius: "10px",
            fontSize: "0.88rem",
            fontWeight: 600,
            color: "#ef9a9a",
            border: "1px solid rgba(139, 16, 37, 0.4)",
            background: "rgba(139, 16, 37, 0.15)",
            marginTop: "16px",
          }}
        >
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </aside>

      {/* Main Content */}
      <div style={{ flex: 1, padding: "36px 40px", overflowY: "auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "28px", flexWrap: "wrap", gap: "16px" }}>
          <div>
            <h1 style={{ fontFamily: "var(--font-serif)", fontSize: "2rem" }}>
              {tab === "dashboard" && "Dashboard Overview"}
              {tab === "merch" && "Manage Merchandise"}
              {tab === "books" && "Manage Books"}
              {tab === "orders" && "Order Management"}
              {tab === "messages" && "Contact Messages"}
              {tab === "subscribers" && "Stay Connected Subscribers"}
              {tab === "media" && "Media Management"}
              {tab === "settings" && "Admin Settings"}
            </h1>
            <p style={{ fontSize: "0.86rem", color: "var(--color-text-muted)" }}>
              Signed in as {admin.email}
            </p>
          </div>

          <button type="button" className="btn btn-outline-gold btn-sm" onClick={handleSeed}>
            <Database size={15} /> Seed Initial Catalog
          </button>
        </div>

        {statusNote && (
          <div className="form-feedback success" style={{ display: "block", marginBottom: "22px" }}>
            {statusNote}
          </div>
        )}

        {loading ? (
          <div style={{ color: "var(--color-text-muted)" }}>Loading Firestore records...</div>
        ) : (
          <>
            {/* DASHBOARD TAB */}
            {tab === "dashboard" && (
              <div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: "18px", marginBottom: "34px" }}>
                  {[
                    { label: "Total Orders", val: orders.length },
                    { label: "Total Revenue", val: `$${totalRevenue.toFixed(2)}` },
                    { label: "Pending Orders", val: pendingOrders },
                    { label: "Completed Orders", val: completedOrders },
                    { label: "Total Products", val: books.length + merch.length },
                    { label: "Contact Messages", val: messages.length },
                  ].map((kpi) => (
                    <div
                      key={kpi.label}
                      style={{
                        background: "var(--color-bg-card)",
                        border: "1px solid var(--color-border-dark)",
                        borderRadius: "var(--radius-md)",
                        padding: "22px",
                      }}
                    >
                      <div style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--color-text-muted)", marginBottom: "8px" }}>
                        {kpi.label}
                      </div>
                      <div style={{ fontFamily: "var(--font-serif)", fontSize: "1.9rem", fontWeight: 700, color: "var(--color-gold-light)" }}>
                        {kpi.val}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="form-grid-2">
                  <div style={{ background: "var(--color-bg-card)", border: "1px solid var(--color-border-dark)", borderRadius: "var(--radius-md)", padding: "24px" }}>
                    <h3 style={{ fontSize: "1.2rem", marginBottom: "16px" }}>Recent Orders</h3>
                    {orders.length === 0 ? (
                      <p style={{ fontSize: "0.88rem", color: "var(--color-text-muted)" }}>No orders yet.</p>
                    ) : (
                      orders.slice(0, 5).map((o) => (
                        <div key={o.id} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid var(--color-border-subtle)", fontSize: "0.88rem" }}>
                          <div>
                            <strong>{o.orderNumber}</strong> · {o.customerName}
                          </div>
                          <div style={{ color: "var(--color-gold-light)" }}>${Number(o.total).toFixed(2)}</div>
                        </div>
                      ))
                    )}
                  </div>

                  <div style={{ background: "var(--color-bg-card)", border: "1px solid var(--color-border-dark)", borderRadius: "var(--radius-md)", padding: "24px" }}>
                    <h3 style={{ fontSize: "1.2rem", marginBottom: "16px" }}>Recent Contact Submissions</h3>
                    {messages.length === 0 ? (
                      <p style={{ fontSize: "0.88rem", color: "var(--color-text-muted)" }}>No messages yet.</p>
                    ) : (
                      messages.slice(0, 5).map((m) => (
                        <div key={m.id} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid var(--color-border-subtle)", fontSize: "0.88rem" }}>
                          <div>
                            <strong>{m.name}</strong> · {m.subject}
                          </div>
                          <div style={{ color: m.read ? "var(--color-text-muted)" : "var(--color-gold)" }}>
                            {m.read ? "Read" : "Unread"}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {/* Merchandise Quick Overview on Dashboard */}
                <div style={{ background: "var(--color-bg-card)", border: "1px solid var(--color-border-dark)", borderRadius: "var(--radius-md)", padding: "24px", marginTop: "24px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px", flexWrap: "wrap", gap: "12px" }}>
                    <h3 style={{ fontSize: "1.2rem" }}>Merchandise ({merch.length})</h3>
                    <button type="button" className="btn btn-gold btn-sm" onClick={() => setTab("merch")}>
                      + Add / Manage Merch
                    </button>
                  </div>
                  <div style={{ display: "grid", gap: "12px" }}>
                    {merch.map((m) => (
                      <div key={m.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "14px", padding: "12px", borderRadius: "8px", border: "1px solid var(--color-border-subtle)", flexWrap: "wrap" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                          <img src={m.image} alt={m.name} style={{ width: "48px", height: "48px", objectFit: "cover", borderRadius: "6px" }} />
                          <div>
                            <div style={{ fontWeight: 700, fontSize: "0.95rem" }}>{m.name}</div>
                            <div style={{ fontSize: "0.8rem", color: "var(--color-text-muted)" }}>
                              ${Number(m.price).toFixed(2)} · Stock: {m.stock} · {m.available ? "Active" : "Hidden"}
                            </div>
                          </div>
                        </div>
                        <div style={{ display: "flex", gap: "8px" }}>
                          <button
                            type="button"
                            className="btn btn-outline-gold btn-sm"
                            onClick={() => {
                              setEditingMerchId(m.id);
                              setMerchForm({
                                name: m.name,
                                description: m.description,
                                price: String(m.price),
                                category: m.category,
                                image: m.image,
                                sizes: m.sizes || ALL_SIZES,
                                requiresSize: Boolean(m.requiresSize),
                                stock: String(m.stock ?? 50),
                                available: m.available !== false,
                                featured: Boolean(m.featured),
                              });
                              setTab("merch");
                            }}
                          >
                            <Pencil size={14} /> Edit
                          </button>
                          <button
                            type="button"
                            className="btn btn-burgundy btn-sm"
                            onClick={() => deleteMerch(m.id, m.name)}
                          >
                            <Trash2 size={14} /> Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* MERCH CRUD TAB */}
            {tab === "merch" && (
              <div>
                <form
                  onSubmit={saveMerch}
                  style={{ background: "var(--color-bg-card)", border: "1px solid var(--color-border-dark)", borderRadius: "var(--radius-md)", padding: "28px", marginBottom: "30px" }}
                >
                  <h3 style={{ fontSize: "1.25rem", marginBottom: "18px", display: "flex", alignItems: "center", gap: "8px" }}>
                    <Plus size={18} style={{ color: "var(--color-gold)" }} />
                    {editingMerchId ? "Edit Merchandise Item" : "Add New Merchandise"}
                  </h3>

                  <div className="form-grid-2">
                    <div className="form-group">
                      <label className="form-label">Product Name *</label>
                      <input className="form-control" required value={merchForm.name} onChange={(e) => setMerchForm({ ...merchForm, name: e.target.value })} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Price (USD) *</label>
                      <input type="number" step="0.01" className="form-control" required value={merchForm.price} onChange={(e) => setMerchForm({ ...merchForm, price: e.target.value })} />
                    </div>
                  </div>

                  <div className="form-grid-2">
                    <div className="form-group">
                      <label className="form-label">Category</label>
                      <select className="form-control" value={merchForm.category} onChange={(e) => setMerchForm({ ...merchForm, category: e.target.value })}>
                        <option value="apparel">Apparel</option>
                        <option value="keepsake">Keepsake</option>
                        <option value="bundle">Bundle</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Stock Quantity</label>
                      <input type="number" className="form-control" value={merchForm.stock} onChange={(e) => setMerchForm({ ...merchForm, stock: e.target.value })} />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Description</label>
                    <textarea rows={2} className="form-control" value={merchForm.description} onChange={(e) => setMerchForm({ ...merchForm, description: e.target.value })} />
                  </div>

                  <div className="form-grid-2">
                    <div className="form-group">
                      <label className="form-label">Image URL</label>
                      <input className="form-control" value={merchForm.image} onChange={(e) => setMerchForm({ ...merchForm, image: e.target.value })} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Upload Image (Firebase Storage)</label>
                      <input
                        type="file"
                        accept="image/*"
                        className="form-control"
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          setUploadingMerchImg(true);
                          try {
                            const url = await uploadImageToStorage(file, "products");
                            setMerchForm((prev) => ({ ...prev, image: url }));
                            notify("Image uploaded to Firebase Storage!");
                          } catch {
                            notify("Storage upload failed. Check Firebase Storage rules.");
                          } finally {
                            setUploadingMerchImg(false);
                          }
                        }}
                      />
                      {uploadingMerchImg && <span style={{ fontSize: "0.78rem", color: "var(--color-gold)" }}>Uploading...</span>}
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: "18px", flexWrap: "wrap", alignItems: "center", marginBottom: "18px" }}>
                    <label style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.86rem" }}>
                      <input type="checkbox" checked={merchForm.requiresSize} onChange={(e) => setMerchForm({ ...merchForm, requiresSize: e.target.checked, sizes: e.target.checked ? ALL_SIZES : [] })} />
                      Requires T-Shirt Size (S–XXL)
                    </label>
                    <label style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.86rem" }}>
                      <input type="checkbox" checked={merchForm.available} onChange={(e) => setMerchForm({ ...merchForm, available: e.target.checked })} />
                      Available in Store
                    </label>
                    <label style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.86rem" }}>
                      <input type="checkbox" checked={merchForm.featured} onChange={(e) => setMerchForm({ ...merchForm, featured: e.target.checked })} />
                      Featured
                    </label>
                  </div>

                  <div style={{ display: "flex", gap: "12px" }}>
                    <button type="submit" className="btn btn-gold btn-sm">
                      {editingMerchId ? "Update Merchandise" : "Create Merchandise"}
                    </button>
                    {editingMerchId && (
                      <button type="button" className="btn btn-outline-gold btn-sm" onClick={() => setEditingMerchId(null)}>
                        Cancel Edit
                      </button>
                    )}
                  </div>
                </form>

                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
                  <Search size={18} style={{ color: "var(--color-gold)" }} />
                  <input
                    className="form-control"
                    style={{ maxWidth: "360px" }}
                    placeholder="Search merchandise..."
                    value={merchSearch}
                    onChange={(e) => setMerchSearch(e.target.value)}
                  />
                </div>

                <div style={{ display: "grid", gap: "14px" }}>
                  {filteredMerch.map((m) => (
                    <div key={m.id} style={{ background: "var(--color-bg-card)", border: "1px solid var(--color-border-dark)", borderRadius: "var(--radius-md)", padding: "18px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px", flexWrap: "wrap" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                        <img src={m.image} alt={m.name} style={{ width: "56px", height: "56px", objectFit: "cover", borderRadius: "8px" }} />
                        <div>
                          <div style={{ fontWeight: 700 }}>{m.name}</div>
                          <div style={{ fontSize: "0.82rem", color: "var(--color-text-muted)" }}>
                            ${Number(m.price).toFixed(2)} · Stock: {m.stock} · {m.available ? "Active" : "Hidden"}
                          </div>
                        </div>
                      </div>
                      <div style={{ display: "flex", gap: "10px" }}>
                        <button
                          type="button"
                          className="btn btn-outline-gold btn-sm"
                          onClick={() => {
                            setEditingMerchId(m.id);
                            setMerchForm({
                              name: m.name,
                              description: m.description,
                              price: String(m.price),
                              category: m.category,
                              image: m.image,
                              sizes: m.sizes || ALL_SIZES,
                              requiresSize: Boolean(m.requiresSize),
                              stock: String(m.stock ?? 50),
                              available: m.available !== false,
                              featured: Boolean(m.featured),
                            });
                          }}
                        >
                          <Pencil size={14} /> Edit
                        </button>
                        <button
                          type="button"
                          className="btn btn-burgundy btn-sm"
                          onClick={() => deleteMerch(m.id, m.name)}
                        >
                          <Trash2 size={14} /> Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* BOOKS CRUD TAB */}
            {tab === "books" && (
              <div>
                <form
                  onSubmit={saveBook}
                  style={{ background: "var(--color-bg-card)", border: "1px solid var(--color-border-dark)", borderRadius: "var(--radius-md)", padding: "28px", marginBottom: "30px" }}
                >
                  <h3 style={{ fontSize: "1.25rem", marginBottom: "18px" }}>
                    {editingBookId ? "Edit Book / Edition" : "Add New Book / Edition"}
                  </h3>
                  <div className="form-grid-2">
                    <div className="form-group">
                      <label className="form-label">Title *</label>
                      <input className="form-control" required value={bookForm.title} onChange={(e) => setBookForm({ ...bookForm, title: e.target.value })} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Format *</label>
                      <input className="form-control" required placeholder="e.g. Deluxe Hardcover" value={bookForm.format} onChange={(e) => setBookForm({ ...bookForm, format: e.target.value })} />
                    </div>
                  </div>
                  <div className="form-grid-2">
                    <div className="form-group">
                      <label className="form-label">Price (USD)</label>
                      <input type="number" step="0.01" className="form-control" disabled={bookForm.isExternalOnly} value={bookForm.price} onChange={(e) => setBookForm({ ...bookForm, price: e.target.value })} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">External URL (e.g. Audible)</label>
                      <input className="form-control" value={bookForm.externalUrl} onChange={(e) => setBookForm({ ...bookForm, externalUrl: e.target.value })} />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Description</label>
                    <textarea rows={2} className="form-control" value={bookForm.description} onChange={(e) => setBookForm({ ...bookForm, description: e.target.value })} />
                  </div>
                  <div className="form-grid-2">
                    <div className="form-group">
                      <label className="form-label">Cover Image URL</label>
                      <input className="form-control" value={bookForm.coverImage} onChange={(e) => setBookForm({ ...bookForm, coverImage: e.target.value })} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Upload Cover (Firebase Storage)</label>
                      <input
                        type="file"
                        accept="image/*"
                        className="form-control"
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          setUploadingBookImg(true);
                          try {
                            const url = await uploadImageToStorage(file, "books");
                            setBookForm((prev) => ({ ...prev, coverImage: url }));
                            notify("Book cover uploaded!");
                          } catch {
                            notify("Upload failed.");
                          } finally {
                            setUploadingBookImg(false);
                          }
                        }}
                      />
                      {uploadingBookImg && <span style={{ fontSize: "0.78rem", color: "var(--color-gold)" }}>Uploading...</span>}
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: "18px", marginBottom: "18px", flexWrap: "wrap" }}>
                    <label style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.86rem" }}>
                      <input type="checkbox" checked={bookForm.isExternalOnly} onChange={(e) => setBookForm({ ...bookForm, isExternalOnly: e.target.checked })} />
                      External Link Only (No Cart)
                    </label>
                    <label style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.86rem" }}>
                      <input type="checkbox" checked={bookForm.available} onChange={(e) => setBookForm({ ...bookForm, available: e.target.checked })} />
                      Available
                    </label>
                  </div>
                  <div style={{ display: "flex", gap: "12px" }}>
                    <button type="submit" className="btn btn-gold btn-sm">
                      {editingBookId ? "Update Book" : "Save Book"}
                    </button>
                    {editingBookId && (
                      <button type="button" className="btn btn-outline-gold btn-sm" onClick={() => setEditingBookId(null)}>
                        Cancel
                      </button>
                    )}
                  </div>
                </form>

                <div style={{ display: "grid", gap: "14px" }}>
                  {books.map((b) => (
                    <div key={b.id} style={{ background: "var(--color-bg-card)", border: "1px solid var(--color-border-dark)", borderRadius: "var(--radius-md)", padding: "18px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px", flexWrap: "wrap" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                        <img src={b.coverImage} alt={b.title} style={{ width: "48px", height: "64px", objectFit: "cover", borderRadius: "6px" }} />
                        <div>
                          <div style={{ fontWeight: 700 }}>{b.title} ({b.format})</div>
                          <div style={{ fontSize: "0.82rem", color: "var(--color-text-muted)" }}>
                            {b.isExternalOnly ? `External: ${b.externalUrl}` : `$${Number(b.price).toFixed(2)}`} · {b.available ? "Active" : "Hidden"}
                          </div>
                        </div>
                      </div>
                      <div style={{ display: "flex", gap: "10px" }}>
                        <button
                          type="button"
                          className="btn btn-outline-gold btn-sm"
                          onClick={() => {
                            setEditingBookId(b.id);
                            setBookForm({
                              title: b.title,
                              subtitle: b.subtitle || "",
                              format: b.format,
                              description: b.description,
                              price: String(b.price),
                              coverImage: b.coverImage,
                              externalUrl: b.externalUrl || "",
                              isExternalOnly: Boolean(b.isExternalOnly),
                              available: b.available !== false,
                              featured: Boolean(b.featured),
                            });
                          }}
                        >
                          <Pencil size={14} /> Edit
                        </button>
                        <button type="button" className="btn btn-burgundy btn-sm" onClick={() => deleteBook(b.id, b.title)}>
                          <Trash2 size={14} /> Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ORDERS TAB */}
            {tab === "orders" && (
              <div>
                <div style={{ display: "flex", gap: "14px", marginBottom: "20px", flexWrap: "wrap" }}>
                  <input
                    className="form-control"
                    style={{ maxWidth: "320px" }}
                    placeholder="Search order #, name, email..."
                    value={orderSearch}
                    onChange={(e) => setOrderSearch(e.target.value)}
                  />
                  <select
                    className="form-control"
                    style={{ maxWidth: "220px" }}
                    value={orderStatusFilter}
                    onChange={(e) => setOrderStatusFilter(e.target.value)}
                  >
                    <option value="all">All Statuses</option>
                    <option value="pending">Pending</option>
                    <option value="processing">Processing</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>

                <div style={{ display: "grid", gap: "14px" }}>
                  {filteredOrders.map((o) => (
                    <div key={o.id} style={{ background: "var(--color-bg-card)", border: "1px solid var(--color-border-dark)", borderRadius: "var(--radius-md)", padding: "20px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
                      <div>
                        <div style={{ fontWeight: 700 }}>{o.orderNumber} · {o.customerName}</div>
                        <div style={{ fontSize: "0.82rem", color: "var(--color-text-muted)" }}>
                          {o.customerEmail} · ${Number(o.total).toFixed(2)} · Payment: {o.paymentStatus} · Status: <strong>{o.fulfillmentStatus}</strong>
                        </div>
                      </div>
                      <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                        <select
                          className="form-control"
                          style={{ width: "160px", padding: "8px 12px" }}
                          value={o.fulfillmentStatus}
                          onChange={(e) => updateOrderStatus(o.id, e.target.value as FulfillmentStatus)}
                        >
                          <option value="pending">Pending</option>
                          <option value="processing">Processing</option>
                          <option value="shipped">Shipped</option>
                          <option value="delivered">Delivered</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                        <button type="button" className="btn btn-outline-gold btn-sm" onClick={() => setSelectedOrder(o)}>
                          Details
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {selectedOrder && (
                  <div style={{ marginTop: "24px", background: "#141317", border: "1px solid var(--color-gold)", borderRadius: "var(--radius-md)", padding: "24px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "14px" }}>
                      <h3>Order {selectedOrder.orderNumber}</h3>
                      <button type="button" onClick={() => setSelectedOrder(null)} style={{ color: "var(--color-gold)" }}>Close ✕</button>
                    </div>
                    <p style={{ fontSize: "0.9rem", marginBottom: "8px" }}>
                      <strong>Customer:</strong> {selectedOrder.customerName} ({selectedOrder.customerEmail}, {selectedOrder.customerPhone})
                    </p>
                    <p style={{ fontSize: "0.9rem", marginBottom: "14px" }}>
                      <strong>Shipping Address:</strong> {selectedOrder.shippingAddress?.line1}, {selectedOrder.shippingAddress?.city}, {selectedOrder.shippingAddress?.state} {selectedOrder.shippingAddress?.postalCode}, {selectedOrder.shippingAddress?.country}
                    </p>
                    <div style={{ marginBottom: "12px" }}>
                      <strong>Items:</strong>
                      <ul style={{ marginTop: "6px", paddingLeft: "18px", listStyle: "disc" }}>
                        {selectedOrder.items?.map((item, idx) => (
                          <li key={idx} style={{ fontSize: "0.88rem", color: "var(--color-cream-muted)" }}>
                            {item.title} — {item.format} × {item.quantity} (${Number(item.lineTotal).toFixed(2)})
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div style={{ fontSize: "0.9rem", color: "var(--color-gold-light)" }}>
                      Subtotal: ${Number(selectedOrder.subtotal).toFixed(2)} | Shipping: ${Number(selectedOrder.shipping).toFixed(2)} | Total: ${Number(selectedOrder.total).toFixed(2)}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* MESSAGES TAB */}
            {tab === "messages" && (
              <div>
                <input
                  className="form-control"
                  style={{ maxWidth: "360px", marginBottom: "20px" }}
                  placeholder="Search messages..."
                  value={msgSearch}
                  onChange={(e) => setMsgSearch(e.target.value)}
                />

                <div style={{ display: "grid", gap: "14px" }}>
                  {filteredMessages.map((m) => (
                    <div key={m.id} style={{ background: "var(--color-bg-card)", border: `1px solid ${m.read ? "var(--color-border-dark)" : "var(--color-gold)"}`, borderRadius: "var(--radius-md)", padding: "18px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
                      <div>
                        <div style={{ fontWeight: 700 }}>{m.name} · {m.subject}</div>
                        <div style={{ fontSize: "0.82rem", color: "var(--color-text-muted)" }}>
                          {m.email} · {new Date(m.createdAt).toLocaleDateString()} · {m.read ? "Read" : "Unread"}
                        </div>
                      </div>
                      <div style={{ display: "flex", gap: "10px" }}>
                        <button type="button" className="btn btn-outline-gold btn-sm" onClick={() => setSelectedMessage(m)}>Open</button>
                        <button type="button" className="btn btn-outline-gold btn-sm" onClick={() => toggleMessageRead(m)}>
                          Mark {m.read ? "Unread" : "Read"}
                        </button>
                        <button type="button" className="btn btn-burgundy btn-sm" onClick={() => deleteMessage(m.id)}>Delete</button>
                      </div>
                    </div>
                  ))}
                </div>

                {selectedMessage && (
                  <div style={{ marginTop: "24px", background: "#141317", border: "1px solid var(--color-gold)", borderRadius: "var(--radius-md)", padding: "24px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
                      <h3>{selectedMessage.subject}</h3>
                      <button type="button" onClick={() => setSelectedMessage(null)} style={{ color: "var(--color-gold)" }}>Close ✕</button>
                    </div>
                    <p style={{ fontSize: "0.88rem", color: "var(--color-text-muted)", marginBottom: "12px" }}>
                      From: {selectedMessage.name} ({selectedMessage.email}) {selectedMessage.phone ? `· ${selectedMessage.phone}` : ""}
                    </p>
                    <p style={{ fontSize: "0.95rem", color: "var(--color-cream)", lineHeight: 1.7 }}>{selectedMessage.message}</p>
                  </div>
                )}
              </div>
            )}

            {/* SUBSCRIBERS TAB */}
            {tab === "subscribers" && (
              <div style={{ display: "grid", gap: "12px" }}>
                {subscribers.length === 0 ? (
                  <p style={{ color: "var(--color-text-muted)" }}>No Stay Connected subscribers yet.</p>
                ) : (
                  subscribers.map((s) => (
                    <div key={s.id} style={{ background: "var(--color-bg-card)", border: "1px solid var(--color-border-dark)", borderRadius: "var(--radius-md)", padding: "16px 20px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px" }}>
                      <div>
                        <div style={{ fontWeight: 700 }}>{s.email}</div>
                        <div style={{ fontSize: "0.8rem", color: "var(--color-text-muted)" }}>
                          {s.source || "Stay Connected"} · {new Date(s.createdAt).toLocaleDateString()}
                        </div>
                      </div>
                      <button
                        type="button"
                        className="btn btn-burgundy btn-sm"
                        onClick={async () => {
                          await fetch("/api/admin/subscribers", {
                            method: "DELETE",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ id: s.id }),
                          });
                          loadAll();
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* MEDIA TAB */}
            {tab === "media" && (
              <div className="values-grid">
                {[...merch.map((m) => ({ title: m.name, src: m.image })), ...books.map((b) => ({ title: b.title, src: b.coverImage }))].map((asset, i) => (
                  <div key={i} style={{ background: "var(--color-bg-card)", border: "1px solid var(--color-border-dark)", borderRadius: "var(--radius-md)", overflow: "hidden" }}>
                    <img src={asset.src} alt={asset.title} style={{ width: "100%", height: "200px", objectFit: "contain", background: "#0B0A0E" }} />
                    <div style={{ padding: "12px", fontSize: "0.84rem" }}>{asset.title}</div>
                  </div>
                ))}
              </div>
            )}

            {/* SETTINGS TAB */}
            {tab === "settings" && (
              <div style={{ background: "var(--color-bg-card)", border: "1px solid var(--color-border-dark)", borderRadius: "var(--radius-md)", padding: "28px", maxWidth: "680px" }}>
                <h3 style={{ fontSize: "1.25rem", marginBottom: "16px" }}>Environment &amp; Integration Status</h3>
                <p style={{ fontSize: "0.9rem", color: "var(--color-cream-muted)", marginBottom: "10px" }}>
                  <strong>Firebase Project ID:</strong> {process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "tanyaharis-b78c7"}
                </p>
                <p style={{ fontSize: "0.9rem", color: "var(--color-cream-muted)", marginBottom: "10px" }}>
                  <strong>Admin Email:</strong> {admin.email}
                </p>
                <p style={{ fontSize: "0.86rem", color: "var(--color-text-muted)", lineHeight: 1.7 }}>
                  To enable live Stripe payments and webhooks on Vercel, ensure <code>STRIPE_SECRET_KEY</code>, <code>STRIPE_WEBHOOK_SECRET</code>, <code>FIREBASE_ADMIN_CLIENT_EMAIL</code>, and <code>FIREBASE_ADMIN_PRIVATE_KEY</code> are set in your Vercel Environment Variables.
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
