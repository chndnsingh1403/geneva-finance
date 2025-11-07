
import React, { useMemo, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { 
  CheckCircle2, AlertTriangle, Users, FileSignature, Upload, CreditCard, Car, 
  LogIn, Bell, MessageSquare, ShieldCheck, Search, FileText, DollarSign, Repeat, Receipt, Settings
} from "lucide-react";

const STATUSES = [
  { key: "new", label: "New", tone: "bg-gray-100 text-gray-700" },
  { key: "prequal_fail", label: "Pre-Qual Failed", tone: "bg-red-100 text-red-700" },
  { key: "in_review", label: "In Review", tone: "bg-amber-100 text-amber-800" },
  { key: "approved", label: "Approved", tone: "bg-emerald-100 text-emerald-800" },
  { key: "cond_approved", label: "Conditional", tone: "bg-sky-100 text-sky-800" },
  { key: "declined", label: "Declined", tone: "bg-rose-100 text-rose-800" },
  { key: "payout", label: "Payout", tone: "bg-indigo-100 text-indigo-800" },
];

type Role = "direct" | "dealer";

const mockApps = [
  {
    id: "GF-000231",
    role: "dealer" as Role,
    applicant: "Jamie Lee",
    loanPurpose: "Used Vehicle – 2019 Corolla",
    amount: 12500,
    status: "in_review",
    created: "2025-10-12",
    introducer: "Kiwi Auto Brokers",
  },
  {
    id: "GF-000232",
    role: "direct" as Role,
    applicant: "Alex Chen",
    loanPurpose: "Debt Consolidation",
    amount: 8000,
    status: "cond_approved",
    created: "2025-10-16",
    introducer: "Direct",
  },
  {
    id: "GF-000233",
    role: "dealer" as Role,
    applicant: "Mira Patel",
    loanPurpose: "New Vehicle – 2022 EV",
    amount: 28000,
    status: "payout",
    created: "2025-10-22",
    introducer: "Aotearoa Motors",
  },
];

const statusBadge = (key: string) => {
  const s = STATUSES.find((x) => x.key === key) || STATUSES[0];
  return (
    <span className={`px-2 py-0.5 rounded text-xs font-medium ${s.tone}`}>{s.label}</span>
  );
};

function SectionTitle({ icon: Icon, title, subtitle }: { icon: any; title: string; subtitle?: string }) {
  return (
    <div className="flex items-start gap-3 mb-4">
      <div className="p-2 rounded-xl bg-gray-100"><Icon className="w-5 h-5" /></div>
      <div>
        <h3 className="text-lg font-semibold leading-tight">{title}</h3>
        {subtitle && <p className="text-sm text-gray-500">{subtitle}</p>}
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1">
      <Label className="text-xs uppercase tracking-wide text-gray-500">{label}</Label>
      {children}
    </div>
  );
}

function Toolbar({ children }: { children: React.ReactNode }) {
  return (
    <div className="toolbar">
      {children}
    </div>
  );
}

function AuthScreen({ onAuthed }: { onAuthed: (role: Role) => void }) {
  const [view, setView] = useState<"login" | "register" | "2fa" | "reset">("login");
  const [role, setRole] = useState<Role>("dealer");

  return (
    <div className="max-w-md mx-auto mt-10">
      <Card className="rounded-2xl shadow-sm">
        <CardContent className="p-6 space-y-6">
          <div className="flex items-center gap-2">
            <LogIn className="w-5 h-5" />
            <h2 className="text-xl font-semibold">{view === "login" ? "Sign in" : view === "register" ? "Register" : view === "2fa" ? "Verify Code" : "Reset Password"}</h2>
          </div>

          {view !== "2fa" && (
            <div className="grid grid-cols-2 gap-3">
              <Button variant={role === "direct" ? "default" : "secondary"} onClick={() => setRole("direct")}>Direct</Button>
              <Button variant={role === "dealer" ? "default" : "secondary"} onClick={() => setRole("dealer")}>Broker / Dealer</Button>
            </div>
          )}

          {view === "login" && (
            <div className="space-y-4">
              <Field label="Email">
                <Input placeholder="you@example.com" type="email" />
              </Field>
              <Field label="Password">
                <Input placeholder="••••••••" type="password" />
              </Field>
              <div className="flex items-center justify-between">
                <Button className="w-32" onClick={() => setView("2fa")}>Continue</Button>
                <button className="text-sm text-gray-500 hover:text-gray-800" onClick={() => setView("reset")}>Forgot password?</button>
              </div>
              <div className="text-sm">No account? <button className="underline" onClick={() => setView("register")}>Register</button></div>
            </div>
          )}

          {view === "register" && (
            <div className="space-y-4">
              <Field label="Full Name">
                <Input placeholder="Jamie Lee" />
              </Field>
              <Field label="Email">
                <Input placeholder="you@example.com" />
              </Field>
              <Field label="Password">
                <Input placeholder="Create a strong password" type="password" />
              </Field>
              <Button className="w-full" onClick={() => setView("2fa")}>Create account</Button>
              <div className="text-xs text-gray-500">By continuing you agree to the Terms and Privacy Policy.</div>
            </div>
          )}

          {view === "2fa" && (
            <div className="space-y-4">
              <p className="text-sm text-gray-600">We sent a 6-digit code to your email.</p>
              <Input placeholder="Enter code" />
              <div className="flex items-center justify-between">
                <Button className="w-32" onClick={() => onAuthed(role)}>Verify</Button>
                <button className="text-sm underline">Resend code</button>
              </div>
            </div>
          )}

          {view === "reset" && (
            <div className="space-y-4">
              <p className="text-sm text-gray-600">Enter your email, and we'll send a reset link.</p>
              <Input placeholder="you@example.com" />
              <Button className="w-full" onClick={() => setView("login")}>Send reset link</Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function Dashboard({ role, onOpenApp, onStartNew }: { role: Role; onOpenApp: (id: string) => void; onStartNew: () => void }) {
  const apps = useMemo(() => mockApps.filter(a => a.role === role), [role]);
  const [status, setStatus] = useState('all');

  return (
    <div className="space-y-4">
      <Toolbar>
        <div className="flex items-center gap-2">
          <Search className="w-4 h-4" />
          <Input placeholder="Search applications (name, ID, purpose)" className="w-72" />
        </div>
        <div className="flex items-center gap-2">
          <Select defaultValue="all" onValueChange={setStatus}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              {STATUSES.map(s => (<SelectItem key={s.key} value={s.key}>{s.label}</SelectItem>))}
            </SelectContent>
          </Select>
          <Button onClick={onStartNew}>Start New Application</Button>
        </div>
      </Toolbar>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {apps.filter(a => status==='all' || a.status===status).map(app => (
          <Card key={app.id} className="rounded-2xl border-gray-200">
            <CardContent className="p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-500">{app.id}</div>
                {statusBadge(app.status)}
              </div>
              <div>
                <div className="font-semibold">{app.applicant}</div>
                <div className="text-sm text-gray-500">{app.loanPurpose}</div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-1"><DollarSign className="w-4 h-4" />{app.amount.toLocaleString()}</div>
                <div className="text-gray-500">{app.created}</div>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="outline">{app.introducer}</Badge>
                {app.status === "cond_approved" && <Badge className="bg-sky-50 border-sky-200 text-sky-700">Conditions</Badge>}
                {app.status === "payout" && <Badge className="bg-indigo-50 border-indigo-200 text-indigo-700">Payout</Badge>}
              </div>
              <div className="flex items-center justify-end">
                <Button variant="secondary" onClick={() => onOpenApp(app.id)}>Open</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

function ApplicationIntake({ onNext }: { onNext: (data: any) => void }) {
  const [purpose, setPurpose] = useState("Auto Loan");
  return (
    <div className="grid lg:grid-cols-3 gap-6">
      <Card className="rounded-2xl lg:col-span-2">
        <CardContent className="p-6 space-y-6">
          <SectionTitle icon={Users} title="Applicant & Purpose" subtitle="Basic details to get started" />

          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Loan Purpose">
              <Select defaultValue={purpose} onValueChange={setPurpose}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Auto Loan">Auto Loan</SelectItem>
                  <SelectItem value="Debt Consolidation">Debt Consolidation</SelectItem>
                  <SelectItem value="Personal Loan">Personal Loan</SelectItem>
                </SelectContent>
              </Select>
            </Field>
            <Field label="Requested Amount (NZD)"><Input type="number" placeholder="e.g., 15000" /></Field>
            <Field label="Applicant Name"><Input placeholder="First Last" /></Field>
            <Field label="Email"><Input type="email" placeholder="applicant@example.com" /></Field>
            <Field label="Mobile"><Input placeholder="+64" /></Field>
            <Field label="Address"><Input placeholder="Lookup / Address Finder" /></Field>
          </div>

          <SectionTitle icon={ShieldCheck} title="Pre-Qualification" subtitle="Quick eligibility before full application" />
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Age"><Input type="number" placeholder="Years" /></Field>
            <Field label="Employment Status"><Input placeholder="Full-time / Part-time / Self-employed" /></Field>
            <Field label="Monthly Income (after tax)"><Input type="number" placeholder="e.g., 4200" /></Field>
            <Field label="Credit History"><Input placeholder="Good / Fair / Poor" /></Field>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Checkbox id="consent" /><Label htmlFor="consent">I consent to credit, PPSR, and ID checks</Label>
          </div>

          <div className="flex items-center justify-end gap-2">
            <Button variant="secondary">Save & Exit</Button>
            <Button onClick={() => onNext({ purpose })}>Continue</Button>
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-2xl">
        <CardContent className="p-6 space-y-5">
          <SectionTitle icon={AlertTriangle} title="Eligibility Result" subtitle="Calculated from pre-qual inputs" />
          <div className="space-y-2 text-sm">
            <div className="flex items-center justify-between"><span>Age</span><Badge>Pass</Badge></div>
            <div className="flex items-center justify-between"><span>Income</span><Badge>Pass</Badge></div>
            <div className="flex items-center justify-between"><span>Credit History</span><Badge variant="destructive">Borderline</Badge></div>
          </div>
          <div className="text-xs text-gray-500">* Example outcome — hook to Apex REST: /prequal/evaluate</div>
        </CardContent>
      </Card>
    </div>
  );
}

function ApplicationDetail({ appId, onBack }: { appId: string; onBack: () => void }) {
  const [tab, setTab] = useState("summary");

  return (
    <div className="space-y-4">
      <Toolbar>
        <div className="flex items-center gap-2">
          <Button variant="secondary" onClick={onBack}>Back</Button>
          <div className="text-sm text-gray-600">Application</div>
          <div className="font-semibold">{appId}</div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="secondary"><MessageSquare className="w-4 h-4 mr-2" />Chat</Button>
          <Button><Repeat className="w-4 h-4 mr-2" />Refresh</Button>
        </div>
      </Toolbar>

      <Tabs value={tab} onValueChange={setTab}>
        <TabsList className="flex flex-wrap">
          <TabsTrigger value="summary">Summary</TabsTrigger>
          <TabsTrigger value="afford">Affordability</TabsTrigger>
          <TabsTrigger value="securities">Securities</TabsTrigger>
          <TabsTrigger value="docs">Documents & eSign</TabsTrigger>
          <TabsTrigger value="payouts">Payout Checklist</TabsTrigger>
          <TabsTrigger value="commissions">Commissions</TabsTrigger>
          <TabsTrigger value="notifications"><Bell className="w-3 h-3 mr-1" />Notifications</TabsTrigger>
        </TabsList>

        <TabsContent value="summary" className="mt-4">
          <Card className="rounded-2xl">
            <CardContent className="p-6 space-y-4">
              <SectionTitle icon={FileText} title="Application Summary" subtitle="Key information and status" />
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
                <Field label="Applicant"><Input defaultValue="Jamie Lee" /></Field>
                <Field label="Purpose"><Input defaultValue="Used Vehicle – 2019 Corolla" /></Field>
                <Field label="Requested Amount"><Input defaultValue="12500" /></Field>
                <Field label="Introducer"><Input defaultValue="Kiwi Auto Brokers" /></Field>
                <Field label="Status"><Input defaultValue="In Review" /></Field>
                <Field label="Created"><Input defaultValue="2025-10-12" /></Field>
              </div>
              <SectionTitle icon={Users} title="Lender Notes" />
              <Textarea placeholder="Notes visible to introducer" />
              <div className="flex items-center justify-end gap-2">
                <Button variant="secondary">Save</Button>
                <Button className="bg-emerald-600 hover:bg-emerald-700 text-white"><CheckCircle2 className="w-4 h-4 mr-2" />Request Approval</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="afford" className="mt-4">
          <Card className="rounded-2xl">
            <CardContent className="p-6 space-y-6">
              <SectionTitle icon={CreditCard} title="Affordability Assessment" subtitle="Income • expenses • BNPL/CC exposure" />
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                <Field label="Monthly Income (net)"><Input defaultValue="4200" /></Field>
                <Field label="Rent/Mortgage"><Input defaultValue="1600" /></Field>
                <Field label="Utilities & Bills"><Input defaultValue="450" /></Field>
                <Field label="Food & Transport"><Input defaultValue="700" /></Field>
                <Field label="Credit Cards (limits)"><Input defaultValue="6000" /></Field>
                <Field label="BNPL Exposure (auto %)"><Input defaultValue="$300" /></Field>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="secondary"><Repeat className="w-4 h-4 mr-2" />Reset Affordability</Button>
                <Button><DollarSign className="w-4 h-4 mr-2" />Run Pricing (Tier Rules)</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="securities" className="mt-4">
          <Card className="rounded-2xl">
            <CardContent className="p-6 space-y-6">
              <SectionTitle icon={Car} title="Securities" subtitle="Vehicle checks: age, mileage, engine size; PPSR" />
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
                <Field label="Vehicle"><Input defaultValue="2019 Toyota Corolla" /></Field>
                <Field label="VIN"><Input defaultValue="JT12345NZVIN" /></Field>
                <Field label="Mileage (km)"><Input defaultValue="54000" /></Field>
                <Field label="Engine Size (L)"><Input defaultValue="1.8" /></Field>
                <Field label="PPSR Status"><Input defaultValue="Clear" /></Field>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="secondary">Run PPSR</Button>
                <Button>Driver Check</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="docs" className="mt-4">
          <div className="grid lg:grid-cols-2 gap-6">
            <Card className="rounded-2xl">
              <CardContent className="p-6 space-y-4">
                <SectionTitle icon={FileSignature} title="eDocs & eSign" subtitle="Generate loan agreements and send for e-signature" />
                <div className="grid sm:grid-cols-2 gap-4 text-sm">
                  <Field label="Document Template"><Input defaultValue="Consumer Loan Agreement v2" /></Field>
                  <Field label="Signer Email"><Input defaultValue="jamie.lee@example.com" /></Field>
                </div>
                <div className="flex items-center gap-2">
                  <Button>Generate Docs</Button>
                  <Button variant="secondary"><FileSignature className="w-4 h-4 mr-2" />Send to Secured Sign</Button>
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-2xl">
              <CardContent className="p-6 space-y-4">
                <SectionTitle icon={Upload} title="Uploads" subtitle="Bank statements, ID, proof of address" />
                <div className="space-y-3">
                  <div className="p-3 rounded-xl border border-dashed text-sm text-gray-600">Drag & drop files here</div>
                  <div className="flex items-center justify-between text-sm">
                    <span>Passport.pdf</span>
                    <Badge variant="outline">Verified</Badge>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span>Bank_Statements.zip</span>
                    <Badge>Pending</Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="secondary">Request Bank Statements</Button>
                    <Button>Refresh Status</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="payouts" className="mt-4">
          <Card className="rounded-2xl">
            <CardContent className="p-6 space-y-4">
              <SectionTitle icon={Receipt} title="Payout Checklist" subtitle="Automated where possible; manual items clearly flagged" />
              <div className="space-y-2 text-sm">
                <ChecklistItem text="Signed Loan Agreement" done />
                <ChecklistItem text="IDV (OneMatch/ApplyID) – Green" done />
                <ChecklistItem text="Security Registered (PPSR)" done />
                <ChecklistItem text="Insurance Evidence" />
                <ChecklistItem text="Dealer Remittance Details Confirmed" />
              </div>
              <div className="flex items-center justify-end gap-2">
                <Button variant="secondary">Save</Button>
                <Button>Mark Payout Complete</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="commissions" className="mt-4">
          <Card className="rounded-2xl">
            <CardContent className="p-6 space-y-4">
              <SectionTitle icon={DollarSign} title="Dealer Commissions" subtitle="Calculated as per schedule" />
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
                <Field label="Base Commission"><Input defaultValue="$350" /></Field>
                <Field label="Rate Uplift"><Input defaultValue="0.50%" /></Field>
                <Field label="Remittance Date"><Input defaultValue="2025-11-15" /></Field>
              </div>
              <Textarea placeholder="Notes / Adjustments" />
              <div className="flex items-center justify-end gap-2">
                <Button variant="secondary">Export</Button>
                <Button>Recalculate</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="mt-4">
          <Card className="rounded-2xl">
            <CardContent className="p-6 space-y-4">
              <SectionTitle icon={Bell} title="Notifications" subtitle="Portal alerts instead of email" />
              <NotificationItem title="Conditional Approval" detail="Proof of address required" tone="info" />
              <NotificationItem title="Payout Updated" detail="Awaiting insurance evidence" tone="warning" />
              <NotificationItem title="eSign Completed" detail="All parties signed" tone="success" />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function ChecklistItem({ text, done }: { text: string; done?: boolean }) {
  return (
    <div className="flex items-center gap-3 p-2 rounded-xl bg-white border">
      <div className={`w-5 h-5 rounded-full flex items-center justify-center ${done ? "bg-emerald-100" : "bg-gray-100"}`}>
        {done && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
      </div>
      <div className="text-sm">{text}</div>
    </div>
  );
}

function NotificationItem({ title, detail, tone = "info" }: { title: string; detail: string; tone?: "success" | "warning" | "info" }) {
  const toneMap: any = {
    success: "bg-emerald-50 border-emerald-200 text-emerald-800",
    warning: "bg-amber-50 border-amber-200 text-amber-800",
    info: "bg-sky-50 border-sky-200 text-sky-800",
  };
  return (
    <div className={`p-3 rounded-xl border ${toneMap[tone]} text-sm`}>
      <div className="font-medium">{title}</div>
      <div className="text-xs opacity-80">{detail}</div>
    </div>
  );
}

export default function App() {
  const [authedRole, setAuthedRole] = useState<Role | null>(null);
  const [screen, setScreen] = useState<"auth" | "dashboard" | "intake" | "detail">("auth");
  const [activeAppId, setActiveAppId] = useState<string | null>(null);

  const header = (
    <div className="sticky top-0 z-10 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 border-b">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5" />
          <div className="font-semibold">Geneva Finance Portal</div>
          {authedRole && (
            <Badge className="ml-3" variant="outline">{authedRole === "direct" ? "Direct" : "Broker / Dealer"}</Badge>
          )}
        </div>
        {authedRole && (
          <div className="flex items-center gap-2">
            <Button variant="secondary" size="sm" onClick={() => setScreen("dashboard")}>Dashboard</Button>
            <Button size="sm" onClick={() => setScreen("intake")}>New Application</Button>
            <Button variant="secondary" size="sm"><Settings className="w-4 h-4 mr-1" />Settings</Button>
          </div>
        )}
      </div>
    </div>
  );

  const content = (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {screen === "auth" && <AuthScreen onAuthed={(role) => { setAuthedRole(role); setScreen("dashboard"); }} />}
      {screen === "dashboard" && authedRole && (
        <Dashboard
          role={authedRole}
          onOpenApp={(id) => { setActiveAppId(id); setScreen("detail"); }}
          onStartNew={() => setScreen("intake")}
        />
      )}
      {screen === "intake" && <ApplicationIntake onNext={() => setScreen("detail")} />}
      {screen === "detail" && (
        <ApplicationDetail appId={activeAppId || "GF-NEW"} onBack={() => setScreen("dashboard")} />
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {header}
      {content}
      <footer className="max-w-7xl mx-auto px-4 py-8 text-xs text-gray-500">
        <div>Prototype UI — wire to Apex REST for Pre-Qual, Application, IDV, PPSR, Credit, Docs, eSign, and Status events.</div>
      </footer>
    </div>
  );
}
