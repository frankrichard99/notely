import { useState, useEffect, useRef, useCallback } from "react";
import { motion } from "motion/react";
import {
  BookOpen, FileText, Home, Search, Brain, Settings, Plus, LayoutGrid,
  List, Star, Share2, Download, Trash2, ChevronRight, ArrowLeft, Upload,
  Check, X, Tag, Bell, User, LogOut, Menu, Folder, Zap, Shield, Lock,
  Loader2, RefreshCw, BarChart3, Clock, TrendingUp, Sparkles, CreditCard,
  ArrowRight, Camera, Hash, Calendar, Mail, Building, GraduationCap,
  ChevronLeft, Bold, Italic, Underline, Eye, EyeOff, Copy, BookMarked,
  CheckCircle, Globe, Award, MoreHorizontal, MessageSquare, Languages,
  Scan, AlignLeft, Save, Edit3, Filter, SortAsc, Lightbulb, Target,
  ChevronUp, ChevronDown, Phone, MapPin, AlertCircle, Info, Pencil,
  BookCopy, RotateCcw, Type, XCircle, Maximize2, Image, FlipHorizontal2
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type Screen =
  | "landing" | "auth" | "dashboard" | "notes" | "editor"
  | "scan" | "ocr-processing" | "ocr-result" | "notebooks"
  | "search" | "ai-tools" | "pricing" | "settings";

type Plan = "free" | "premium" | "professional" | "education";

interface Note {
  id: string;
  title: string;
  content: string;
  notebookId: string;
  notebookName: string;
  notebookColor: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
  starred: boolean;
  shared: boolean;
  wordCount: number;
  isScanned: boolean;
  confidence?: number;
}

interface Notebook {
  id: string;
  name: string;
  color: string;
  noteCount: number;
  updatedAt: string;
  description: string;
}

interface AppUser {
  name: string;
  email: string;
  university: string;
  level: string;
  plan: Plan;
  scansUsed: number;
  maxScans: number;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

const INITIAL_NOTES: Note[] = [
  {
    id: "n1",
    title: "Requirements Engineering & Use Cases",
    content: `Requirements Engineering — COS 402\n\nFunctional vs Non-Functional Requirements\n\nFunctional Requirements define WHAT the system does:\n• User authentication and role-based access control\n• Data input, validation, processing, and persistent storage\n• Automated report generation and CSV/PDF export\n• Real-time notification and alert system\n\nNon-Functional Requirements define HOW the system behaves:\n• Performance: End-to-end response time < 2 seconds (95th percentile)\n• Reliability: 99.9% uptime SLA with graceful degradation\n• Security: AES-256 encryption, OWASP Top 10 compliance\n• Scalability: Horizontal scaling to 50,000 concurrent users\n\nUse Case Diagrams (UML)\n\nComponents:\n→ Actors: External entities that interact with the system\n→ Use Cases: System functions represented as ellipses\n→ System Boundary: Rectangle enclosing all use cases\n→ Associations: Lines connecting actors to use cases\n\nRelationship Types:\n<<include>> — Mandatory sub-flow, always executed\n<<extend>> — Optional sub-flow, conditionally executed\nGeneralization — Inheritance between actors or use cases\n\nCase Study: E-Learning Platform\nActors: Student, Instructor, Admin, Payment Gateway\nCore Use Cases:\n  • Register / Login\n  • Enroll in Course\n  • Submit Assignment\n  • Grade Submission\n  • Generate Certificate\n\nUser Stories (Agile format):\n"As a [role], I want to [action] so that [benefit]"\n\nExam Focus:\n✓ Distinguish between FR and NFR with examples\n✓ Draw complete use case diagrams with all relationships\n✓ Write INVEST-compliant user stories`,
    notebookId: "nb1",
    notebookName: "Software Engineering",
    notebookColor: "#4f46e5",
    tags: ["requirements", "UML", "use-cases", "exam"],
    createdAt: "2024-11-15",
    updatedAt: "2024-11-15",
    starred: true,
    shared: false,
    wordCount: 342,
    isScanned: false,
  },
  {
    id: "n2",
    title: "Binary Search Trees & AVL Rotations",
    content: `Data Structures — COS 301\n\nBST Properties:\n• Left subtree values < root\n• Right subtree values > root\n• Each node has at most 2 children\n\nBST Time Complexity:\nOperation   Average   Worst Case\nSearch      O(log n)  O(n)\nInsert      O(log n)  O(n)\nDelete      O(log n)  O(n)\n\nWorst case: sorted input → degenerates to linked list.\n\nAVL Tree (Adelson-Velsky & Landis, 1962)\nBalance Factor (BF) = height(left) - height(right)\nConstraint: BF ∈ {-1, 0, +1} for ALL nodes\n\nFour Rotation Cases:\n1. LL → Single Right Rotation\n2. RR → Single Left Rotation\n3. LR → Left-Right Double Rotation\n4. RL → Right-Left Double Rotation\n\nAVL Guarantees:\n• Height always ≤ 1.44 log₂(n+2)\n• All operations guaranteed O(log n)\n\nImplementation Checklist:\n✓ Store height at each node\n✓ Update heights bottom-up after each operation\n✓ Apply rotation at first unbalanced ancestor`,
    notebookId: "nb2",
    notebookName: "Data Structures",
    notebookColor: "#0891b2",
    tags: ["BST", "AVL", "trees", "rotations", "complexity"],
    createdAt: "2024-11-14",
    updatedAt: "2024-11-14",
    starred: true,
    shared: false,
    wordCount: 265,
    isScanned: true,
    confidence: 96,
  },
  {
    id: "n3",
    title: "Gradient Descent & Optimization",
    content: `Machine Learning — COS 452\n\nCore Update Rule:\nθ := θ − α · ∇_θ L(θ, X, y)\n\nWhere:\n  θ = model parameters\n  α = learning rate\n  L = loss function\n  ∇_θL = gradient of loss w.r.t. parameters\n\nThree Variants:\n\n1. Batch Gradient Descent\n   Uses entire training dataset per update\n   Pros: Accurate gradient, smooth convergence\n   Cons: O(N) per step, slow for large datasets\n\n2. Stochastic Gradient Descent (SGD)\n   One random sample per update\n   Pros: Fast, can escape local minima\n   Cons: Noisy, may not converge cleanly\n\n3. Mini-Batch GD ← Most Common!\n   Batches of 32, 64, 128, or 256 samples\n   Balances speed and stability\n\nAdaptive Optimizers:\n• Momentum: Adds velocity to updates\n• RMSprop: Per-parameter adaptive rates\n• Adam: Combines Momentum + RMSprop (DEFAULT)\n\nPractical Workflow:\n1. Start with Adam, lr=0.001\n2. Monitor loss curves (train vs validation)\n3. Use ReduceLROnPlateau callback`,
    notebookId: "nb3",
    notebookName: "Machine Learning",
    notebookColor: "#059669",
    tags: ["gradient-descent", "optimization", "Adam", "SGD"],
    createdAt: "2024-11-13",
    updatedAt: "2024-11-13",
    starred: false,
    shared: true,
    wordCount: 312,
    isScanned: false,
  },
  {
    id: "n4",
    title: "Heuristic Search: A* Algorithm",
    content: `Artificial Intelligence — COS 424\n\nUninformed vs Informed Search:\n• Uninformed (BFS, DFS): No domain knowledge\n• Informed: Uses problem-specific heuristics\n\nHeuristic Function h(n):\nEstimates cost from node n to goal\nAdmissibility: h(n) ≤ h*(n) — never overestimates\n\nA* Algorithm:\nf(n) = g(n) + h(n)\n  g(n) = actual cost from start to n\n  h(n) = estimated cost from n to goal\n  f(n) = total estimated solution cost\n\nA* is optimal if h(n) is admissible!\n\nCommon Heuristics:\nPathfinding: Manhattan or Euclidean distance\n8-Puzzle: Misplaced tiles count\nRouting: Straight-line (haversine) distance\n\nAlgorithm Steps:\n1. Initialize: OPEN = {start}, CLOSED = {}\n2. While OPEN not empty:\n   a. n = node in OPEN with lowest f(n)\n   b. If n = goal → return path\n   c. Move n to CLOSED\n   d. For each successor n': update if better path found\n3. Return failure if OPEN is empty\n\nVariants: IDA*, SMA*, Weighted A*\nApplications: GPS navigation, game AI, robotics`,
    notebookId: "nb4",
    notebookName: "AI Fundamentals",
    notebookColor: "#d97706",
    tags: ["A*", "heuristic-search", "pathfinding"],
    createdAt: "2024-11-12",
    updatedAt: "2024-11-12",
    starred: false,
    shared: false,
    wordCount: 289,
    isScanned: true,
    confidence: 91,
  },
  {
    id: "n5",
    title: "Pipeline Hazards & Data Forwarding",
    content: `Computer Architecture — COS 411\n\nPipeline Stages (5-Stage RISC):\nIF → ID → EX → MEM → WB\n\nIdeal: CPI = 1. Hazards reduce throughput.\n\nThree Hazard Types:\n\n1. STRUCTURAL HAZARDS\n   Two instructions need same hardware simultaneously\n   Fix: Duplicate resources (separate instruction/data caches)\n\n2. DATA HAZARDS\n   RAW — Read-After-Write (most common)\n   ADD R1, R2, R3   ← produces R1\n   SUB R4, R1, R5   ← needs R1 before WB\n   \n   Solutions:\n   a) Pipeline Stall (NOP insertion) — simple, wastes cycles\n   b) Data Forwarding — route result from EX/MEM directly\n   c) Compiler Scheduling — reorder independent instructions\n\n3. CONTROL HAZARDS (Branch)\n   Branch target unknown until EX stage\n   3 wasted cycles per taken branch (5-stage)\n   \n   Solutions:\n   a) Flush pipeline — simple but costly\n   b) Branch Prediction: 2-bit saturating counter (98%+ accuracy)\n   c) Delayed Branching — execute slot after branch\n\nCPI Calculation:\nCPI = 1 + stall_cycles_per_instruction\n\n✓ Forwarding eliminates most RAW hazards cheaply\n✓ Modern CPUs: deep pipelines + tournament predictors`,
    notebookId: "nb5",
    notebookName: "Computer Architecture",
    notebookColor: "#dc2626",
    tags: ["pipeline", "hazards", "forwarding", "branch-prediction"],
    createdAt: "2024-11-11",
    updatedAt: "2024-11-11",
    starred: false,
    shared: false,
    wordCount: 298,
    isScanned: false,
  },
  {
    id: "n6",
    title: "Business Model Canvas",
    content: `Entrepreneurship & Innovation — ENT 301\n\nThe 9 Building Blocks (Osterwalder):\n\n1. CUSTOMER SEGMENTS\n   Who are you creating value for?\n   Mass market, Niche, Multi-sided platform, Segmented\n\n2. VALUE PROPOSITIONS\n   What problem do you solve?\n   Newness, Performance, Customization, Price, Convenience\n\n3. CHANNELS\n   How do you reach customers?\n   Direct (own website, sales) vs Indirect (retailers, partners)\n\n4. CUSTOMER RELATIONSHIPS\n   Personal assistance, Self-service, Automated, Community\n\n5. REVENUE STREAMS\n   • Asset sale (one-time)\n   • Subscription (recurring) ← SaaS model\n   • Usage fee, Licensing, Advertising\n\n6. KEY RESOURCES\n   Physical, Intellectual (IP, brand), Human, Financial\n\n7. KEY ACTIVITIES\n   Production, Problem Solving, Platform management\n\n8. KEY PARTNERSHIPS\n   Strategic alliances, Co-opetition, Joint ventures\n\n9. COST STRUCTURE\n   Fixed vs Variable costs\n   Cost-driven vs Value-driven\n\nValue Proposition Canvas:\n   Customer Profile: Jobs, Pains, Gains\n   Value Map: Products, Pain Relievers, Gain Creators\n   FIT: When value map matches customer profile\n\nNotely Example:\n   Segment: University students in Nigeria\n   Value: OCR notes → AI study tools → better grades\n   Revenue: Freemium → ₦1,500/month`,
    notebookId: "nb6",
    notebookName: "Entrepreneurship",
    notebookColor: "#7c3aed",
    tags: ["BMC", "value-proposition", "business-model"],
    createdAt: "2024-11-10",
    updatedAt: "2024-11-10",
    starred: true,
    shared: true,
    wordCount: 302,
    isScanned: false,
  },
  {
    id: "n7",
    title: "Design Patterns: GoF Catalogue",
    content: `Software Engineering — COS 402\n\nCreational Patterns:\n1. Singleton — One instance, global access\n   Use: Logger, DB connection, Config\n2. Factory Method — Subclass decides type\n   Use: Framework plugins, UI components\n3. Builder — Step-by-step construction\n   Use: Query builders, document generators\n\nStructural Patterns:\n4. Adapter — Interface conversion\n   Use: Legacy system integration\n5. Decorator — Dynamic behavior addition\n   Use: Middleware, I/O streams\n6. Facade — Simplified subsystem interface\n   Use: SDK wrappers, API gateways\n\nBehavioral Patterns:\n7. Observer — Pub/sub mechanism\n   Use: MVC, event systems\n8. Strategy — Swappable algorithms\n   Use: Sorting, payment methods\n9. Command — Request encapsulation\n   Use: Undo/redo, job queues\n\nKey Principles:\n→ Program to interfaces, not implementations\n→ Favour composition over inheritance\n→ Open for extension, closed for modification`,
    notebookId: "nb1",
    notebookName: "Software Engineering",
    notebookColor: "#4f46e5",
    tags: ["design-patterns", "GoF", "OOP"],
    createdAt: "2024-11-08",
    updatedAt: "2024-11-08",
    starred: false,
    shared: false,
    wordCount: 224,
    isScanned: false,
  },
  {
    id: "n8",
    title: "Neural Networks & Backpropagation",
    content: `Machine Learning — COS 452\n\nForward Pass:\nInput → Hidden Layers → Output → Loss\n\nAt each neuron: z = Wx + b, a = σ(z)\nActivations: sigmoid, tanh, ReLU, LeakyReLU\n\nBackpropagation (Chain Rule):\nOutput layer error:\n  δᴸ = ∇ₐL ⊙ σ'(zᴸ)\nHidden layer error:\n  δˡ = ((Wˡ⁺¹)ᵀδˡ⁺¹) ⊙ σ'(zˡ)\nGradients:\n  ∂L/∂Wˡ = δˡ(aˡ⁻¹)ᵀ\n  ∂L/∂bˡ = δˡ\n\nCommon Issues:\n\nVanishing Gradients\n  Problem: Sigmoid saturates → gradients → 0\n  Fix: ReLU activation, Batch Normalization, Residual connections\n\nExploding Gradients\n  Problem: Gradients grow exponentially (RNNs)\n  Fix: Gradient clipping (clip to max norm)\n\nOverfitting\n  Fix: Dropout (p=0.5), L2 regularization, Early stopping\n\nChecklist:\n✓ Always verify gradients numerically during debugging\n✓ Use He initialization for ReLU networks\n✓ Normalize inputs to [0,1] or standardize`,
    notebookId: "nb3",
    notebookName: "Machine Learning",
    notebookColor: "#059669",
    tags: ["neural-networks", "backpropagation", "deep-learning"],
    createdAt: "2024-11-07",
    updatedAt: "2024-11-07",
    starred: false,
    shared: false,
    wordCount: 241,
    isScanned: false,
  },
];

const INITIAL_NOTEBOOKS: Notebook[] = [
  { id: "nb1", name: "Software Engineering", color: "#4f46e5", noteCount: 12, updatedAt: "2024-11-15", description: "COS 402 — Requirements, Design Patterns, Testing, Agile" },
  { id: "nb2", name: "Data Structures", color: "#0891b2", noteCount: 8, updatedAt: "2024-11-14", description: "COS 301 — Trees, Graphs, Hash Tables, Sorting" },
  { id: "nb3", name: "Machine Learning", color: "#059669", noteCount: 15, updatedAt: "2024-11-13", description: "COS 452 — Supervised/Unsupervised Learning, Neural Nets" },
  { id: "nb4", name: "AI Fundamentals", color: "#d97706", noteCount: 6, updatedAt: "2024-11-12", description: "COS 424 — Search, Knowledge Representation, Planning" },
  { id: "nb5", name: "Computer Architecture", color: "#dc2626", noteCount: 9, updatedAt: "2024-11-11", description: "COS 411 — CPU, Memory Hierarchy, Pipeline, Cache" },
  { id: "nb6", name: "Entrepreneurship", color: "#7c3aed", noteCount: 4, updatedAt: "2024-11-10", description: "ENT 301 — BMC, Lean Startup, Pitching, Funding" },
];

const OCR_TEXT = `Software Engineering — Lecture 8
Design Patterns (Gang of Four)

Creational Patterns:
1. Singleton — One instance, global access
   Use: Logger, Database connection, Config

2. Factory Method — Subclass decides type
   Use: Framework plugins, UI components

3. Builder — Step-by-step complex construction
   Use: Query builders, document generators

Structural Patterns:
4. Adapter — Interface conversion
   Use: Legacy system integration

5. Decorator — Dynamic behavior addition
   Use: Middleware, I/O streams

6. Facade — Simplified subsystem interface
   Use: SDK wrappers, API gateways

Behavioral Patterns:
7. Observer — Event subscription mechanism
   Use: MVC pattern, UI event systems

8. Strategy — Swappable algorithms
   Use: Sorting, payment methods

9. Command — Request encapsulation
   Use: Undo/redo, job queues

Key Design Principles:
→ Favour composition over inheritance
→ Program to interfaces, not implementations
→ Apply SOLID principles consistently`;

const MOCK_USER: AppUser = {
  name: "Adaeze Okonkwo",
  email: "adaeze.okonkwo@unn.edu.ng",
  university: "University of Nigeria, Nsukka",
  level: "400 Level",
  plan: "free",
  scansUsed: 7,
  maxScans: 10,
};

// ─── Utility ──────────────────────────────────────────────────────────────────

function cn(...classes: (string | boolean | undefined | null)[]) {
  return classes.filter(Boolean).join(" ");
}

function timeAgo(dateStr: string) {
  const now = new Date("2024-11-16");
  const date = new Date(dateStr);
  const diff = Math.floor((now.getTime() - date.getTime()) / 86400000);
  if (diff === 0) return "Today";
  if (diff === 1) return "Yesterday";
  if (diff < 7) return `${diff} days ago`;
  return date.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

function wordCount(text: string) {
  return text.trim().split(/\s+/).length;
}

// ─── Landing Screen ───────────────────────────────────────────────────────────

function LandingScreen({ onGetStarted, onLogin }: { onGetStarted: () => void; onLogin: () => void }) {
  const features = [
    { icon: <Scan className="w-5 h-5" />, title: "Smart OCR", desc: "Industry-leading accuracy converts your handwriting to editable text in seconds." },
    { icon: <Brain className="w-5 h-5" />, title: "AI Study Tools", desc: "Auto-generate summaries, flashcards, study guides and translations from any note." },
    { icon: <Folder className="w-5 h-5" />, title: "Organized Notebooks", desc: "Keep every subject tidy with colour-coded notebooks and smart tags." },
    { icon: <Search className="w-5 h-5" />, title: "Instant Search", desc: "Full-text search across all notes, titles, and tags. Find anything in milliseconds." },
    { icon: <Share2 className="w-5 h-5" />, title: "Easy Sharing", desc: "Share notes with classmates with view-only or edit permissions." },
    { icon: <Shield className="w-5 h-5" />, title: "Secure & Private", desc: "End-to-end encrypted storage. Your notes belong to you." },
  ];

  const steps = [
    { num: "01", icon: <Camera className="w-6 h-6" />, title: "Scan", desc: "Upload a photo of your handwritten notes from your phone or computer." },
    { num: "02", icon: <Zap className="w-6 h-6" />, title: "Digitize", desc: "Our OCR engine recognises your handwriting with up to 98% accuracy." },
    { num: "03", icon: <BookOpen className="w-6 h-6" />, title: "Study", desc: "Edit, organise, search and generate AI study materials from your notes." },
  ];

  const pricing = [
    { name: "Free", price: "₦0", period: "/mo", features: ["10 scans/month", "5 notebooks", "Basic search", "Note editor"], cta: "Get Started", highlight: false },
    { name: "Student Premium", price: "₦1,500", period: "/mo", features: ["Unlimited scans", "All notebooks", "AI study tools", "Priority OCR", "Share & export"], cta: "Upgrade Now", highlight: true },
  ];

  return (
    <div className="min-h-screen bg-background font-['Inter',sans-serif]">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-border">
        <div className="max-w-6xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <BookMarked className="w-4 h-4 text-white" />
            </div>
            <span className="font-['Plus_Jakarta_Sans',sans-serif] font-700 text-lg text-foreground">Notely</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm text-muted-foreground">
            <a href="#features" className="hover:text-foreground transition-colors">Features</a>
            <a href="#pricing" className="hover:text-foreground transition-colors">Pricing</a>
            <a href="#how" className="hover:text-foreground transition-colors">How it works</a>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={onLogin} className="text-sm font-medium text-foreground hover:text-primary transition-colors px-3 py-1.5">Log in</button>
            <button onClick={onGetStarted} className="bg-primary text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-indigo-600 transition-colors">Get Started Free</button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 md:px-6 pt-20 pb-16 text-center">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <span className="inline-flex items-center gap-2 text-xs font-medium text-primary bg-accent px-3 py-1.5 rounded-full mb-6">
            <Sparkles className="w-3.5 h-3.5" /> Now with AI-powered study tools
          </span>
          <h1 className="font-['Plus_Jakarta_Sans',sans-serif] font-extrabold text-4xl md:text-6xl text-foreground leading-tight mb-6">
            Turn handwritten notes<br />
            <span className="text-primary">into knowledge.</span>
          </h1>
          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-8 leading-relaxed">
            Upload photos of your lecture notes. Notely converts your handwriting to editable text, organises everything, and uses AI to create summaries and flashcards.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button onClick={onGetStarted} className="flex items-center justify-center gap-2 bg-primary text-white font-medium px-6 py-3 rounded-xl hover:bg-indigo-600 transition-all shadow-lg shadow-indigo-200">
              Start for Free <ArrowRight className="w-4 h-4" />
            </button>
            <button onClick={onLogin} className="flex items-center justify-center gap-2 bg-white text-foreground font-medium px-6 py-3 rounded-xl border border-border hover:border-primary/40 transition-all">
              See Demo <Eye className="w-4 h-4" />
            </button>
          </div>
          <p className="text-xs text-muted-foreground mt-4">No credit card required · 10 free scans to start</p>
        </motion.div>

        {/* Hero mockup */}
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="mt-16">
          <div className="relative max-w-4xl mx-auto">
            <div className="rounded-2xl border border-border bg-white shadow-2xl shadow-indigo-100 overflow-hidden">
              <div className="bg-muted h-9 flex items-center gap-2 px-4 border-b border-border">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
                <span className="text-xs text-muted-foreground ml-2">notely.app/dashboard</span>
              </div>
              <div className="grid md:grid-cols-[220px_1fr] h-72 md:h-80">
                <div className="hidden md:block bg-secondary border-r border-border p-3">
                  {["Dashboard", "My Notes", "Scan Note", "Notebooks", "AI Study"].map((item, i) => (
                    <div key={item} className={cn("flex items-center gap-2 px-3 py-2 rounded-lg text-xs mb-1 cursor-pointer", i === 1 ? "bg-primary text-white" : "text-muted-foreground hover:bg-muted")}>
                      {i === 0 && <Home className="w-3.5 h-3.5" />}
                      {i === 1 && <FileText className="w-3.5 h-3.5" />}
                      {i === 2 && <Scan className="w-3.5 h-3.5" />}
                      {i === 3 && <Folder className="w-3.5 h-3.5" />}
                      {i === 4 && <Brain className="w-3.5 h-3.5" />}
                      {item}
                    </div>
                  ))}
                </div>
                <div className="p-4 overflow-hidden">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="text-xs text-muted-foreground">Monday, 15 November 2024</p>
                      <h3 className="font-['Plus_Jakarta_Sans',sans-serif] font-700 text-sm text-foreground">My Notes</h3>
                    </div>
                    <button className="bg-primary text-white text-xs px-3 py-1.5 rounded-lg flex items-center gap-1.5"><Scan className="w-3 h-3" />Scan Note</button>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                    {INITIAL_NOTES.slice(0, 3).map(n => (
                      <div key={n.id} className="bg-muted rounded-lg p-3 border border-border">
                        <div className="w-5 h-5 rounded mb-2" style={{ backgroundColor: n.notebookColor + "22" }}>
                          <div className="w-2 h-2 rounded-sm m-1.5" style={{ backgroundColor: n.notebookColor }} />
                        </div>
                        <p className="text-xs font-medium text-foreground leading-snug line-clamp-2">{n.title}</p>
                        <p className="text-xs text-muted-foreground mt-1">{n.notebookName}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Problem */}
      <section className="bg-white py-16 border-y border-border">
        <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
          <h2 className="font-['Plus_Jakarta_Sans',sans-serif] font-700 text-2xl md:text-3xl text-foreground mb-4">Still retyping your lecture notes?</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Students spend an average of <strong className="text-foreground">4.5 hours per week</strong> retyping handwritten notes. That&apos;s time you could spend actually studying.
          </p>
          <div className="grid grid-cols-3 gap-6 mt-10">
            {[["4.5h", "wasted weekly retyping"], ["68%", "notes never digitised"], ["3×", "better recall with organised notes"]].map(([val, label]) => (
              <div key={val} className="text-center">
                <div className="font-['Plus_Jakarta_Sans',sans-serif] font-800 text-2xl md:text-4xl text-primary">{val}</div>
                <p className="text-xs md:text-sm text-muted-foreground mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="max-w-6xl mx-auto px-4 md:px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="font-['Plus_Jakarta_Sans',sans-serif] font-700 text-2xl md:text-3xl text-foreground mb-3">How Notely works</h2>
          <p className="text-muted-foreground">From paper to polished notes in under 30 seconds.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((s, i) => (
            <motion.div key={s.num} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="relative text-center">
              {i < steps.length - 1 && <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-px bg-border" />}
              <div className="w-16 h-16 rounded-2xl bg-accent flex items-center justify-center mx-auto mb-4 text-primary">{s.icon}</div>
              <span className="text-xs font-medium text-muted-foreground">{s.num}</span>
              <h3 className="font-['Plus_Jakarta_Sans',sans-serif] font-700 text-lg text-foreground mt-1 mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="bg-white py-20 border-y border-border">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="font-['Plus_Jakarta_Sans',sans-serif] font-700 text-2xl md:text-3xl text-foreground mb-3">Everything you need to study smarter</h2>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <motion.div key={f.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }} className="p-5 rounded-xl border border-border hover:border-primary/30 hover:shadow-md transition-all group">
                <div className="w-10 h-10 rounded-lg bg-accent text-primary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors">{f.icon}</div>
                <h3 className="font-['Plus_Jakarta_Sans',sans-serif] font-600 text-sm text-foreground mb-2">{f.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="max-w-6xl mx-auto px-4 md:px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="font-['Plus_Jakarta_Sans',sans-serif] font-700 text-2xl md:text-3xl text-foreground mb-3">Simple, student-friendly pricing</h2>
          <p className="text-muted-foreground">Start free. Upgrade when you&apos;re ready.</p>
        </div>
        <div className="grid sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {pricing.map(p => (
            <div key={p.name} className={cn("rounded-2xl p-6 border", p.highlight ? "bg-primary text-white border-primary shadow-xl shadow-indigo-200" : "bg-white border-border")}>
              {p.highlight && <span className="text-xs font-medium bg-white/20 px-2 py-1 rounded-full mb-3 inline-block">Most popular</span>}
              <h3 className={cn("font-['Plus_Jakarta_Sans',sans-serif] font-700 text-lg mb-1", p.highlight ? "text-white" : "text-foreground")}>{p.name}</h3>
              <div className="flex items-end gap-1 mb-4">
                <span className={cn("font-['Plus_Jakarta_Sans',sans-serif] font-800 text-3xl", p.highlight ? "text-white" : "text-foreground")}>{p.price}</span>
                <span className={cn("text-sm mb-1", p.highlight ? "text-white/70" : "text-muted-foreground")}>{p.period}</span>
              </div>
              <ul className="space-y-2 mb-6">
                {p.features.map(f => (
                  <li key={f} className={cn("flex items-center gap-2 text-sm", p.highlight ? "text-white/90" : "text-muted-foreground")}>
                    <Check className="w-4 h-4 flex-shrink-0" />{f}
                  </li>
                ))}
              </ul>
              <button onClick={onGetStarted} className={cn("w-full py-2.5 rounded-xl font-medium text-sm transition-all", p.highlight ? "bg-white text-primary hover:bg-indigo-50" : "bg-secondary text-primary hover:bg-accent")}>
                {p.cta}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-16">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="font-['Plus_Jakarta_Sans',sans-serif] font-800 text-2xl md:text-3xl text-white mb-4">Ready to study smarter?</h2>
          <p className="text-indigo-200 mb-8">Join thousands of Nigerian university students already using Notely.</p>
          <button onClick={onGetStarted} className="bg-white text-primary font-medium px-8 py-3 rounded-xl hover:bg-indigo-50 transition-all inline-flex items-center gap-2">
            Get Started for Free <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-white">
            <BookMarked className="w-4 h-4 text-primary" />
            <span className="font-['Plus_Jakarta_Sans',sans-serif] font-600 text-sm">Notely</span>
          </div>
          <p className="text-xs text-gray-500">© 2024 Notely Technologies Ltd. Made with ♥ for Nigerian students.</p>
        </div>
      </footer>
    </div>
  );
}

// ─── Auth Screen ──────────────────────────────────────────────────────────────

function AuthScreen({ onAuth, initialMode = "login" }: { onAuth: (user: AppUser) => void; initialMode?: "login" | "signup" }) {
  const [mode, setMode] = useState<"login" | "signup">(initialMode);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (mode === "signup" && !name.trim()) { setError("Please enter your name."); return; }
    if (!email.includes("@")) { setError("Please enter a valid email."); return; }
    if (password.length < 6) { setError("Password must be at least 6 characters."); return; }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onAuth({ ...MOCK_USER, name: name || MOCK_USER.name, email: email || MOCK_USER.email });
    }, 1200);
  }

  function handleDemo() {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onAuth(MOCK_USER);
    }, 800);
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 font-['Inter',sans-serif]">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center mx-auto mb-4">
            <BookMarked className="w-6 h-6 text-white" />
          </div>
          <h1 className="font-['Plus_Jakarta_Sans',sans-serif] font-700 text-2xl text-foreground">{mode === "login" ? "Welcome back" : "Create your account"}</h1>
          <p className="text-sm text-muted-foreground mt-1">{mode === "login" ? "Log in to continue studying" : "Start digitising your notes today"}</p>
        </div>

        <div className="bg-white rounded-2xl border border-border p-6 shadow-sm">
          {/* Tab toggle */}
          <div className="flex bg-muted rounded-lg p-1 mb-5">
            <button onClick={() => setMode("login")} className={cn("flex-1 text-sm py-1.5 rounded-md font-medium transition-all", mode === "login" ? "bg-white text-foreground shadow-sm" : "text-muted-foreground")}>Log in</button>
            <button onClick={() => setMode("signup")} className={cn("flex-1 text-sm py-1.5 rounded-md font-medium transition-all", mode === "signup" ? "bg-white text-foreground shadow-sm" : "text-muted-foreground")}>Sign up</button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            {mode === "signup" && (
              <div>
                <label className="text-xs font-medium text-foreground mb-1.5 block">Full Name</label>
                <input value={name} onChange={e => setName(e.target.value)} placeholder="Adaeze Okonkwo" className="w-full bg-muted border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all" />
              </div>
            )}
            <div>
              <label className="text-xs font-medium text-foreground mb-1.5 block">Email</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@university.edu.ng" className="w-full bg-muted border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all" />
            </div>
            <div>
              <label className="text-xs font-medium text-foreground mb-1.5 block">Password</label>
              <div className="relative">
                <input type={showPw ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" className="w-full bg-muted border border-border rounded-lg px-3 py-2.5 text-sm pr-10 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all" />
                <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && <p className="text-xs text-red-500 flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" />{error}</p>}

            <button type="submit" disabled={loading} className="w-full bg-primary text-white font-medium py-2.5 rounded-lg hover:bg-indigo-600 transition-all flex items-center justify-center gap-2 disabled:opacity-70 mt-1">
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              {mode === "login" ? "Log In" : "Create Account"}
            </button>
          </form>

          <div className="relative my-4">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-border" /></div>
            <div className="relative text-center"><span className="bg-white px-2 text-xs text-muted-foreground">or</span></div>
          </div>

          <button onClick={handleDemo} disabled={loading} className="w-full bg-secondary text-primary font-medium py-2.5 rounded-lg hover:bg-accent transition-all text-sm flex items-center justify-center gap-2 disabled:opacity-70">
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Zap className="w-4 h-4" />}
            Continue with Demo Account
          </button>
        </div>

        <p className="text-center text-xs text-muted-foreground mt-4">
          By continuing, you agree to Notely&apos;s Terms of Service and Privacy Policy.
        </p>
      </motion.div>
    </div>
  );
}

// ─── Sidebar ──────────────────────────────────────────────────────────────────

const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: Home },
  { id: "notes", label: "My Notes", icon: FileText },
  { id: "scan", label: "Scan Note", icon: Scan },
  { id: "notebooks", label: "Notebooks", icon: Folder },
  { id: "search", label: "Search", icon: Search },
  { id: "ai-tools", label: "AI Study Tools", icon: Brain },
] as const;

function Sidebar({ screen, setScreen, user, onLogout }: { screen: Screen; setScreen: (s: Screen) => void; user: AppUser; onLogout: () => void }) {
  return (
    <aside className="hidden md:flex flex-col w-56 bg-white border-r border-border shrink-0 h-screen sticky top-0">
      {/* Logo */}
      <div className="p-4 border-b border-border flex items-center gap-2">
        <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center">
          <BookMarked className="w-3.5 h-3.5 text-white" />
        </div>
        <span className="font-['Plus_Jakarta_Sans',sans-serif] font-700 text-sm text-foreground">Notely</span>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto p-3 space-y-0.5">
        {NAV_ITEMS.map(item => {
          const active = screen === item.id;
          return (
            <button key={item.id} onClick={() => setScreen(item.id as Screen)} className={cn("w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all", active ? "bg-primary text-white shadow-sm" : "text-muted-foreground hover:bg-muted hover:text-foreground")}>
              <item.icon className="w-4 h-4 shrink-0" />{item.label}
            </button>
          );
        })}
        <div className="pt-2 border-t border-border mt-2">
          <button onClick={() => setScreen("pricing")} className={cn("w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all", screen === "pricing" ? "bg-primary text-white" : "text-muted-foreground hover:bg-muted hover:text-foreground")}>
            <Award className="w-4 h-4 shrink-0" />Pricing
          </button>
          <button onClick={() => setScreen("settings")} className={cn("w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all", screen === "settings" ? "bg-primary text-white" : "text-muted-foreground hover:bg-muted hover:text-foreground")}>
            <Settings className="w-4 h-4 shrink-0" />Settings
          </button>
        </div>
      </nav>

      {/* User + upgrade */}
      <div className="p-3 border-t border-border space-y-3">
        {user.plan === "free" && (
          <button onClick={() => setScreen("pricing")} className="w-full bg-accent text-primary text-xs font-medium px-3 py-2 rounded-lg hover:bg-primary hover:text-white transition-all flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5" />Upgrade to Premium
          </button>
        )}
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center text-white text-xs font-medium shrink-0">
            {user.name.charAt(0)}
          </div>
          <div className="min-w-0">
            <p className="text-xs font-medium text-foreground truncate">{user.name.split(" ")[0]}</p>
            <p className="text-[10px] text-muted-foreground capitalize">{user.plan} plan</p>
          </div>
          <button onClick={onLogout} className="ml-auto text-muted-foreground hover:text-foreground transition-colors">
            <LogOut className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </aside>
  );
}

function MobileNav({ screen, setScreen }: { screen: Screen; setScreen: (s: Screen) => void }) {
  const items = [
    { id: "dashboard", icon: Home },
    { id: "notes", icon: FileText },
    { id: "scan", icon: Scan },
    { id: "notebooks", icon: Folder },
    { id: "settings", icon: Settings },
  ] as const;

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-border z-40 flex">
      {items.map(item => (
        <button key={item.id} onClick={() => setScreen(item.id as Screen)} className={cn("flex-1 flex flex-col items-center justify-center py-2.5 transition-colors", screen === item.id ? "text-primary" : "text-muted-foreground")}>
          <item.icon className="w-5 h-5" />
          <span className="text-[10px] mt-0.5 capitalize">{item.id === "dashboard" ? "Home" : item.id}</span>
        </button>
      ))}
    </nav>
  );
}

// ─── Dashboard ────────────────────────────────────────────────────────────────

function DashboardScreen({ navigate, notes, user }: { navigate: (s: Screen, meta?: Record<string, unknown>) => void; notes: Note[]; user: AppUser }) {
  const stats = [
    { label: "Total Notes", value: notes.length, icon: FileText, color: "#4f46e5" },
    { label: "Notebooks", value: INITIAL_NOTEBOOKS.length, icon: Folder, color: "#0891b2" },
    { label: "Scans this month", value: user.scansUsed, icon: Scan, color: "#059669" },
    { label: "AI queries", value: 14, icon: Brain, color: "#d97706" },
  ];

  const hour = 10;
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-sm text-muted-foreground">Friday, 15 November 2024</p>
          <h1 className="font-['Plus_Jakarta_Sans',sans-serif] font-700 text-xl text-foreground">{greeting}, {user.name.split(" ")[0]}! 👋</h1>
        </div>
        <div className="flex items-center gap-2">
          <button className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors relative">
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-primary" />
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        {stats.map(s => (
          <div key={s.label} className="bg-white rounded-xl border border-border p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: s.color + "18" }}>
                <s.icon className="w-4 h-4" style={{ color: s.color }} />
              </div>
              <TrendingUp className="w-3.5 h-3.5 text-green-500" />
            </div>
            <p className="font-['Plus_Jakarta_Sans',sans-serif] font-700 text-xl text-foreground">{s.value}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        {[
          { label: "Scan Note", icon: Scan, color: "bg-primary text-white", screen: "scan" as Screen },
          { label: "New Note", icon: Plus, color: "bg-white text-foreground border border-border", screen: "editor" as Screen },
          { label: "AI Study", icon: Brain, color: "bg-white text-foreground border border-border", screen: "ai-tools" as Screen },
          { label: "Search", icon: Search, color: "bg-white text-foreground border border-border", screen: "search" as Screen },
        ].map(a => (
          <button key={a.label} onClick={() => navigate(a.screen)} className={cn("flex items-center justify-center gap-2 py-3 rounded-xl font-medium text-sm hover:shadow-sm transition-all", a.color)}>
            <a.icon className="w-4 h-4" />{a.label}
          </button>
        ))}
      </div>

      {/* Scan usage */}
      {user.plan === "free" && (
        <div className="bg-accent border border-primary/20 rounded-xl p-4 mb-6 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-foreground">{user.scansUsed} / {user.maxScans} scans used this month</p>
            <div className="w-48 bg-white rounded-full h-1.5 mt-2">
              <div className="bg-primary rounded-full h-1.5 transition-all" style={{ width: `${(user.scansUsed / user.maxScans) * 100}%` }} />
            </div>
          </div>
          <button onClick={() => navigate("pricing")} className="text-xs font-medium text-primary bg-white px-3 py-1.5 rounded-lg hover:bg-primary hover:text-white transition-all whitespace-nowrap">Upgrade</button>
        </div>
      )}

      <div className="grid md:grid-cols-[1fr_280px] gap-5">
        {/* Recent Notes */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-['Plus_Jakarta_Sans',sans-serif] font-600 text-sm text-foreground">Recent Notes</h2>
            <button onClick={() => navigate("notes")} className="text-xs text-primary hover:underline flex items-center gap-1">View all <ChevronRight className="w-3 h-3" /></button>
          </div>
          <div className="space-y-2">
            {notes.slice(0, 5).map(n => (
              <button key={n.id} onClick={() => navigate("editor", { noteId: n.id })} className="w-full bg-white rounded-xl border border-border p-3.5 hover:border-primary/30 hover:shadow-sm transition-all text-left flex items-start gap-3">
                <div className="w-2 h-2 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: n.notebookColor }} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-medium text-foreground truncate">{n.title}</p>
                    <span className="text-xs text-muted-foreground shrink-0">{timeAgo(n.updatedAt)}</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5 truncate">{n.notebookName}</p>
                </div>
                {n.starred && <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400 shrink-0 mt-0.5" />}
                {n.isScanned && <span className="text-[10px] bg-green-100 text-green-700 px-1.5 py-0.5 rounded-md shrink-0">OCR</span>}
              </button>
            ))}
          </div>
        </div>

        {/* Sidebar panels */}
        <div className="space-y-4">
          {/* Notebooks */}
          <div className="bg-white rounded-xl border border-border p-4">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-['Plus_Jakarta_Sans',sans-serif] font-600 text-sm text-foreground">Notebooks</h2>
              <button onClick={() => navigate("notebooks")} className="text-xs text-primary hover:underline">View all</button>
            </div>
            <div className="space-y-2">
              {INITIAL_NOTEBOOKS.slice(0, 4).map(nb => (
                <button key={nb.id} onClick={() => navigate("notebooks")} className="w-full flex items-center gap-3 hover:bg-muted px-2 py-1.5 rounded-lg transition-colors text-left">
                  <div className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: nb.color }} />
                  <span className="text-sm text-foreground truncate flex-1">{nb.name}</span>
                  <span className="text-xs text-muted-foreground">{nb.noteCount}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Activity */}
          <div className="bg-white rounded-xl border border-border p-4">
            <h2 className="font-['Plus_Jakarta_Sans',sans-serif] font-600 text-sm text-foreground mb-3">Recent Activity</h2>
            <div className="space-y-3">
              {[
                { icon: Scan, text: "Scanned 'BST Rotations'", time: "2h ago", color: "text-green-500" },
                { icon: Brain, text: "Generated flashcards for ML note", time: "5h ago", color: "text-primary" },
                { icon: Share2, text: "Shared 'Gradient Descent'", time: "Yesterday", color: "text-blue-500" },
                { icon: Plus, text: "Added note to Entrepreneurship", time: "2 days ago", color: "text-orange-500" },
              ].map((a, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <a.icon className={cn("w-3.5 h-3.5 shrink-0 mt-0.5", a.color)} />
                  <div>
                    <p className="text-xs text-foreground leading-snug">{a.text}</p>
                    <p className="text-[11px] text-muted-foreground">{a.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── My Notes ─────────────────────────────────────────────────────────────────

function MyNotesScreen({ notes, setNotes, navigate }: { notes: Note[]; setNotes: (n: Note[]) => void; navigate: (s: Screen, meta?: Record<string, unknown>) => void }) {
  const [query, setQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [filter, setFilter] = useState<"all" | "starred" | "scanned" | "shared">("all");
  const [sortBy, setSortBy] = useState<"date" | "title">("date");
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [deletedId, setDeletedId] = useState<string | null>(null);

  const filtered = notes
    .filter(n => {
      const q = query.toLowerCase();
      const matchesQuery = !q || n.title.toLowerCase().includes(q) || n.content.toLowerCase().includes(q) || n.tags.some(t => t.includes(q));
      const matchesFilter = filter === "all" || (filter === "starred" && n.starred) || (filter === "scanned" && n.isScanned) || (filter === "shared" && n.shared);
      return matchesQuery && matchesFilter;
    })
    .sort((a, b) => sortBy === "date" ? b.updatedAt.localeCompare(a.updatedAt) : a.title.localeCompare(b.title));

  function toggleStar(id: string) {
    setNotes(notes.map(n => n.id === id ? { ...n, starred: !n.starred } : n));
  }

  function deleteNote(id: string) {
    setDeletedId(id);
    setTimeout(() => {
      setNotes(notes.filter(n => n.id !== id));
      setDeletedId(null);
    }, 400);
    setOpenMenuId(null);
  }

  const NoteCard = ({ n }: { n: Note }) => {
    const preview = n.content.split("\n").slice(2, 4).join(" ").slice(0, 100);
    return (
      <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: deletedId === n.id ? 0 : 1, scale: deletedId === n.id ? 0.9 : 1 }} className={cn("bg-white rounded-xl border border-border hover:border-primary/30 hover:shadow-md transition-all group relative", viewMode === "list" && "flex items-center gap-3 p-3")}>
        {viewMode === "grid" ? (
          <>
            <div className="h-2 rounded-t-xl" style={{ backgroundColor: n.notebookColor }} />
            <div className="p-4">
              <div className="flex items-start justify-between gap-2 mb-2">
                <button onClick={() => navigate("editor", { noteId: n.id })} className="font-['Plus_Jakarta_Sans',sans-serif] font-600 text-sm text-foreground leading-snug text-left hover:text-primary transition-colors line-clamp-2">{n.title}</button>
                <div className="flex items-center gap-1 shrink-0">
                  <button onClick={() => toggleStar(n.id)} className={cn("w-6 h-6 rounded flex items-center justify-center hover:bg-muted transition-colors", n.starred ? "text-yellow-400" : "text-muted-foreground opacity-0 group-hover:opacity-100")}>
                    <Star className={cn("w-3.5 h-3.5", n.starred && "fill-yellow-400")} />
                  </button>
                  <button onClick={() => setOpenMenuId(openMenuId === n.id ? null : n.id)} className="w-6 h-6 rounded flex items-center justify-center hover:bg-muted text-muted-foreground opacity-0 group-hover:opacity-100 transition-all relative">
                    <MoreHorizontal className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
              <p className="text-xs text-muted-foreground line-clamp-2 mb-3 leading-relaxed">{preview}</p>
              <div className="flex flex-wrap gap-1 mb-3">
                {n.tags.slice(0, 2).map(tag => (
                  <span key={tag} className="text-[10px] bg-muted text-muted-foreground px-2 py-0.5 rounded-full">#{tag}</span>
                ))}
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-muted-foreground">{n.notebookName}</span>
                <div className="flex items-center gap-2">
                  {n.isScanned && <span className="text-[10px] bg-green-50 text-green-700 px-1.5 py-0.5 rounded">OCR</span>}
                  <span className="text-[10px] text-muted-foreground">{timeAgo(n.updatedAt)}</span>
                </div>
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="w-1 h-10 rounded-full shrink-0" style={{ backgroundColor: n.notebookColor }} />
            <div className="flex-1 min-w-0">
              <button onClick={() => navigate("editor", { noteId: n.id })} className="font-medium text-sm text-foreground hover:text-primary transition-colors text-left">{n.title}</button>
              <p className="text-xs text-muted-foreground">{n.notebookName} · {timeAgo(n.updatedAt)} · {n.wordCount} words</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {n.starred && <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />}
              {n.isScanned && <span className="text-[10px] bg-green-50 text-green-700 px-1.5 py-0.5 rounded">OCR</span>}
              <button onClick={() => setOpenMenuId(openMenuId === n.id ? null : n.id)} className="w-7 h-7 rounded flex items-center justify-center hover:bg-muted text-muted-foreground">
                <MoreHorizontal className="w-4 h-4" />
              </button>
            </div>
          </>
        )}
        {/* Context menu */}
        {openMenuId === n.id && (
          <div className="absolute right-2 top-8 z-20 bg-white border border-border rounded-xl shadow-lg py-1 w-36">
            {[
              { icon: Edit3, label: "Open", action: () => { navigate("editor", { noteId: n.id }); setOpenMenuId(null); } },
              { icon: Share2, label: "Share", action: () => { navigate("editor", { noteId: n.id, openShare: true }); setOpenMenuId(null); } },
              { icon: Download, label: "Export", action: () => setOpenMenuId(null) },
              { icon: Trash2, label: "Delete", action: () => deleteNote(n.id), danger: true },
            ].map(item => (
              <button key={item.label} onClick={item.action} className={cn("w-full flex items-center gap-2.5 px-3 py-2 text-sm hover:bg-muted transition-colors text-left", item.danger ? "text-red-500" : "text-foreground")}>
                <item.icon className="w-3.5 h-3.5" />{item.label}
              </button>
            ))}
          </div>
        )}
      </motion.div>
    );
  };

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-6" onClick={() => setOpenMenuId(null)}>
      <div className="flex items-center justify-between mb-5">
        <h1 className="font-['Plus_Jakarta_Sans',sans-serif] font-700 text-xl text-foreground">My Notes</h1>
        <button onClick={() => navigate("editor", { noteId: "new" })} className="flex items-center gap-2 bg-primary text-white text-sm font-medium px-3 py-2 rounded-lg hover:bg-indigo-600 transition-all">
          <Plus className="w-4 h-4" />New Note
        </button>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search notes, tags..." className="w-full bg-white border border-border rounded-lg pl-9 pr-3 py-2.5 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all" />
          {query && <button onClick={() => setQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"><X className="w-4 h-4" /></button>}
        </div>
        <div className="flex items-center gap-2">
          <div className="flex bg-white border border-border rounded-lg overflow-hidden">
            {(["all", "starred", "scanned", "shared"] as const).map(f => (
              <button key={f} onClick={() => setFilter(f)} className={cn("px-3 py-2 text-xs font-medium capitalize transition-colors", filter === f ? "bg-primary text-white" : "text-muted-foreground hover:text-foreground")}>
                {f}
              </button>
            ))}
          </div>
          <div className="flex bg-white border border-border rounded-lg overflow-hidden">
            <button onClick={() => setViewMode("grid")} className={cn("p-2 transition-colors", viewMode === "grid" ? "bg-primary text-white" : "text-muted-foreground hover:text-foreground")}>
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button onClick={() => setViewMode("list")} className={cn("p-2 transition-colors", viewMode === "list" ? "bg-primary text-white" : "text-muted-foreground hover:text-foreground")}>
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Count */}
      <p className="text-xs text-muted-foreground mb-3">{filtered.length} note{filtered.length !== 1 ? "s" : ""}{query && ` matching "${query}"`}</p>

      {filtered.length === 0 ? (
        <div className="text-center py-16">
          <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-3 opacity-40" />
          <p className="text-sm font-medium text-foreground">No notes found</p>
          <p className="text-xs text-muted-foreground mt-1">Try a different search or filter</p>
        </div>
      ) : (
        <div className={viewMode === "grid" ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3" : "space-y-2"}>
          {filtered.map(n => <NoteCard key={n.id} n={n} />)}
        </div>
      )}
    </div>
  );
}

// ─── Note Editor ──────────────────────────────────────────────────────────────

function NoteEditorScreen({ notes, setNotes, noteId, notebooks, navigate, openShare }: { notes: Note[]; setNotes: (n: Note[]) => void; noteId: string | null; notebooks: Notebook[]; navigate: (s: Screen, meta?: Record<string, unknown>) => void; openShare?: boolean }) {
  const existing = notes.find(n => n.id === noteId);
  const [title, setTitle] = useState(existing?.title || "Untitled Note");
  const [content, setContent] = useState(existing?.content || "");
  const [tags, setTags] = useState<string[]>(existing?.tags || []);
  const [newTag, setNewTag] = useState("");
  const [notebookId, setNotebookId] = useState(existing?.notebookId || "nb1");
  const [saveState, setSaveState] = useState<"saved" | "saving" | "unsaved">("saved");
  const [showShareModal, setShowShareModal] = useState(openShare || false);
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const notebook = notebooks.find(nb => nb.id === notebookId) || notebooks[0];

  useEffect(() => {
    setSaveState("unsaved");
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      setSaveState("saving");
      setTimeout(() => setSaveState("saved"), 600);
    }, 1500);
    return () => { if (saveTimer.current) clearTimeout(saveTimer.current); };
  }, [title, content, tags]);

  function save() {
    const updatedNote: Note = {
      id: existing?.id || `n${Date.now()}`,
      title: title.trim() || "Untitled Note",
      content,
      notebookId,
      notebookName: notebook?.name || "Software Engineering",
      notebookColor: notebook?.color || "#4f46e5",
      tags,
      createdAt: existing?.createdAt || new Date().toISOString().split("T")[0],
      updatedAt: new Date().toISOString().split("T")[0],
      starred: existing?.starred || false,
      shared: existing?.shared || false,
      wordCount: wordCount(content),
      isScanned: existing?.isScanned || false,
      confidence: existing?.confidence,
    };
    if (existing) {
      setNotes(notes.map(n => n.id === existing.id ? updatedNote : n));
    } else {
      setNotes([updatedNote, ...notes]);
    }
    setSaveState("saved");
  }

  function addTag() {
    const t = newTag.trim().replace(/^#/, "").toLowerCase();
    if (t && !tags.includes(t)) setTags([...tags, t]);
    setNewTag("");
  }

  const toolbarButtons = [
    { icon: Bold, label: "Bold" }, { icon: Italic, label: "Italic" }, { icon: Underline, label: "Underline" },
    { icon: Type, label: "Heading" }, { icon: List, label: "List" }, { icon: AlignLeft, label: "Align" },
  ];

  return (
    <div className="flex-1 flex flex-col h-screen overflow-hidden">
      {/* Top bar */}
      <div className="bg-white border-b border-border px-4 py-3 flex items-center gap-3">
        <button onClick={() => navigate("notes")} className="text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div className="flex-1 min-w-0">
          <input value={title} onChange={e => setTitle(e.target.value)} className="font-['Plus_Jakarta_Sans',sans-serif] font-700 text-base text-foreground bg-transparent w-full focus:outline-none truncate" placeholder="Note title..." />
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className={cn("text-xs flex items-center gap-1 transition-all", saveState === "saved" ? "text-green-500" : saveState === "saving" ? "text-muted-foreground" : "text-orange-400")}>
            {saveState === "saving" ? <Loader2 className="w-3 h-3 animate-spin" /> : saveState === "saved" ? <CheckCircle className="w-3 h-3" /> : <div className="w-2 h-2 rounded-full bg-orange-400" />}
            {saveState === "saving" ? "Saving..." : saveState === "saved" ? "Saved" : "Unsaved"}
          </span>
          <button onClick={() => setShowShareModal(true)} className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground border border-border rounded-lg px-2.5 py-1.5 transition-all hover:border-primary/40">
            <Share2 className="w-3.5 h-3.5" />Share
          </button>
          <button onClick={save} className="flex items-center gap-1.5 text-xs font-medium bg-primary text-white rounded-lg px-3 py-1.5 hover:bg-indigo-600 transition-all">
            <Save className="w-3.5 h-3.5" />Save
          </button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Main editor */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Toolbar */}
          <div className="bg-white border-b border-border px-4 py-2 flex items-center gap-1">
            {toolbarButtons.map(b => (
              <button key={b.label} title={b.label} className="w-7 h-7 rounded flex items-center justify-center text-muted-foreground hover:bg-muted hover:text-foreground transition-colors">
                <b.icon className="w-3.5 h-3.5" />
              </button>
            ))}
          </div>
          {/* Content area */}
          <textarea
            value={content}
            onChange={e => setContent(e.target.value)}
            className="flex-1 bg-white p-5 md:p-8 text-sm text-foreground leading-relaxed resize-none focus:outline-none font-['Inter',sans-serif] overflow-y-auto"
            placeholder="Start writing your notes here...&#10;&#10;Tip: You can use plain text formatting with bullets (•), dashes (-), and numbers."
            style={{ fontFamily: "'Inter', sans-serif" }}
          />
        </div>

        {/* Sidebar */}
        <div className="hidden md:flex w-56 border-l border-border bg-white flex-col overflow-y-auto">
          <div className="p-4 space-y-5">
            {/* Notebook */}
            <div>
              <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide block mb-2">Notebook</label>
              <select value={notebookId} onChange={e => setNotebookId(e.target.value)} className="w-full bg-muted border border-border rounded-lg px-2.5 py-2 text-xs focus:outline-none focus:border-primary transition-all">
                {notebooks.map(nb => <option key={nb.id} value={nb.id}>{nb.name}</option>)}
              </select>
            </div>

            {/* Tags */}
            <div>
              <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide block mb-2">Tags</label>
              <div className="flex flex-wrap gap-1 mb-2">
                {tags.map(tag => (
                  <span key={tag} className="inline-flex items-center gap-1 text-[10px] bg-accent text-primary px-2 py-0.5 rounded-full">
                    #{tag}
                    <button onClick={() => setTags(tags.filter(t => t !== tag))} className="hover:text-red-400 transition-colors"><X className="w-2.5 h-2.5" /></button>
                  </span>
                ))}
              </div>
              <div className="flex gap-1">
                <input value={newTag} onChange={e => setNewTag(e.target.value)} onKeyDown={e => e.key === "Enter" && addTag()} placeholder="Add tag..." className="flex-1 bg-muted border border-border rounded-lg px-2 py-1.5 text-xs focus:outline-none focus:border-primary transition-all" />
                <button onClick={addTag} className="w-7 h-7 rounded-lg bg-primary text-white flex items-center justify-center hover:bg-indigo-600 transition-all shrink-0"><Plus className="w-3 h-3" /></button>
              </div>
            </div>

            {/* Meta */}
            <div className="space-y-2">
              <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide block">Details</label>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Calendar className="w-3.5 h-3.5" />{existing?.createdAt || "Today"}
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Type className="w-3.5 h-3.5" />{wordCount(content)} words
              </div>
              {existing?.isScanned && (
                <div className="flex items-center gap-2 text-xs text-green-600">
                  <CheckCircle className="w-3.5 h-3.5" />OCR ({existing.confidence}% conf.)
                </div>
              )}
            </div>

            {/* Export */}
            <div>
              <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide block mb-2">Export</label>
              <div className="space-y-1">
                {["TXT", "PDF", "DOCX"].map(fmt => (
                  <button key={fmt} className="w-full flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground hover:bg-muted px-2 py-1.5 rounded-lg transition-colors">
                    <Download className="w-3 h-3" />{fmt}
                  </button>
                ))}
              </div>
            </div>

            {/* AI */}
            <button onClick={() => navigate("ai-tools", { noteId: existing?.id })} className="w-full flex items-center gap-2 text-xs font-medium text-primary bg-accent px-3 py-2 rounded-lg hover:bg-primary hover:text-white transition-all">
              <Sparkles className="w-3.5 h-3.5" />Generate AI Study Tools
            </button>
          </div>
        </div>
      </div>

      {showShareModal && <ShareModal noteTitle={title} onClose={() => setShowShareModal(false)} />}
    </div>
  );
}

// ─── Scan Screen ──────────────────────────────────────────────────────────────

function ScanScreen({ navigate }: { navigate: (s: Screen, meta?: Record<string, unknown>) => void }) {
  const [fileSelected, setFileSelected] = useState(false);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragging(false);
    setFileSelected(true);
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (e.target.files && e.target.files.length > 0) setFileSelected(true);
  }

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-6">
      <div className="max-w-xl mx-auto">
        <div className="flex items-center gap-3 mb-6">
          <button onClick={() => navigate("dashboard")} className="text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="font-['Plus_Jakarta_Sans',sans-serif] font-700 text-xl text-foreground">Scan a Note</h1>
            <p className="text-sm text-muted-foreground">Upload a photo of your handwritten notes</p>
          </div>
        </div>

        {!fileSelected ? (
          <>
            <div
              onDragOver={e => { e.preventDefault(); setDragging(true); }}
              onDragLeave={() => setDragging(false)}
              onDrop={handleDrop}
              onClick={() => inputRef.current?.click()}
              className={cn("border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all", dragging ? "border-primary bg-accent" : "border-border hover:border-primary/50 hover:bg-muted/50")}
            >
              <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
              <div className="w-16 h-16 rounded-2xl bg-accent flex items-center justify-center mx-auto mb-4">
                <Upload className="w-7 h-7 text-primary" />
              </div>
              <p className="font-['Plus_Jakarta_Sans',sans-serif] font-600 text-base text-foreground mb-2">Drop your photo here</p>
              <p className="text-sm text-muted-foreground mb-4">or click to browse files</p>
              <span className="inline-flex items-center gap-2 bg-primary text-white text-sm font-medium px-4 py-2 rounded-xl">
                <Camera className="w-4 h-4" />Choose Photo
              </span>
              <p className="text-xs text-muted-foreground mt-4">JPG, PNG, HEIC up to 20MB</p>
            </div>

            <div className="mt-6 bg-white rounded-xl border border-border p-4">
              <h3 className="font-['Plus_Jakarta_Sans',sans-serif] font-600 text-sm text-foreground mb-3 flex items-center gap-2"><Lightbulb className="w-4 h-4 text-yellow-400" />Tips for best results</h3>
              <ul className="space-y-2">
                {["Ensure good lighting — avoid shadows over the page", "Keep the camera parallel to the paper (not tilted)", "Make sure all text is within the frame", "Use a plain white or light background", "Higher resolution photos give better OCR accuracy"].map(tip => (
                  <li key={tip} className="flex items-start gap-2 text-xs text-muted-foreground">
                    <Check className="w-3.5 h-3.5 text-green-500 mt-0.5 shrink-0" />{tip}
                  </li>
                ))}
              </ul>
            </div>
          </>
        ) : (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
            <div className="bg-white rounded-2xl border border-border overflow-hidden">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&h=350&fit=crop&auto=format"
                  alt="Uploaded handwritten note"
                  className="w-full h-56 object-cover bg-muted"
                />
                <div className="absolute top-3 right-3 bg-white/90 text-xs text-foreground px-2.5 py-1 rounded-lg font-medium backdrop-blur-sm">
                  lecture_notes.jpg
                </div>
              </div>
              <div className="p-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-foreground">lecture_notes.jpg</p>
                  <p className="text-xs text-muted-foreground">2.1 MB · Ready to digitise</p>
                </div>
                <button onClick={() => setFileSelected(false)} className="text-xs text-muted-foreground hover:text-red-500 flex items-center gap-1 transition-colors">
                  <RotateCcw className="w-3.5 h-3.5" />Replace
                </button>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-border p-4">
              <h3 className="font-['Plus_Jakarta_Sans',sans-serif] font-600 text-sm text-foreground mb-3">Options</h3>
              <div className="space-y-2">
                {[{ label: "Target notebook", value: "Software Engineering" }, { label: "Language", value: "English" }].map(o => (
                  <div key={o.label} className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">{o.label}</span>
                    <select className="text-xs bg-muted border border-border rounded-lg px-2 py-1 focus:outline-none focus:border-primary">
                      <option>{o.value}</option>
                    </select>
                  </div>
                ))}
              </div>
            </div>

            <button onClick={() => navigate("ocr-processing")} className="w-full bg-primary text-white font-medium py-3.5 rounded-xl hover:bg-indigo-600 transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-200">
              <Zap className="w-5 h-5" />Digitise Note
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}

// ─── OCR Processing ───────────────────────────────────────────────────────────

function OcrProcessingScreen({ navigate }: { navigate: (s: Screen) => void }) {
  const [stage, setStage] = useState(0);

  const steps = [
    { label: "Uploading", desc: "Sending photo to server...", icon: Upload },
    { label: "Detecting Page", desc: "Identifying page boundaries...", icon: Image },
    { label: "Recognising Handwriting", desc: "Reading character patterns...", icon: Scan },
    { label: "Structuring Content", desc: "Formatting output...", icon: AlignLeft },
    { label: "Complete!", desc: "Your note is ready.", icon: CheckCircle },
  ];

  useEffect(() => {
    if (stage < steps.length - 1) {
      const t = setTimeout(() => setStage(s => s + 1), 1400);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => navigate("ocr-result"), 1000);
      return () => clearTimeout(t);
    }
  }, [stage]);

  const progress = (stage / (steps.length - 1)) * 100;

  return (
    <div className="flex-1 flex items-center justify-center p-6">
      <div className="w-full max-w-sm text-center">
        <div className="w-20 h-20 rounded-2xl bg-accent flex items-center justify-center mx-auto mb-6">
          {stage < steps.length - 1 ? (
            <Loader2 className="w-9 h-9 text-primary animate-spin" />
          ) : (
            <CheckCircle className="w-9 h-9 text-green-500" />
          )}
        </div>
        <h1 className="font-['Plus_Jakarta_Sans',sans-serif] font-700 text-xl text-foreground mb-2">
          {stage < steps.length - 1 ? "Processing your note..." : "Done!"}
        </h1>
        <p className="text-sm text-muted-foreground mb-8">
          {stage < steps.length - 1 ? "Please wait while we digitise your handwriting." : "Navigating to results..."}
        </p>

        {/* Progress bar */}
        <div className="bg-muted rounded-full h-2 mb-8">
          <div className="bg-primary rounded-full h-2 transition-all duration-700" style={{ width: `${progress}%` }} />
        </div>

        {/* Steps */}
        <div className="space-y-3 text-left">
          {steps.map((s, i) => {
            const done = i < stage;
            const active = i === stage;
            return (
              <div key={s.label} className={cn("flex items-center gap-3 p-3 rounded-xl transition-all", active ? "bg-accent border border-primary/20" : done ? "opacity-60" : "opacity-30")}>
                <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center shrink-0", done ? "bg-green-100 text-green-600" : active ? "bg-primary text-white" : "bg-muted text-muted-foreground")}>
                  {done ? <Check className="w-4 h-4" /> : active ? <Loader2 className="w-4 h-4 animate-spin" /> : <s.icon className="w-4 h-4" />}
                </div>
                <div>
                  <p className={cn("text-sm font-medium", active ? "text-primary" : "text-foreground")}>{s.label}</p>
                  {active && <p className="text-xs text-muted-foreground">{s.desc}</p>}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ─── OCR Result ───────────────────────────────────────────────────────────────

function OcrResultScreen({ notes, setNotes, navigate }: { notes: Note[]; setNotes: (n: Note[]) => void; navigate: (s: Screen, meta?: Record<string, unknown>) => void }) {
  const [editedText, setEditedText] = useState(OCR_TEXT);
  const [saved, setSaved] = useState(false);

  function handleSave() {
    const newNote: Note = {
      id: `n${Date.now()}`,
      title: "Design Patterns — Lecture 8",
      content: editedText,
      notebookId: "nb1",
      notebookName: "Software Engineering",
      notebookColor: "#4f46e5",
      tags: ["design-patterns", "GoF", "OCR"],
      createdAt: new Date().toISOString().split("T")[0],
      updatedAt: new Date().toISOString().split("T")[0],
      starred: false,
      shared: false,
      wordCount: wordCount(editedText),
      isScanned: true,
      confidence: 94,
    };
    setNotes([newNote, ...notes]);
    setSaved(true);
    setTimeout(() => navigate("notes"), 1500);
  }

  if (saved) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center">
          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-10 h-10 text-green-500" />
          </div>
          <h2 className="font-['Plus_Jakarta_Sans',sans-serif] font-700 text-xl text-foreground mb-2">Note saved!</h2>
          <p className="text-sm text-muted-foreground">Redirecting to My Notes...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-6">
      <div className="flex items-center gap-3 mb-5">
        <button onClick={() => navigate("scan")} className="text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h1 className="font-['Plus_Jakarta_Sans',sans-serif] font-700 text-xl text-foreground">OCR Result</h1>
          <p className="text-sm text-muted-foreground">Review and edit the recognised text</p>
        </div>
        <div className="ml-auto flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 text-xs font-medium px-3 py-1.5 rounded-full">
          <CheckCircle className="w-3.5 h-3.5" />94% Confidence
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-5 mb-5">
        {/* Original image */}
        <div>
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">Original Photo</p>
          <div className="rounded-xl overflow-hidden border border-border bg-muted">
            <img
              src="https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&h=500&fit=crop&auto=format"
              alt="Original handwritten note"
              className="w-full object-cover"
              style={{ maxHeight: "420px" }}
            />
          </div>
          <div className="mt-2 flex items-center gap-3">
            <span className="text-xs text-muted-foreground">lecture_notes.jpg · 2.1 MB</span>
            <button className="text-xs text-primary hover:underline flex items-center gap-1"><Maximize2 className="w-3 h-3" />Expand</button>
          </div>
        </div>

        {/* Recognised text */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Recognised Text</p>
            <button onClick={() => navigator.clipboard?.writeText(editedText)} className="text-xs text-primary hover:underline flex items-center gap-1"><Copy className="w-3 h-3" />Copy</button>
          </div>
          <textarea
            value={editedText}
            onChange={e => setEditedText(e.target.value)}
            className="w-full bg-white border border-border rounded-xl p-4 text-sm text-foreground font-['Inter',sans-serif] leading-relaxed resize-none focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all"
            style={{ minHeight: "420px" }}
          />
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex flex-col sm:flex-row gap-3">
        <button onClick={handleSave} className="flex-1 bg-primary text-white font-medium py-3 rounded-xl hover:bg-indigo-600 transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-200">
          <Save className="w-4 h-4" />Save to My Notes
        </button>
        <button onClick={() => navigate("scan")} className="bg-white border border-border text-foreground font-medium py-3 px-5 rounded-xl hover:border-primary/40 transition-all flex items-center justify-center gap-2">
          <RefreshCw className="w-4 h-4" />Retry Scan
        </button>
        <button onClick={() => navigate("dashboard")} className="bg-white border border-border text-red-500 font-medium py-3 px-5 rounded-xl hover:border-red-200 transition-all flex items-center justify-center gap-2">
          <X className="w-4 h-4" />Discard
        </button>
      </div>
    </div>
  );
}

// ─── Notebooks ────────────────────────────────────────────────────────────────

function NotebooksScreen({ notebooks, setNotebooks, navigate }: { notebooks: Notebook[]; setNotebooks: (n: Notebook[]) => void; navigate: (s: Screen) => void }) {
  const [showCreate, setShowCreate] = useState(false);
  const [newName, setNewName] = useState("");
  const [newColor, setNewColor] = useState("#4f46e5");
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState("");
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  const COLORS = ["#4f46e5", "#0891b2", "#059669", "#d97706", "#dc2626", "#7c3aed", "#db2777", "#0d9488"];

  function createNotebook() {
    if (!newName.trim()) return;
    const nb: Notebook = {
      id: `nb${Date.now()}`,
      name: newName.trim(),
      color: newColor,
      noteCount: 0,
      updatedAt: new Date().toISOString().split("T")[0],
      description: "",
    };
    setNotebooks([...notebooks, nb]);
    setNewName("");
    setShowCreate(false);
  }

  function renameNotebook(id: string) {
    if (!renameValue.trim()) return;
    setNotebooks(notebooks.map(nb => nb.id === id ? { ...nb, name: renameValue.trim() } : nb));
    setRenamingId(null);
    setOpenMenuId(null);
  }

  function deleteNotebook(id: string) {
    setNotebooks(notebooks.filter(nb => nb.id !== id));
    setOpenMenuId(null);
  }

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-6" onClick={() => setOpenMenuId(null)}>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-['Plus_Jakarta_Sans',sans-serif] font-700 text-xl text-foreground">Notebooks</h1>
        <button onClick={() => setShowCreate(!showCreate)} className="flex items-center gap-2 bg-primary text-white text-sm font-medium px-3 py-2 rounded-lg hover:bg-indigo-600 transition-all">
          <Plus className="w-4 h-4" />New Notebook
        </button>
      </div>

      {/* Create form */}
      {showCreate && (
        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="bg-white border border-primary/30 rounded-xl p-4 mb-5 shadow-sm">
          <h3 className="font-['Plus_Jakarta_Sans',sans-serif] font-600 text-sm text-foreground mb-3">Create Notebook</h3>
          <input value={newName} onChange={e => setNewName(e.target.value)} onKeyDown={e => e.key === "Enter" && createNotebook()} placeholder="Notebook name..." className="w-full bg-muted border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary mb-3" />
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs text-muted-foreground">Color:</span>
            {COLORS.map(c => (
              <button key={c} onClick={() => setNewColor(c)} className={cn("w-6 h-6 rounded-full transition-all", newColor === c ? "ring-2 ring-offset-1 ring-primary scale-110" : "")} style={{ backgroundColor: c }} />
            ))}
          </div>
          <div className="flex gap-2">
            <button onClick={createNotebook} className="bg-primary text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-indigo-600 transition-all">Create</button>
            <button onClick={() => setShowCreate(false)} className="text-sm text-muted-foreground px-4 py-2 rounded-lg hover:bg-muted transition-all">Cancel</button>
          </div>
        </motion.div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {notebooks.map(nb => (
          <div key={nb.id} className="bg-white rounded-xl border border-border hover:border-primary/30 hover:shadow-md transition-all group relative">
            <div className="h-1.5 rounded-t-xl" style={{ backgroundColor: nb.color }} />
            <div className="p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: nb.color + "18" }}>
                  <Folder className="w-5 h-5" style={{ color: nb.color }} />
                </div>
                <button onClick={e => { e.stopPropagation(); setOpenMenuId(openMenuId === nb.id ? null : nb.id); }} className="w-7 h-7 rounded flex items-center justify-center text-muted-foreground hover:bg-muted opacity-0 group-hover:opacity-100 transition-all">
                  <MoreHorizontal className="w-4 h-4" />
                </button>
              </div>

              {renamingId === nb.id ? (
                <div className="flex gap-2 mb-2">
                  <input value={renameValue} onChange={e => setRenameValue(e.target.value)} onKeyDown={e => { if (e.key === "Enter") renameNotebook(nb.id); if (e.key === "Escape") setRenamingId(null); }} autoFocus className="flex-1 bg-muted border border-primary rounded-lg px-2 py-1 text-sm focus:outline-none" />
                  <button onClick={() => renameNotebook(nb.id)} className="text-xs bg-primary text-white px-2 py-1 rounded-lg">Save</button>
                </div>
              ) : (
                <h3 className="font-['Plus_Jakarta_Sans',sans-serif] font-600 text-sm text-foreground mb-1 truncate">{nb.name}</h3>
              )}
              <p className="text-xs text-muted-foreground line-clamp-2 mb-3 leading-relaxed">{nb.description || "No description"}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">{nb.noteCount} notes</span>
                <span className="text-xs text-muted-foreground">{timeAgo(nb.updatedAt)}</span>
              </div>
            </div>

            {openMenuId === nb.id && (
              <div className="absolute right-2 top-10 z-20 bg-white border border-border rounded-xl shadow-lg py-1 w-36" onClick={e => e.stopPropagation()}>
                <button onClick={() => { setRenamingId(nb.id); setRenameValue(nb.name); setOpenMenuId(null); }} className="w-full flex items-center gap-2.5 px-3 py-2 text-sm hover:bg-muted text-foreground">
                  <Pencil className="w-3.5 h-3.5" />Rename
                </button>
                <button onClick={() => deleteNotebook(nb.id)} className="w-full flex items-center gap-2.5 px-3 py-2 text-sm hover:bg-muted text-red-500">
                  <Trash2 className="w-3.5 h-3.5" />Delete
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Search ───────────────────────────────────────────────────────────────────

function SearchScreen({ notes, navigate }: { notes: Note[]; navigate: (s: Screen, meta?: Record<string, unknown>) => void }) {
  const [query, setQuery] = useState("");
  const [activeType, setActiveType] = useState<"all" | "notes" | "tags">("all");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => { inputRef.current?.focus(); }, []);

  function highlight(text: string, q: string) {
    if (!q) return text;
    const parts = text.split(new RegExp(`(${q})`, "gi"));
    return parts.map((part, i) =>
      part.toLowerCase() === q.toLowerCase()
        ? <mark key={i} className="bg-yellow-200 text-foreground rounded-sm px-0.5">{part}</mark>
        : part
    );
  }

  const results = query.length < 2 ? [] : notes.filter(n => {
    const q = query.toLowerCase();
    if (activeType === "tags") return n.tags.some(t => t.includes(q));
    if (activeType === "notes") return n.title.toLowerCase().includes(q) || n.content.toLowerCase().includes(q);
    return n.title.toLowerCase().includes(q) || n.content.toLowerCase().includes(q) || n.tags.some(t => t.includes(q));
  });

  const suggestions = ["gradient descent", "AVL tree", "pipeline hazards", "design patterns", "business model", "heuristic search"];

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-6">
      <h1 className="font-['Plus_Jakarta_Sans',sans-serif] font-700 text-xl text-foreground mb-5">Search</h1>

      <div className="relative mb-4">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <input ref={inputRef} value={query} onChange={e => setQuery(e.target.value)} placeholder="Search notes, tags, content..." className="w-full bg-white border border-border rounded-xl pl-11 pr-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all shadow-sm" />
        {query && <button onClick={() => setQuery("")} className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"><X className="w-4 h-4" /></button>}
      </div>

      {/* Type filter */}
      <div className="flex gap-2 mb-5">
        {(["all", "notes", "tags"] as const).map(t => (
          <button key={t} onClick={() => setActiveType(t)} className={cn("px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all", activeType === t ? "bg-primary text-white" : "bg-white border border-border text-muted-foreground hover:text-foreground")}>
            {t}
          </button>
        ))}
      </div>

      {/* Suggestions (empty state) */}
      {query.length < 2 && (
        <div>
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-3">Suggested searches</p>
          <div className="flex flex-wrap gap-2">
            {suggestions.map(s => (
              <button key={s} onClick={() => setQuery(s)} className="flex items-center gap-1.5 text-sm text-foreground bg-white border border-border px-3 py-1.5 rounded-full hover:border-primary/40 hover:text-primary transition-all">
                <Search className="w-3 h-3" />{s}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Results */}
      {query.length >= 2 && (
        <div>
          <p className="text-xs text-muted-foreground mb-3">{results.length} result{results.length !== 1 ? "s" : ""} for &ldquo;{query}&rdquo;</p>
          {results.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-xl border border-border">
              <Search className="w-10 h-10 text-muted-foreground opacity-30 mx-auto mb-3" />
              <p className="text-sm font-medium text-foreground">No results found</p>
              <p className="text-xs text-muted-foreground">Try different keywords or check spelling</p>
            </div>
          ) : (
            <div className="space-y-3">
              {results.map(n => {
                const contentLine = n.content.split("\n").find(l => l.toLowerCase().includes(query.toLowerCase())) || "";
                return (
                  <button key={n.id} onClick={() => navigate("editor", { noteId: n.id })} className="w-full bg-white rounded-xl border border-border p-4 hover:border-primary/40 hover:shadow-sm transition-all text-left">
                    <div className="flex items-center gap-2 mb-1.5">
                      <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: n.notebookColor }} />
                      <p className="text-sm font-medium text-foreground">{highlight(n.title, query)}</p>
                    </div>
                    {contentLine && <p className="text-xs text-muted-foreground ml-4 line-clamp-1">{highlight(contentLine.trim(), query)}</p>}
                    <div className="flex items-center gap-3 mt-2 ml-4">
                      <span className="text-xs text-muted-foreground">{n.notebookName}</span>
                      <div className="flex gap-1">
                        {n.tags.filter(t => t.toLowerCase().includes(query.toLowerCase())).map(t => (
                          <span key={t} className="text-[10px] bg-accent text-primary px-1.5 py-0.5 rounded">#{t}</span>
                        ))}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ─── AI Study Tools ───────────────────────────────────────────────────────────

function AiToolsScreen({ notes, initialNoteId }: { notes: Note[]; initialNoteId?: string }) {
  const [selectedNoteId, setSelectedNoteId] = useState(initialNoteId || notes[0]?.id || "");
  const [tab, setTab] = useState<"summary" | "flashcards" | "guide" | "translation">("summary");
  const [loading, setLoading] = useState(false);
  const [generated, setGenerated] = useState<Record<string, Record<string, boolean>>>({});
  const [flippedCard, setFlippedCard] = useState<number | null>(null);
  const [targetLang, setTargetLang] = useState("Yoruba");

  const note = notes.find(n => n.id === selectedNoteId);

  function generate() {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setGenerated(prev => ({ ...prev, [selectedNoteId]: { ...prev[selectedNoteId], [tab]: true } }));
    }, 1800);
  }

  const isGenerated = generated[selectedNoteId]?.[tab];

  // AI content per note/tab
  const content: Record<string, Record<string, React.ReactNode>> = {
    summary: {
      "n1": <div className="space-y-3">
        <p className="text-sm text-foreground font-medium">Requirements Engineering classifies system requirements into two major categories:</p>
        <ul className="space-y-2 text-sm text-muted-foreground">
          {["Functional Requirements define the system's behaviours and features — what it must do, such as user authentication, data processing, and report generation.", "Non-Functional Requirements define quality attributes — how the system performs. Key examples include response times under 2 seconds, 99.9% uptime, and AES-256 security.", "Use Case Diagrams model system interactions using actors, use cases, and three relationship types: <<include>>, <<extend>>, and generalisation.", "User stories follow the format 'As a [role], I want [action] so that [benefit]' and must have testable acceptance criteria."].map((p, i) => (
            <li key={i} className="flex gap-2"><span className="text-primary font-medium shrink-0">{i + 1}.</span>{p}</li>
          ))}
        </ul>
        <div className="bg-accent rounded-lg p-3 text-xs text-primary font-medium">
          Exam tip: Always distinguish between FR (what) and NFR (how) with concrete examples.
        </div>
      </div>,
      "n3": <div className="space-y-3">
        <p className="text-sm text-foreground font-medium">Gradient Descent is the core optimization algorithm for training machine learning models:</p>
        <ul className="space-y-2 text-sm text-muted-foreground">
          {["The update rule θ := θ − α·∇L(θ) moves parameters in the direction of steepest descent of the loss function.", "Three variants exist: Batch GD (entire dataset, accurate but slow), SGD (one sample, fast but noisy), and Mini-Batch GD (most common — 32-256 samples per batch).", "The learning rate α is critical: too small causes slow convergence; too large causes divergence.", "Adam optimizer combines Momentum and RMSprop, and is the default choice for most deep learning tasks."].map((p, i) => (
            <li key={i} className="flex gap-2"><span className="text-primary font-medium shrink-0">{i + 1}.</span>{p}</li>
          ))}
        </ul>
      </div>,
    },
    flashcards: {
      "n1": [
        { q: "What is a Functional Requirement?", a: "A requirement that specifies WHAT the system must do — its behaviors, features, and capabilities (e.g., user authentication, data export)." },
        { q: "What is a Non-Functional Requirement?", a: "A requirement that specifies HOW the system performs — quality attributes like performance (< 2s), reliability (99.9% uptime), and security (AES-256)." },
        { q: "What does <<include>> mean in a Use Case diagram?", a: "A mandatory sub-flow that is always executed as part of the base use case. The included use case is not optional." },
        { q: "What does <<extend>> mean in a Use Case diagram?", a: "An optional sub-flow that is conditionally executed under specific circumstances. The extending use case adds behaviour to the base case." },
        { q: "Write a user story for a bookmark feature.", a: "\"As a student, I want to bookmark video lectures so that I can quickly return to difficult concepts before exams.\"" },
      ],
      "n3": [
        { q: "State the gradient descent update rule.", a: "θ := θ − α · ∇_θ L(θ, X, y), where θ are parameters, α is the learning rate, and ∇L is the gradient of the loss." },
        { q: "What is Mini-Batch Gradient Descent?", a: "A variant that uses small batches (32–256 samples) per update, balancing the accuracy of Batch GD with the speed of SGD. The default in deep learning." },
        { q: "What does the Adam optimizer combine?", a: "Adam combines Momentum (exponential moving average of gradients) and RMSprop (adaptive per-parameter learning rates)." },
        { q: "What happens if the learning rate α is too large?", a: "The gradient descent overshoots the minimum, causing the loss to oscillate or diverge entirely." },
      ],
    },
    guide: {
      "n1": <div className="space-y-4 text-sm">
        <div className="border-l-2 border-primary pl-4">
          <p className="font-['Plus_Jakarta_Sans',sans-serif] font-600 text-foreground mb-2">1. Foundation: Types of Requirements</p>
          <ul className="space-y-1 text-muted-foreground text-xs">{["Define and memorise FR vs NFR", "Learn 4 NFR categories: Performance, Reliability, Security, Scalability", "Practice: classify 10 requirements into FR or NFR"].map((i, k) => <li key={k} className="flex gap-1.5"><span className="text-primary">→</span>{i}</li>)}</ul>
        </div>
        <div className="border-l-2 border-blue-400 pl-4">
          <p className="font-['Plus_Jakarta_Sans',sans-serif] font-600 text-foreground mb-2">2. Core Skill: Use Case Diagrams</p>
          <ul className="space-y-1 text-muted-foreground text-xs">{["Identify actors (primary vs secondary)", "Draw system boundary correctly", "Apply <<include>>, <<extend>>, generalization", "Practice: draw UCD for 3 different systems"].map((i, k) => <li key={k} className="flex gap-1.5"><span className="text-blue-400">→</span>{i}</li>)}</ul>
        </div>
        <div className="border-l-2 border-green-400 pl-4">
          <p className="font-['Plus_Jakarta_Sans',sans-serif] font-600 text-foreground mb-2">3. Application: User Stories</p>
          <ul className="space-y-1 text-muted-foreground text-xs">{["Learn INVEST criteria", "Write 5 user stories in correct format", "Create acceptance criteria in Gherkin (Given/When/Then)"].map((i, k) => <li key={k} className="flex gap-1.5"><span className="text-green-500">→</span>{i}</li>)}</ul>
        </div>
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 text-xs text-yellow-800">
          <strong>Estimated study time:</strong> 2–3 hours. Focus 40% on diagrams, 40% on FR/NFR examples, 20% on user stories.
        </div>
      </div>,
    },
    translation: {
      "n1": `Injiniyaranci Bukatun — COS 402\n\nBukatun Aiki vs Bukatun Da Ba Na Aiki Ba\n\nBukatun Aiki suna bayyana ABIN da tsarin ke yi:\n• Tantancewa da izini na mai amfani\n• Shigar da bayanai, tabbatarwa, sarrafawa, da adanawa\n• Samar da rahotanni ta atomatik\n• Tsarin sanar da kai aiki\n\nBukatun Da Ba Na Aiki Ba suna bayyana YADDA tsarin ke gudana:\n• Aiki: Lokacin amsa < daƙiƙa 2 (kashi 95)\n• Dogaro: Lokacin aiki 99.9% tare da daƙatarwa da ladabi\n• Tsaro: Ɓoye AES-256, bin OWASP Top 10\n\nHani na Amfani na UML\nMasana'antu: Ɓangarorin waje da ke hulɗa da tsarin\nHani na Amfani: Ayyukan tsarin da aka wakilta da zagaye\n\n(An fassara daga Turanci zuwa Hausa)`,
    },
  };

  const defaultContent: Record<string, React.ReactNode> = {
    summary: <div className="text-sm text-muted-foreground italic">Summary generated for this note based on key concepts, formulas, and relationships identified in the text.</div>,
    flashcards: [],
    guide: <div className="text-sm text-muted-foreground italic">Study guide generated for this note.</div>,
    translation: "Translation of this note into the selected language.",
  };

  function getContent() {
    const noteContent = (content[tab] as Record<string, unknown>)?.[selectedNoteId];
    return noteContent || defaultContent[tab];
  }

  const flashcards = (tab === "flashcards" && isGenerated)
    ? ((content.flashcards as Record<string, unknown>)[selectedNoteId] as { q: string; a: string }[] || [{ q: "What is the key concept in this note?", a: "Review the note for main definitions, algorithms, and principles." }])
    : [];

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-6">
      <h1 className="font-['Plus_Jakarta_Sans',sans-serif] font-700 text-xl text-foreground mb-5 flex items-center gap-2">
        <Brain className="w-5 h-5 text-primary" />AI Study Tools
      </h1>

      {/* Note selector */}
      <div className="bg-white rounded-xl border border-border p-4 mb-5">
        <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide block mb-2">Select a note to analyse</label>
        <select value={selectedNoteId} onChange={e => { setSelectedNoteId(e.target.value); setGenerated({}); }} className="w-full bg-muted border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-primary transition-all">
          {notes.map(n => <option key={n.id} value={n.id}>{n.title}</option>)}
        </select>
        {note && (
          <div className="flex items-center gap-2 mt-2">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: note.notebookColor }} />
            <span className="text-xs text-muted-foreground">{note.notebookName} · {note.wordCount} words</span>
          </div>
        )}
      </div>

      {/* Tool tabs */}
      <div className="flex gap-2 mb-5 overflow-x-auto pb-1">
        {[
          { id: "summary", icon: AlignLeft, label: "Summary" },
          { id: "flashcards", icon: FlipHorizontal2, label: "Flashcards" },
          { id: "guide", icon: BookCopy, label: "Study Guide" },
          { id: "translation", icon: Languages, label: "Translation" },
        ].map(t => (
          <button key={t.id} onClick={() => setTab(t.id as typeof tab)} className={cn("flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all whitespace-nowrap", tab === t.id ? "bg-primary text-white shadow-md shadow-indigo-200" : "bg-white border border-border text-muted-foreground hover:text-foreground hover:border-primary/30")}>
            <t.icon className="w-4 h-4" />{t.label}
          </button>
        ))}
      </div>

      {/* Generate button */}
      {!isGenerated && (
        <div className="bg-white rounded-xl border border-border p-8 text-center mb-5">
          <div className="w-14 h-14 rounded-2xl bg-accent flex items-center justify-center mx-auto mb-4">
            <Sparkles className="w-7 h-7 text-primary" />
          </div>
          <p className="font-['Plus_Jakarta_Sans',sans-serif] font-600 text-sm text-foreground mb-2">
            Generate {tab === "summary" ? "AI Summary" : tab === "flashcards" ? "Flashcards" : tab === "guide" ? "Study Guide" : "Translation"}
          </p>
          <p className="text-xs text-muted-foreground mb-4">
            {tab === "translation" ? `Translate this note to ${targetLang} using AI.` : `AI will analyse "${note?.title}" and generate ${tab === "summary" ? "key points and takeaways" : tab === "flashcards" ? "question-answer flashcards" : "a structured study plan"}.`}
          </p>
          {tab === "translation" && (
            <select value={targetLang} onChange={e => setTargetLang(e.target.value)} className="mb-4 bg-muted border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary mx-auto block">
              {["Yoruba", "Hausa", "Igbo", "Pidgin English", "French", "Arabic"].map(l => <option key={l}>{l}</option>)}
            </select>
          )}
          <button onClick={generate} disabled={loading} className="bg-primary text-white font-medium px-6 py-2.5 rounded-xl hover:bg-indigo-600 transition-all flex items-center gap-2 mx-auto disabled:opacity-70">
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            {loading ? "Generating..." : "Generate with AI"}
          </button>
        </div>
      )}

      {/* Results */}
      {isGenerated && (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs text-green-600 font-medium">
              <CheckCircle className="w-3.5 h-3.5" />Generated successfully
            </div>
            <button onClick={() => setGenerated(prev => ({ ...prev, [selectedNoteId]: { ...prev[selectedNoteId], [tab]: false } }))} className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1">
              <RefreshCw className="w-3 h-3" />Regenerate
            </button>
          </div>

          {tab === "flashcards" ? (
            <div>
              <p className="text-xs text-muted-foreground mb-3">{flashcards.length} cards · Click a card to reveal the answer</p>
              <div className="grid sm:grid-cols-2 gap-3">
                {flashcards.map((card, i) => (
                  <button key={i} onClick={() => setFlippedCard(flippedCard === i ? null : i)} className="bg-white rounded-xl border border-border p-5 text-left hover:border-primary/40 hover:shadow-sm transition-all min-h-[120px] flex flex-col">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[10px] font-medium text-muted-foreground">{flippedCard === i ? "ANSWER" : "QUESTION"} {i + 1}/{flashcards.length}</span>
                      <FlipHorizontal2 className="w-3.5 h-3.5 text-muted-foreground" />
                    </div>
                    <p className="text-sm font-medium text-foreground flex-1">
                      {flippedCard === i ? <span className="text-primary font-normal">{card.a}</span> : card.q}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          ) : tab === "translation" ? (
            <div className="bg-white rounded-xl border border-border p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-muted-foreground">Translated to {targetLang}</span>
                <button onClick={() => navigator.clipboard?.writeText(String(getContent()))} className="text-xs text-primary flex items-center gap-1 hover:underline"><Copy className="w-3 h-3" />Copy</button>
              </div>
              <pre className="text-sm text-foreground whitespace-pre-wrap font-['Inter',sans-serif] leading-relaxed">{getContent() as string}</pre>
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-border p-5">
              {getContent()}
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
}

// ─── Pricing ──────────────────────────────────────────────────────────────────

function PricingScreen({ user, onUpgrade }: { user: AppUser; onUpgrade: (plan: Plan) => void }) {
  const [showCheckout, setShowCheckout] = useState(false);
  const [checkoutPlan, setCheckoutPlan] = useState<{ name: string; price: string; plan: Plan } | null>(null);

  const plans = [
    {
      plan: "free" as Plan,
      name: "Free",
      price: "₦0",
      period: "/month",
      desc: "Get started with the basics.",
      features: ["10 scans per month", "5 notebooks", "Basic full-text search", "Note editor", "Export as TXT"],
      cta: "Current Plan",
      disabled: true,
      highlight: false,
    },
    {
      plan: "premium" as Plan,
      name: "Student Premium",
      price: "₦1,500",
      period: "/month",
      desc: "Everything a student needs.",
      features: ["Unlimited scans", "Unlimited notebooks", "AI summaries & flashcards", "Study guides & translation", "Priority OCR processing", "Share with View/Edit access", "Export PDF & DOCX", "Offline access"],
      cta: "Upgrade Now",
      disabled: false,
      highlight: true,
      badge: "Most Popular",
    },
    {
      plan: "professional" as Plan,
      name: "Professional",
      price: "₦5,000",
      period: "/month",
      desc: "For researchers and power users.",
      features: ["Everything in Premium", "Team workspaces", "Advanced analytics", "API access", "Priority support", "Custom notebook templates", "Bulk export"],
      cta: "Get Professional",
      disabled: false,
      highlight: false,
    },
    {
      plan: "education" as Plan,
      name: "Education",
      price: "Custom",
      period: "",
      desc: "Institution-wide deployment.",
      features: ["Everything in Professional", "Single Sign-On (SSO)", "Admin dashboard", "Usage analytics", "Dedicated support", "Custom branding", "SLA guarantee"],
      cta: "Contact Sales",
      disabled: false,
      highlight: false,
    },
  ];

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="font-['Plus_Jakarta_Sans',sans-serif] font-800 text-2xl md:text-3xl text-foreground mb-3">Simple, student-friendly pricing</h1>
          <p className="text-muted-foreground">Start free, upgrade when ready. Cancel anytime.</p>
          {user.plan !== "free" && (
            <div className="inline-flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 text-xs font-medium px-3 py-1.5 rounded-full mt-3">
              <CheckCircle className="w-3.5 h-3.5" />You are on the {user.plan} plan
            </div>
          )}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {plans.map(p => (
            <div key={p.plan} className={cn("rounded-2xl border flex flex-col", p.highlight ? "bg-primary border-primary shadow-2xl shadow-indigo-200 relative" : "bg-white border-border")}>
              {p.badge && <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-yellow-400 text-yellow-900 text-[10px] font-bold px-3 py-1 rounded-full">{p.badge}</div>}
              <div className="p-5 flex-1">
                <h3 className={cn("font-['Plus_Jakarta_Sans',sans-serif] font-700 text-base mb-1", p.highlight ? "text-white" : "text-foreground")}>{p.name}</h3>
                <p className={cn("text-xs mb-4", p.highlight ? "text-indigo-200" : "text-muted-foreground")}>{p.desc}</p>
                <div className="flex items-end gap-1 mb-5">
                  <span className={cn("font-['Plus_Jakarta_Sans',sans-serif] font-800 text-2xl", p.highlight ? "text-white" : "text-foreground")}>{p.price}</span>
                  <span className={cn("text-xs mb-1", p.highlight ? "text-indigo-200" : "text-muted-foreground")}>{p.period}</span>
                </div>
                <ul className="space-y-2">
                  {p.features.map(f => (
                    <li key={f} className={cn("flex items-start gap-2 text-xs leading-snug", p.highlight ? "text-indigo-100" : "text-muted-foreground")}>
                      <Check className={cn("w-3.5 h-3.5 shrink-0 mt-0.5", p.highlight ? "text-indigo-300" : "text-green-500")} />{f}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-5 pt-0">
                <button
                  onClick={() => {
                    if (!p.disabled && p.plan !== "education") {
                      setCheckoutPlan({ name: p.name, price: p.price, plan: p.plan });
                      setShowCheckout(true);
                    }
                  }}
                  disabled={p.disabled || user.plan === p.plan}
                  className={cn("w-full py-2.5 rounded-xl text-sm font-medium transition-all", p.highlight ? "bg-white text-primary hover:bg-indigo-50 disabled:opacity-50" : p.disabled || user.plan === p.plan ? "bg-muted text-muted-foreground cursor-default" : "bg-secondary text-primary hover:bg-accent")}
                >
                  {user.plan === p.plan ? "Current Plan" : p.cta}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Feature comparison */}
        <div className="bg-white rounded-2xl border border-border p-6">
          <h2 className="font-['Plus_Jakarta_Sans',sans-serif] font-700 text-base text-foreground mb-5">Feature comparison</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left font-medium text-muted-foreground py-2 pr-4 w-48">Feature</th>
                  {["Free", "Premium", "Pro", "Education"].map(h => (
                    <th key={h} className={cn("text-center font-medium py-2 px-2", h === "Premium" ? "text-primary" : "text-muted-foreground")}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {[
                  ["OCR Scans", "10/mo", "Unlimited", "Unlimited", "Unlimited"],
                  ["Notebooks", "5", "Unlimited", "Unlimited", "Unlimited"],
                  ["AI Study Tools", "✗", "✓", "✓", "✓"],
                  ["Team Workspace", "✗", "✗", "✓", "✓"],
                  ["API Access", "✗", "✗", "✓", "✓"],
                  ["Custom Branding", "✗", "✗", "✗", "✓"],
                ].map(([feature, ...vals]) => (
                  <tr key={feature as string}>
                    <td className="py-3 pr-4 font-medium text-foreground">{feature}</td>
                    {vals.map((v, i) => (
                      <td key={i} className={cn("py-3 px-2 text-center", v === "✓" ? "text-green-500 font-medium" : v === "✗" ? "text-muted-foreground opacity-40" : i === 1 ? "text-primary font-medium" : "text-muted-foreground")}>{v}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {showCheckout && checkoutPlan && (
        <CheckoutModal plan={checkoutPlan} onClose={() => setShowCheckout(false)} onSuccess={() => { onUpgrade(checkoutPlan.plan); setShowCheckout(false); }} />
      )}
    </div>
  );
}

// ─── Settings ─────────────────────────────────────────────────────────────────

function SettingsScreen({ user, setUser }: { user: AppUser; setUser: (u: AppUser) => void }) {
  const [tab, setTab] = useState<"profile" | "preferences" | "privacy" | "security">("profile");
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [university, setUniversity] = useState(user.university);
  const [level, setLevel] = useState(user.level);
  const [saved, setSaved] = useState(false);
  const [notifs, setNotifs] = useState({ email: true, push: false, weekly: true });
  const [privacy, setPrivacy] = useState({ analytics: true, suggestions: true, publicProfile: false });
  const [currentPw, setCurrentPw] = useState("");
  const [newPw, setNewPw] = useState("");
  const [pwSaved, setPwSaved] = useState(false);

  function saveProfile() {
    setUser({ ...user, name, email, university, level });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  function savePw() {
    if (currentPw && newPw.length >= 6) { setPwSaved(true); setTimeout(() => { setPwSaved(false); setCurrentPw(""); setNewPw(""); }, 2000); }
  }

  const tabs = [
    { id: "profile", icon: User, label: "Profile" },
    { id: "preferences", icon: Settings, label: "Preferences" },
    { id: "privacy", icon: Shield, label: "Privacy" },
    { id: "security", icon: Lock, label: "Security" },
  ] as const;

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-6">
      <h1 className="font-['Plus_Jakarta_Sans',sans-serif] font-700 text-xl text-foreground mb-5">Settings</h1>

      <div className="flex gap-5 flex-col md:flex-row">
        {/* Tab list */}
        <div className="md:w-44 flex md:flex-col gap-1">
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} className={cn("flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-left", tab === t.id ? "bg-primary text-white" : "text-muted-foreground hover:bg-muted hover:text-foreground")}>
              <t.icon className="w-4 h-4 shrink-0" /><span className="hidden md:inline">{t.label}</span>
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1">
          <div className="bg-white rounded-2xl border border-border p-5 md:p-6">
            {tab === "profile" && (
              <div className="space-y-4">
                <h2 className="font-['Plus_Jakarta_Sans',sans-serif] font-600 text-base text-foreground mb-4">Profile Information</h2>
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center text-white font-['Plus_Jakarta_Sans',sans-serif] font-700 text-xl">
                    {name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-medium text-sm text-foreground">{user.name}</p>
                    <p className="text-xs text-muted-foreground">{user.plan} plan</p>
                    <button className="text-xs text-primary hover:underline mt-1">Change photo</button>
                  </div>
                </div>
                {[
                  { label: "Full Name", value: name, setter: setName, icon: User },
                  { label: "Email Address", value: email, setter: setEmail, icon: Mail },
                  { label: "University", value: university, setter: setUniversity, icon: Building },
                  { label: "Year / Level", value: level, setter: setLevel, icon: GraduationCap },
                ].map(f => (
                  <div key={f.label}>
                    <label className="text-xs font-medium text-muted-foreground block mb-1.5">{f.label}</label>
                    <div className="relative">
                      <f.icon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <input value={f.value} onChange={e => f.setter(e.target.value)} className="w-full bg-muted border border-border rounded-lg pl-9 pr-3 py-2.5 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all" />
                    </div>
                  </div>
                ))}
                <button onClick={saveProfile} className="flex items-center gap-2 bg-primary text-white font-medium px-5 py-2.5 rounded-xl hover:bg-indigo-600 transition-all mt-2">
                  {saved ? <><CheckCircle className="w-4 h-4" />Saved!</> : <><Save className="w-4 h-4" />Save Changes</>}
                </button>
              </div>
            )}

            {tab === "preferences" && (
              <div className="space-y-5">
                <h2 className="font-['Plus_Jakarta_Sans',sans-serif] font-600 text-base text-foreground mb-4">Preferences</h2>
                {[
                  { label: "Email notifications", desc: "Receive updates about your notes and account", key: "email" as keyof typeof notifs },
                  { label: "Push notifications", desc: "Browser push notifications for reminders", key: "push" as keyof typeof notifs },
                  { label: "Weekly digest", desc: "Summary of your study activity each week", key: "weekly" as keyof typeof notifs },
                ].map(n => (
                  <div key={n.key} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                    <div>
                      <p className="text-sm font-medium text-foreground">{n.label}</p>
                      <p className="text-xs text-muted-foreground">{n.desc}</p>
                    </div>
                    <button onClick={() => setNotifs({ ...notifs, [n.key]: !notifs[n.key] })} className={cn("relative w-11 h-6 rounded-full transition-colors", notifs[n.key] ? "bg-primary" : "bg-muted")}>
                      <span className={cn("absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm transition-transform", notifs[n.key] ? "translate-x-6" : "translate-x-1")} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {tab === "privacy" && (
              <div className="space-y-5">
                <h2 className="font-['Plus_Jakarta_Sans',sans-serif] font-600 text-base text-foreground mb-4">Privacy Settings</h2>
                {[
                  { label: "Usage analytics", desc: "Help improve Notely by sharing anonymous usage data", key: "analytics" as keyof typeof privacy },
                  { label: "Smart suggestions", desc: "Allow AI to learn from your notes to improve suggestions", key: "suggestions" as keyof typeof privacy },
                  { label: "Public profile", desc: "Allow other students to find and follow your public notebooks", key: "publicProfile" as keyof typeof privacy },
                ].map(p => (
                  <div key={p.key} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                    <div>
                      <p className="text-sm font-medium text-foreground">{p.label}</p>
                      <p className="text-xs text-muted-foreground">{p.desc}</p>
                    </div>
                    <button onClick={() => setPrivacy({ ...privacy, [p.key]: !privacy[p.key] })} className={cn("relative w-11 h-6 rounded-full transition-colors", privacy[p.key] ? "bg-primary" : "bg-muted")}>
                      <span className={cn("absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm transition-transform", privacy[p.key] ? "translate-x-6" : "translate-x-1")} />
                    </button>
                  </div>
                ))}
                <div className="mt-4 pt-4 border-t border-border">
                  <button className="text-sm text-red-500 hover:underline">Delete Account</button>
                  <p className="text-xs text-muted-foreground mt-1">Permanently delete your account and all data. This cannot be undone.</p>
                </div>
              </div>
            )}

            {tab === "security" && (
              <div className="space-y-5">
                <h2 className="font-['Plus_Jakarta_Sans',sans-serif] font-600 text-base text-foreground mb-4">Security</h2>
                <div className="space-y-3">
                  {[
                    { label: "Current Password", value: currentPw, setter: setCurrentPw },
                    { label: "New Password", value: newPw, setter: setNewPw },
                  ].map(f => (
                    <div key={f.label}>
                      <label className="text-xs font-medium text-muted-foreground block mb-1.5">{f.label}</label>
                      <input type="password" value={f.value} onChange={e => f.setter(e.target.value)} className="w-full bg-muted border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-primary transition-all" placeholder="••••••••" />
                    </div>
                  ))}
                  <button onClick={savePw} className="flex items-center gap-2 bg-primary text-white font-medium px-5 py-2.5 rounded-xl hover:bg-indigo-600 transition-all">
                    {pwSaved ? <><CheckCircle className="w-4 h-4" />Password Updated!</> : <><Lock className="w-4 h-4" />Update Password</>}
                  </button>
                </div>
                <div className="border-t border-border pt-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-foreground">Two-Factor Authentication</p>
                      <p className="text-xs text-muted-foreground">Add an extra layer of security to your account</p>
                    </div>
                    <button className="text-xs font-medium text-primary bg-accent px-3 py-1.5 rounded-lg hover:bg-primary hover:text-white transition-all">Enable 2FA</button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Share Modal ──────────────────────────────────────────────────────────────

function ShareModal({ noteTitle, onClose }: { noteTitle: string; onClose: () => void }) {
  const [email, setEmail] = useState("");
  const [permission, setPermission] = useState<"view" | "edit">("view");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);

  function handleShare() {
    if (!email.includes("@")) return;
    setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); }, 1000);
  }

  function copyLink() {
    navigator.clipboard?.writeText("https://notely.app/note/shared-xyz123");
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <motion.div initial={{ scale: 0.92, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white rounded-2xl border border-border shadow-2xl w-full max-w-md">
        <div className="flex items-center justify-between p-5 border-b border-border">
          <div>
            <h2 className="font-['Plus_Jakarta_Sans',sans-serif] font-700 text-base text-foreground">Share Note</h2>
            <p className="text-xs text-muted-foreground truncate max-w-xs mt-0.5">{noteTitle}</p>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-lg hover:bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>

        {sent ? (
          <div className="p-8 text-center">
            <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-3">
              <CheckCircle className="w-7 h-7 text-green-500" />
            </div>
            <p className="font-['Plus_Jakarta_Sans',sans-serif] font-700 text-base text-foreground mb-1">Invitation sent!</p>
            <p className="text-sm text-muted-foreground">{email} can now {permission} this note.</p>
            <button onClick={onClose} className="mt-4 text-sm text-primary hover:underline">Close</button>
          </div>
        ) : (
          <div className="p-5 space-y-4">
            {/* Share via email */}
            <div>
              <label className="text-xs font-medium text-muted-foreground block mb-2">Invite by email</label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
                  <input value={email} onChange={e => setEmail(e.target.value)} placeholder="classmate@university.edu.ng" className="w-full bg-muted border border-border rounded-lg pl-9 pr-3 py-2.5 text-sm focus:outline-none focus:border-primary transition-all" />
                </div>
                <select value={permission} onChange={e => setPermission(e.target.value as "view" | "edit")} className="bg-muted border border-border rounded-lg px-2.5 text-sm focus:outline-none focus:border-primary">
                  <option value="view">Can view</option>
                  <option value="edit">Can edit</option>
                </select>
              </div>
            </div>

            {/* Share link */}
            <div>
              <label className="text-xs font-medium text-muted-foreground block mb-2">Or share via link</label>
              <div className="flex gap-2">
                <div className="flex-1 bg-muted border border-border rounded-lg px-3 py-2.5 text-xs text-muted-foreground truncate">
                  https://notely.app/note/shared-xyz123
                </div>
                <button onClick={copyLink} className={cn("text-xs font-medium px-3 py-2 rounded-lg transition-all flex items-center gap-1.5", copySuccess ? "bg-green-100 text-green-700" : "bg-secondary text-primary hover:bg-accent")}>
                  {copySuccess ? <><Check className="w-3 h-3" />Copied!</> : <><Copy className="w-3 h-3" />Copy</>}
                </button>
              </div>
            </div>

            {/* Permission info */}
            <div className="bg-muted rounded-xl p-3 flex items-start gap-2">
              <Info className="w-4 h-4 text-muted-foreground mt-0.5 shrink-0" />
              <div className="text-xs text-muted-foreground">
                <strong className="text-foreground">View</strong> — can read and copy the note.{" "}
                <strong className="text-foreground">Edit</strong> — can modify the note&apos;s content.
              </div>
            </div>

            <button onClick={handleShare} disabled={loading || !email} className="w-full bg-primary text-white font-medium py-2.5 rounded-xl hover:bg-indigo-600 transition-all flex items-center justify-center gap-2 disabled:opacity-60">
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Share2 className="w-4 h-4" />}
              Send Invitation
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}

// ─── Checkout Modal ───────────────────────────────────────────────────────────

function CheckoutModal({ plan, onClose, onSuccess }: { plan: { name: string; price: string; plan: Plan }; onClose: () => void; onSuccess: () => void }) {
  const [cardNum, setCardNum] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [cardName, setCardName] = useState("");
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);

  function formatCard(v: string) {
    return v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
  }
  function formatExpiry(v: string) {
    return v.replace(/\D/g, "").slice(0, 4).replace(/(.{2})/, "$1/");
  }

  function handlePay() {
    if (!cardNum || !expiry || !cvv || !cardName) return;
    setProcessing(true);
    setTimeout(() => { setProcessing(false); setSuccess(true); setTimeout(onSuccess, 1800); }, 2000);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <motion.div initial={{ scale: 0.92, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white rounded-2xl border border-border shadow-2xl w-full max-w-sm">
        <div className="flex items-center justify-between p-5 border-b border-border">
          <div>
            <h2 className="font-['Plus_Jakarta_Sans',sans-serif] font-700 text-base text-foreground">Upgrade to {plan.name}</h2>
            <p className="text-xs text-muted-foreground">{plan.price}/month · Cancel anytime</p>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-lg hover:bg-muted flex items-center justify-center text-muted-foreground transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>

        {success ? (
          <div className="p-8 text-center">
            <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-3">
              <CheckCircle className="w-7 h-7 text-green-500" />
            </div>
            <p className="font-['Plus_Jakarta_Sans',sans-serif] font-700 text-base text-foreground mb-1">Payment successful!</p>
            <p className="text-sm text-muted-foreground">Welcome to {plan.name}. Enjoy all the features!</p>
            <div className="mt-3 flex items-center justify-center gap-1 text-xs text-muted-foreground">
              <Loader2 className="w-3 h-3 animate-spin" />Redirecting...
            </div>
          </div>
        ) : (
          <div className="p-5 space-y-3">
            <div className="bg-accent rounded-xl p-3 flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-primary">{plan.name}</span>
              </div>
              <span className="font-['Plus_Jakarta_Sans',sans-serif] font-700 text-sm text-primary">{plan.price}/mo</span>
            </div>

            <div>
              <label className="text-xs font-medium text-muted-foreground block mb-1.5">Card number</label>
              <div className="relative">
                <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input value={cardNum} onChange={e => setCardNum(formatCard(e.target.value))} placeholder="0000 0000 0000 0000" className="w-full bg-muted border border-border rounded-lg pl-9 pr-3 py-2.5 text-sm focus:outline-none focus:border-primary transition-all" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1.5">Expiry</label>
                <input value={expiry} onChange={e => setExpiry(formatExpiry(e.target.value))} placeholder="MM/YY" className="w-full bg-muted border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-primary transition-all" />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1.5">CVV</label>
                <input value={cvv} onChange={e => setCvv(e.target.value.replace(/\D/g, "").slice(0, 4))} placeholder="123" className="w-full bg-muted border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-primary transition-all" />
              </div>
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground block mb-1.5">Name on card</label>
              <input value={cardName} onChange={e => setCardName(e.target.value)} placeholder="ADAEZE OKONKWO" className="w-full bg-muted border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-primary transition-all uppercase" />
            </div>

            <button onClick={handlePay} disabled={processing || !cardNum || !expiry || !cvv || !cardName} className="w-full bg-primary text-white font-medium py-3 rounded-xl hover:bg-indigo-600 transition-all flex items-center justify-center gap-2 disabled:opacity-60 mt-1">
              {processing ? <><Loader2 className="w-4 h-4 animate-spin" />Processing...</> : <><Shield className="w-4 h-4" />Pay {plan.price}</>}
            </button>
            <p className="text-center text-[10px] text-muted-foreground">Secured by Paystack · Your data is encrypted</p>
          </div>
        )}
      </motion.div>
    </div>
  );
}

// ─── App Layout ───────────────────────────────────────────────────────────────

function AppLayout({ screen, setScreen, navigate, user, setUser, notes, setNotes, notebooks, setNotebooks, activeMeta }: {
  screen: Screen;
  setScreen: (s: Screen) => void;
  navigate: (s: Screen, meta?: Record<string, unknown>) => void;
  user: AppUser;
  setUser: (u: AppUser) => void;
  notes: Note[];
  setNotes: (n: Note[]) => void;
  notebooks: Notebook[];
  setNotebooks: (n: Notebook[]) => void;
  activeMeta: Record<string, unknown>;
}) {
  const noSidebarScreens: Screen[] = ["ocr-processing"];

  return (
    <div className="flex h-screen bg-background font-['Inter',sans-serif] overflow-hidden">
      {!noSidebarScreens.includes(screen) && (
        <Sidebar screen={screen} setScreen={setScreen} user={user} onLogout={() => setScreen("landing" as Screen)} />
      )}

      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {screen === "dashboard" && <DashboardScreen navigate={navigate} notes={notes} user={user} />}
        {screen === "notes" && <MyNotesScreen notes={notes} setNotes={setNotes} navigate={navigate} />}
        {screen === "editor" && (
          <NoteEditorScreen
            notes={notes}
            setNotes={setNotes}
            noteId={(activeMeta.noteId as string) || null}
            notebooks={notebooks}
            navigate={navigate}
            openShare={activeMeta.openShare as boolean | undefined}
          />
        )}
        {screen === "scan" && <ScanScreen navigate={navigate} />}
        {screen === "ocr-processing" && <OcrProcessingScreen navigate={navigate} />}
        {screen === "ocr-result" && <OcrResultScreen notes={notes} setNotes={setNotes} navigate={navigate} />}
        {screen === "notebooks" && <NotebooksScreen notebooks={notebooks} setNotebooks={setNotebooks} navigate={navigate} />}
        {screen === "search" && <SearchScreen notes={notes} navigate={navigate} />}
        {screen === "ai-tools" && <AiToolsScreen notes={notes} initialNoteId={activeMeta.noteId as string | undefined} />}
        {screen === "pricing" && <PricingScreen user={user} onUpgrade={plan => setUser({ ...user, plan })} />}
        {screen === "settings" && <SettingsScreen user={user} setUser={setUser} />}
      </main>

      <MobileNav screen={screen} setScreen={setScreen} />
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────

export default function App() {
  const [screen, setScreen] = useState<Screen>("landing");
  const [authMode, setAuthMode] = useState<"login" | "signup">("login");
  const [user, setUser] = useState<AppUser | null>(null);
  const [notes, setNotes] = useState<Note[]>(INITIAL_NOTES);
  const [notebooks, setNotebooks] = useState<Notebook[]>(INITIAL_NOTEBOOKS);
  const [activeMeta, setActiveMeta] = useState<Record<string, unknown>>({});

  function navigate(s: Screen, meta: Record<string, unknown> = {}) {
    setActiveMeta(meta);
    setScreen(s);
  }

  function handleAuth(u: AppUser) {
    setUser(u);
    setScreen("dashboard");
  }

  if (screen === "landing") {
    return (
      <LandingScreen
        onGetStarted={() => { setAuthMode("signup"); setScreen("auth"); }}
        onLogin={() => { setAuthMode("login"); setScreen("auth"); }}
      />
    );
  }

  if (screen === "auth" || !user) {
    return <AuthScreen onAuth={handleAuth} initialMode={authMode} />;
  }

  return (
    <AppLayout
      screen={screen}
      setScreen={s => { setActiveMeta({}); setScreen(s); }}
      navigate={navigate}
      user={user}
      setUser={setUser}
      notes={notes}
      setNotes={setNotes}
      notebooks={notebooks}
      setNotebooks={setNotebooks}
      activeMeta={activeMeta}
    />
  );
}
