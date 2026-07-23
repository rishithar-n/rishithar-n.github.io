import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

test("exports the recruiter portfolio", async () => {
  const html = await readFile(new URL("../out/index.html", import.meta.url), "utf8");
  assert.match(html, /Rishitha Reddy Naini/);
  assert.match(html, /Senior AI Engineer/);
  assert.match(html, /Selected Systems/i);
  assert.match(html, /Architecture you can inspect/);
  assert.match(html, /LangGraph/);
  assert.match(html, /FastAPI/);
  assert.match(html, /Technical capabilities/);
  assert.match(html, /Libraries and platforms/);
  assert.match(html, /Databricks/);
  assert.match(html, /Google Cloud \/ Vertex AI/);
  assert.match(html, /Hugging Face Hub/);
  assert.match(html, /Sentence Transformers/);
  assert.match(html, /Ollama/);
  assert.match(html, /Qwen 2\.5/);
  assert.match(html, /Evidence-Grounded Document AI/);
  assert.match(html, /Evidence-First Biomedical RAG/);
  assert.match(html, /MedCodEX Retrieval Benchmark/);
  assert.match(html, /Governed Multi-Agent Workspace/);
  assert.match(html, /Private Local Document Intelligence/);
  assert.doesNotMatch(html, /Agent Evaluation Workbench/);
  assert.match(html, /HNSW\/ANN/);
  assert.match(html, /ACL filters/);
  assert.match(html, /aria-haspopup="dialog"/);
  assert.match(html, /Experience pattern/);
  assert.match(html, /Prototype \+ experience/);
  assert.match(html, /Working prototype/);
  assert.match(html, /Work in progress/);
  assert.doesNotMatch(html, /codex-preview|Starter Project|react-loading-skeleton/i);
  assert.doesNotMatch(html, /EvidenceFlow|SourceLock|EntityLens|InferenceOps|Governed Agent Lab|Citation-Grounded RAG/);
  assert.doesNotMatch(html, /82\s*\/\s*90|8\s*\/\s*10|standard cases passed|adversarial cases passed/i);
  assert.doesNotMatch(html, /New Jersey, USA|M\.S\. Computer Science|Built from sanitized public profile data/);
  assert.doesNotMatch(html, /download[^>]*resume|resume[^<]*download/i);
});

test("keeps privacy and accessibility safeguards in the source", async () => {
  const [portfolio, css, packageJson] = await Promise.all([
    readFile(new URL("../app/Portfolio.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  assert.match(portfolio, /<dialog/);
  assert.match(portfolio, /\.showModal\(\)/);
  assert.match(portfolio, /onCancel=/);
  assert.match(portfolio, /synthetic(?:-| )data|synthetic cases|synthetic documents/i);
  assert.match(portfolio, /SYNTHETIC DOCUMENT ARTIFACT/);
  assert.match(portfolio, /ProjectDiagram/);
  assert.match(portfolio, /EvidencePipelineDiagram/);
  assert.match(portfolio, /RagPipelineDiagram/);
  assert.match(portfolio, /MedcodexBenchmarkDiagram/);
  assert.match(portfolio, /AgentSwimlaneDiagram/);
  assert.match(portfolio, /PrivateLocalWorkflowDiagram/);
  assert.match(portfolio, /Built foundation/);
  assert.match(portfolio, /Run and measured/);
  assert.match(portfolio, /Implemented, optional/);
  assert.match(portfolio, /Next experiment/);

  const documentCase = portfolio.slice(
    portfolio.indexOf('id: "evidence-grounded-document-ai"'),
    portfolio.indexOf('id: "evidence-first-biomedical-rag"'),
  );
  assert.match(documentCase, /Docling/);
  assert.match(documentCase, /Qwen 2\.5/);
  assert.doesNotMatch(documentCase, /OpenMed|Ollama|de-ident|clinical|medical|biomedical/i);

  const localCase = portfolio.slice(
    portfolio.indexOf('id: "private-local-document-lab"'),
    portfolio.indexOf("const capabilityGroups"),
  );
  assert.match(localCase, /OpenMed/);
  assert.match(localCase, /Ollama/);
  assert.doesNotMatch(localCase, /Agent Evaluation Workbench/i);

  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(css, /\.project-card:has\(\.project-open:focus-visible\)/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
  await assert.rejects(access(new URL("../app/_sites-preview", import.meta.url)));
});
