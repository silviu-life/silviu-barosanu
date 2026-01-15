"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";

// Types
type Program = "1on1" | "group" | "leadmagnet";
type PaymentStatus = "paid" | "pending" | "overdue";

interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  program: Program;
  paymentStatus: PaymentStatus;
  signupDate: string;
  workoutsCompleted: number;
  workoutsTarget: number;
  notes: string;
}

// Demo data
const demoClients: Client[] = [
  {
    id: "1",
    name: "Andrei Popescu",
    email: "andrei.popescu@email.com",
    phone: "0722 123 456",
    program: "1on1",
    paymentStatus: "paid",
    signupDate: "2024-01-15",
    workoutsCompleted: 12,
    workoutsTarget: 16,
    notes: "Obiectiv: pierdere 10kg pana in vara",
  },
  {
    id: "2",
    name: "Mihai Ionescu",
    email: "mihai.ionescu@email.com",
    phone: "0733 234 567",
    program: "group",
    paymentStatus: "pending",
    signupDate: "2024-02-01",
    workoutsCompleted: 8,
    workoutsTarget: 12,
    notes: "Prefera antrenamentele de dimineata",
  },
  {
    id: "3",
    name: "Alexandru Dumitrescu",
    email: "alex.d@email.com",
    phone: "0744 345 678",
    program: "1on1",
    paymentStatus: "overdue",
    signupDate: "2023-11-20",
    workoutsCompleted: 45,
    workoutsTarget: 16,
    notes: "Client fidel, de contactat pentru reinnoire",
  },
  {
    id: "4",
    name: "Cristian Stanescu",
    email: "cristian.s@email.com",
    phone: "0755 456 789",
    program: "leadmagnet",
    paymentStatus: "pending",
    signupDate: "2024-02-10",
    workoutsCompleted: 2,
    workoutsTarget: 8,
    notes: "Interesat de upgrade la grup",
  },
];

const STORAGE_KEY = "silviu_clients";
const AUTH_KEY = "silviu_admin_auth";
const DEFAULT_PIN = "1234";

const programLabels: Record<Program, string> = {
  "1on1": "Coaching 1:1",
  group: "Grup",
  leadmagnet: "Lead Magnet",
};

const paymentLabels: Record<PaymentStatus, string> = {
  paid: "Platit",
  pending: "In asteptare",
  overdue: "Restant",
};

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pin, setPin] = useState("");
  const [pinError, setPinError] = useState(false);
  const [clients, setClients] = useState<Client[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterProgram, setFilterProgram] = useState<Program | "all">("all");
  const [filterPayment, setFilterPayment] = useState<PaymentStatus | "all">("all");
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Form state
  const [formData, setFormData] = useState<Omit<Client, "id">>({
    name: "",
    email: "",
    phone: "",
    program: "group",
    paymentStatus: "pending",
    signupDate: new Date().toISOString().split("T")[0],
    workoutsCompleted: 0,
    workoutsTarget: 12,
    notes: "",
  });

  // Check authentication on mount
  useEffect(() => {
    const auth = sessionStorage.getItem(AUTH_KEY);
    if (auth === "true") {
      setIsAuthenticated(true);
    }
    setIsLoading(false);
  }, []);

  // Load clients from localStorage
  useEffect(() => {
    if (isAuthenticated) {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setClients(JSON.parse(stored));
      } else {
        // Seed with demo data
        localStorage.setItem(STORAGE_KEY, JSON.stringify(demoClients));
        setClients(demoClients);
      }
    }
  }, [isAuthenticated]);

  // Save clients to localStorage whenever they change
  useEffect(() => {
    if (isAuthenticated && clients.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(clients));
    }
  }, [clients, isAuthenticated]);

  // Filtered clients
  const filteredClients = useMemo(() => {
    return clients.filter((client) => {
      const matchesSearch =
        client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        client.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        client.phone.includes(searchTerm);
      const matchesProgram = filterProgram === "all" || client.program === filterProgram;
      const matchesPayment = filterPayment === "all" || client.paymentStatus === filterPayment;
      return matchesSearch && matchesProgram && matchesPayment;
    });
  }, [clients, searchTerm, filterProgram, filterPayment]);

  // Stats
  const stats = useMemo(() => {
    const totalClients = clients.length;
    const pendingPayments = clients.filter((c) => c.paymentStatus !== "paid").length;
    const totalWorkoutsThisMonth = clients.reduce((sum, c) => sum + c.workoutsCompleted, 0);
    const overdueCount = clients.filter((c) => c.paymentStatus === "overdue").length;
    return { totalClients, pendingPayments, totalWorkoutsThisMonth, overdueCount };
  }, [clients]);

  // Handlers
  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === DEFAULT_PIN) {
      sessionStorage.setItem(AUTH_KEY, "true");
      setIsAuthenticated(true);
      setPinError(false);
    } else {
      setPinError(true);
      setPin("");
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem(AUTH_KEY);
    setIsAuthenticated(false);
    setPin("");
  };

  const handleAddClient = (e: React.FormEvent) => {
    e.preventDefault();
    const newClient: Client = {
      ...formData,
      id: Date.now().toString(),
    };
    setClients([...clients, newClient]);
    setShowAddModal(false);
    resetForm();
  };

  const handleEditClient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedClient) return;
    setClients(clients.map((c) => (c.id === selectedClient.id ? { ...formData, id: selectedClient.id } : c)));
    setShowEditModal(false);
    setSelectedClient(null);
    resetForm();
  };

  const handleDeleteClient = () => {
    if (!selectedClient) return;
    setClients(clients.filter((c) => c.id !== selectedClient.id));
    setShowDeleteModal(false);
    setSelectedClient(null);
  };

  const handleWorkoutIncrement = (clientId: string) => {
    setClients(clients.map((c) => (c.id === clientId ? { ...c, workoutsCompleted: c.workoutsCompleted + 1 } : c)));
  };

  const handleTogglePayment = (clientId: string) => {
    setClients(
      clients.map((c) => {
        if (c.id !== clientId) return c;
        const statusCycle: PaymentStatus[] = ["pending", "paid", "overdue"];
        const currentIndex = statusCycle.indexOf(c.paymentStatus);
        const nextStatus = statusCycle[(currentIndex + 1) % statusCycle.length];
        return { ...c, paymentStatus: nextStatus };
      })
    );
  };

  const openEditModal = (client: Client) => {
    setSelectedClient(client);
    setFormData({
      name: client.name,
      email: client.email,
      phone: client.phone,
      program: client.program,
      paymentStatus: client.paymentStatus,
      signupDate: client.signupDate,
      workoutsCompleted: client.workoutsCompleted,
      workoutsTarget: client.workoutsTarget,
      notes: client.notes,
    });
    setShowEditModal(true);
  };

  const openDeleteModal = (client: Client) => {
    setSelectedClient(client);
    setShowDeleteModal(true);
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      program: "group",
      paymentStatus: "pending",
      signupDate: new Date().toISOString().split("T")[0],
      workoutsCompleted: 0,
      workoutsTarget: 12,
      notes: "",
    });
  };

  if (isLoading) {
    return (
      <div className="admin-loading">
        <div className="admin-loading-spinner" />
      </div>
    );
  }

  // PIN Screen
  if (!isAuthenticated) {
    return (
      <div className="admin-pin-screen">
        <div className="admin-pin-container">
          <div className="admin-pin-logo">
            <Link href="/">
              SILVIU <span>BAROSANU</span>
            </Link>
          </div>
          <div className="admin-pin-box">
            <div className="admin-pin-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
            </div>
            <h1>ADMIN ACCESS</h1>
            <p>Introdu codul PIN pentru a accesa dashboard-ul</p>
            <form onSubmit={handlePinSubmit}>
              <div className="admin-pin-input-container">
                <input
                  type="password"
                  maxLength={4}
                  value={pin}
                  onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))}
                  placeholder="••••"
                  className={pinError ? "error" : ""}
                  autoFocus
                />
                {pinError && <span className="admin-pin-error">PIN incorect</span>}
              </div>
              <button type="submit" className="admin-pin-submit">
                ACCESEAZA
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </form>
          </div>
        </div>
        <style jsx>{`
          .admin-pin-screen {
            min-height: 100vh;
            background: var(--black);
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 2rem;
            position: relative;
            overflow: hidden;
          }

          .admin-pin-screen::before {
            content: "";
            position: absolute;
            top: -50%;
            left: -50%;
            width: 200%;
            height: 200%;
            background: radial-gradient(ellipse at center, var(--red-glow) 0%, transparent 50%);
            opacity: 0.3;
            animation: rotate 30s linear infinite;
          }

          @keyframes rotate {
            from {
              transform: rotate(0deg);
            }
            to {
              transform: rotate(360deg);
            }
          }

          .admin-pin-container {
            position: relative;
            z-index: 1;
            width: 100%;
            max-width: 400px;
          }

          .admin-pin-logo {
            text-align: center;
            margin-bottom: 2rem;
          }

          .admin-pin-logo a {
            font-family: var(--font-bebas), "Bebas Neue", sans-serif;
            font-size: 1.5rem;
            color: var(--white);
            text-decoration: none;
            letter-spacing: 0.05em;
          }

          .admin-pin-logo span {
            color: var(--red);
          }

          .admin-pin-box {
            background: var(--dark);
            border: 1px solid var(--gray);
            padding: 3rem 2rem;
            text-align: center;
          }

          .admin-pin-icon {
            width: 60px;
            height: 60px;
            margin: 0 auto 1.5rem;
            background: var(--gray);
            display: flex;
            align-items: center;
            justify-content: center;
          }

          .admin-pin-icon svg {
            width: 30px;
            height: 30px;
            stroke: var(--red);
          }

          .admin-pin-box h1 {
            font-family: var(--font-bebas), "Bebas Neue", sans-serif;
            font-size: 1.75rem;
            letter-spacing: 0.1em;
            margin-bottom: 0.5rem;
          }

          .admin-pin-box p {
            color: var(--gray-light);
            font-size: 0.875rem;
            margin-bottom: 2rem;
          }

          .admin-pin-input-container {
            margin-bottom: 1.5rem;
          }

          .admin-pin-input-container input {
            width: 100%;
            padding: 1rem;
            background: var(--black);
            border: 2px solid var(--gray);
            color: var(--white);
            font-family: var(--font-bebas), "Bebas Neue", sans-serif;
            font-size: 2rem;
            text-align: center;
            letter-spacing: 1rem;
            transition: border-color 0.3s ease;
          }

          .admin-pin-input-container input:focus {
            outline: none;
            border-color: var(--red);
          }

          .admin-pin-input-container input.error {
            border-color: var(--red);
            animation: shake 0.5s ease;
          }

          @keyframes shake {
            0%,
            100% {
              transform: translateX(0);
            }
            20%,
            60% {
              transform: translateX(-5px);
            }
            40%,
            80% {
              transform: translateX(5px);
            }
          }

          .admin-pin-error {
            display: block;
            color: var(--red);
            font-size: 0.75rem;
            margin-top: 0.5rem;
          }

          .admin-pin-submit {
            display: inline-flex;
            align-items: center;
            gap: 0.75rem;
            padding: 1rem 2rem;
            background: var(--red);
            color: var(--white);
            border: none;
            font-family: var(--font-bebas), "Bebas Neue", sans-serif;
            font-size: 1.125rem;
            letter-spacing: 0.1em;
            cursor: pointer;
            transition: all 0.3s ease;
            box-shadow: 0 0 30px var(--red-glow);
          }

          .admin-pin-submit:hover {
            background: var(--red-dark);
            transform: translateY(-2px);
          }

          .admin-pin-submit svg {
            width: 18px;
            height: 18px;
          }
        `}</style>
      </div>
    );
  }

  // Dashboard
  return (
    <div className="admin-dashboard">
      {/* Header */}
      <header className="admin-header">
        <div className="admin-header-left">
          <Link href="/" className="admin-logo">
            SILVIU <span>BAROSANU</span>
          </Link>
          <span className="admin-badge">ADMIN</span>
        </div>
        <button onClick={handleLogout} className="admin-logout">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
          Logout
        </button>
      </header>

      {/* Main Content */}
      <main className="admin-main">
        {/* Stats */}
        <div className="admin-stats">
          <div className="admin-stat-card">
            <div className="admin-stat-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            </div>
            <div className="admin-stat-content">
              <span className="admin-stat-value">{stats.totalClients}</span>
              <span className="admin-stat-label">Total Clienti</span>
            </div>
          </div>
          <div className="admin-stat-card warning">
            <div className="admin-stat-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
                <line x1="1" y1="10" x2="23" y2="10" />
              </svg>
            </div>
            <div className="admin-stat-content">
              <span className="admin-stat-value">{stats.pendingPayments}</span>
              <span className="admin-stat-label">Plati in Asteptare</span>
            </div>
          </div>
          <div className="admin-stat-card danger">
            <div className="admin-stat-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
            </div>
            <div className="admin-stat-content">
              <span className="admin-stat-value">{stats.overdueCount}</span>
              <span className="admin-stat-label">Restante</span>
            </div>
          </div>
          <div className="admin-stat-card success">
            <div className="admin-stat-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
            </div>
            <div className="admin-stat-content">
              <span className="admin-stat-value">{stats.totalWorkoutsThisMonth}</span>
              <span className="admin-stat-label">Antrenamente Total</span>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="admin-filters">
          <div className="admin-search">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              placeholder="Cauta client..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="admin-filter-group">
            <select value={filterProgram} onChange={(e) => setFilterProgram(e.target.value as Program | "all")}>
              <option value="all">Toate programele</option>
              <option value="1on1">Coaching 1:1</option>
              <option value="group">Grup</option>
              <option value="leadmagnet">Lead Magnet</option>
            </select>
            <select value={filterPayment} onChange={(e) => setFilterPayment(e.target.value as PaymentStatus | "all")}>
              <option value="all">Toate statusurile</option>
              <option value="paid">Platit</option>
              <option value="pending">In asteptare</option>
              <option value="overdue">Restant</option>
            </select>
          </div>
          <button className="admin-add-btn" onClick={() => setShowAddModal(true)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            Adauga Client
          </button>
        </div>

        {/* Client List */}
        <div className="admin-table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Client</th>
                <th>Program</th>
                <th>Status Plata</th>
                <th>Antrenamente</th>
                <th>Data Inscriere</th>
                <th>Actiuni</th>
              </tr>
            </thead>
            <tbody>
              {filteredClients.map((client) => (
                <tr key={client.id}>
                  <td>
                    <div className="client-info">
                      <div className="client-avatar">{client.name.charAt(0)}</div>
                      <div className="client-details">
                        <span className="client-name">{client.name}</span>
                        <span className="client-email">{client.email}</span>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className={`program-badge ${client.program}`}>{programLabels[client.program]}</span>
                  </td>
                  <td>
                    <button
                      className={`payment-badge ${client.paymentStatus}`}
                      onClick={() => handleTogglePayment(client.id)}
                      title="Click pentru a schimba statusul"
                    >
                      {paymentLabels[client.paymentStatus]}
                    </button>
                  </td>
                  <td>
                    <div className="workout-progress">
                      <span className="workout-count">
                        {client.workoutsCompleted}/{client.workoutsTarget}
                      </span>
                      <div className="workout-bar">
                        <div
                          className="workout-bar-fill"
                          style={{
                            width: `${Math.min((client.workoutsCompleted / client.workoutsTarget) * 100, 100)}%`,
                          }}
                        />
                      </div>
                      <button className="workout-add" onClick={() => handleWorkoutIncrement(client.id)} title="+1 Antrenament">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <line x1="12" y1="5" x2="12" y2="19" />
                          <line x1="5" y1="12" x2="19" y2="12" />
                        </svg>
                      </button>
                    </div>
                  </td>
                  <td>
                    <span className="signup-date">{new Date(client.signupDate).toLocaleDateString("ro-RO")}</span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button className="action-btn edit" onClick={() => openEditModal(client)} title="Editeaza">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                          <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                        </svg>
                      </button>
                      <button className="action-btn delete" onClick={() => openDeleteModal(client)} title="Sterge">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polyline points="3 6 5 6 21 6" />
                          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredClients.length === 0 && (
            <div className="admin-empty">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="12" r="10" />
                <line x1="8" y1="15" x2="16" y2="15" />
                <line x1="9" y1="9" x2="9.01" y2="9" />
                <line x1="15" y1="9" x2="15.01" y2="9" />
              </svg>
              <p>Nu exista clienti care sa corespunda criteriilor</p>
            </div>
          )}
        </div>
      </main>

      {/* Add/Edit Modal */}
      {(showAddModal || showEditModal) && (
        <div className="admin-modal-overlay" onClick={() => (showAddModal ? setShowAddModal(false) : setShowEditModal(false))}>
          <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-header">
              <h2>{showAddModal ? "ADAUGA CLIENT" : "EDITEAZA CLIENT"}</h2>
              <button
                className="admin-modal-close"
                onClick={() => (showAddModal ? setShowAddModal(false) : setShowEditModal(false))}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
            <form onSubmit={showAddModal ? handleAddClient : handleEditClient} className="admin-modal-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Nume *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Nume complet"
                  />
                </div>
                <div className="form-group">
                  <label>Email *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="email@exemplu.ro"
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Telefon *</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="07XX XXX XXX"
                  />
                </div>
                <div className="form-group">
                  <label>Data Inscriere</label>
                  <input
                    type="date"
                    value={formData.signupDate}
                    onChange={(e) => setFormData({ ...formData, signupDate: e.target.value })}
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Program</label>
                  <select
                    value={formData.program}
                    onChange={(e) => setFormData({ ...formData, program: e.target.value as Program })}
                  >
                    <option value="1on1">Coaching 1:1</option>
                    <option value="group">Grup</option>
                    <option value="leadmagnet">Lead Magnet</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Status Plata</label>
                  <select
                    value={formData.paymentStatus}
                    onChange={(e) => setFormData({ ...formData, paymentStatus: e.target.value as PaymentStatus })}
                  >
                    <option value="paid">Platit</option>
                    <option value="pending">In asteptare</option>
                    <option value="overdue">Restant</option>
                  </select>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Antrenamente Completate</label>
                  <input
                    type="number"
                    min="0"
                    value={formData.workoutsCompleted}
                    onChange={(e) => setFormData({ ...formData, workoutsCompleted: parseInt(e.target.value) || 0 })}
                  />
                </div>
                <div className="form-group">
                  <label>Target Antrenamente/Luna</label>
                  <input
                    type="number"
                    min="1"
                    value={formData.workoutsTarget}
                    onChange={(e) => setFormData({ ...formData, workoutsTarget: parseInt(e.target.value) || 12 })}
                  />
                </div>
              </div>
              <div className="form-group full">
                <label>Note</label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Observatii, obiective, preferinte..."
                  rows={3}
                />
              </div>
              <div className="form-actions">
                <button
                  type="button"
                  className="btn-cancel"
                  onClick={() => {
                    showAddModal ? setShowAddModal(false) : setShowEditModal(false);
                    resetForm();
                  }}
                >
                  Anuleaza
                </button>
                <button type="submit" className="btn-submit">
                  {showAddModal ? "Adauga Client" : "Salveaza Modificari"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      {showDeleteModal && selectedClient && (
        <div className="admin-modal-overlay" onClick={() => setShowDeleteModal(false)}>
          <div className="admin-modal admin-modal-delete" onClick={(e) => e.stopPropagation()}>
            <div className="delete-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="12" r="10" />
                <line x1="15" y1="9" x2="9" y2="15" />
                <line x1="9" y1="9" x2="15" y2="15" />
              </svg>
            </div>
            <h2>STERGE CLIENT</h2>
            <p>
              Esti sigur ca vrei sa stergi clientul <strong>{selectedClient.name}</strong>? Aceasta actiune nu poate fi anulata.
            </p>
            <div className="delete-actions">
              <button className="btn-cancel" onClick={() => setShowDeleteModal(false)}>
                Anuleaza
              </button>
              <button className="btn-delete" onClick={handleDeleteClient}>
                Sterge Client
              </button>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .admin-dashboard {
          min-height: 100vh;
          background: var(--black);
        }

        .admin-loading {
          min-height: 100vh;
          background: var(--black);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .admin-loading-spinner {
          width: 40px;
          height: 40px;
          border: 3px solid var(--gray);
          border-top-color: var(--red);
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }

        /* Header */
        .admin-header {
          background: var(--dark);
          border-bottom: 1px solid var(--gray);
          padding: 1rem 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          position: sticky;
          top: 0;
          z-index: 100;
        }

        .admin-header-left {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .admin-logo {
          font-family: var(--font-bebas), "Bebas Neue", sans-serif;
          font-size: 1.25rem;
          color: var(--white);
          text-decoration: none;
          letter-spacing: 0.05em;
        }

        .admin-logo span {
          color: var(--red);
        }

        .admin-badge {
          padding: 0.25rem 0.75rem;
          background: var(--red);
          color: var(--white);
          font-family: var(--font-bebas), "Bebas Neue", sans-serif;
          font-size: 0.75rem;
          letter-spacing: 0.1em;
        }

        .admin-logout {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 1rem;
          background: transparent;
          border: 1px solid var(--gray);
          color: var(--gray-light);
          font-family: var(--font-inter), "Inter", sans-serif;
          font-size: 0.875rem;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .admin-logout:hover {
          border-color: var(--red);
          color: var(--red);
        }

        .admin-logout svg {
          width: 18px;
          height: 18px;
        }

        /* Main */
        .admin-main {
          padding: 2rem;
          max-width: 1400px;
          margin: 0 auto;
        }

        /* Stats */
        .admin-stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .admin-stat-card {
          background: var(--dark);
          border: 1px solid var(--gray);
          padding: 1.5rem;
          display: flex;
          align-items: center;
          gap: 1rem;
          transition: all 0.3s ease;
        }

        .admin-stat-card:hover {
          border-color: var(--red);
          transform: translateY(-2px);
        }

        .admin-stat-icon {
          width: 50px;
          height: 50px;
          background: var(--gray);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .admin-stat-icon svg {
          width: 24px;
          height: 24px;
          stroke: var(--red);
        }

        .admin-stat-card.warning .admin-stat-icon svg {
          stroke: #f59e0b;
        }

        .admin-stat-card.danger .admin-stat-icon svg {
          stroke: #ef4444;
        }

        .admin-stat-card.success .admin-stat-icon svg {
          stroke: #22c55e;
        }

        .admin-stat-content {
          display: flex;
          flex-direction: column;
        }

        .admin-stat-value {
          font-family: var(--font-bebas), "Bebas Neue", sans-serif;
          font-size: 2rem;
          line-height: 1;
        }

        .admin-stat-label {
          color: var(--gray-light);
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        /* Filters */
        .admin-filters {
          display: flex;
          gap: 1rem;
          margin-bottom: 1.5rem;
          flex-wrap: wrap;
        }

        .admin-search {
          flex: 1;
          min-width: 250px;
          position: relative;
        }

        .admin-search svg {
          position: absolute;
          left: 1rem;
          top: 50%;
          transform: translateY(-50%);
          width: 18px;
          height: 18px;
          stroke: var(--gray-light);
        }

        .admin-search input {
          width: 100%;
          padding: 0.75rem 1rem 0.75rem 3rem;
          background: var(--dark);
          border: 1px solid var(--gray);
          color: var(--white);
          font-family: var(--font-inter), "Inter", sans-serif;
          font-size: 0.875rem;
          transition: border-color 0.3s ease;
        }

        .admin-search input:focus {
          outline: none;
          border-color: var(--red);
        }

        .admin-filter-group {
          display: flex;
          gap: 0.75rem;
        }

        .admin-filter-group select {
          padding: 0.75rem 2rem 0.75rem 1rem;
          background: var(--dark);
          border: 1px solid var(--gray);
          color: var(--white);
          font-family: var(--font-inter), "Inter", sans-serif;
          font-size: 0.875rem;
          cursor: pointer;
          appearance: none;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23888888' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 0.75rem center;
        }

        .admin-filter-group select:focus {
          outline: none;
          border-color: var(--red);
        }

        .admin-add-btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1.5rem;
          background: var(--red);
          border: none;
          color: var(--white);
          font-family: var(--font-bebas), "Bebas Neue", sans-serif;
          font-size: 1rem;
          letter-spacing: 0.05em;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .admin-add-btn:hover {
          background: var(--red-dark);
        }

        .admin-add-btn svg {
          width: 18px;
          height: 18px;
        }

        /* Table */
        .admin-table-container {
          background: var(--dark);
          border: 1px solid var(--gray);
          overflow-x: auto;
        }

        .admin-table {
          width: 100%;
          border-collapse: collapse;
        }

        .admin-table th {
          padding: 1rem;
          text-align: left;
          font-family: var(--font-bebas), "Bebas Neue", sans-serif;
          font-size: 0.875rem;
          letter-spacing: 0.1em;
          color: var(--gray-light);
          border-bottom: 1px solid var(--gray);
          white-space: nowrap;
        }

        .admin-table td {
          padding: 1rem;
          border-bottom: 1px solid var(--gray);
          vertical-align: middle;
        }

        .admin-table tr:last-child td {
          border-bottom: none;
        }

        .admin-table tr:hover {
          background: rgba(255, 255, 255, 0.02);
        }

        .client-info {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .client-avatar {
          width: 40px;
          height: 40px;
          background: var(--gray);
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: var(--font-bebas), "Bebas Neue", sans-serif;
          font-size: 1.25rem;
          color: var(--red);
        }

        .client-details {
          display: flex;
          flex-direction: column;
        }

        .client-name {
          font-weight: 500;
        }

        .client-email {
          font-size: 0.8125rem;
          color: var(--gray-light);
        }

        .program-badge {
          display: inline-block;
          padding: 0.25rem 0.75rem;
          font-size: 0.75rem;
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          border-radius: 2px;
        }

        .program-badge.1on1 {
          background: rgba(230, 57, 70, 0.2);
          color: var(--red);
        }

        .program-badge.group {
          background: rgba(59, 130, 246, 0.2);
          color: #3b82f6;
        }

        .program-badge.leadmagnet {
          background: rgba(139, 92, 246, 0.2);
          color: #8b5cf6;
        }

        .payment-badge {
          display: inline-block;
          padding: 0.25rem 0.75rem;
          font-size: 0.75rem;
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          border: none;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .payment-badge.paid {
          background: rgba(34, 197, 94, 0.2);
          color: #22c55e;
        }

        .payment-badge.pending {
          background: rgba(245, 158, 11, 0.2);
          color: #f59e0b;
        }

        .payment-badge.overdue {
          background: rgba(239, 68, 68, 0.2);
          color: #ef4444;
        }

        .payment-badge:hover {
          transform: scale(1.05);
        }

        .workout-progress {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .workout-count {
          font-family: var(--font-bebas), "Bebas Neue", sans-serif;
          font-size: 1rem;
          min-width: 45px;
        }

        .workout-bar {
          width: 80px;
          height: 6px;
          background: var(--gray);
          overflow: hidden;
        }

        .workout-bar-fill {
          height: 100%;
          background: var(--red);
          transition: width 0.3s ease;
        }

        .workout-add {
          width: 28px;
          height: 28px;
          background: var(--gray);
          border: none;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .workout-add:hover {
          background: var(--red);
        }

        .workout-add svg {
          width: 14px;
          height: 14px;
          stroke: var(--white);
        }

        .signup-date {
          color: var(--gray-light);
          font-size: 0.875rem;
        }

        .action-buttons {
          display: flex;
          gap: 0.5rem;
        }

        .action-btn {
          width: 32px;
          height: 32px;
          background: var(--gray);
          border: none;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .action-btn svg {
          width: 16px;
          height: 16px;
          stroke: var(--gray-light);
        }

        .action-btn.edit:hover {
          background: #3b82f6;
        }

        .action-btn.edit:hover svg {
          stroke: var(--white);
        }

        .action-btn.delete:hover {
          background: #ef4444;
        }

        .action-btn.delete:hover svg {
          stroke: var(--white);
        }

        .admin-empty {
          padding: 4rem 2rem;
          text-align: center;
        }

        .admin-empty svg {
          width: 60px;
          height: 60px;
          stroke: var(--gray-light);
          margin-bottom: 1rem;
        }

        .admin-empty p {
          color: var(--gray-light);
        }

        /* Modal */
        .admin-modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.8);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          z-index: 1000;
          animation: fadeIn 0.2s ease;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        .admin-modal {
          background: var(--dark);
          border: 1px solid var(--gray);
          width: 100%;
          max-width: 600px;
          max-height: 90vh;
          overflow-y: auto;
          animation: slideUp 0.3s ease;
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .admin-modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.5rem;
          border-bottom: 1px solid var(--gray);
        }

        .admin-modal-header h2 {
          font-family: var(--font-bebas), "Bebas Neue", sans-serif;
          font-size: 1.5rem;
          letter-spacing: 0.1em;
        }

        .admin-modal-close {
          width: 32px;
          height: 32px;
          background: var(--gray);
          border: none;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background 0.2s ease;
        }

        .admin-modal-close:hover {
          background: var(--red);
        }

        .admin-modal-close svg {
          width: 18px;
          height: 18px;
          stroke: var(--white);
        }

        .admin-modal-form {
          padding: 1.5rem;
        }

        .form-row {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1rem;
          margin-bottom: 1rem;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .form-group.full {
          grid-column: 1 / -1;
        }

        .form-group label {
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--gray-light);
        }

        .form-group input,
        .form-group select,
        .form-group textarea {
          padding: 0.75rem;
          background: var(--black);
          border: 1px solid var(--gray);
          color: var(--white);
          font-family: var(--font-inter), "Inter", sans-serif;
          font-size: 0.9375rem;
          transition: border-color 0.3s ease;
        }

        .form-group input:focus,
        .form-group select:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: var(--red);
        }

        .form-group textarea {
          resize: vertical;
          min-height: 80px;
        }

        .form-actions {
          display: flex;
          gap: 1rem;
          justify-content: flex-end;
          margin-top: 1.5rem;
          padding-top: 1.5rem;
          border-top: 1px solid var(--gray);
        }

        .btn-cancel {
          padding: 0.75rem 1.5rem;
          background: transparent;
          border: 1px solid var(--gray);
          color: var(--gray-light);
          font-family: var(--font-bebas), "Bebas Neue", sans-serif;
          font-size: 1rem;
          letter-spacing: 0.05em;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .btn-cancel:hover {
          border-color: var(--white);
          color: var(--white);
        }

        .btn-submit {
          padding: 0.75rem 1.5rem;
          background: var(--red);
          border: none;
          color: var(--white);
          font-family: var(--font-bebas), "Bebas Neue", sans-serif;
          font-size: 1rem;
          letter-spacing: 0.05em;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .btn-submit:hover {
          background: var(--red-dark);
        }

        /* Delete Modal */
        .admin-modal-delete {
          max-width: 400px;
          text-align: center;
          padding: 2rem;
        }

        .delete-icon {
          width: 60px;
          height: 60px;
          margin: 0 auto 1.5rem;
          background: rgba(239, 68, 68, 0.2);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .delete-icon svg {
          width: 30px;
          height: 30px;
          stroke: #ef4444;
        }

        .admin-modal-delete h2 {
          font-family: var(--font-bebas), "Bebas Neue", sans-serif;
          font-size: 1.5rem;
          letter-spacing: 0.1em;
          margin-bottom: 1rem;
        }

        .admin-modal-delete p {
          color: var(--gray-light);
          margin-bottom: 2rem;
        }

        .admin-modal-delete strong {
          color: var(--white);
        }

        .delete-actions {
          display: flex;
          gap: 1rem;
          justify-content: center;
        }

        .btn-delete {
          padding: 0.75rem 1.5rem;
          background: #ef4444;
          border: none;
          color: var(--white);
          font-family: var(--font-bebas), "Bebas Neue", sans-serif;
          font-size: 1rem;
          letter-spacing: 0.05em;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .btn-delete:hover {
          background: #dc2626;
        }

        /* Responsive */
        @media (max-width: 1024px) {
          .admin-stats {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .admin-header {
            padding: 1rem;
          }

          .admin-main {
            padding: 1rem;
          }

          .admin-stats {
            grid-template-columns: 1fr;
          }

          .admin-filters {
            flex-direction: column;
          }

          .admin-filter-group {
            width: 100%;
          }

          .admin-filter-group select {
            flex: 1;
          }

          .admin-add-btn {
            width: 100%;
            justify-content: center;
          }

          .admin-table th:nth-child(5),
          .admin-table td:nth-child(5) {
            display: none;
          }

          .form-row {
            grid-template-columns: 1fr;
          }

          .client-info {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.5rem;
          }

          .client-avatar {
            width: 32px;
            height: 32px;
            font-size: 1rem;
          }
        }
      `}</style>
    </div>
  );
}
