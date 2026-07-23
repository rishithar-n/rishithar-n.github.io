"use client";

import {
  ArrowDown,
  ArrowUpRight,
  Check,
  CircleDot,
  GitBranch,
  Mail,
  ShieldCheck,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

type ProjectKind = "document" | "rag" | "medcodex" | "agent" | "wip";

type ArchitectureStep = {
  label: string;
  detail: string;
};

type Technology = {
  name: string;
  role: string;
};

type ProjectMetric = {
  value: string;
  label: string;
  detail: string;
};

type ImplementationItem = {
  state: "Run and measured" | "Built foundation" | "Implemented, optional" | "Fallback" | "Next experiment";
  detail: string;
};

type Project = {
  id: string;
  index: string;
  title: string;
  eyebrow: string;
  status: "Prototype + experience" | "Working prototype" | "Experience pattern" | "Work in progress";
  summary: string;
  signal: string;
  highlights: string[];
  stack: Technology[];
  stackLabel: string;
  proofLabel: string;
  problem: string;
  ownership: string;
  architecture: ArchitectureStep[];
  verification: string[];
  metrics?: ProjectMetric[];
  implementation: ImplementationItem[];
  demoTitle: string;
  architectureTitle: string;
  limitations: string;
  kind: ProjectKind;
};

const projects = ([
  {
    id: "evidence-grounded-document-ai",
    index: "03",
    title: "Evidence-Grounded Document AI",
    eyebrow: "Flagship / parse, retrieve, verify",
    status: "Prototype + experience",
    summary:
      "A synthetic-document system that parses records, extracts typed facts, retrieves policy evidence, and assembles a reviewer-ready packet with citations.",
    signal: "Document parsing · Hybrid RAG · Evidence packet",
    highlights: ["RAG", "BM25", "HNSW/ANN", "Reranking", "ACL filters", "Citations"],
    stack: [
      { name: "Docling", role: "document parsing" },
      { name: "Qwen 2.5", role: "typed extraction" },
      { name: "Pydantic", role: "schema enforcement" },
      { name: "BM25 + vector search", role: "evidence retrieval" },
      { name: "Reranking + ACL filters", role: "grounding controls" },
      { name: "DuckDB + LangGraph", role: "state and workflow" },
    ],
    stackLabel: "Prototype stack",
    proofLabel: "Demonstrated in the prototype",
    problem:
      "Document automation becomes useful only when extraction and retrieval resolve into one inspectable evidence packet, not two disconnected AI outputs.",
    ownership:
      "Designed and built the synthetic corpus, layout-aware parsing and extraction pipeline, section-aware routing, cited policy workflow, and reviewer experience end to end.",
    architecture: [
      { label: "Parse", detail: "Layout + section identity" },
      { label: "Extract", detail: "Typed facts + provenance" },
      { label: "Retrieve", detail: "BM25 + vector search" },
      { label: "Cite", detail: "Reranked policy evidence" },
      { label: "Review", detail: "Packet + corrections" },
    ],
    verification: [
      "Synthetic document specifications establish reference facts and expected outputs",
      "Section-aware extraction retains the source sections used for review",
      "Reviewer corrections rerun only affected stages with revision history preserved",
      "Checkpointed runs resume cleanly after interruption",
    ],
    implementation: [
      { state: "Run and measured", detail: "Typed extraction, section routing, source-linked corrections, and checkpoint recovery" },
      { state: "Run and measured", detail: "Evidence retrieval patterns using lexical, vector, reranking, and access-aware controls" },
      { state: "Fallback", detail: "Low-confidence or conflicting outputs route to reviewer resolution" },
      { state: "Next experiment", detail: "Expand the domain-neutral demo corpus with harder tables, forms, and cross-document conflicts" },
    ],
    demoTitle: "A document answer a reviewer can inspect",
    architectureTitle: "Document-to-evidence pipeline",
    limitations:
      "This domain-neutral view combines an original synthetic-data prototype with sanitized retrieval patterns from hands-on experience. It does not reproduce private documents, schemas, or production architecture.",
    kind: "document",
  },
  {
    id: "evidence-first-biomedical-rag",
    index: "01",
    title: "Evidence-First Biomedical RAG",
    eyebrow: "Public prototype / retrieval and abstention",
    status: "Working prototype",
    summary:
      "A reproducible retrieval lab that compares lexical, dense-fallback, hybrid, and reranked evidence before answering or abstaining.",
    signal: "BioASQ subset · Reproducible sweep · Cited answers",
    highlights: ["BM25", "TF-IDF fallback", "RRF fusion", "FlashRank", "Citations", "Abstention"],
    stack: [
      { name: "rank-bm25", role: "lexical retrieval" },
      { name: "scikit-learn", role: "TF-IDF fallback" },
      { name: "FlashRank", role: "cross-encoder reranking" },
      { name: "Hugging Face", role: "BioASQ source dataset" },
      { name: "sentence-transformers", role: "optional dense path" },
      { name: "FastAPI + Pydantic", role: "typed API contract" },
    ],
    stackLabel: "Prototype stack",
    proofLabel: "Committed benchmark evidence",
    problem:
      "A RAG system should prove that it retrieved supporting evidence and should decline unsupported questions before generation begins.",
    ownership:
      "Built the dataset subset, chunking strategies, retrieval arms, fusion, reranking, evidence gate, answer modes, API, evaluation harness, tests, and result artifacts.",
    architecture: [
      { label: "Chunk", detail: "Passage, sentence, or window" },
      { label: "Retrieve", detail: "BM25 + dense arm" },
      { label: "Fuse", detail: "Reciprocal-rank fusion" },
      { label: "Rerank", detail: "FlashRank top candidates" },
      { label: "Decide", detail: "Cite or abstain" },
    ],
    verification: [
      "Committed subset contains 369 passages, 32 answerable questions, and 8 withheld-evidence questions",
      "Result artifacts record the backend that actually ran instead of assuming the optional dense path",
      "End-to-end tests cover cited answers, retrieval, abstention, chunking, fusion, and metrics",
      "Extractive mode is supported by construction; generation runs only after the evidence gate",
    ],
    metrics: [
      { value: "63.1%", label: "Recall@5", detail: "hybrid + rerank" },
      { value: "0.73", label: "nDCG@10", detail: "ranking quality" },
      { value: "90%", label: "Abstention accuracy", detail: "all 40 questions" },
      { value: "100%", label: "Answer precision", detail: "committed rerank run" },
    ],
    implementation: [
      { state: "Run and measured", detail: "BM25, TF-IDF fallback, RRF, chunking ablations, FlashRank reranking, citation and abstention metrics" },
      { state: "Implemented, optional", detail: "Hugging Face sentence-transformers bi-encoder; code records whether SBERT or TF-IDF actually runs" },
      { state: "Implemented, optional", detail: "Ollama generation after retrieval and abstention; client contract is tested but excluded from benchmark metrics" },
      { state: "Fallback", detail: "Dense auto mode uses deterministic TF-IDF when sentence-transformers is unavailable; missing FlashRank skips reranking and labels the run" },
    ],
    demoTitle: "A question, ranked evidence, and an explicit answer decision",
    architectureTitle: "Retrieve, fuse, rerank, then decide",
    limitations:
      "Results come from a deliberately compact curated subset. The committed dense results use the TF-IDF fallback, while the sentence-transformers path is implemented but not represented by a reported score.",
    kind: "rag",
  },
  {
    id: "medcodex-icd-retrieval-benchmark",
    index: "02",
    title: "MedCodEX Retrieval Benchmark",
    eyebrow: "Public prototype / candidate retrieval",
    status: "Working prototype",
    summary:
      "A reproducible benchmark for extracting diagnosis mentions and retrieving reviewer-facing ICD-10-CM candidates across 74,260 codes.",
    signal: "184 notes · 360 annotations · Error analysis",
    highlights: ["TF-IDF", "BM25", "RapidFuzz", "Query expansion", "Hierarchy context", "Streamlit demo"],
    stack: [
      { name: "scikit-learn", role: "TF-IDF retrieval" },
      { name: "rank-bm25", role: "lexical baseline" },
      { name: "RapidFuzz", role: "fuzzy baseline" },
      { name: "Pydantic", role: "benchmark schemas" },
      { name: "Streamlit", role: "reviewer demo" },
      { name: "sentence-transformers", role: "optional semantic track" },
    ],
    stackLabel: "Prototype stack",
    proofLabel: "Committed benchmark evidence",
    problem:
      "Candidate retrieval must distinguish retrieval quality from mention-extraction quality and reveal when terminology hierarchy helps one retriever but harms another.",
    ownership:
      "Built the data preparation, mention extractor, six measured retrieval configurations, hierarchy enrichment ablation, evaluation tracks, error analysis, tests, and interactive reviewer demo.",
    architecture: [
      { label: "Prepare", detail: "Notes + terminology corpus" },
      { label: "Extract", detail: "Mention spans" },
      { label: "Retrieve", detail: "Six lexical configurations" },
      { label: "Evaluate", detail: "Oracle + end-to-end tracks" },
      { label: "Review", detail: "Candidates + evidence" },
    ],
    verification: [
      "Full committed run covers 184 notes and 360 gold annotations against 74,260 FY2025 codes",
      "Oracle and end-to-end tracks isolate retrieval quality from extraction quality",
      "Ablation shows ancestor enrichment improves TF-IDF but degrades BM25",
      "Failure buckets expose missed top-10 codes, hierarchy errors, under-specified queries, and unreachable gold labels",
    ],
    metrics: [
      { value: "63.1%", label: "Recall@10", detail: "best lexical config" },
      { value: "53.9%", label: "Recall@5", detail: "enriched TF-IDF" },
      { value: "20.1%", label: "End-to-end F1", detail: "extraction-bound" },
      { value: "184", label: "Notes", detail: "full committed test set" },
    ],
    implementation: [
      { state: "Run and measured", detail: "Exact, fuzzy, BM25, TF-IDF, RRF hybrid, query expansion, hierarchy enrichment, and two evaluation tracks" },
      { state: "Implemented, optional", detail: "Streamlit example browser with extracted mentions, ranked candidates, scores, and gold-label comparison" },
      { state: "Implemented, optional", detail: "Hugging Face sentence-transformers dense retriever and cross-encoder reranker" },
      { state: "Next experiment", detail: "Run the semantic track and add note-context reranking; no dense numbers are claimed yet" },
    ],
    demoTitle: "From note text to ranked reviewer candidates",
    architectureTitle: "Benchmark and error-analysis loop",
    limitations:
      "This is decision support, not autonomous coding or billing software. The strongest reported run is lexical; dense retrieval and cross-encoder reranking are implemented but were not executed for the committed leaderboard.",
    kind: "medcodex",
  },
  {
    id: "multi-agent-supervisor",
    index: "04",
    title: "Governed Multi-Agent Workspace",
    eyebrow: "Supervisor, tools, and policy lanes",
    status: "Experience pattern",
    summary:
      "A supervisor routes questions across retrieval and analytics tools while permissions, traces, and final evidence stay visible.",
    signal: "Supervisor routing · MCP tools · Policy gates",
    highlights: ["Supervisor", "MCP tools", "OAuth 2.0", "RBAC", "Tracing", "Evaluation gates"],
    stack: [
      { name: "LangGraph", role: "supervisor workflow" },
      { name: "MCP", role: "governed tool contracts" },
      { name: "Databricks", role: "retrieval and analytics" },
      { name: "MLflow", role: "traces and evaluation" },
      { name: "FastAPI", role: "serving layer" },
      { name: "OAuth 2.0", role: "identity context" },
    ],
    stackLabel: "Relevant tools & methods",
    proofLabel: "Evidence from hands-on work",
    problem:
      "Multi-agent systems need more than tool calling: routing decisions, access boundaries, retries, citations, and failure modes must be observable.",
    ownership:
      "Representative architecture distilled from supervisor-led retrieval, governed analytics, MCP tool orchestration, tracing, and evaluation work.",
    architecture: [
      { label: "Request", detail: "Identity + intent" },
      { label: "Supervise", detail: "Route + bound the plan" },
      { label: "Authorize", detail: "ACL + RBAC per tool" },
      { label: "Tools", detail: "Retrieve + analyze" },
      { label: "Respond", detail: "Citations + trace" },
    ],
    verification: [
      "Domain-reviewed standard and adversarial cases use LLM judges and custom scorers",
      "Retrieval and prompt changes are compared against quality and token use",
      "UAT traces capture user ratings, failure modes, and recurring regressions",
      "Identity, tool scope, citations, and delivery gates remain visible in traces",
    ],
    implementation: [
      { state: "Run and measured", detail: "Supervisor-led retrieval, governed analytics tools, source-cited responses, and evaluation gates" },
      { state: "Run and measured", detail: "Identity-aware access filters, agent and tool tracing, monitored serving, and controlled delivery" },
      { state: "Fallback", detail: "Failed or unauthorized tool calls remain bounded and visible instead of silently changing the answer path" },
      { state: "Next experiment", detail: "Rebuild the pattern as a fully public synthetic workspace with replayable traces" },
    ],
    demoTitle: "A permission-aware tool route with visible evidence",
    architectureTitle: "Governed agent swimlanes",
    limitations:
      "A sanitized system pattern. It does not reproduce an employer graph, internal tool contract, data model, or proprietary permission scheme.",
    kind: "agent",
  },
  {
    id: "private-local-document-lab",
    index: "05",
    title: "Private Local Document Intelligence",
    eyebrow: "Work in progress / privacy-preserving local AI",
    status: "Work in progress",
    summary:
      "An independent local-first project for de-identification, structured extraction, and source-linked review without sending sensitive text to a hosted model.",
    signal: "Local de-ID · Structured extraction · Evidence review",
    highlights: ["OpenMed", "Ollama", "Local models", "Qwen 2.5", "Pydantic", "Source evidence"],
    stack: [
      { name: "OpenMed Clinical PII", role: "local de-identification" },
      { name: "Ollama", role: "local-model runtime experiments" },
      { name: "Qwen 2.5", role: "structured extraction" },
      { name: "Pydantic", role: "typed output validation" },
      { name: "DuckDB", role: "local audit state" },
      { name: "LangGraph", role: "checkpointed workflow" },
    ],
    stackLabel: "Local prototype stack",
    proofLabel: "In-development evidence",
    problem:
      "Sensitive documents need a workflow that keeps source text local while preserving enough provenance for a reviewer to verify every extracted field.",
    ownership:
      "Building the local de-identification, typed extraction, checkpointing, provenance, and human-review workflow as an independent project over synthetic documents.",
    architecture: [
      { label: "Ingest", detail: "Local source documents" },
      { label: "De-identify", detail: "OpenMed + recognizers" },
      { label: "Extract", detail: "Qwen through local runtime" },
      { label: "Validate", detail: "Pydantic + provenance" },
      { label: "Review", detail: "Corrections + reruns" },
    ],
    verification: [
      "Use synthetic documents with planted identifiers and independently known reference fields",
      "Measure de-identification recall separately from extraction quality",
      "Retain document, section, and span provenance for each structured output",
      "Publish no benchmark claim until the public local-model experiment is reproducible",
    ],
    implementation: [
      { state: "Built foundation", detail: "Local OpenMed-based de-identification, typed Qwen extraction, Pydantic validation, DuckDB audit history, and checkpoint recovery" },
      { state: "Implemented, optional", detail: "Ollama and local-model experimentation remain a separate runtime path, not part of the domain-neutral Document AI case study" },
      { state: "Next experiment", detail: "Package a privacy-safe synthetic document set and publish de-identification and extraction scorecards" },
      { state: "Next experiment", detail: "Add a local reviewer view for source spans, corrections, and selective reruns" },
    ],
    demoTitle: "Local-only document review in development",
    architectureTitle: "Private local document workflow",
    limitations:
      "The public tile is a work-in-progress build brief. OpenMed and Ollama belong only to this independent local project; no private documents or unverified benchmark numbers are shown.",
    kind: "wip",
  },
] satisfies Project[]).sort((left, right) => left.index.localeCompare(right.index));

const capabilityGroups = [
  {
    label: "Retrieval & grounding",
    outcome: "Find the right source, preserve access rules, cite it, and expose evidence coverage.",
    stack: ["RAG", "BM25", "HNSW/ANN", "Reranking", "ACL filters"],
    signal: "Evidence-first answers",
  },
  {
    label: "Agentic systems",
    outcome: "Route work across tools with visible decisions and boundaries.",
    stack: ["LangGraph", "MCP", "Supervisor", "Function calling", "Tracing"],
    signal: "Controlled autonomy",
  },
  {
    label: "Document intelligence",
    outcome: "Turn messy documents into reviewable, source-linked fields.",
    stack: ["OCR", "Docling", "Structured outputs", "Clinical NLP", "De-ID"],
    signal: "Reviewer-ready extraction",
  },
  {
    label: "Evaluation & LLMOps",
    outcome: "Test quality before launch and keep failures from returning.",
    stack: ["MLflow", "LLM-as-judge", "Adversarial tests", "Scorers", "Regression"],
    signal: "Measured reliability",
  },
  {
    label: "Application engineering",
    outcome: "Carry AI workflows through typed APIs, data services, and reviewer-facing interfaces.",
    stack: ["Python", "FastAPI", "Pydantic", "SQL", "React", "TypeScript"],
    signal: "End-to-end systems",
  },
  {
    label: "Governance & delivery",
    outcome: "Ship observable systems with access control, auditability, and release gates.",
    stack: ["Databricks", "OAuth 2.0", "RBAC", "Docker", "CI/CD"],
    signal: "Production discipline",
  },
] satisfies Array<{
  label: string;
  outcome: string;
  stack: string[];
  signal: string;
}>;

const technologyGroups = [
  {
    label: "Hands-on stack",
    note: "Used across production systems and the synthetic prototype",
    items: [
      "Python",
      "TypeScript",
      "React",
      "FastAPI",
      "Pydantic",
      "LangGraph",
      "MCP",
      "Azure OpenAI",
      "Azure",
      "Databricks",
      "Spark",
      "Delta Lake",
      "Unity Catalog",
      "MLflow",
      "DuckDB",
      "Docling",
      "scispaCy",
      "medspaCy",
      "Qwen 2.5",
      "Docker",
    ],
  },
  {
    label: "Retrieval & model libraries",
    note: "Used or implemented in public prototypes; exact run state is shown in each case study",
    items: [
      "Hugging Face Hub",
      "Sentence Transformers",
      "FlashRank",
      "Ollama",
      "rank-bm25",
      "scikit-learn",
      "RapidFuzz",
      "Streamlit",
    ],
  },
  {
    label: "Additional exposure",
    note: "Relevant ecosystem familiarity",
    items: [
      "Google Cloud / Vertex AI",
      "AWS EC2",
      "LiteLLM",
      "LangChain",
      "CrewAI",
      "DSPy",
      "LLMLingua-2",
    ],
  },
];

function statusClass(status: Project["status"]) {
  if (status === "Working prototype") return "prototype";
  if (status === "Work in progress") return "wip";
  if (status === "Experience pattern") return "pattern";
  return "composite";
}

function ProjectVisual({ kind, compact = false }: { kind: ProjectKind; compact?: boolean }) {
  if (kind === "document") {
    return (
      <div className="visual visual-flagship" aria-label="Synthetic evidence packet preview">
        <div className="visual-topbar">
          <span>EVIDENCE PACKET / SYN-014</span>
          <span className="visual-state"><CircleDot size={11} /> review-ready</span>
        </div>
        <div className="artifact-mini-grid">
          <div className="artifact-doc-mini">
            <span>PAGE 04</span>
            <i className="wide" />
            <i />
            <mark>source evidence retained</mark>
            <i className="wide" />
          </div>
          <div className="artifact-output-mini">
            <div><small>FACT</small><strong>Typed + grounded</strong></div>
            <div><small>POLICY</small><strong>Criterion supported</strong></div>
            <div><small>CITATION</small><strong>Page 04 · section 03</strong></div>
          </div>
        </div>
        {!compact && <div className="artifact-review-line"><Check size={13} /> reviewer can correct and rerun affected stages</div>}
      </div>
    );
  }

  if (kind === "rag") {
    return (
      <div className="visual visual-rag" aria-label="Evidence-first RAG benchmark preview">
        <div className="visual-topbar"><span>RETRIEVAL SWEEP / 40 QUESTIONS</span><span>committed results</span></div>
        <div className="mini-leaderboard">
          <div><span>BM25</span><i><b style={{ width: "60%" }} /></i><strong>.604</strong></div>
          <div><span>Hybrid</span><i><b style={{ width: "60%" }} /></i><strong>.604</strong></div>
          <div className="leader"><span>+ Rerank</span><i><b style={{ width: "63%" }} /></i><strong>.631</strong></div>
        </div>
        <div className="visual-result-line"><ShieldCheck size={13} /><span>support gate</span><b>cite or abstain</b></div>
        {!compact && <div className="visual-footnote">Recall@5 · backend recorded per run</div>}
      </div>
    );
  }

  if (kind === "medcodex") {
    return (
      <div className="visual visual-medcodex" aria-label="MedCodEX candidate retrieval preview">
        <div className="visual-topbar"><span>CANDIDATE REVIEW / SYN-0001</span><span>top 3</span></div>
        <div className="candidate-query"><small>MENTION</small><strong>essential hypertension</strong></div>
        <div className="candidate-list">
          <div className="candidate-best"><b>01</b><span>I10</span><strong>Essential hypertension</strong></div>
          <div><b>02</b><span>I11.9</span><strong>Hypertensive heart disease</strong></div>
          <div><b>03</b><span>E78.5</span><strong>Hyperlipidemia</strong></div>
        </div>
        {!compact && <div className="visual-footnote">reviewer candidates · not autonomous coding</div>}
      </div>
    );
  }

  if (kind === "wip") {
    return (
      <div className="visual visual-wip" aria-label="Private local document lab preview">
        <div className="visual-topbar"><span>LOCAL DOCUMENT PIPELINE</span><span>work in progress</span></div>
        <div className="compare-grid">
          <div><small>LOCAL INPUT</small><strong>synthetic documents</strong><span>source stays on device</span></div>
          <div><small>LOCAL PIPELINE</small><strong>OpenMed + Qwen</strong><span>Ollama runtime experiments</span></div>
        </div>
        <div className="gate-row"><span>DE-ID</span><span>EXTRACT</span><span>PROVENANCE</span><b>REVIEW</b></div>
      </div>
    );
  }

  return (
    <div className="visual visual-agent" aria-label="Governed agent workflow preview">
      <div className="visual-topbar"><span>SUPERVISOR WORKSPACE</span><span>identity-scoped</span></div>
      <div className="agent-flow">
        <span className="agent-node active">route</span><i />
        <span className="agent-node">authorize</span><i />
        <span className="agent-node">tools</span>
      </div>
      <div className="permission-row"><ShieldCheck size={13} /><span>tool scope evaluated</span><b>unauthorized calls blocked</b></div>
      {!compact && <div className="sql-line">SELECT metric FROM approved_view</div>}
    </div>
  );
}

function EvidencePipelineDiagram() {
  return (
    <div className="system-diagram evidence-pipeline-diagram" aria-label="Evidence-grounded document AI pipeline">
      <div className="diagram-titlebar">
        <span>Evidence pipeline</span>
        <em>document intelligence + governed retrieval</em>
      </div>
      <div className="evidence-pipeline">
        <div className="pipeline-source">
          <span>01 / SOURCE</span>
          <strong>Mixed documents</strong>
          <small>PDFs · forms · tables · text</small>
        </div>
        <div className="pipeline-transform">
          <span>02 / DOCUMENT AI</span>
          <div><strong>Parse</strong><small>Layout + section identity</small></div>
          <div><strong>Extract</strong><small>Typed fields + source spans</small></div>
        </div>
        <div className="pipeline-grounding">
          <span>03 / GROUNDING</span>
          <div className="retrieval-pair"><b>BM25</b><b>HNSW/ANN</b></div>
          <div className="retrieval-controls"><strong>Rerank</strong><strong>ACL filter</strong></div>
          <small>Permitted evidence only</small>
        </div>
        <div className="pipeline-packet">
          <span>04 / OUTPUT</span>
          <strong>Evidence packet</strong>
          <small>Facts · citations · criteria</small>
          <b><Check size={13} /> Human review</b>
        </div>
      </div>
      <div className="diagram-foot">
        <span><ShieldCheck size={14} /> Provenance retained</span>
        <span><CircleDot size={14} /> Corrections rerun affected stages</span>
      </div>
    </div>
  );
}

function RagPipelineDiagram() {
  return (
    <div className="system-diagram rag-pipeline-diagram" aria-label="Evidence-first RAG pipeline">
      <div className="diagram-titlebar">
        <span>Retrieval decision pipeline</span>
        <em>the support gate runs before answering</em>
      </div>
      <div className="rag-flow-grid">
        <div className="rag-query-node"><span>QUESTION</span><strong>Query</strong><small>answerable or withheld evidence</small></div>
        <div className="rag-branch-node">
          <span>RETRIEVE</span>
          <div><b>BM25</b><small>lexical arm</small></div>
          <div><b>Dense</b><small>SBERT or TF-IDF fallback</small></div>
        </div>
        <div className="rag-fusion-node"><span>RANK</span><strong>RRF + FlashRank</strong><small>top candidates reranked</small></div>
        <div className="rag-gate-node"><span>DECIDE</span><strong>Evidence gate</strong><small>support + semantic floors</small></div>
        <div className="rag-output-node">
          <span>OUTPUT</span>
          <div><Check size={14} /><b>Cited extract</b></div>
          <div><X size={14} /><b>Abstention</b></div>
        </div>
      </div>
      <div className="diagram-foot"><span><CircleDot size={14} /> Backend identity recorded</span><span><ShieldCheck size={14} /> Generation is optional and downstream</span></div>
    </div>
  );
}

function MedcodexBenchmarkDiagram() {
  return (
    <div className="system-diagram benchmark-diagram" aria-label="MedCodEX benchmark and error analysis loop">
      <div className="diagram-titlebar">
        <span>Two-track benchmark</span>
        <em>separates retrieval quality from extraction quality</em>
      </div>
      <div className="benchmark-flow">
        <div className="benchmark-source"><span>INPUTS</span><strong>184 notes</strong><small>74,260-code corpus</small></div>
        <div className="benchmark-tracks">
          <div><span>ORACLE TRACK</span><strong>Gold mention → retrieve</strong><small>measures candidate ranking</small></div>
          <div><span>END-TO-END</span><strong>Note → extract → retrieve</strong><small>measures full pipeline</small></div>
        </div>
        <div className="benchmark-results"><span>COMPARE</span><strong>6 configurations</strong><small>R@k · MRR · nDCG · F1</small></div>
        <div className="benchmark-analysis"><span>DIAGNOSE</span><strong>Error buckets</strong><small>rank · hierarchy · extraction</small></div>
      </div>
      <div className="diagram-foot"><span><CircleDot size={14} /> Reproducible leaderboard</span><span><ShieldCheck size={14} /> Human review remains final</span></div>
    </div>
  );
}

function AgentSwimlaneDiagram() {
  return (
    <div className="system-diagram agent-swimlane-diagram" aria-label="Governed multi-agent swimlane">
      <div className="diagram-titlebar">
        <span>Agent swimlanes</span>
        <em>authorization precedes every tool call</em>
      </div>
      <div className="swimlane-grid">
        <span className="lane-label">REQUEST</span>
        <div className="lane-track"><b>Identity + intent</b><i /><b>Session context</b></div>
        <span className="lane-label">SUPERVISOR</span>
        <div className="lane-track supervisor-lane"><b>Bound the plan</b><i /><b>Route work</b></div>
        <span className="lane-label">POLICY</span>
        <div className="lane-track policy-lane"><b>ACL check</b><i /><b>Catalog RBAC</b><i /><b>Tool scope</b></div>
        <span className="lane-label">TOOLS</span>
        <div className="lane-track tool-lane"><b>Retrieval</b><b>Analytics</b><b>Governed functions</b></div>
        <span className="lane-label">RESPONSE</span>
        <div className="lane-track response-lane"><b>Citations</b><i /><b>Agent + tool trace</b></div>
      </div>
    </div>
  );
}

function PrivateLocalWorkflowDiagram() {
  return (
    <div className="system-diagram evaluation-loop-diagram" aria-label="Private local document workflow">
      <div className="diagram-titlebar">
        <span>Local document workflow</span>
        <em>source text remains on device</em>
      </div>
      <div className="evaluation-loop">
        <div><span>01</span><strong>Ingest</strong><small>synthetic local documents</small></div>
        <div><span>02</span><strong>De-identify</strong><small>OpenMed + recognizers</small></div>
        <div><span>03</span><strong>Extract</strong><small>Qwen via local runtime</small></div>
        <div><span>04</span><strong>Validate</strong><small>schema + source spans</small></div>
        <div><span>05</span><strong>Review</strong><small>correct + selective rerun</small></div>
      </div>
    </div>
  );
}

function ProjectDiagram({ kind }: { kind: ProjectKind }) {
  if (kind === "document") return <EvidencePipelineDiagram />;
  if (kind === "rag") return <RagPipelineDiagram />;
  if (kind === "medcodex") return <MedcodexBenchmarkDiagram />;
  if (kind === "wip") return <PrivateLocalWorkflowDiagram />;
  return <AgentSwimlaneDiagram />;
}

function DemoArtifact({ kind }: { kind: ProjectKind }) {
  if (kind === "rag") {
    return (
      <div className="demo-artifact rag-demo" aria-label="Evidence-first RAG answer example">
        <div className="artifact-header">
          <div><span>EXTRACTIVE MODE</span><strong>Evidence decision / answerable example</strong></div>
          <span className="artifact-state"><Check size={13} /> high confidence</span>
        </div>
        <div className="rag-demo-grid">
          <article>
            <span>QUESTION</span>
            <p>Which are the lactate isomers?</p>
            <small>Curated BioASQ-style evaluation subset</small>
          </article>
          <article>
            <span>CITED EXTRACT</span>
            <p>Lactate has two optical isomers: d-lactate and l-lactate.</p>
            <strong>[PMID 29501496]</strong>
          </article>
          <article className="rag-decision">
            <span>DECISION TRACE</span>
            <div><b>Evidence found</b><Check size={15} /></div>
            <div><b>Citation attached</b><Check size={15} /></div>
            <div><b>Answer permitted</b><Check size={15} /></div>
          </article>
        </div>
      </div>
    );
  }

  if (kind === "medcodex") {
    return (
      <div className="demo-artifact medcodex-demo" aria-label="MedCodEX candidate review example">
        <div className="artifact-header">
          <div><span>SYNTHETIC SAMPLE</span><strong>Candidate review / SYN-0001</strong></div>
          <span className="artifact-state"><CircleDot size={13} /> reviewer decision</span>
        </div>
        <div className="medcodex-demo-grid">
          <article>
            <span>EXTRACTED MENTIONS</span>
            <mark>type 2 diabetes mellitus with hyperglycemia</mark>
            <mark>essential hypertension</mark>
          </article>
          <article>
            <span>TOP CANDIDATES</span>
            <div><b>E11.65</b><strong>rank 01</strong><small>expected candidate</small></div>
            <div><b>I10</b><strong>rank 01</strong><small>expected candidate</small></div>
          </article>
          <article className="review-boundary"><ShieldCheck size={18} /><p><strong>Decision support only.</strong> Candidate ranking stays visible and final coding remains with the reviewer.</p></article>
        </div>
      </div>
    );
  }

  if (kind === "agent") {
    return (
      <div className="demo-artifact agent-demo" aria-label="Governed agent route example">
        <div className="artifact-header">
          <div><span>SYNTHETIC REQUEST</span><strong>Permission-aware tool route</strong></div>
          <span className="artifact-state"><ShieldCheck size={13} /> policy checked</span>
        </div>
        <div className="agent-demo-route">
          <div><span>01</span><strong>Identity context</strong><small>request scope</small></div>
          <i />
          <div><span>02</span><strong>Supervisor</strong><small>bounded plan</small></div>
          <i />
          <div><span>03</span><strong>Approved tools</strong><small>retrieval + analytics</small></div>
          <i />
          <div><span>04</span><strong>Cited response</strong><small>trace retained</small></div>
        </div>
      </div>
    );
  }

  if (kind === "wip") {
    return (
      <div className="demo-artifact wip-demo" aria-label="Local document review in development">
        <div className="artifact-header">
          <div><span>IN-DEVELOPMENT INTERFACE</span><strong>Private document review</strong></div>
          <span className="artifact-state artifact-state-wip"><CircleDot size={13} /> public scorecard pending</span>
        </div>
        <div className="wip-compare">
          <article><span>01 / SOURCE</span><strong>Local document</strong><small>synthetic input · no hosted transfer</small></article>
          <article><span>02 / PRIVATE PATH</span><strong>De-ID + extraction</strong><small>OpenMed · Qwen · Ollama experiments</small></article>
          <article><span>03 / REVIEW</span><strong>Typed evidence</strong><small>source spans · corrections · selective reruns</small></article>
        </div>
      </div>
    );
  }

  return (
    <div className="demo-artifact" aria-label="Synthetic evidence packet demo artifact">
      <div className="artifact-header">
        <div>
          <span>SYNTHETIC DOCUMENT ARTIFACT</span>
          <strong>Evidence packet / SYN-014</strong>
        </div>
        <span className="artifact-state"><CircleDot size={13} /> ready for review</span>
      </div>
      <div className="artifact-demo-grid">
        <article className="artifact-document">
          <div><span>PAGE 04</span><span>SECTION / REQUIREMENTS</span></div>
          <p>The supplier report confirms encryption at rest and identifies the control owner and renewal date.</p>
          <p className="artifact-highlight">Source span retained for reviewer inspection.</p>
          <small>Synthetic text · no private documents</small>
        </article>
        <article className="artifact-packet">
          <div><span>EXTRACTED FACT</span><strong>Encryption at rest</strong><small>typed output · schema valid</small></div>
          <div><span>SOURCE EVIDENCE</span><strong>Page 04 · section 03</strong><small>span linked</small></div>
          <div><span>POLICY GROUNDING</span><strong>Requirement supported</strong><small>citation attached</small></div>
          <div className="artifact-review"><Check size={15} /><strong>Reviewer can correct, approve, or rerun</strong></div>
        </article>
      </div>
    </div>
  );
}

export default function Portfolio() {
  const [selected, setSelected] = useState<Project | null>(null);
  const [flippingId, setFlippingId] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);

  const closeProject = () => {
    setSelected(null);
    window.setTimeout(() => openerRef.current?.focus(), 0);
  };

  useEffect(() => {
    if (!selected) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal();
    }
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [selected]);

  const openProject = (project: Project, button: HTMLButtonElement) => {
    openerRef.current = button;
    setFlippingId(project.id);
    window.setTimeout(() => {
      setSelected(project);
      setFlippingId(null);
    }, 230);
  };

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Rishitha Reddy Naini, home">
          <span>RRN</span><i />AI SYSTEMS
        </a>
        <nav aria-label="Primary navigation">
          <a href="#work">Work</a>
          <a href="#capabilities">Capabilities</a>
          <a className="nav-contact" href="#contact">Contact <ArrowDown size={14} /></a>
        </nav>
      </header>

      <main id="main">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="signal-scene" aria-hidden="true">
            <div className="scene-axis axis-one" />
            <div className="scene-axis axis-two" />
            <div className="scene-axis axis-three" />
            <div className="scene-node node-a"><span>01</span><b>RETRIEVE</b><small>evidence / 0.94</small></div>
            <div className="scene-node node-b"><span>02</span><b>REASON</b><small>bounded / traced</small></div>
            <div className="scene-node node-c"><span>03</span><b>VERIFY</b><small>human / gate</small></div>
            <div className="scene-packet packet-one">ACL / PASS</div>
            <div className="scene-packet packet-two">CITE / 04</div>
            <div className="scene-packet packet-three">EVAL / READY</div>
          </div>

          <div className="hero-content page-shell">
            <p className="kicker"><span /> Senior AI Engineer</p>
            <h1 id="hero-title"><span>Rishitha</span><span>Reddy Naini</span></h1>
            <p className="hero-role">RAG · Agentic AI · Document Intelligence</p>
            <p className="hero-copy">
              I build RAG, agent, and document systems with citations, evaluation, and access controls.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">View selected systems <ArrowDown size={16} /></a>
              <a className="button button-secondary" href="mailto:rishithareddynaini26@gmail.com">Contact <Mail size={16} /></a>
            </div>
            <ul className="hero-proof" role="list" aria-label="Engineering focus">
              <li><Check size={15} aria-hidden="true" /><span><strong>Hybrid retrieval</strong><small>Citations and access-aware search</small></span></li>
              <li><Check size={15} aria-hidden="true" /><span><strong>Agent workflows</strong><small>Supervision, tools, and tracing</small></span></li>
              <li><Check size={15} aria-hidden="true" /><span><strong>Document AI</strong><small>Typed extraction with source evidence</small></span></li>
            </ul>
          </div>
        </section>

        <section className="work-section section-band" id="work" aria-labelledby="work-title">
          <div className="page-shell">
            <div className="section-heading work-heading">
              <div>
                <p className="section-index">01 / SELECTED SYSTEMS</p>
                <h2 id="work-title">Architecture you can inspect.</h2>
              </div>
              <p>
                Five privacy-safe systems: two measured public prototypes, one document-AI showcase,
                one governed architecture, and one clearly labeled build in progress.
              </p>
            </div>

            <div className="project-grid" role="list" aria-label="Selected system architectures">
              {projects.map((project) => (
                <article
                  className={`project-card-wrap ${project.kind === "rag" ? "is-featured" : ""} ${project.kind === "wip" ? "is-wip" : ""} ${flippingId === project.id ? "is-flipping" : ""}`}
                  role="listitem"
                  key={project.id}
                >
                  <div className="project-card">
                    <div className="project-face project-front">
                      <span className="project-meta">
                        <span className="project-number">{project.index}</span>
                        <span className={`status status-${statusClass(project.status)}`}>{project.status}</span>
                      </span>
                      <div className="card-visual-shell" aria-hidden="true">
                        <ProjectVisual kind={project.kind} compact />
                      </div>
                      <span className="project-copy">
                        <span className="project-eyebrow">{project.eyebrow}</span>
                        <strong id={`${project.id}-title`}>{project.title}</strong>
                        <span id={`${project.id}-summary`}>{project.summary}</span>
                      </span>
                      <span className="card-stack-block">
                        <span className="card-stack-label">Key capabilities</span>
                        <ul className="card-stack" role="list" aria-label={`Key capabilities: ${project.highlights.join(", ")}`}>
                          {project.highlights.map((item) => <li key={item}>{item}</li>)}
                        </ul>
                      </span>
                      <span className="project-footer">
                        <span>{project.signal}</span>
                        <button
                          className="project-open"
                          type="button"
                          aria-haspopup="dialog"
                          aria-labelledby={`${project.id}-action ${project.id}-title`}
                          aria-describedby={`${project.id}-summary`}
                          id={`${project.id}-action`}
                          onClick={(event) => openProject(project, event.currentTarget)}
                        >
                          View case study <ArrowUpRight size={17} aria-hidden="true" />
                        </button>
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="technology-section section-band" id="technology" aria-labelledby="technology-title">
          <div className="page-shell">
            <div className="section-heading technology-heading">
              <div>
                <p className="section-index">02 / LIBRARIES & PLATFORMS</p>
                <h2 id="technology-title">Libraries and platforms.</h2>
              </div>
              <p>Technologies used or implemented across the systems and public prototypes shown above.</p>
            </div>
            <div className="technology-stage">
              {technologyGroups.map((group) => (
                <div className="technology-group" key={group.label}>
                  <div className="technology-group-head">
                    <h3>{group.label}</h3>
                    <span>{group.note}</span>
                  </div>
                  <ul className="technology-cloud" role="list">
                    {group.items.map((item) => (
                      <li className="technology-badge" key={item}>
                        <span className="technology-swatch" aria-hidden="true" />
                        <strong>{item}</strong>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="capabilities-section section-band" id="capabilities" aria-labelledby="capabilities-title">
          <div className="page-shell">
            <div className="section-heading split-heading">
              <div>
                <p className="section-index">03 / CAPABILITIES</p>
                <h2 id="capabilities-title">Technical capabilities.</h2>
              </div>
              <div className="capability-summary" aria-label="Capability focus">
                <span>Systems</span>
                <span>Evaluation</span>
                <span>Governance</span>
              </div>
            </div>
            <div className="capability-grid" aria-label="Capability widgets">
              {capabilityGroups.map((group, index) => (
                <article className="capability-card" key={group.label}>
                  <div className="capability-card-top">
                    <span>0{index + 1}</span>
                    <strong>{group.signal}</strong>
                  </div>
                  <h3>{group.label}</h3>
                  <p>{group.outcome}</p>
                  <ul className="capability-stack" role="list">
                    {group.stack.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <div className="contact-signal" aria-hidden="true">
            <span className="contact-line line-one" />
            <span className="contact-line line-two" />
            <span className="contact-dot dot-one" />
            <span className="contact-dot dot-two" />
          </div>
          <div className="page-shell contact-inner">
            <p className="section-index">04 / CONTACT</p>
            <h2 id="contact-title">Let’s build AI<br />that can be trusted.</h2>
            <p>Senior AI engineering · RAG · Agentic systems · Document intelligence</p>
            <div className="contact-actions">
              <a className="button button-light" href="mailto:rishithareddynaini26@gmail.com">Email Rishitha <Mail size={16} /></a>
              <a className="button button-outline-light" href="https://github.com/rishithar-n" target="_blank" rel="noreferrer">GitHub profile <GitBranch size={16} /></a>
            </div>
          </div>
        </section>
      </main>

      {selected && (
        <dialog
          className="project-modal"
          aria-labelledby="project-modal-title"
          aria-describedby="project-modal-summary"
          ref={dialogRef}
          onCancel={(event) => {
            event.preventDefault();
            closeProject();
          }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeProject();
          }}
        >
            <div className="modal-topbar">
              <div>
                <span>{selected.index} / SYSTEM ARCHITECTURE</span>
                <span className={`status status-${statusClass(selected.status)}`}>{selected.status}</span>
              </div>
              <button className="close-button" type="button" onClick={closeProject} ref={closeRef} aria-label="Close project case study">
                <X size={19} />
              </button>
            </div>

            <nav className="modal-jump-nav" aria-label="Project detail navigation">
              <a href="#project-overview"><CircleDot size={14} /> Overview</a>
              <a href="#project-demo"><ArrowUpRight size={14} /> Example</a>
              {selected.metrics && <a href="#project-results"><CircleDot size={14} /> Results</a>}
              <a href="#project-proof"><Check size={14} /> Evidence & stack</a>
              <a href="#project-architecture"><GitBranch size={14} /> Architecture</a>
            </nav>

            <div className="modal-hero" id="project-overview">
              <div>
                <p>{selected.eyebrow}</p>
                <h2 id="project-modal-title">{selected.title}</h2>
                <p id="project-modal-summary">{selected.summary}</p>
              </div>
              <ProjectVisual kind={selected.kind} />
            </div>

            <div className="modal-body">
              <section className="challenge-section">
                <p className="modal-label">Problem & contribution</p>
                <h3>{selected.problem}</h3>
                <div className="ownership-panel">
                  <p className="modal-label">My ownership</p>
                  <p>{selected.ownership}</p>
                </div>
              </section>

              <section className="demo-section" id="project-demo">
                <p className="modal-label">{selected.kind === "wip" ? "In-development example" : "Demo example"}</p>
                <h3>{selected.demoTitle}</h3>
                <DemoArtifact kind={selected.kind} />
              </section>

              {selected.metrics && (
                <section className="results-section" id="project-results">
                  <p className="modal-label">Committed results</p>
                  <h3>What the measured run actually showed</h3>
                  <div className="project-metrics">
                    {selected.metrics.map((metric) => (
                      <article key={metric.label}>
                        <strong>{metric.value}</strong>
                        <span>{metric.label}</span>
                        <small>{metric.detail}</small>
                      </article>
                    ))}
                  </div>
                </section>
              )}

              <section className="proof-section" id="project-proof">
                <div className="proof-section-head">
                  <div>
                    <p className="modal-label">{selected.proofLabel}</p>
                    <h3>Evidence and implementation toolkit</h3>
                  </div>
                  <span>{selected.verification.length} review signals</span>
                </div>
                <div className="modal-proof-grid">
                  <ul className="proof-list" role="list">
                    {selected.verification.map((item) => (
                      <li key={item}><span className="proof-check" aria-hidden="true"><Check size={16} /></span><span>{item}</span></li>
                    ))}
                  </ul>
                  <div className="toolkit-panel">
                    <p className="modal-label">{selected.stackLabel}</p>
                    <dl className="toolkit-grid">
                      {selected.stack.map((item) => (
                        <div className="tool-badge" key={item.name}>
                          <dt>{item.name}</dt>
                          <dd>{item.role}</dd>
                        </div>
                      ))}
                    </dl>
                    <p className="limitation"><ShieldCheck size={16} /><span><b>Honest boundary.</b> {selected.limitations}</span></p>
                  </div>
                </div>
              </section>

              <section className="implementation-section">
                <p className="modal-label">Implementation status</p>
                <h3>What is run, optional, fallback, or next</h3>
                <div className="implementation-ledger">
                  {selected.implementation.map((item) => (
                    <article key={`${item.state}-${item.detail}`} data-state={item.state}>
                      <span>{item.state}</span>
                      <p>{item.detail}</p>
                    </article>
                  ))}
                </div>
              </section>

              <section className="architecture-section" id="project-architecture">
                <p className="modal-label">Architecture view</p>
                <h3>{selected.architectureTitle}</h3>
                <ProjectDiagram kind={selected.kind} />
              </section>
            </div>
        </dialog>
      )}
    </>
  );
}
