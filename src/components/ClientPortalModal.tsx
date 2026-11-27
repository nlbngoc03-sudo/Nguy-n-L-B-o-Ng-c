import { useMemo, useState, type FormEvent } from 'react';
import { CheckCircle2, LogOut, Package, Search, X } from 'lucide-react';
import { DEMO_PORTAL_INVENTORY, type PortalInventoryRow } from '../data/warehouseData';

interface ClientPortalModalProps {
  isOpen: boolean;
  onClose: () => void;
  isLoggedIn: boolean;
  clientEmail: string;
  onLogin: (email: string) => void;
  onLogout: () => void;
}

export function ClientPortalModal({
  isOpen,
  onClose,
  isLoggedIn,
  clientEmail,
  onLogin,
  onLogout,
}: ClientPortalModalProps) {
  const [emailInput, setEmailInput] = useState('ops@centralfmcg.vn');
  const [passwordInput, setPasswordInput] = useState('••••••••••••');
  const [authError, setAuthError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [ruleFilter, setRuleFilter] = useState<'ALL' | 'FEFO' | 'FIFO'>('ALL');
  const [dispatchedSkus, setDispatchedSkus] = useState<string[]>([]);

  const filteredRows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return DEMO_PORTAL_INVENTORY.filter((row) => {
      const matchesRule = ruleFilter === 'ALL' || row.rule === ruleFilter;
      const matchesQuery =
        !q ||
        row.sku.toLowerCase().includes(q) ||
        row.productName.toLowerCase().includes(q) ||
        row.zone.toLowerCase().includes(q);
      return matchesRule && matchesQuery;
    });
  }, [searchQuery, ruleFilter]);

  const totalCbm = useMemo(
    () => DEMO_PORTAL_INVENTORY.reduce((sum, item) => sum + item.cbm, 0),
    []
  );

  if (!isOpen) return null;

  const handleLoginSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!emailInput.trim() || !passwordInput.trim()) {
      setAuthError('Please enter your client portal email and access key.');
      return;
    }
    setAuthError('');
    onLogin(emailInput.trim());
  };

  const handleDemoAccess = () => {
    setAuthError('');
    onLogin('ops@centralfmcg.vn');
  };

  const toggleDispatch = (sku: string) => {
    setDispatchedSkus((prev) =>
      prev.includes(sku) ? prev.filter((item) => item !== sku) : [...prev, sku]
    );
  };

  const renderStatusLabel = (row: PortalInventoryRow) => {
    if (dispatchedSkus.includes(row.sku)) {
      return (
        <span className="text-[12px] font-bold text-secondary">
          Dispatch Requested
        </span>
      );
    }
    if (row.status === 'Priority Dispatch') {
      return (
        <span className="text-[12px] font-bold text-status-warn-text">
          Priority Dispatch
        </span>
      );
    }
    return (
      <span className="text-[12px] font-bold text-status-ok-text">
        {row.status}
      </span>
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-primary/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="portal-modal-title"
    >
      <div className="w-full max-w-4xl bg-surface-container-lowest rounded-2xl shadow-2xl border border-border-line overflow-hidden max-h-[90vh] flex flex-col">
        {/* Modal Header */}
        <div className="bg-primary text-on-primary px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Package className="w-5 h-5 text-secondary-container shrink-0" aria-hidden="true" />
            <div>
              <h2
                id="portal-modal-title"
                className="font-display text-[17px] leading-[22px] font-bold text-on-primary"
              >
                {isLoggedIn
                  ? 'WABS Client WMS Portal — Live Stock Overview'
                  : 'WABS Client Portal Login'}
              </h2>
              <p className="text-[12px] text-on-primary-container">
                {isLoggedIn
                  ? `Signed in as ${clientEmail} · Hoa Khanh IZ Facility`
                  : '24/7 FEFO/FIFO inventory visibility for WABS Logistics clients'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Client Portal"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-on-primary-container hover:text-on-primary hover:bg-primary-container transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {!isLoggedIn ? (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              <form onSubmit={handleLoginSubmit} className="md:col-span-7 space-y-4">
                <div>
                  <label
                    className="block text-[13px] font-semibold text-primary mb-1.5"
                    htmlFor="portal-email"
                  >
                    Client Account Email
                  </label>
                  <input
                    id="portal-email"
                    type="email"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-surface text-on-surface text-[15px] border border-border-line focus:outline-none focus:ring-2 focus:ring-secondary-container"
                  />
                </div>
                <div>
                  <label
                    className="block text-[13px] font-semibold text-primary mb-1.5"
                    htmlFor="portal-pass"
                  >
                    Access Key
                  </label>
                  <input
                    id="portal-pass"
                    type="password"
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-surface text-on-surface text-[15px] border border-border-line focus:outline-none focus:ring-2 focus:ring-secondary-container"
                  />
                </div>
                {authError && (
                  <p className="text-[13px] font-medium text-status-alert-text">{authError}</p>
                )}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-primary text-on-primary text-[14px] font-bold hover:bg-primary-container transition-colors cursor-pointer"
                  >
                    Sign In to WMS
                  </button>
                  <button
                    type="button"
                    onClick={handleDemoAccess}
                    className="px-5 py-2.5 rounded-xl bg-secondary-container text-on-secondary-fixed text-[14px] font-bold hover:bg-secondary-fixed-dim transition-colors cursor-pointer"
                  >
                    Preview Demo Account
                  </button>
                </div>
              </form>

              <div className="md:col-span-5 bg-ice-blue rounded-xl p-5 space-y-2.5 border border-border-line">
                <h3 className="font-display text-[15px] font-bold text-primary">
                  Included in Client Web Portal
                </h3>
                <ul className="space-y-2 text-[13px] leading-[19px] text-on-surface-variant">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                    <span>Real-time CBM &amp; m² occupancy by rack tier</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                    <span>Automated FEFO expiry &amp; FIFO batch tracking</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                    <span>One-click outbound dispatch &amp; VAS kitting orders</span>
                  </li>
                </ul>
              </div>
            </div>
          ) : (
            <>
              {/* Account Summary Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-ice-blue rounded-xl p-4 border border-border-line">
                  <div className="text-[12px] font-bold uppercase tracking-wider text-on-surface-variant">
                    Leased Volume
                  </div>
                  <div className="font-mono text-[22px] font-bold text-primary tabular-nums mt-1">
                    {totalCbm.toFixed(1)} / 160.0 CBM
                  </div>
                </div>
                <div className="bg-ice-blue rounded-xl p-4 border border-border-line">
                  <div className="text-[12px] font-bold uppercase tracking-wider text-on-surface-variant">
                    Active Stock Rules
                  </div>
                  <div className="font-display text-[18px] font-bold text-primary mt-1">
                    FEFO &amp; FIFO Enforced
                  </div>
                </div>
                <div className="bg-ice-blue rounded-xl p-4 border border-border-line flex items-center justify-between gap-3">
                  <div>
                    <div className="text-[12px] font-bold uppercase tracking-wider text-on-surface-variant">
                      Facility Coverage
                    </div>
                    <div className="font-display text-[16px] font-bold text-status-ok-text mt-1">
                      PCCC &amp; 100% Insured
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={onLogout}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border-line bg-surface-container-lowest text-[12px] font-bold text-primary hover:bg-surface-container transition-colors cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    Sign Out
                  </button>
                </div>
              </div>

              {/* Filter Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="relative flex-1 min-w-[220px]">
                  <Search
                    className="w-4 h-4 text-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filter by SKU, product name, or rack zone..."
                    aria-label="Filter inventory"
                    className="w-full pl-9 pr-3.5 py-2 rounded-xl bg-surface text-on-surface text-[14px] border border-border-line focus:outline-none focus:ring-2 focus:ring-secondary-container"
                  />
                </div>

                <div className="inline-flex p-1 rounded-lg bg-surface-container-low border border-border-line">
                  {(['ALL', 'FEFO', 'FIFO'] as const).map((rule) => (
                    <button
                      key={rule}
                      type="button"
                      onClick={() => setRuleFilter(rule)}
                      className={`px-3 py-1.5 rounded-md text-[12px] font-bold transition-colors cursor-pointer ${
                        ruleFilter === rule
                          ? 'bg-primary text-on-primary'
                          : 'text-on-surface-variant hover:text-primary'
                      }`}
                    >
                      {rule === 'ALL' ? 'All Rules' : rule}
                    </button>
                  ))}
                </div>
              </div>

              {/* Inventory Table */}
              <div className="overflow-x-auto rounded-xl border border-border-line">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-surface-container-low text-[12px] font-bold uppercase tracking-wider text-on-surface-variant border-b border-border-line">
                      <th className="py-3 px-4">SKU / Item</th>
                      <th className="py-3 px-4">Location &amp; Batch</th>
                      <th className="py-3 px-4 text-right">Units</th>
                      <th className="py-3 px-4 text-right">Volume</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-line text-[14px]">
                    {filteredRows.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="py-8 text-center text-on-surface-variant">
                          No inventory lines match your filter.
                        </td>
                      </tr>
                    ) : (
                      filteredRows.map((row) => {
                        const isRequested = dispatchedSkus.includes(row.sku);
                        return (
                          <tr key={row.sku} className="hover:bg-ice-blue/40 transition-colors">
                            <td className="py-3 px-4">
                              <div className="font-mono text-[13px] font-bold text-primary">
                                {row.sku}
                              </div>
                              <div className="text-[13px] text-on-surface-variant">
                                {row.productName}
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              <div className="text-[13px] font-semibold text-primary">
                                {row.zone}
                              </div>
                              <div className="text-[12px] text-on-surface-variant">
                                {row.rule} · {row.batchCode} · Exp: {row.expiryDate}
                              </div>
                            </td>
                            <td className="py-3 px-4 text-right font-mono tabular-nums font-semibold text-primary">
                              {row.units.toLocaleString('en-US')}
                            </td>
                            <td className="py-3 px-4 text-right font-mono tabular-nums font-semibold text-primary">
                              {row.cbm.toFixed(1)} CBM
                            </td>
                            <td className="py-3 px-4">{renderStatusLabel(row)}</td>
                            <td className="py-3 px-4 text-right">
                              <button
                                type="button"
                                onClick={() => toggleDispatch(row.sku)}
                                className={`px-3 py-1.5 rounded-lg text-[12px] font-bold transition-colors whitespace-nowrap cursor-pointer ${
                                  isRequested
                                    ? 'bg-surface-container text-primary hover:bg-surface-container-high'
                                    : 'bg-secondary-container text-on-secondary-fixed hover:bg-secondary-fixed-dim'
                                }`}
                              >
                                {isRequested ? 'Cancel Request' : 'Queue Dispatch'}
                              </button>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
