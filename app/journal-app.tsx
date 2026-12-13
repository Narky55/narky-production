"use client";
import HomeButton from "./home-button";
import AccountGreeting from "./account-greeting";
import BrowserDataControls from "./browser-data-controls";
import { BEHAVIOR_CATEGORIES, suggestBehaviors } from "@/lib/behavior-suggestions";
import type { AccountSettings } from "@/lib/browser-data";

import { Children, cloneElement, isValidElement, useId, useRef, useEffect, useMemo, useState } from "react";
import {
  Activity,
  BookOpen,
  CalendarDays,
  ChartNoAxesColumn,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  Download,
  FileCheck2,
  FileText,
  Fingerprint,
  Flag,
  Heart,
  History,
  Link2,
  LockKeyhole,
  Menu,
  Paperclip,
  Plus,
  Scale,
  ShieldCheck,
  Trash2,
  Upload,
  UserPlus,
  Users,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import ParentingPage from "./parenting-page";
import BrandLogo from "./brand-logo";

type Attachment = {
  id: string;
  fileName: string;
  contentType: string;
  sizeBytes: number;
  url: string;
  sha256?: string;
};
type Incident = {
  id: string;
  title: string;
  occurredAt: string;
  behaviorType: string;
  severity: number;
  notes: string;
  impact: string;
  witnesses: string;
  attachments: Attachment[];
  capturedAt?: string;
  lockedAt?: string;
  originalHash?: string;
  integrityStatus?: string;
  jurisdiction?: string;
  isSample?: boolean;
};
type CalendarEvent = {
  id: string;
  title: string;
  start: string;
  end?: string;
  location?: string;
};
type PatternFlag = {
  category: string;
  count: number;
  start: string;
  end: string;
  strategies: string[];
};
export type HouseholdMember = {
  id: string;
  name: string;
  relationship: string;
};
const categories = [...BEHAVIOR_CATEGORIES];
type GuideBehavior = {
  name: string;
  definition: string;
  examples: string[];
  document: string[];
  childImpact: string;
  strategies: string[];
};
const guideBehaviors: GuideBehavior[] = [
  {
    name: "Gaslighting",
    definition:
      "Repeatedly denying, distorting, or rewriting events in ways that cause someone to question their memory or perception.",
    examples: [
      "Denying words that appear in a saved message",
      "Insisting an event did not happen",
      "Calling a factual recollection irrational or imagined",
    ],
    document: [
      "Exact words and time",
      "Original messages or media",
      "Your contemporaneous recollection and any witnesses",
    ],
    childImpact:
      "Children may become confused about what they observed or feel pressured to reject their own perceptions.",
    strategies: [
      "Pause before replying",
      "Use brief, factual written communication when safe",
      "Preserve the original record instead of arguing about memory",
    ],
  },
  {
    name: "Coercive control",
    definition:
      "A repeated pattern of domination that restricts another person’s independence, choices, movement, communication, or daily life.",
    examples: [
      "Controlling transportation or schedules",
      "Requiring permission for ordinary decisions",
      "Punishing independent choices",
    ],
    document: [
      "The rule, demand, or restriction",
      "What happened when it was not followed",
      "Frequency, escalation, and practical impact",
    ],
    childImpact:
      "Children may experience rigid loyalty demands, fear of making choices, or restrictions on relationships and activities.",
    strategies: [
      "Keep necessary responses short and logistical",
      "Review a safety plan with a qualified advocate",
      "Avoid announcing safety or exit preparations if doing so could increase risk",
    ],
  },
  {
    name: "Emotional abuse",
    definition:
      "Behavior that repeatedly humiliates, devalues, frightens, manipulates, or undermines emotional well-being.",
    examples: [
      "Insults or degrading labels",
      "Threatening abandonment as punishment",
      "Mocking feelings or vulnerabilities",
    ],
    document: [
      "Exact language and duration",
      "Setting and people present",
      "Emotional, physical, work, or parenting impact",
    ],
    childImpact:
      "Children may show anxiety, withdrawal, aggression, sleep changes, or believe degrading communication is normal.",
    strategies: [
      "Do not debate your worth",
      "End the exchange when safe",
      "Seek support from a counselor, advocate, or trusted person",
    ],
  },
  {
    name: "Financial control",
    definition:
      "Restricting, monitoring, withholding, or exploiting money and resources to limit another person’s choices.",
    examples: [
      "Blocking account access",
      "Demanding receipts for ordinary spending",
      "Creating debt or withholding household funds",
    ],
    document: [
      "Statements, balances, transfers, and denied access",
      "Whose name is on each account",
      "Bills or necessities affected",
    ],
    childImpact:
      "Children may lose access to food, housing stability, healthcare, school needs, or activities.",
    strategies: [
      "Preserve lawful copies of records securely",
      "Use a safer device for financial planning",
      "Consult an advocate, attorney, or financial professional before confrontation if risk may increase",
    ],
  },
  {
    name: "Isolation",
    definition:
      "Limiting or interfering with contact with friends, family, coworkers, services, or other sources of support.",
    examples: [
      "Starting conflict before visits",
      "Monitoring calls",
      "Restricting work, transportation, or community involvement",
    ],
    document: [
      "Who you were prevented from contacting",
      "The stated demand or consequence",
      "Cancelled plans and repeated interference",
    ],
    childImpact:
      "Children may lose supportive relationships and become increasingly dependent on one controlling adult.",
    strategies: [
      "Reconnect discreetly with a trusted person",
      "Create a safe check-in plan",
      "Use private communication methods when monitoring is a concern",
    ],
  },
  {
    name: "Intimidation",
    definition:
      "Using gestures, property, proximity, threats, or aggressive conduct to create fear or compliance.",
    examples: [
      "Blocking a doorway",
      "Breaking or striking objects",
      "Driving dangerously during conflict",
    ],
    document: [
      "Specific actions rather than conclusions",
      "Location, witnesses, damage, and injuries",
      "Police, medical, or repair records when applicable",
    ],
    childImpact:
      "Seeing intimidation can affect a child’s sense of safety even when the conduct is not directed at them.",
    strategies: [
      "Prioritize physical safety over continuing the discussion",
      "Move toward an exit or safer area when possible",
      "Contact emergency services if danger is immediate",
    ],
  },
  {
    name: "DARVO",
    definition:
      "A response pattern of denying conduct, attacking the person raising concern, and reversing victim and offender roles.",
    examples: [
      "Denying the event, then criticizing your character",
      "Claiming your documentation is the real abuse",
      "Portraying a boundary as an attack",
    ],
    document: [
      "The original concern and response sequence",
      "Exact accusations made afterward",
      "Messages showing the role reversal",
    ],
    childImpact:
      "Children may be recruited to view the reporting parent as the problem or feel responsible for choosing sides.",
    strategies: [
      "Return once to the original practical issue",
      "Avoid defending against every accusation",
      "Keep the factual sequence together in one record",
    ],
  },
  {
    name: "Blame-shifting",
    definition:
      "Consistently assigning responsibility for one person’s choices or conduct to someone else.",
    examples: [
      "Saying an outburst was caused by your tone",
      "Blaming a missed obligation on your reminder",
      "Holding children responsible for an adult reaction",
    ],
    document: [
      "The conduct that occurred",
      "The explanation assigning blame",
      "Who made each decision and what followed",
    ],
    childImpact:
      "Children may accept responsibility for adult behavior and become hypervigilant about preventing conflict.",
    strategies: [
      "Do not accept responsibility for another adult’s choices",
      "Respond only to actionable logistics",
      "Record the sequence without arguing about intent",
    ],
  },
  {
    name: "Projection",
    definition:
      "Attributing one’s own behavior, motives, or actions to another person without supporting facts.",
    examples: [
      "Accusing you of the conduct you raised",
      "Claiming you are controlling after setting a boundary",
      "Making unsupported allegations that mirror documented behavior",
    ],
    document: [
      "The allegation and surrounding context",
      "Contradictory records",
      "Dates of related conduct",
    ],
    childImpact:
      "Children may hear confusing competing narratives or be asked to validate unsupported claims.",
    strategies: [
      "Avoid counter-accusation",
      "Ask for necessary specifics once",
      "Keep responses factual and preserve contradictory records",
    ],
  },
  {
    name: "Surveillance",
    definition:
      "Monitoring devices, accounts, location, communications, or activities in a way that removes privacy or creates fear.",
    examples: [
      "Checking location without consent",
      "Accessing private accounts",
      "Using children to report movements or conversations",
    ],
    document: [
      "Device alerts, login history, trackers, or repeated knowledge",
      "Account and location settings affected",
      "Any threats connected to monitoring",
    ],
    childImpact:
      "Children may be placed in a messenger or informant role and learn that privacy and boundaries are unsafe.",
    strategies: [
      "Review devices and accounts from a safer device",
      "Change recovery methods when safe",
      "Seek specialist safety help before removing tracking if discovery could increase danger",
    ],
  },
  {
    name: "Triangulation",
    definition:
      "Pulling a third person into conflict to pressure, compare, divide, or communicate indirectly.",
    examples: [
      "Using relatives to deliver accusations",
      "Comparing children or partners to provoke insecurity",
      "Recruiting others to take sides",
    ],
    document: [
      "Who was contacted and what was said",
      "Screenshots or direct messages",
      "How the third party’s involvement affected the event",
    ],
    childImpact:
      "Children may feel forced to carry messages, keep secrets, choose sides, or manage adult emotions.",
    strategies: [
      "Decline to communicate through children",
      "Direct necessary logistics to one written channel",
      "Do not chase every third-party claim",
    ],
  },
  {
    name: "Silent treatment",
    definition:
      "Withdrawing communication or affection as punishment, leverage, or a way to force compliance rather than taking a stated pause.",
    examples: [
      "Ignoring necessary parenting questions",
      "Refusing communication until a demand is met",
      "Extended withdrawal without a stated return time",
    ],
    document: [
      "Necessary messages sent and whether they were answered",
      "Duration and stated conditions",
      "Parenting, safety, financial, or scheduling impact",
    ],
    childImpact:
      "Children may experience uncertainty, disrupted routines, or pressure to restore communication between adults.",
    strategies: [
      "Send one concise message for necessary logistics",
      "Set a reasonable response deadline when needed",
      "Do not repeatedly pursue nonessential engagement",
    ],
  },
  {
    name: "Boundary violation",
    definition:
      "Ignoring, testing, or punishing a clearly communicated physical, emotional, digital, financial, or parenting boundary.",
    examples: [
      "Continuing after a request to pause",
      "Entering private accounts or spaces",
      "Repeatedly contacting outside agreed channels",
    ],
    document: [
      "The boundary and when it was communicated",
      "Each later violation",
      "Response, witnesses, and impact",
    ],
    childImpact:
      "Children may learn that consent, privacy, and limits do not need to be respected.",
    strategies: [
      "State the boundary once in neutral language",
      "Avoid repeated justification",
      "Use structural limits such as written channels when safe",
    ],
  },
  {
    name: "Using children as leverage",
    definition:
      "Using a child’s access, affection, information, schedule, or needs to pressure or punish the other parent.",
    examples: [
      "Threatening to withhold parenting time",
      "Questioning children for information",
      "Making children carry hostile messages",
    ],
    document: [
      "Exact words and schedule details",
      "The child’s spontaneous statements without coaching",
      "Missed exchanges, interference, and practical impact",
    ],
    childImpact:
      "Children may experience loyalty conflicts, guilt, anxiety, disrupted attachment, or responsibility for adult disputes.",
    strategies: [
      "Keep communication child-focused and factual",
      "Do not question children for evidence",
      "Use the parenting plan and a neutral written channel; seek qualified legal guidance when needed",
    ],
  },
  {
    name: "Post-separation abuse",
    definition:
      "Continuing control, harassment, intimidation, financial pressure, or legal and parenting interference after a relationship ends.",
    examples: [
      "Repeated unwanted contact",
      "Exchange conflict or schedule manipulation",
      "Misusing shared accounts, reports, or proceedings as pressure",
    ],
    document: [
      "Contact frequency and channels",
      "Parenting-plan or order provisions involved",
      "Costs, missed time, reports, witnesses, and escalation",
    ],
    childImpact:
      "Children may face unstable exchanges, divided loyalties, repeated adult conflict, or disruption of routines and services.",
    strategies: [
      "Use one documented communication channel",
      "Follow orders and agreements closely",
      "Work with an advocate or attorney on a tailored safety and documentation plan",
    ],
  },
];
const patternStrategies: Record<string, string[]> = {
  Gaslighting: [
    "Pause before replying; you do not have to resolve the disagreement immediately.",
    "Keep necessary communication brief, factual, and in writing when it is safe to do so.",
    "Respond once to the practical issue, then step away from circular arguments or repeated demands to explain.",
  ],
  "Verbal aggression": [
    "End or pause the exchange if it is safe, rather than matching the other person’s tone.",
    "Use one neutral boundary and avoid repeated explanations.",
    "Move necessary logistics to a short written message and preserve the original thread.",
  ],
  Control: [
    "Reply only to the practical information that requires a response.",
    "Avoid debating motives; keep messages short, neutral, and focused on logistics.",
    "Review privacy, location-sharing, and account access from a safe device.",
  ],
  "Financial control": [
    "Preserve statements and account records somewhere secure before raising the issue.",
    "Keep requests for necessary financial information brief and in writing.",
    "If confrontation may increase risk, speak first with a qualified advocate, attorney, or financial professional.",
  ],
  Isolation: [
    "Reconnect safely with a trusted person and agree on a private check-in plan.",
    "Use a safer device or account if communications may be monitored.",
    "Keep boundary statements simple and avoid defending every outside relationship.",
  ],
  Threats: [
    "Prioritize safety over continuing the conversation; leave or seek help if it is safe to do so.",
    "Preserve the exact language and related messages without responding at length.",
    "Contact emergency services for immediate danger or a qualified advocate for a personalized safety plan.",
  ],
  "Boundary violation": [
    "State the boundary once in clear, neutral language.",
    "Do not repeatedly justify the boundary; end the interaction when safe.",
    "Document each later violation with dates, exact words, and observable actions.",
  ],
  Other: [
    "Pause before responding and decide whether a response is necessary.",
    "Use one brief, factual message instead of repeated explanations.",
    "Preserve context and seek qualified guidance if the pattern affects safety, finances, or children.",
  ],
};
function detectPatternFlags(entries: Incident[]): PatternFlag[] {
  const windowMs = 15 * 24 * 60 * 60 * 1000;
  return categories
    .flatMap((category) => {
      const times = entries
        .filter((entry) => entry.behaviorType === category)
        .map((entry) => new Date(entry.occurredAt).getTime())
        .filter(Number.isFinite)
        .sort((a, b) => a - b);
      let best: { start: number; end: number; count: number } | undefined;
      for (let startIndex = 0; startIndex < times.length; startIndex++) {
        let endIndex = startIndex;
        while (
          endIndex + 1 < times.length &&
          times[endIndex + 1] - times[startIndex] <= windowMs
        )
          endIndex++;
        const candidate = {
          start: times[startIndex],
          end: times[endIndex],
          count: endIndex - startIndex + 1,
        };
        if (
          candidate.count >= 3 &&
          (!best ||
            candidate.count > best.count ||
            (candidate.count === best.count && candidate.end > best.end))
        )
          best = candidate;
      }
      return best
        ? [
            {
              category,
              count: best.count,
              start: new Date(best.start).toISOString(),
              end: new Date(best.end).toISOString(),
              strategies:
                patternStrategies[category] || patternStrategies.Other,
            },
          ]
        : [];
    })
    .sort(
      (a, b) =>
        b.count - a.count ||
        new Date(b.end).getTime() - new Date(a.end).getTime(),
    );
}
const exitPlanGroups = [
  {
    title: "Identity & family documents",
    items: [
      [
        "birth-certificates",
        "Photocopy birth certificates for yourself and all children",
      ],
      [
        "social-security",
        "Copy Social Security cards or record the numbers securely",
      ],
      [
        "identification",
        "Copy driver’s licenses, passports, immigration papers, and other identification",
      ],
      [
        "marriage-custody",
        "Copy marriage, divorce, custody, adoption, and parenting-plan documents",
      ],
      [
        "school-medical",
        "Copy children’s school, medical, immunization, and special-education records",
      ],
    ],
  },
  {
    title: "Money & accounts",
    items: [
      [
        "bank-statements",
        "Copy recent statements for every bank and credit-union account",
      ],
      [
        "account-numbers",
        "Record all account numbers, institutions, contact details, and whose name is on each account",
      ],
      [
        "savings-investments",
        "Document savings, retirement, pension, stock, brokerage, crypto, and college-savings accounts",
      ],
      [
        "separate-account",
        "If safe and lawful, open a separate bank account in your name",
      ],
      [
        "credit-report",
        "Obtain a current credit report and list all joint and individual debts",
      ],
      [
        "income-taxes",
        "Copy pay stubs, benefit statements, and at least three years of tax returns",
      ],
      [
        "cash-plan",
        "Set aside emergency funds in a secure place, if it is safe to do so",
      ],
    ],
  },
  {
    title: "Home, property & bills",
    items: [
      [
        "bills",
        "Document recurring bills, due dates, balances, and whose name appears on each account",
      ],
      [
        "mortgage-real-estate",
        "Copy mortgage, deed, lease, property-tax, appraisal, and other real-estate records",
      ],
      [
        "vehicles",
        "Copy vehicle titles, registrations, loan records, and insurance cards",
      ],
      [
        "insurance",
        "Copy health, life, homeowners, renters, disability, and auto insurance policies",
      ],
      [
        "valuable-property",
        "Photograph valuable household property and record serial numbers where available",
      ],
      [
        "keys",
        "Prepare essential keys, including home, vehicle, mailbox, storage, and safe-deposit keys",
      ],
    ],
  },
  {
    title: "Safety, health & logistics",
    items: [
      [
        "trusted-person",
        "Choose a trusted person and agree on a code word for help",
      ],
      [
        "safe-destination",
        "Identify a safe destination and more than one way to reach it",
      ],
      [
        "transportation",
        "Plan transportation, fuel, parking, and backup travel options",
      ],
      [
        "medications",
        "Prepare essential medications, prescriptions, glasses, and medical devices",
      ],
      [
        "go-bag",
        "Prepare clothing, chargers, children’s comfort items, and necessities in a safe location",
      ],
      ["pets", "Plan safe care and transport for pets"],
      [
        "emergency-contacts",
        "Write down important contacts in case your phone is unavailable",
      ],
    ],
  },
  {
    title: "Legal & digital protection",
    items: [
      [
        "legal-advice",
        "Speak with a qualified domestic-violence advocate or family-law attorney about local options",
      ],
      [
        "evidence-backup",
        "Back up important records and documented incidents somewhere the other person cannot access",
      ],
      [
        "passwords",
        "From a safe device, update passwords and recovery options for email, banking, cloud, and phone accounts",
      ],
      [
        "location-sharing",
        "Review location sharing, family accounts, connected devices, and shared cloud access",
      ],
      [
        "phone-plan",
        "Consider a separate phone or phone plan if your current account is monitored",
      ],
      [
        "mail",
        "Arrange a safe mailing address or secure way to receive important documents",
      ],
      [
        "work-school-plan",
        "Tell only necessary trusted contacts at work or school about relevant safety arrangements",
      ],
    ],
  },
] as const;
const demo: Incident[] = [
  {
    id: "demo-1",
    title: "Conversation about weekend plans",
    occurredAt: new Date(Date.now() - 86400000).toISOString(),
    behaviorType: "Gaslighting",
    severity: 3,
    notes:
      "I wrote down the exact words used and what I remembered from the earlier conversation.",
    impact: "Felt confused and anxious afterward.",
    witnesses: "",
    attachments: [
      {
        id: "a1",
        fileName: "message-screenshot.png",
        contentType: "image/png",
        sizeBytes: 382000,
        url: "#",
      },
    ],
  },
  {
    id: "demo-4",
    title: "Schedule conversation disputed",
    occurredAt: new Date(Date.now() - 5 * 86400000).toISOString(),
    behaviorType: "Gaslighting",
    severity: 2,
    notes:
      "The earlier written agreement was denied, so I saved the original message and recorded the exact response.",
    impact: "Needed to recheck the message thread.",
    witnesses: "",
    attachments: [],
  },
  {
    id: "demo-5",
    title: "Prior statement denied",
    occurredAt: new Date(Date.now() - 11 * 86400000).toISOString(),
    behaviorType: "Gaslighting",
    severity: 3,
    notes:
      "A prior statement was denied. I documented both accounts without continuing the argument.",
    impact: "Felt uncertain and stepped away from the exchange.",
    witnesses: "",
    attachments: [],
  },
  {
    id: "demo-2",
    title: "Repeated calls during work",
    occurredAt: new Date(Date.now() - 4 * 86400000).toISOString(),
    behaviorType: "Control",
    severity: 4,
    notes: "Seven calls in 18 minutes after I said I was in a meeting.",
    impact: "Could not focus on work.",
    witnesses: "Coworker present",
    attachments: [],
  },
  {
    id: "demo-3",
    title: "Boundary ignored",
    occurredAt: new Date(Date.now() - 8 * 86400000).toISOString(),
    behaviorType: "Boundary violation",
    severity: 2,
    notes:
      "Asked for the discussion to pause. The conversation continued for another twenty minutes.",
    impact: "Needed time alone afterward.",
    witnesses: "",
    attachments: [
      {
        id: "a2",
        fileName: "written-summary.pdf",
        contentType: "application/pdf",
        sizeBytes: 640000,
        url: "#",
      },
    ],
  },
];

export default function JournalApp({
  userName,
  signedIn,
  signInPath,
}: {
  userName: string;
  signedIn: boolean;
  signInPath: string;
}) {
  const [draft, setDraft] = useState<Record<string,string>>({});
  const [personalEntries, setEntries] = useState<Incident[]>([]),
    [showSamples, setShowSamples] = useState(!signedIn),
    [statusMessage, setStatusMessage] = useState(""),
    [search, setSearch] = useState(""),
    [filterCategory, setFilterCategory] = useState(""),
    [dateFrom, setDateFrom] = useState(""),
    [dateTo, setDateTo] = useState(""),
    [selectedRecord, setSelectedRecord] = useState<Incident | null>(null),
    [open, setOpen] = useState(false),
    [behaviorPreset, setBehaviorPreset] = useState("Other"),
    [loading, setLoading] = useState(false),
    [concealed, setConcealed] = useState(false),
    [nav, setNav] = useState(false),
    [calendarEvents, setCalendarEvents] = useState<CalendarEvent[]>([]),
    [calendarName, setCalendarName] = useState("My calendar"),
    [planOpen, setPlanOpen] = useState(false),
    [completed, setCompleted] = useState<string[]>([]),
    [view, setView] = useState<"overview" | "parenting" | "evidence" | "guide">(
      "overview",
    ),
    [members, setMembers] = useState<HouseholdMember[]>([]),
    [membersOpen, setMembersOpen] = useState(false),
    [settingsRevision, setSettingsRevision] = useState<number | null>(null);
  const saveIdentifier = useRef<string | null>(null);
  const entries = showSamples ? demo.map(e => ({...e,isSample:true})) : personalEntries;
  const load = async () => {
    if (!signedIn) return;
    try {
      const r = await fetch("/api/incidents");
      if (r.ok) {
        const data = await r.json() as Incident[];
        setEntries(data);
      } else {throw new Error("Records could not load. Please retry.");}
    } catch (error) {setStatusMessage(error instanceof Error ? error.message : "Records could not load. Please retry.");}
  };
  useEffect(() => {
    if (signedIn) {
      fetch("/api/account-settings").then(async r => {
        if (!r.ok) throw new Error("Account settings could not load. Please reload before editing.");
        const settings = await r.json() as AccountSettings & {revision:number}; setSettingsRevision(settings.revision); setMembers(settings.householdMembers);
        setCalendarEvents(settings.calendar.events); setCalendarName(settings.calendar.name);
      }).catch(e => alert(e.message));
      load();
      fetch("/api/exit-plan")
        .then((r) => (r.ok ? r.json() : []))
        .then(data => setCompleted(data as string[]))
        .catch(() => {});
    } else {
      try {
        const saved = localStorage.getItem("narky-demo-incidents");
        if (saved) {
          const data = JSON.parse(saved);
          setEntries(data.filter((entry: Incident) => !["demo-1","demo-2","demo-3","demo-4","demo-5"].includes(entry.id)));
        }
      } catch {}
    }
    if (!signedIn) try {
      const saved = localStorage.getItem("pattern-journal-calendar");
      if (saved) {
        const parsed = JSON.parse(saved);
        setCalendarEvents(parsed.events || []);
        setCalendarName(parsed.name || "My calendar");
      }
      const people = localStorage.getItem("narky-household-members");
      if (people) setMembers(JSON.parse(people));
      const plan = localStorage.getItem("narky-demo-exit-plan");
      if (!signedIn && plan) setCompleted(JSON.parse(plan));
    } catch {}
  }, [signedIn]);
  useEffect(() => {
    const section = new URLSearchParams(window.location.search).get("section");
    if (section === "parenting") setView("parenting");
    else if (section === "evidence") setView("evidence");
    else if (section === "behavior-guide") setView("guide");
    else if (section === "patterns") showOverview("patterns");
    else if (section === "exit-plan") setPlanOpen(true);
    else if (section === "household") setMembersOpen(true);
    else if (section === "conceal") setConcealed(true);
  }, []);
  useEffect(()=>{if(!concealed)return;const title=document.title;document.title="Daily Planner";return ()=>{document.title=title;};},[concealed]);
  const categoryData = useMemo(
    () =>
      categories
        .map((name) => ({
          name: name
            .replace("Financial ", "Fin. ")
            .replace("Boundary ", "Boundary "),
          count: entries.filter((e) => e.behaviorType === name).length,
        }))
        .filter((d) => d.count),
    [entries],
  );
  const trend = useMemo(
    () =>
      [...Array(8)].map((_, i) => {
        const d = new Date();
        d.setDate(d.getDate() - (7 - i) * 7);
        const end = new Date(d);
        end.setDate(end.getDate() + 7);
        return {
          week: d.toLocaleDateString(undefined, {
            month: "short",
            day: "numeric",
          }),
          count: entries.filter((e) => {
            const x = new Date(e.occurredAt);
            return x >= d && x < end;
          }).length,
        };
      }),
    [entries],
  );
  const patternFlags = useMemo(() => detectPatternFlags(entries), [entries]);
  async function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setStatusMessage("");
    try {
    const form = new FormData(e.currentTarget);
    saveIdentifier.current ||= crypto.randomUUID();
    form.set("requestId",saveIdentifier.current);
    const present = form.getAll("presentMembers").map(String);
    if (present.length) {
      const context = String(form.get("witnesses") || "").trim();
      form.set(
        "witnesses",
        `${context}${context ? "\n" : ""}Household members present: ${present.join(", ")}`,
      );
    }
    if (!signedIn) {
      const files = form
        .getAll("files")
        .filter((v) => v instanceof File && v.size > 0) as File[];
      const item: Incident = {
        id: `local-${crypto.randomUUID()}`,
        title: String(form.get("title")),
        occurredAt: new Date(String(form.get("occurredAt"))).toISOString(),
        behaviorType: String(form.get("behaviorType")),
        severity: Number(form.get("severity") || 3),
        notes: String(form.get("notes")),
        impact: String(form.get("impact") || ""),
        witnesses: String(form.get("witnesses") || ""),
        attachments: files.map((f, i) => ({
          id: `local-${i}`,
          fileName: f.name,
          contentType: f.type,
          sizeBytes: f.size,
          url: "#",
        })),
      };
      const prior = safeLocalJson("narky-demo-incidents");
      const next = [item, ...(Array.isArray(prior) ? prior : [])];
      localStorage.setItem("narky-demo-incidents", JSON.stringify(next));
      setEntries(next);
      setShowSamples(false);
      setStatusMessage("Saved on this device. Export a browser backup to keep another copy.");
      setLoading(false);
      setOpen(false);
      saveIdentifier.current = null;
      setDraft({});
      return;
    }
    const r = await fetch("/api/incidents", { method: "POST", body: form });
    setLoading(false);
    if (r.ok) {
      setOpen(false);
      saveIdentifier.current = null;
      setDraft({});
      setShowSamples(false);
      setStatusMessage("Saved to your account and locked. Original files were preserved.");
      await load();
    } else {
      setStatusMessage((await r.json() as {error?:string}).error || "Could not save the entry. Your form is still open.");
    }
    } catch (error) {setStatusMessage(error instanceof Error ? error.message : "Could not save. Your form is still open; check your connection before trying again.");}
    finally {setLoading(false);}
  }
  async function saveAccountSettings(patch: object) {
    if (settingsRevision === null) throw new Error("Account settings are still loading. Please reload before editing.");
    const response = await fetch("/api/account-settings", {method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({...patch,revision:settingsRevision})});
    const result = await response.json() as AccountSettings & {revision:number;error?:string};
    if (!response.ok) throw new Error(result.error || "Could not save account settings.");
    setSettingsRevision(result.revision);
    return result;
  }
  async function saveMembers(next: HouseholdMember[]) {
    try {
      if (signedIn) {const saved=await saveAccountSettings({householdMembers:next});setMembers(saved.householdMembers);}
      else {localStorage.setItem("narky-household-members", JSON.stringify(next));setMembers(next);}
    } catch(e) {alert(e instanceof Error?e.message:"Could not save household members.");}
  }
  async function importCalendar(file: File) {
    try {
      const text = await file.text(), events = parseIcs(text), name = file.name.replace(/\.ics$/i, "");
      if (signedIn) {const saved=await saveAccountSettings({calendar:{name,events}});setCalendarEvents(saved.calendar.events);setCalendarName(saved.calendar.name);}
      else {localStorage.setItem("pattern-journal-calendar", JSON.stringify({name,events}));setCalendarEvents(events);setCalendarName(name);}
    } catch(e) {alert(e instanceof Error?e.message:"Could not import calendar. Please keep the original file.");}
  }
  async function togglePlan(itemKey: string, value: boolean) {
    const before = completed,
      next = value
        ? [...new Set([...completed, itemKey])]
        : completed.filter((key) => key !== itemKey);
    setCompleted(next);
    if (!signedIn) {
      localStorage.setItem("narky-demo-exit-plan", JSON.stringify(next));
      return;
    }
    const r = await fetch("/api/exit-plan", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ itemKey, completed: value }),
    });
    if (!r.ok) setCompleted(before);
  }
  function showOverview(section?: "patterns" | "timeline") {
    setView("overview");
    setNav(false);
    requestAnimationFrame(() => {
      if (section) {
        const heading = [...document.querySelectorAll("h2")].find((node) =>
          node.textContent?.includes(
            section === "timeline" ? "Record timeline" : "Frequency over time",
          ),
        );
        heading?.scrollIntoView({ behavior: "smooth", block: "start" });
      } else window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
  const recent = [...entries].sort((a,b)=>Date.parse(b.occurredAt)-Date.parse(a.occurredAt)).filter(e => (!search || `${e.title} ${e.notes} ${e.witnesses}`.toLowerCase().includes(search.toLowerCase())) && (!filterCategory || e.behaviorType === filterCategory) && (!dateFrom || e.occurredAt.slice(0,10) >= dateFrom) && (!dateTo || e.occurredAt.slice(0,10) <= dateTo)),
    thisMonth = entries.filter((e) => {
      const d = new Date(e.occurredAt),
        n = new Date();
      return (
        d.getMonth() === n.getMonth() && d.getFullYear() === n.getFullYear()
      );
    }).length;
  if (concealed)
    return (
      <CalendarConceal
        events={calendarEvents}
        calendarName={calendarName}
        onImport={importCalendar}
        onReturn={() => setConcealed(false)}
      />
    );
  if (view === "parenting")
    return (
      <>{signedIn && <div className="bg-[#f4f1ec] px-4 pt-4"><AccountGreeting name={userName} className="mx-auto max-w-6xl"/></div>}<ParentingPage
        onBack={() => setView("overview")}
        onConceal={() => setConcealed(true)}
        signedIn={signedIn}
        signInPath={signInPath}
        members={members}
        onManageMembers={() => {
          setView("overview");
          setMembersOpen(true);
        }}
      /></>
    );
  if (view === "evidence")
    return (
      <>{signedIn && <div className="bg-[#f4f1ec] px-4 pt-4"><AccountGreeting name={userName} className="mx-auto max-w-6xl"/></div>}<EvidenceCenter
        entries={personalEntries}
        onBack={() => setView("overview")}
        onConceal={() => setConcealed(true)}
        signedIn={signedIn}
        signInPath={signInPath}
      /></>
    );
  if (view === "guide")
    return (
      <>{signedIn && <div className="bg-[#f4f1ec] px-4 pt-4"><AccountGreeting name={userName} className="mx-auto max-w-6xl"/></div>}<BehaviorGuidePage
        onBack={() => setView("overview")}
        onConceal={() => setConcealed(true)}
        onLog={(category) => {
          setBehaviorPreset(category);
          setOpen(true);
        }}
        dialog={
          <EntryDialog
            key={behaviorPreset}
            open={open}
            setOpen={setOpen}
            save={save}
            loading={loading}
            draft={draft} onDraftChange={setDraft}
            signedIn={signedIn}
            errorMessage={statusMessage}
            members={members}
            presetCategory={behaviorPreset}
          />
        }
      /></>
    );
  return (
    <main className="min-h-screen bg-[#f4f1ec] text-[#202522]">
      <div className="mx-auto grid min-h-screen max-w-[1500px] lg:grid-cols-[240px_1fr]">
        <aside
          className={`${nav ? "flex" : "hidden"} mobile-safe-bottom fixed inset-0 z-40 flex-col overflow-y-auto bg-[#173f3a] p-5 text-white lg:static lg:flex lg:p-6`}
        >
          <div className="flex items-center justify-between gap-3">
            <div className="max-w-[180px] rounded-2xl bg-[#f4f1ec] px-3 py-1">
              <BrandLogo className="w-full" />
            </div>
            <button
              aria-label="Close menu"
              className="grid h-11 w-11 place-items-center rounded-lg hover:bg-white/10 lg:hidden"
              onClick={() => setNav(false)}
            >
              <X />
            </button>
          </div>
          <nav className="mt-12 space-y-2">
            <HomeButton/>
            <a
              href="/why-narky"
              target="_top"
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-white/80 hover:bg-white/10 hover:text-white"
            >
              <BookOpen className="h-5 w-5" />
              Why Narky
            </a>
            <a
              href="/about"
              target="_top"
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-white/80 hover:bg-white/10 hover:text-white"
            >
              <Heart className="h-5 w-5" />
              Meet the Founder
            </a>
            <a
              href="/resources"
              target="_top"
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-white/80 hover:bg-white/10 hover:text-white"
            >
              <Users className="h-5 w-5" />
              Resources &amp; Support
            </a>
            <Nav
              icon={<Activity />}
              label="Overview"
              active={view === "overview"}
              onClick={() => showOverview()}
            />
            <Nav
              icon={<BookOpen />}
              label="Behavior Guide"
              onClick={() => {
                setView("guide");
                setNav(false);
              }}
            />
            <Nav
              icon={<FileText />}
              label="Timeline"
              onClick={() => showOverview("timeline")}
            />
            <Nav
              icon={<ChartNoAxesColumn />}
              label="Patterns"
              onClick={() => showOverview("patterns")}
            />
            <Nav
              icon={<Paperclip />}
              label="Evidence integrity"
              onClick={() => {
                setView("evidence");
                setNav(false);
              }}
            />
            <Nav
              icon={<Users />}
              label="Parenting time"
              onClick={() => {
                setView("parenting");
                setNav(false);
              }}
            />
            <Nav
              icon={<UserPlus />}
              label="Household members"
              onClick={() => {
                setMembersOpen(true);
                setNav(false);
              }}
            />
            <Nav
              icon={<ClipboardCheck />}
              label="The Receipts Checklist"
              onClick={() => {
                setPlanOpen(true);
                setNav(false);
              }}
            />
            <a href="/data" className="block rounded-xl px-3 py-3 text-sm font-semibold">Data & backups</a>
          </nav>
          <div className="mt-auto rounded-2xl bg-white/8 p-4">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <LockKeyhole className="h-4 w-4 text-[#d8b36a]" />
              {signedIn ? "Protected cloud record" : "Private demo mode"}
            </div>
            <p className="mt-2 truncate text-xs text-white/60">
              {signedIn
                ? `Signed in as ${userName}`
                : "Sample and local device data only"}
            </p>
            {signedIn ? (
              <a
                href="/signout-with-chatgpt?return_to=%2Fapp"
                target="_top"
                className="mt-3 inline-block text-xs font-semibold text-[#d8b36a] underline"
              >
                Sign out
              </a>
            ) : (
              <a
                href={signInPath}
                target="_top"
                className="mt-3 inline-block text-xs font-semibold text-[#d8b36a] underline"
              >
                Sign in for protected records
              </a>
            )}
            <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1 border-t border-white/10 pt-3 text-xs text-white/65">
              <HomeButton/>
              <a href="/privacy" target="_top">Privacy</a>
              <a href="/terms" target="_top">Terms</a>
            </div>
          </div>
        </aside>
        <section className="min-w-0 px-4 pb-12 sm:px-7 lg:px-10">
          <header className="sticky top-0 z-20 -mx-4 flex min-h-20 items-center justify-between border-b border-black/8 bg-[#f4f1ec]/95 px-4 backdrop-blur sm:-mx-7 sm:px-7 lg:static lg:mx-0 lg:px-0">
            <button
              aria-label="Open navigation"
              className="grid h-11 w-11 place-items-center rounded-lg border border-black/10 bg-white shadow-sm lg:hidden"
              onClick={() => setNav(true)}
            >
              <Menu />
            </button>
            <div className="hidden lg:block">
              <p className="text-xs font-semibold uppercase tracking-[.18em] text-[#75827d]">
                Personal record
              </p>
              <p className="font-serif text-xl">Your private overview</p>
            </div>
            <EntryDialog
              key={behaviorPreset}
              open={open}
              setOpen={setOpen}
              save={save}
              loading={loading}
              draft={draft} onDraftChange={setDraft}
              signedIn={signedIn}
              errorMessage={statusMessage}
              members={members}
              presetCategory={behaviorPreset}
            />
          </header>
          <AccountGreeting name={userName} signedIn={signedIn} className="mt-4"/>
          {!signedIn && (
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#d8b36a]/45 bg-[#fff7e5] px-4 py-3 text-sm">
              <span>
                <strong>Demo mode:</strong> Try every screen without signing in.
                Demo entries stay only in this browser and are not court-ready
                records.
              </span>
              <a
                href={signInPath}
                target="_top"
                className="rounded-lg bg-[#173f3a] px-4 py-2 font-semibold text-white"
              >
                Sign in securely
              </a>
            </div>
          )}
          <div className="mt-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h1 className="font-serif text-3xl sm:text-4xl">
                Document clearly. See the pattern.
              </h1>
              <p className="mt-2 max-w-2xl text-[#66716d]">
                Record observable events, preserve context, and review changes
                over time. This journal does not diagnose anyone.
              </p>
            </div>
            <p className="text-sm text-[#66716d]">
              Last updated{" "}
              {new Date().toLocaleDateString(undefined, {
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>
          <div className="mt-5 flex flex-wrap gap-2" aria-label="Record source">
            <Button variant={!showSamples ? "default" : "outline"} onClick={()=>setShowSamples(false)}>My records ({personalEntries.length})</Button>
            <Button variant={showSamples ? "default" : "outline"} onClick={()=>setShowSamples(true)}>Sample records</Button>
          </div>
          <p className="mt-2 text-sm text-[#66716d]">{showSamples ? "Sample records only. These examples never contribute to your personal statistics." : signedIn ? "Your account records only." : "Your records on this device only."}</p>
          {statusMessage && <p role="status" className="mt-3 rounded-xl border p-3">{statusMessage} {signedIn && <Button variant="outline" onClick={load}>Reload records</Button>}</p>}
          <div className="mt-7 grid gap-4 sm:grid-cols-3">
            <Metric
              label="Entries this month"
              value={thisMonth}
              note="Timestamped records"
            />
            <Metric
              label="Media files"
              value={entries.reduce((n, e) => n + e.attachments.length, 0)}
              note="Photos & documents"
            />
            <Metric
              label="Most frequent"
              value={
                [...categoryData].sort((a, b) => b.count - a.count)[0]?.name ||
                "—"
              }
              note={showSamples ? "Based on sample records" : "Based on your entries"}
            />
          </div>
          {patternFlags.length > 0 && <><PatternAlerts flags={patternFlags} sample={showSamples}/><div className="mt-3 flex flex-wrap gap-3">{patternFlags.map(flag=><Button key={flag.category} variant="outline" onClick={()=>{setSearch("");setFilterCategory(flag.category);setDateFrom(flag.start.slice(0,10));setDateTo(flag.end.slice(0,10));showOverview("timeline");}}>Review {flag.count} {flag.category} records · {Date.now()-Date.parse(flag.end)<=15*86400000?"Recent":"Historical"}</Button>)}</div></>}
          <div className="mt-6 grid min-w-0 gap-5 xl:grid-cols-[1.35fr_.9fr]">
            <Card title="Frequency over time" subtitle="Weekly incident count">
              <FrequencyChart data={trend} />
            </Card>
            <Card title="Behavior categories" subtitle="What you documented">
              <BehaviorChart data={categoryData} />
            </Card>
          </div>
          <section className="mt-6 overflow-hidden rounded-2xl border border-black/8 bg-[#fffdf9]">
            <div className="flex items-center justify-between border-b border-black/8 px-5 py-4">
              <div>
                <h2 className="font-serif text-xl">Record timeline</h2>
                <p className="text-sm text-[#75827d]">Newest records first</p>
              </div>
              <Button variant="ghost" onClick={() => setOpen(true)}>
                Add entry <Plus className="ml-1 h-4 w-4" />
              </Button>
            </div>
            <div className="grid gap-3 p-4 sm:grid-cols-2">
              <Input aria-label="Search records" placeholder="Search titles, details, witnesses" value={search} onChange={e=>setSearch(e.target.value)}/>
              <select aria-label="Filter category" value={filterCategory} onChange={e=>setFilterCategory(e.target.value)} className="rounded-md border p-2"><option value="">All categories</option>{categories.map(c=><option key={c}>{c}</option>)}</select>
              <label className="text-sm">From date<Input type="date" value={dateFrom} onChange={e=>setDateFrom(e.target.value)}/></label>
              <label className="text-sm">Through date<Input type="date" value={dateTo} onChange={e=>setDateTo(e.target.value)}/></label>
            </div>
            {recent.length ? (
              recent.map((item) => (
                <article
                  key={item.id}
                  className="grid gap-3 border-b border-black/6 px-5 py-5 last:border-0 sm:grid-cols-[150px_1fr_auto]"
                >
                  <div className="text-sm">
                    <p className="font-semibold">
                      {new Date(item.occurredAt).toLocaleDateString(undefined, {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </p>
                    <p className="text-[#75827d]">
                      {new Date(item.occurredAt).toLocaleTimeString([], {
                        hour: "numeric",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <button className="min-h-11 text-left font-semibold underline underline-offset-4" onClick={()=>setSelectedRecord(item)}>{item.title}</button>
                      <span className="text-xs">{recordStatus(item)}</span>
                      <span className="rounded-full bg-[#e4efe9] px-2.5 py-1 text-xs font-semibold text-[#23584f]">
                        {item.behaviorType}
                      </span>
                    </div>
                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-[#5f6965]">
                      {item.notes}
                    </p>
                  </div>
                  <div className="flex items-start gap-2">
                    {item.attachments.map((a) => (
                      <FileText key={a.id} className="h-5 w-5 text-[#2d6e64]" />
                    ))}
                    <span className="rounded-md border px-2 py-1 text-xs">
                      Severity {item.severity}/5
                    </span>
                  </div>
                </article>
              ))
            ) : (
              <div className="p-12 text-center">
                <FileText className="mx-auto text-[#9aa39f]" />
                <h3 className="mt-3 font-semibold">{entries.length ? "No matching records" : "No entries yet"}</h3>
                <p className="mt-1 text-sm text-[#75827d]">
                  {entries.length ? "Clear or adjust your search and filters to see more records." : "Add your first factual record when you’re ready."}
                </p>
              </div>
            )}
          </section>
          <Dialog open={Boolean(selectedRecord)} onOpenChange={v=>{if(!v)setSelectedRecord(null);}}><DialogContent className="max-h-[90vh] overflow-y-auto"><DialogHeader><DialogTitle>{selectedRecord?.title}</DialogTitle></DialogHeader>{selectedRecord && <div className="space-y-3 text-sm"><p>{new Date(selectedRecord.occurredAt).toLocaleString()} · {selectedRecord.behaviorType}</p><p>{recordStatus(selectedRecord)}</p><p className="whitespace-pre-wrap">{selectedRecord.notes}</p><p><strong>Impact:</strong> {selectedRecord.impact || "Not recorded"}</p><p><strong>Witnesses:</strong> {selectedRecord.witnesses || "Not recorded"}</p>{selectedRecord.originalHash && <p className="break-all">Fingerprint: {selectedRecord.originalHash}</p>}{selectedRecord.attachments.map(a=><p key={a.id}>{a.url !== "#" ? <a className="underline" href={a.url} target="_blank" rel="noopener noreferrer">{a.fileName}</a> : `${a.fileName} — file content unavailable in browser record`}</p>)}</div>}</DialogContent></Dialog>
          <section className="mt-6 rounded-2xl border border-[#2d6e64]/20 bg-[#e8f0ed] p-5 sm:flex sm:items-center sm:justify-between">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2">
                <ClipboardCheck className="h-5 w-5 text-[#2d6e64]" />
                <h2 className="font-serif text-xl">The Receipts Checklist</h2>
              </div>
              <p className="mt-2 text-sm leading-6 text-[#52635e]">
                Because the details matter: gather essential identity,
                financial, property, legal, and safety records in one discreet
                place.
              </p>
              <Progress
                value={
                  (completed.length /
                    exitPlanGroups.reduce((n,g)=>n+g.items.length,0)) *
                  100
                }
                className="mt-4 max-w-sm"
              />
              <p className="mt-2 text-xs text-[#687872]">
                {completed.length} of{" "}
                {exitPlanGroups.reduce((n,g)=>n+g.items.length,0)} receipts
                collected
              </p>
            </div>
            <Button
              className="mt-4 bg-[#173f3a] sm:mt-0"
              onClick={() => setPlanOpen(true)}
            >
              Gather the receipts
            </Button>
          </section>
          <section className="mt-6 rounded-2xl border border-[#b0445a]/20 bg-[#fff7f8] p-5 sm:flex sm:items-center sm:justify-between">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2">
                <FileCheck2 className="h-5 w-5 text-[#b0445a]" />
                <h2 className="font-serif text-xl">Evidence integrity</h2>
              </div>
              <p className="mt-2 text-sm leading-6 text-[#62565a]">
                Review locked originals, server timestamps, file fingerprints,
                pattern summaries, audit activity, and professional exports.
              </p>
            </div>
            <Button
              className="mt-4 bg-[#b0445a] hover:bg-[#96394c] sm:mt-0"
              onClick={() => setView("evidence")}
            >
              Open evidence center
            </Button>
          </section>
          <p className="mx-auto mt-8 max-w-3xl text-center text-xs leading-5 text-[#75827d]">
            If you may be in immediate danger, contact local emergency services.
            Consider speaking with a qualified advocate or counselor about a
            personalized safety plan.
          </p>
          <footer className="mt-6 flex flex-wrap justify-center gap-4 text-sm text-[#66716d]">
            <a href="/about" target="_top" className="underline">
              Meet the Founder
            </a>
            <a href="/contact" target="_top" className="underline">
              Contact &amp; Support
            </a>
            <a href="/resources" target="_top" className="underline">
              Resources &amp; Support
            </a>
            <a href="/privacy" target="_top" className="underline">
              Privacy Policy
            </a>
            <a href="/terms" target="_top" className="underline">
              Terms &amp; Conditions
            </a>
          </footer>
        </section>
      </div>
      <FloatingConcealHeart onClick={() => setConcealed(true)} />
      <HouseholdDialog
        open={membersOpen}
        setOpen={setMembersOpen}
        members={members}
        saveMembers={saveMembers}
      />
      <ExitPlanDialog
        open={planOpen}
        setOpen={setPlanOpen}
        completed={completed}
        toggle={togglePlan}
        conceal={() => {
          setPlanOpen(false);
          setConcealed(true);
        }}
      />
    </main>
  );
}
function Nav({
  icon,
  label,
  active = false,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm ${active ? "bg-white text-[#173f3a]" : "text-white/70 hover:bg-white/8"}`}
    >
      <span className="[&>svg]:h-5 [&>svg]:w-5">{icon}</span>
      {label}
    </button>
  );
}
function Metric({
  label,
  value,
  note,
}: {
  label: string;
  value: string | number;
  note: string;
}) {
  return (
    <div className="rounded-2xl border border-black/8 bg-[#fffdf9] p-5">
      <p className="text-sm text-[#75827d]">{label}</p>
      <p className="mt-2 font-serif text-3xl">{value}</p>
      <p className="mt-1 text-xs text-[#88918e]">{note}</p>
    </div>
  );
}
function Card({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-black/8 bg-[#fffdf9] p-5">
      <h2 className="font-serif text-xl">{title}</h2>
      <p className="mb-4 text-sm text-[#75827d]">{subtitle}</p>
      {children}
    </section>
  );
}
function PatternAlerts({
  flags,
  sample,
}: {
  flags: PatternFlag[];
  sample: boolean;
}) {
  return (
    <section
      className="mt-6 rounded-2xl border-2 border-[#b42318]/35 bg-[#fff1f0] p-4 shadow-sm sm:p-6"
      aria-live="polite"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        <div className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-[#b42318] px-3 py-2 text-sm font-bold text-white">
          <Flag className="h-4 w-4 fill-current" />
          Pattern detected
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-serif text-2xl text-[#7a271a]">
              Repeated behavior in your records
            </h2>
            {sample && (
              <span className="rounded-full border border-[#b42318]/25 bg-white px-2.5 py-1 text-xs font-semibold text-[#8f2d22]">
                Sample data
              </span>
            )}
          </div>
          <p className="mt-2 text-sm leading-6 text-[#7a3a32]">
            Narky found the same behavior category at least three times within a
            rolling 15-day period. This is a documentation alert—not a diagnosis
            or legal conclusion.
          </p>
          <div className="mt-4 space-y-4">
            {flags.map((flag) => (
              <article
                key={flag.category}
                className="rounded-xl border border-[#b42318]/20 bg-white/75 p-4"
              >
                <p className="font-bold text-[#7a271a]">
                  {flag.category}: {flag.count} entries within 15 days
                </p>
                <p className="mt-1 text-xs font-medium text-[#8b554e]">
                  {new Date(flag.start).toLocaleDateString(undefined, {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}{" "}
                  –{" "}
                  {new Date(flag.end).toLocaleDateString(undefined, {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </p>
                <h3 className="mt-4 text-sm font-bold text-[#57221b]">
                  Ways to reduce engagement, when safe
                </h3>
                <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-6 text-[#5f3a35]">
                  {flag.strategies.map((strategy) => (
                    <li key={strategy}>{strategy}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mt-4 text-xs leading-5 text-[#7a3a32]">
            <strong>Safety note:</strong> Reducing engagement may not be safe in
            every situation. If you may be in immediate danger, contact local
            emergency services or a qualified domestic-violence advocate.
          </p>
        </div>
      </div>
    </section>
  );
}
function FrequencyChart({ data }: { data: { week: string; count: number }[] }) {
  const max = Math.max(1, ...data.map((item) => item.count));
  return (
    <div
      className="grid h-[255px] grid-cols-8 items-end gap-1.5 border-b border-[#d8d4cd] pt-7 sm:gap-3"
      role="img"
      aria-label={`Weekly incident counts: ${data.map((item) => `${item.week}, ${item.count}`).join("; ")}`}
    >
      {data.map((item) => (
        <div
          key={item.week}
          className="flex h-full min-w-0 flex-col items-center justify-end"
        >
          <span className="mb-1 text-xs font-semibold text-[#2d6e64]">
            {item.count}
          </span>
          <div
            className="w-full max-w-12 rounded-t-md bg-[#2d6e64] transition-all"
            style={{
              height: item.count
                ? `${Math.max(12, (item.count / max) * 78)}%`
                : "3px",
            }}
          />
          <span className="mt-2 w-full truncate text-center text-[10px] text-[#75827d] sm:text-xs">
            {item.week}
          </span>
        </div>
      ))}
    </div>
  );
}
function BehaviorChart({ data }: { data: { name: string; count: number }[] }) {
  const max = Math.max(1, ...data.map((item) => item.count));
  if (!data.length)
    return (
      <div className="grid h-[255px] place-items-center rounded-xl bg-[#f4f1ec] p-5 text-center text-sm text-[#66716d]">
        Add an incident category to begin this chart.
      </div>
    );
  return (
    <div
      className="flex min-h-[255px] flex-col justify-center gap-4"
      role="img"
      aria-label={`Behavior category counts: ${data.map((item) => `${item.name}, ${item.count}`).join("; ")}`}
    >
      {data.map((item) => (
        <div key={item.name}>
          <div className="mb-1 flex items-center justify-between gap-3 text-sm">
            <span className="min-w-0 truncate text-[#46534e]">{item.name}</span>
            <strong className="shrink-0 text-[#173f3a]">{item.count}</strong>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-[#ece8df]">
            <div
              className="h-full rounded-full bg-[#d8b36a]"
              style={{ width: `${Math.max(10, (item.count / max) * 100)}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
function BehaviorGuidePage({
  onBack,
  onConceal,
  onLog,
  dialog,
}: {
  onBack: () => void;
  onConceal: () => void;
  onLog: (category: string) => void;
  dialog: React.ReactNode;
}) {
  const [query, setQuery] = useState("");
  const shown = guideBehaviors.filter((item) =>
    `${item.name} ${item.definition} ${item.examples.join(" ")}`
      .toLowerCase()
      .includes(query.toLowerCase()),
  );
  return (
    <main className="min-h-screen bg-[#f4f1ec] px-4 pb-16 text-[#202522] sm:px-7 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <header className="sticky top-0 z-20 -mx-4 flex min-h-20 items-center justify-between gap-3 border-b border-black/8 bg-[#f4f1ec]/95 px-4 backdrop-blur sm:-mx-7 sm:px-7 lg:-mx-10 lg:px-10">
          <div className="flex items-center gap-2">
            <HomeButton/>
            <Button variant="outline" onClick={onBack}>
              Back to overview
            </Button>
          </div>
          {dialog}
        </header>
        <section className="py-8 sm:py-12">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-[.18em] text-[#b0445a]">
                Education &amp; documentation
              </p>
              <h1 className="mt-2 font-serif text-4xl text-[#173f3a] sm:text-5xl">
                Behavior Guide
              </h1>
              <p className="mt-4 max-w-3xl text-base leading-7 text-[#5f6965]">
                Learn how commonly reported patterns may appear, what observable
                facts to preserve, and ways to reduce engagement when safe.
                These descriptions do not diagnose a person or determine that
                abuse occurred.
              </p>
            </div>
            <div className="w-full lg:max-w-sm">
              <Label htmlFor="guide-search">Search the guide</Label>
              <Input
                id="guide-search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="mt-2 bg-white"
                placeholder="Try gaslighting, money, children…"
              />
            </div>
          </div>
          <div className="mt-6 rounded-2xl border border-[#d8b36a]/40 bg-[#fff8e8] p-4 text-sm leading-6 text-[#625633]">
            <strong>Use the guide as a documentation aid.</strong> Record exact
            words, observable actions, dates, context, people present, and
            impact. If reducing engagement or documenting could increase danger,
            prioritize safety and speak with a qualified advocate.
          </div>
          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            {shown.map((item) => (
              <article
                key={item.name}
                className="overflow-hidden rounded-2xl border border-black/8 bg-[#fffdf9] shadow-sm"
              >
                <div className="border-b border-black/8 p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="font-serif text-2xl text-[#173f3a]">
                        {item.name}
                      </h2>
                      <p className="mt-2 leading-7 text-[#5f6965]">
                        {item.definition}
                      </p>
                    </div>
                    <BookOpen className="h-6 w-6 shrink-0 text-[#b0445a]" />
                  </div>
                </div>
                <div className="space-y-5 p-5 text-sm leading-6">
                  <GuideList
                    title="Observable examples"
                    items={item.examples}
                  />
                  <GuideList title="What to document" items={item.document} />
                  <div>
                    <h3 className="font-bold text-[#173f3a]">
                      Possible impact on children
                    </h3>
                    <p className="mt-1 text-[#5f6965]">{item.childImpact}</p>
                  </div>
                  <GuideList
                    title="Ways to navigate, when safe"
                    items={item.strategies}
                  />
                  <Button
                    className="w-full bg-[#b0445a] hover:bg-[#96394c]"
                    onClick={() => onLog(item.name)}
                  >
                    <Plus className="mr-2 h-4 w-4" />
                    Log this behavior
                  </Button>
                </div>
              </article>
            ))}
            {!shown.length && (
              <div className="rounded-2xl border border-dashed border-[#173f3a]/25 bg-white p-10 text-center text-[#66716d] lg:col-span-2">
                No guide topics match that search.
              </div>
            )}
          </div>
          <p className="mx-auto mt-8 max-w-3xl text-center text-xs leading-5 text-[#75827d]">
            If you may be in immediate danger, contact local emergency services.
            A domestic-violence advocate can help create a personalized safety
            plan.
          </p>
        </section>
      </div>
      <FloatingConcealHeart onClick={onConceal} />
    </main>
  );
}
function GuideList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="font-bold text-[#173f3a]">{title}</h3>
      <ul className="mt-1 list-disc space-y-1 pl-5 text-[#5f6965]">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
function EntryDialog({
  open,
  setOpen,
  save,
  loading,
  members,
  presetCategory = "Other",
  signedIn = false,
  errorMessage = "",
  draft = {},
  onDraftChange,
}: {
  open: boolean;
  setOpen: (v: boolean) => void;
  save: (e: React.FormEvent<HTMLFormElement>) => void;
  loading: boolean;
  members: HouseholdMember[];
  presetCategory?: string;
  signedIn?: boolean;
  errorMessage?: string;
  draft?: Record<string,string>;
  onDraftChange?: (draft:Record<string,string>)=>void;
}) {
  const [details, setDetails] = useState(""),
    [category, setCategory] = useState(presetCategory),
    [suggestionsRequested, setSuggestionsRequested] = useState(false);
  const suggestions = useMemo(() => suggestionsRequested ? suggestBehaviors(details) : [], [details, suggestionsRequested]);
  useEffect(() => {if(open) {setDetails(draft.notes || "");setCategory(draft.behaviorType || presetCategory);setSuggestionsRequested(false);}}, [open, presetCategory]);
  const now = new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 16);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-[#173f3a] text-white hover:bg-[#23584f]">
          <Plus className="mr-1 h-4 w-4" />
          New entry
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[92vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl">
            Add a factual record
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={save} onChange={e=>{const form=new FormData(e.currentTarget);onDraftChange?.(Object.fromEntries([...form.entries()].filter(([,v])=>typeof v==="string")) as Record<string,string>);}} className="mt-2 grid gap-5">
          <p className="rounded-xl bg-[#edf4f1] p-3 text-sm text-[#31574f]">
            {signedIn ? "After saving, the original record receives a server timestamp and fingerprint and is locked. Add corrections as a new entry." : "This entry will be saved in this browser only. It receives no independent server timestamp or fingerprint. Browser clearing can erase it; export a backup."}
          </p>
          <p className="text-xs text-[#66716d]">Unsaved text stays in this open tab while you navigate. Reloading clears the draft. Reselect files if you close the form.</p>
          {errorMessage && <p role="status" className="rounded-xl border p-3 text-sm">{errorMessage}</p>}
          <Field label="Short title">
            <Input name="title" defaultValue={draft.title || ""} required placeholder="What happened?" />
          </Field>
          <Field label="Details">
            <Textarea
              name="notes"
              value={details}
              onChange={e => setDetails(e.target.value)}
              required
              rows={5}
              placeholder="Record observable facts and exact language where possible."
            />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Date and time">
              <Input
                name="occurredAt"
                type="datetime-local"
                defaultValue={draft.occurredAt || now}
                required
              />
            </Field>

          </div>
          {members.length > 0 && (
            <Field label="Who was present?">
              <div className="flex flex-wrap gap-2">
                {members.map((person) => (
                  <label
                    key={person.id}
                    className="flex cursor-pointer items-center gap-2 rounded-full border border-[#173f3a]/20 bg-white px-3 py-2 text-sm"
                  >
                    <Checkbox name="presentMembers" value={person.name} />
                    <span>{person.name}</span>
                  </label>
                ))}
              </div>
            </Field>
          )}
          <section className="rounded-xl border border-[#173f3a]/20 bg-[#edf4f1] p-4" aria-label="Behavior category suggestions">
            <h3 className="font-semibold text-[#173f3a]">Not sure which category fits?</h3>
            <p className="mt-2 text-sm leading-6 text-[#52635e]">Describe what happened, then ask for suggestions. Narky checks the wording on your device and explains categories that may fit. Confirm a suggestion or choose your own category.</p>
            <Button type="button" variant="outline" className="mt-3" disabled={details.trim().length < 15} onClick={() => setSuggestionsRequested(true)}>Suggest a category</Button>
            {suggestionsRequested && <div className="mt-4 space-y-3" aria-live="polite">
              {suggestions.length ? suggestions.map(suggestion => <article key={suggestion.category} className="rounded-lg border border-[#173f3a]/15 bg-white p-3">
                <p className="font-semibold text-[#173f3a]">Possible category: {suggestion.category}</p>
                <p className="mt-1 text-sm leading-6 text-[#52635e]">{suggestion.explanation}</p>
                <p className="mt-2 text-xs text-[#66716d]">Wording matched: “{suggestion.matchedText}”</p>
                <Button type="button" size="sm" variant="outline" className="mt-3" onClick={() => {setCategory(suggestion.category);onDraftChange?.({...draft,behaviorType:suggestion.category});}}>{category === suggestion.category ? "Selected category" : "Use this category"}</Button>
              </article>) : <p className="text-sm leading-6 text-[#52635e]">There is not enough specific wording for a reliable suggestion. You can keep “Other,” choose a category, or add the exact words and actions. No suggestion does not mean the behavior was harmless.</p>}
              <p className="text-xs leading-5 text-[#66716d]">These wording-based suggestions can miss context or be wrong. They do not diagnose anyone or determine that abuse occurred. Only the category you choose is saved and used in pattern counts.</p>
            </div>}
          </section>
            <Field label="Behavior category">
              <select
                name="behaviorType"
                value={category}
                onChange={e => setCategory(e.target.value)}
                className="h-10 w-full rounded-md border bg-white px-3 text-sm"
              >
                {categories.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </Field>
          <details className="rounded-xl border p-3"><summary className="cursor-pointer py-2 font-semibold">Optional impact, witnesses and files</summary>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            <Field label="Impact on you">
              <Textarea
                name="impact"
                defaultValue={draft.impact || ""}
                rows={3}
                placeholder="Emotional, physical, financial, work…"
              />
            </Field>
            <Field label="Other witnesses or context">
              <Textarea
                name="witnesses"
                defaultValue={draft.witnesses || ""}
                rows={3}
                placeholder="Names, location, related events…"
              />
            </Field>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Personal impact: 1 low, 3 moderate, 5 very high">
              <input
                name="severity"
                type="range"
                min="1"
                max="5"
                defaultValue={draft.severity || "3"}
                className="w-full accent-[#2d6e64]"
              />
            </Field>
            <Field label="State or jurisdiction">
              <Input defaultValue={draft.jurisdiction || ""} name="jurisdiction" placeholder="Georgia, for example" />
            </Field>
          </div>
          <Field label="Photos, screenshots and documents">
            <Input
              name="files"
              type="file"
              multiple
              disabled={!signedIn}
              accept="image/*,.pdf,.doc,.docx,.txt"
            />
            <p className="mt-1 text-xs text-[#75827d]">
              {signedIn ? "Photos, PDFs, Word documents and text files. Original contents, metadata and fingerprints are preserved. Up to 100 MB each." : "File uploads require account storage. Keep your originals separately; browser records do not preserve uploaded file contents."}
            </p>
          </Field>
          </details>
          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>
            <Button disabled={loading} className="bg-[#173f3a]">
              {loading ? "Saving…" : signedIn ? "Save and lock record" : "Save on this device"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  const id = useId();
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      {Children.map(children, child => isValidElement(child) && ((typeof child.type === "string" && ["input","select","textarea"].includes(child.type)) || child.type === Input || child.type === Textarea) ? cloneElement(child as React.ReactElement<any>, {id, "aria-label": label}) : child)}
    </div>
  );
}

function FloatingConcealHeart({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      aria-label="Quick conceal"
      title="Quick conceal"
      className="fixed right-3 top-1/2 z-[70] grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border-[3px] border-white bg-[#b0445a] text-white shadow-[0_8px_28px_rgba(87,23,38,.35)] transition hover:scale-110 focus:outline-none focus:ring-4 focus:ring-[#b0445a]/30 sm:right-4 sm:h-14 sm:w-14 sm:border-4"
    >
      <Heart className="h-6 w-6 fill-current sm:h-7 sm:w-7" />
    </button>
  );
}

function HouseholdDialog({
  open,
  setOpen,
  members,
  saveMembers,
}: {
  open: boolean;
  setOpen: (v: boolean) => void;
  members: HouseholdMember[];
  saveMembers: (v: HouseholdMember[]) => void;
}) {
  const [name, setName] = useState(""),
    [relationship, setRelationship] = useState("Child");
  function add() {
    const clean = name.trim();
    if (!clean) return;
    saveMembers([
      ...members,
      { id: `person-${Date.now()}`, name: clean, relationship },
    ]);
    setName("");
  }
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl">
            Household members
          </DialogTitle>
        </DialogHeader>
        <p className="text-sm leading-6 text-[#66716d]">
          Add children or other household members once. Their names become
          quick-tap options in parenting-time and incident logs.
        </p>
        <div className="grid gap-3 sm:grid-cols-[1fr_150px_auto]">
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Name"
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                add();
              }
            }}
          />
          <select
            value={relationship}
            onChange={(e) => setRelationship(e.target.value)}
            className="h-10 rounded-md border bg-white px-3 text-sm"
          >
            <option>Child</option>
            <option>Adult</option>
            <option>Other</option>
          </select>
          <Button onClick={add} className="bg-[#173f3a]">
            <UserPlus className="mr-1 h-4 w-4" />
            Add
          </Button>
        </div>
        <div className="space-y-2">
          {members.map((person) => (
            <div
              key={person.id}
              className="flex items-center justify-between rounded-xl border bg-[#fffdf9] p-3"
            >
              <div>
                <p className="font-semibold">{person.name}</p>
                <p className="text-xs text-[#75827d]">{person.relationship}</p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                aria-label={`Remove ${person.name}`}
                onClick={() =>
                  saveMembers(members.filter((item) => item.id !== person.id))
                }
              >
                <Trash2 className="h-4 w-4 text-[#b0445a]" />
              </Button>
            </div>
          ))}
          {!members.length && (
            <div className="rounded-xl bg-[#f4f1ec] p-6 text-center text-sm text-[#75827d]">
              No household members added yet.
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

function EvidenceCenter({
  entries,
  onBack,
  onConceal,
  signedIn,
  signInPath,
}: {
  entries: Incident[];
  onBack: () => void;
  onConceal: () => void;
  signedIn: boolean;
  signInPath: string;
}) {
  const [audit, setAudit] = useState<
      {
        id: string;
        action: string;
        serverTimestamp: string;
        details?: Record<string, unknown>;
      }[]
    >([]);
  useEffect(() => {
    if (signedIn)
      fetch("/api/audit")
        .then((r) => (r.ok ? r.json() : []))
        .then(data => setAudit(data as any[]))
        .catch(() => setAudit([]));
  }, [signedIn]);
  const real = entries.filter((e) => !e.isSample && !["demo-1","demo-2","demo-3","demo-4","demo-5"].includes(e.id)),
    counts = categories
      .map((name) => ({
        name,
        count: real.filter((e) => e.behaviorType === name).length,
      }))
      .filter((x) => x.count)
      .sort((a, b) => b.count - a.count),
    top = counts[0];
  const locked = real.filter(isLocked).length,
    media = real.flatMap((e) => e.attachments),
    fingerprinted = media.filter((m) => m.sha256).length;
  const strategies: Record<string, string> = {
    Gaslighting:
      "Record exact statements, preserve original messages, and note conflicting accounts without debating them inside the entry.",
    Control:
      "Review privacy settings, identify a trusted contact, and document repeated monitoring, restrictions, or demands.",
    "Financial control":
      "Preserve account statements and document access restrictions, unexplained transfers, or withheld resources.",
    Isolation:
      "Record attempts to limit contact, transportation, work, family relationships, or access to support.",
    Threats:
      "Preserve exact language and related media. Consider a personalized safety plan with a qualified advocate.",
    "Boundary violation":
      "State the boundary, record how it was communicated, and document each later violation factually.",
    "Verbal aggression":
      "Record exact words, duration, witnesses, and any effect on children, work, sleep, or safety.",
    Other:
      "Describe observable conduct, preserve context, and connect related events through dates and people involved.",
  };
  return (
    <main className="min-h-screen bg-[#f4f1ec] px-4 pb-12 text-[#202522] sm:px-8">
      <FloatingConcealHeart onClick={onConceal} />
      <div className="mx-auto max-w-6xl">
        <header className="flex h-20 items-center justify-between border-b border-black/8">
          <div className="flex items-center gap-3">
            <HomeButton/>
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-sm font-semibold"
            >
              <X className="h-4 w-4" />
              Close evidence center
            </button>
          </div>
        </header>
        <section className="mt-8">
          <p className="text-xs font-semibold uppercase tracking-[.18em] text-[#b0445a]">
            Evidence integrity
          </p>
          <h1 className="mt-2 font-serif text-4xl">
            From individual events to a documented pattern
          </h1>
          <p className="mt-3 max-w-3xl leading-7 text-[#66716d]">
            Narky preserves observable facts first, then organizes frequency,
            escalation, timelines, behavior categories, affected people, and
            supporting media across personal, parenting, and workplace settings.
            It can help show clear, consistent, observable patterns for
            professional review. It does not diagnose a person or determine
            whether abuse or unlawful conduct occurred.
          </p>
        </section>
        <div className="mt-7 grid gap-4 sm:grid-cols-3">
          <IntegrityMetric
            icon={<LockKeyhole />}
            label="Locked originals"
            value={`${locked}/${real.length}`}
            note="No silent edits"
          />
          <IntegrityMetric
            icon={<Fingerprint />}
            label="Fingerprinted media"
            value={`${fingerprinted}/${media.length}`}
            note="SHA-256 file identity"
          />
          <IntegrityMetric
            icon={<History />}
            label="Audit events"
            value={audit.length}
            note="Server-timestamped activity"
          />
        </div>
        <div className="mt-6 grid gap-5 lg:grid-cols-[1.15fr_.85fr]">
          <section className="rounded-2xl border border-black/8 bg-[#fffdf9] p-5">
            <div className="flex items-center gap-2">
              <ChartNoAxesColumn className="h-5 w-5 text-[#b0445a]" />
              <h2 className="font-serif text-xl">Pattern summary</h2>
            </div>
            {real.length ? (
              <>
                <p className="mt-3 text-sm leading-6 text-[#66716d]">
                  Your chronology contains{" "}
                  <strong>
                    {real.length} recorded event{real.length === 1 ? "" : "s"}
                  </strong>
                  .{" "}
                  {top ? (
                    <>
                      The most frequently documented category is{" "}
                      <strong>{top.name}</strong>, appearing {top.count} time
                      {top.count === 1 ? "" : "s"}.
                    </>
                  ) : (
                    "Add behavior categories to compare repetition over time."
                  )}
                </p>
                <div className="mt-5 space-y-3">
                  {counts.slice(0, 6).map((item) => (
                    <div key={item.name}>
                      <div className="flex justify-between text-sm">
                        <span>{item.name}</span>
                        <strong>{item.count}</strong>
                      </div>
                      <div className="mt-1 h-2 overflow-hidden rounded-full bg-[#ece8df]">
                        <div
                          className="h-full rounded-full bg-[#b0445a]"
                          style={{
                            width: `${Math.max(12, (item.count / Math.max(1, real.length)) * 100)}%`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <p className="mt-4 rounded-xl bg-[#f4f1ec] p-5 text-sm leading-6 text-[#66716d]">
                Your pattern summary will begin after you save the first locked
                record.
              </p>
            )}
          </section>
          <section className="rounded-2xl border border-black/8 bg-[#fffdf9] p-5">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-[#2d6e64]" />
              <h2 className="font-serif text-xl">Suggested strategy</h2>
            </div>
            <p className="mt-3 text-sm leading-6 text-[#66716d]">
              {top
                ? strategies[top.name]
                : "Narky will show documentation and safety strategies based on the behavior category that appears in your records."}
            </p>
            <p className="mt-5 rounded-xl bg-[#edf4f1] p-3 text-xs leading-5 text-[#52635e]">
              Use strategies only when safe. An advocate, counselor, or attorney
              can help you tailor next steps to your circumstances.
            </p>
          </section>
        </div>
        <section className="mt-6 rounded-2xl border border-black/8 bg-[#fffdf9] p-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h2 className="font-serif text-xl">
                Professional export and sharing
              </h2>
              <p className="mt-1 max-w-2xl text-sm leading-6 text-[#66716d]">
                Download a complete structured account export, create a
                chronological evidence PDF, or make a seven-day read-only link
                for a trusted professional.
              </p>
            </div>
            {signedIn ? (
              <div className="flex flex-wrap gap-2">
                <Button variant="outline" asChild>
                  <a href="/api/account-data" download>
                    <Download className="mr-2 h-4 w-4" />
                    Complete data export
                  </a>
                </Button>
                <Button variant="outline" asChild>
                  <a href="/api/evidence-export" download>
                    <Scale className="mr-2 h-4 w-4" />
                    Evidence PDF
                  </a>
                </Button>
                <Button
                  className="bg-[#173f3a]"
                  onClick={()=>location.assign("/data")}
                >
                  <Link2 className="mr-2 h-4 w-4" />
                  Share selected records
                </Button>
              </div>
            ) : (
              <Button className="bg-[#173f3a]" asChild>
                <a href={signInPath} target="_top">
                  <LockKeyhole className="mr-2 h-4 w-4" />
                  Sign in to export securely
                </a>
              </Button>
            )}
          </div>
        </section>
        <BrowserDataControls signedIn={signedIn} />
        <AccountDataControls signedIn={signedIn} entries={entries} />
        <section className="mt-6 rounded-2xl border border-black/8 bg-[#fffdf9] p-5">
          <div className="flex items-center gap-2">
            <History className="h-5 w-5 text-[#2d6e64]" />
            <h2 className="font-serif text-xl">Audit trail</h2>
          </div>
          <div className="mt-4 divide-y divide-black/7">
            {audit.slice(0, 12).map((item) => (
              <div key={item.id} className="flex items-start gap-3 py-3">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2d6e64]" />
                <div>
                  <p className="text-sm font-semibold">
                    {item.action
                      .replaceAll("_", " ")
                      .toLowerCase()
                      .replace(/^./, (c) => c.toUpperCase())}
                  </p>
                  <p className="text-xs text-[#75827d]">
                    {new Date(item.serverTimestamp).toLocaleString()}
                  </p>
                </div>
              </div>
            ))}
            {!audit.length && (
              <p className="py-5 text-sm text-[#75827d]">
                Audit activity will appear when you save a locked record.
              </p>
            )}
          </div>
        </section>
        <p className="mx-auto mt-7 max-w-3xl text-center text-xs leading-5 text-[#75827d]">
          Admissibility depends on the court, applicable law, authentication,
          relevance, and how supporting materials were obtained. Preserve
          original files and consult a local attorney before relying on an
          export in a legal proceeding.
        </p>
      </div>
    </main>
  );
}
function IntegrityMetric({
  icon,
  label,
  value,
  note,
}: {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  note: string;
}) {
  return (
    <div className="rounded-2xl border border-black/8 bg-[#fffdf9] p-5">
      <div className="flex items-center gap-2 text-[#b0445a] [&>svg]:h-5 [&>svg]:w-5">
        {icon}
        <p className="text-sm font-semibold text-[#56625d]">{label}</p>
      </div>
      <p className="mt-3 font-serif text-3xl">{value}</p>
      <p className="mt-1 text-xs text-[#88918e]">{note}</p>
    </div>
  );
}

function AccountDataControls({
  signedIn,
  entries,
}: {
  signedIn: boolean;
  entries: Incident[];
}) {
  const [confirmation, setConfirmation] = useState(""),
    [deleting, setDeleting] = useState(false),
    [error, setError] = useState("");
  const exact = "DELETE MY NARKY DATA";

  function clearDeviceData() {
    [
      "narky-demo-incidents",
      "narky-demo-parenting",
      "pattern-journal-calendar",
      "narky-household-members",
      "narky-demo-exit-plan",
    ].forEach((key) => localStorage.removeItem(key));
  }

  async function deleteData() {
    setDeleting(true);
    setError("");
    if (!signedIn) {
      clearDeviceData();
      setDeleting(false);
      location.reload();
      return;
    }
    const response = await fetch("/api/account-data", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ confirmation }),
    });
    const result = await response
      .json() as {error?:string}
;
    if (!response.ok) {
      setError(result.error || "Deletion could not be completed.");
      setDeleting(false);
      return;
    }
    clearDeviceData();
    location.href = "/signout-with-chatgpt?return_to=%2F";
  }

  return (
    <section className="mt-6 rounded-2xl border border-[#b0445a]/20 bg-[#fff7f8] p-5">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2">
            <Trash2 className="h-5 w-5 text-[#b0445a]" />
            <h2 className="font-serif text-xl">Your data controls</h2>
          </div>
          <p className="mt-2 text-sm leading-6 text-[#6f5a5e]">
            {signedIn
              ? "Export your account before deletion if you want to keep a copy. Permanent deletion removes Narky records, uploaded media, audit history, sharing links, parenting logs, and checklist progress. It does not delete your separate ChatGPT account."
              : "Export or permanently erase the Narky demo information stored in this browser."}
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button className="bg-[#b0445a] text-white hover:bg-[#96394c]">
                <Trash2 className="mr-2 h-4 w-4" />
                Permanently delete
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle className="font-serif text-2xl">
                  This deletion cannot be undone
                </AlertDialogTitle>
                <AlertDialogDescription className="space-y-3 text-left">
                  <span className="block">
                    {signedIn
                      ? "All Narky records and uploaded media connected to this sign-in will be permanently removed. Download your export and original media first if you may need them later. Your ChatGPT account will remain active."
                      : "All Narky demo records, household members, imported calendar information, and checklist progress stored in this browser will be erased."}
                  </span>
                  <span className="block font-semibold text-[#7b293b]">
                    Type {exact} to confirm.
                  </span>
                </AlertDialogDescription>
              </AlertDialogHeader>
              <Input
                value={confirmation}
                onChange={(event) => setConfirmation(event.target.value)}
                autoComplete="off"
                aria-label="Deletion confirmation"
              />
              {error && (
                <p
                  role="alert"
                  className="text-sm font-semibold text-[#b0445a]"
                >
                  {error}
                </p>
              )}
              <AlertDialogFooter>
                <AlertDialogCancel
                  onClick={() => {
                    setConfirmation("");
                    setError("");
                  }}
                >
                  Keep my data
                </AlertDialogCancel>
                <AlertDialogAction
                  disabled={confirmation !== exact || deleting}
                  onClick={(event) => {
                    event.preventDefault();
                    deleteData();
                  }}
                  className="bg-[#b0445a] text-white hover:bg-[#96394c] disabled:opacity-50"
                >
                  {deleting ? "Deleting permanently…" : "Delete permanently"}
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>
    </section>
  );
}

function safeLocalJson(key: string) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : null;
  } catch {
    return null;
  }
}

function ExitPlanDialog({
  open,
  setOpen,
  completed,
  toggle,
  conceal,
}: {
  open: boolean;
  setOpen: (v: boolean) => void;
  completed: string[];
  toggle: (key: string, value: boolean) => void;
  conceal: () => void;
}) {
  const total = exitPlanGroups.reduce((n,group)=>n+group.items.length,0);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-h-[92vh] overflow-y-auto sm:max-w-3xl">
        <DialogHeader>
          <div className="flex items-start justify-between gap-4 pr-8">
            <div>
              <DialogTitle className="font-serif text-2xl">
                The Receipts Checklist
              </DialogTitle>
              <p className="mt-1 text-sm text-[#687872]">
                A private place to gather the paperwork, account details, and
                practical records that tell the full story. Collect only what is
                safe and lawful.
              </p>
            </div>
            <Button variant="outline" size="sm" onClick={conceal}>
              Quick conceal
            </Button>
          </div>
        </DialogHeader>
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm leading-6 text-amber-950">
          <strong>Your safety comes first.</strong> If accessing or collecting
          an item could increase danger, skip it and speak with a qualified
          domestic-violence advocate about safer options.
        </div>
        <div className="flex items-center gap-4">
          <Progress value={(completed.length / total) * 100} />
          <span className="shrink-0 text-sm font-semibold">
            {completed.length}/{total}
          </span>
        </div>
        <div className="space-y-7">
          {exitPlanGroups.map((group) => (
            <section key={group.title}>
              <h3 className="mb-3 font-serif text-lg">{group.title}</h3>
              <div className="space-y-2">
                {group.items.map(([key, label]) => (
                  <label
                    key={key}
                    className="flex cursor-pointer items-start gap-3 rounded-xl border border-black/8 bg-[#fffdf9] p-3 hover:border-[#2d6e64]/35"
                  >
                    <Checkbox
                      checked={completed.includes(key)}
                      onCheckedChange={(value) => toggle(key, value === true)}
                      aria-label={label}
                    />
                    <span
                      className={`text-sm leading-5 ${completed.includes(key) ? "text-[#79837f] line-through" : "text-[#39443f]"}`}
                    >
                      {label}
                    </span>
                  </label>
                ))}
              </div>
            </section>
          ))}
        </div>
        <p className="rounded-xl bg-[#edf4f1] p-3 text-xs leading-5 text-[#52635e]">
          This checklist is general planning information, not legal advice.
          Property, recording, banking, and custody laws vary by location. A
          local advocate or attorney can help you tailor it.
        </p>
      </DialogContent>
    </Dialog>
  );
}

function CalendarConceal({
  events,
  calendarName,
  onImport,
  onReturn,
}: {
  events: CalendarEvent[];
  calendarName: string;
  onImport: (file: File) => void;
  onReturn: () => void;
}) {
  const today = new Date(),
    dayEvents = events
      .filter((event) => {
        const d = new Date(event.start);
        return d.toDateString() === today.toDateString();
      })
      .sort((a, b) => +new Date(a.start) - +new Date(b.start));
  return (
    <main className="min-h-screen bg-[#f6f8fb] px-4 py-5 text-slate-800 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 py-4">
          <div>
            <p className="text-xl font-semibold">Daily Planner</p>
            <p className="text-sm text-slate-500">{calendarName}</p>
          </div>
          <div className="flex gap-2">
            <label className="inline-flex h-10 cursor-pointer items-center rounded-md border border-slate-300 bg-white px-4 text-sm font-medium shadow-sm hover:bg-slate-50">
              <Upload className="mr-2 h-4 w-4" />
              Import calendar
              <input
                type="file"
                accept=".ics,text/calendar"
                className="sr-only"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) onImport(file);
                }}
              />
            </label>
            <Button variant="ghost" onClick={onReturn}>
              Return
            </Button>
          </div>
        </header>
        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_280px]">
          <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-100 p-5">
              <p className="text-sm font-medium text-blue-700">TODAY</p>
              <h1 className="mt-1 text-3xl font-semibold">
                {today.toLocaleDateString(undefined, {
                  weekday: "long",
                  month: "long",
                  day: "numeric",
                })}
              </h1>
            </div>
            <div className="min-h-[360px] p-5">
              {dayEvents.length ? (
                dayEvents.map((event) => (
                  <article
                    key={event.id}
                    className="mb-3 flex gap-4 rounded-xl border border-slate-200 p-4"
                  >
                    <time className="w-20 shrink-0 font-semibold text-blue-700">
                      {new Date(event.start).toLocaleTimeString([], {
                        hour: "numeric",
                        minute: "2-digit",
                      })}
                    </time>
                    <div>
                      <h2 className="font-semibold">{event.title}</h2>
                      {event.location && (
                        <p className="mt-1 text-sm text-slate-500">
                          {event.location}
                        </p>
                      )}
                    </div>
                  </article>
                ))
              ) : (
                <div className="grid min-h-[300px] place-items-center text-center">
                  <div>
                    <CalendarDays className="mx-auto mb-4 h-9 w-9 text-slate-400" />
                    <h2 className="text-xl font-semibold">Your day is clear</h2>
                    <p className="mt-2 text-slate-500">
                      Import an .ics calendar file to show your actual schedule
                      here.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </section>
          <aside className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="font-semibold">Upcoming</h2>
            <div className="mt-4 space-y-4">
              {events
                .filter((e) => new Date(e.start) >= today)
                .slice(0, 5)
                .map((event) => (
                  <div
                    key={event.id}
                    className="border-l-2 border-blue-500 pl-3"
                  >
                    <p className="text-sm font-semibold">{event.title}</p>
                    <p className="text-xs text-slate-500">
                      {new Date(event.start).toLocaleDateString(undefined, {
                        month: "short",
                        day: "numeric",
                      })}{" "}
                      ·{" "}
                      {new Date(event.start).toLocaleTimeString([], {
                        hour: "numeric",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                ))}
              {!events.length && (
                <p className="text-sm leading-6 text-slate-500">
                  Export an .ics file from Google Calendar, Outlook, or Apple
                  Calendar, then import it here. Account calendars sync to your account; demo calendars stay on this device.
                </p>
              )}
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

function parseIcs(text: string): CalendarEvent[] {
  const unfolded = text.replace(/\r?\n[ \t]/g, "");
  return unfolded
    .split("BEGIN:VEVENT")
    .slice(1)
    .map((block, index) => {
      const value = (name: string) => {
        const line = block.split(/\r?\n/).find((row) => row.startsWith(name));
        return (
          line
            ?.slice(line.indexOf(":") + 1)
            .replace(/\\,/g, ",")
            .replace(/\\n/g, " ")
            .trim() || ""
        );
      };
      const parseDate = (raw: string) => {
        if (/^\d{8}T\d{6}Z$/.test(raw))
          return new Date(
            `${raw.slice(0, 4)}-${raw.slice(4, 6)}-${raw.slice(6, 8)}T${raw.slice(9, 11)}:${raw.slice(11, 13)}:${raw.slice(13, 15)}Z`,
          ).toISOString();
        if (/^\d{8}T\d{6}$/.test(raw))
          return new Date(
            +raw.slice(0, 4),
            +raw.slice(4, 6) - 1,
            +raw.slice(6, 8),
            +raw.slice(9, 11),
            +raw.slice(11, 13),
            +raw.slice(13, 15),
          ).toISOString();
        return new Date(
          `${raw.slice(0, 4)}-${raw.slice(4, 6)}-${raw.slice(6, 8)}T09:00:00`,
        ).toISOString();
      };
      const start = value("DTSTART");
      return {
        id: value("UID") || `event-${index}`,
        title: value("SUMMARY") || "Calendar event",
        start: parseDate(start),
        end: value("DTEND") ? parseDate(value("DTEND")) : undefined,
        location: value("LOCATION") || undefined,
      };
    })
    .filter((event) => !Number.isNaN(+new Date(event.start)));
}

function isLocked(entry: Incident) {return Boolean(entry.originalHash && entry.lockedAt && Date.parse(entry.lockedAt) > 0);}
function recordStatus(entry: Incident) {return entry.isSample ? "Sample" : isLocked(entry) ? "Original locked" : entry.integrityStatus || "Saved on this device";}
