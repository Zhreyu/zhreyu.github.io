export interface Task {
  id: string;
  title: string;
  deck: { problem: string; solution: string; impact: string; tags: string[] };
  figure?: { src: string; alt: string }; // flowchart, shown under Architecture
  stack: { context: string; architecture: string; implementation: string; challenges: string; learnings: string };
}

export interface Company {
  id: string;
  name: string;
  role: string;
  location: string;
  period: string;
  summary: string;
  teamContext: string; // blank line between paragraphs
  essay?: string; // slug of a post that says more
  techStack: string[];
  tasks: Task[]; // may be empty: a page then shows context only
}

// "Dec 2025 - Aug 2026" -> "2025–26", "2026 - Present" -> "2026–"
export function years(period: string): string {
  const [a, b] = period.match(/\d{4}/g) ?? [''];
  if (!b) return /present/i.test(period) ? `${a}–` : a;
  return a === b ? a : `${a}–${b.slice(2)}`;
}

// A company gets a page when there is something to put on it.
export const hasPage = (c: Company) => c.tasks.length > 0 || c.teamContext !== '';

export const getCompany = (id?: string) => companies.find((c) => c.id === id && hasPage(c));

export const companies: Company[] = [
  {
    "id": "cambrian",
    "name": "Cambrian",
    "role": "Founding Engineer",
    "location": "",
    "period": "2026 - Present",
    "summary": "I write agents that do the work. Cambrian builds AI-native services (AINs) for the US market.",
    "teamContext": "An AI-native service sells a finished job instead of a tool or someone's hours. Agents do the work by default, and people handle the exceptions.\n\nI'm a founding engineer on a five-person team. We work with a major healthcare client in the US, and I build the AI agents we run for them.\n\nMost of that is plain systems engineering. A demo agent has to work once. An agent doing real work has to survive a crash halfway through a job, retry without doing anything twice, wait on people for days, and hand a decision to a person with the evidence attached.",
    "essay": "ai-native-services",
    "techStack": [],
    "tasks": []
  },
  {
    "id": "medsee",
    "name": "Medsee AI",
    "role": "Software Engineer",
    "location": "",
    "period": "Apr 2026 - Jul 2026",
    "summary": "Medsee AI makes software that helps radiologists, the doctors who read scans, write reports faster. I built its clinical AI features, worked directly with radiologists, and helped get the product into customers' hands.",
    "teamContext": "About 50% software engineering, 25% forward-deployed engineering (FDE) and 25% go-to-market (GTM). I did this alongside a contract role, because the name of the game was to hustle. Medsee AI was acquired by Cent (cent.health).\n\nAs an engineer I built smart dictation, where a doctor talks and the report updates itself, plus drawing tools for the scan viewer. As an FDE I sat with radiologists and turned what the AI got wrong into fixes and report templates. On GTM I helped get the product to customers and built the internal tools that supported it.",
    "techStack": [
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "Next.js",
      "React",
      "Lexical",
      "Cornerstone.js",
      "Claude",
      "Gemini",
      "Deepgram",
      "Python",
      "Modal",
      "AWS",
      "GCP Cloud Run",
      "Vitest"
    ],
    "tasks": [
      {
        "id": "smart-dictation",
        "title": "A report that edits itself when the doctor talks",
        "deck": {
          "problem": "Radiologists are the doctors who read scans, and they write a report for every one. Most of them speak the report instead of typing it. Normal voice typing just adds words where the cursor is. But a report is a form with sections and tables. If the doctor says 'mild disc bulge at L4-L5', the line saying that part of the spine was normal has to go, the other lines have to stay, and the table needs the new number.",
          "solution": "I built a feature that listens, works out what the doctor means, and makes the right edit in the right place. Every change shows up highlighted in yellow, and the doctor keeps it or removes it with one click.",
          "impact": "In a test of 200 cases, good edits went from 63% to 80% and bad edits from 33% to 19%. A second-model check that took 5 seconds was cut to about 1.",
          "tags": [
            "Voice",
            "AI Models",
            "Medical Reports",
            "Speed"
          ]
        },
        "figure": {"src": "/work/medsee-dictation-pipeline.svg", "alt": "Flowchart: doctor speaks, speech to text, clean-up model, planner model, JSON list of edits, checks in code, editor shows edits in yellow."},
        "stack": {
          "context": "Medsee AI is software radiologists use to read scans and write reports. The scan sits on one side of the screen and the report on the other. We wanted to build smart dictation: the doctor talks, and the report changes itself in the right place, the way an assistant taking notes would. Doctors do this all day and typing is slow, so it mattered. The catch is that a report is a medical record. A wrong edit is worse than no edit, so the feature had to be careful before it was clever.",
          "architecture": "Four stages. First, audio streams to a speech-to-text service while the doctor talks. Second, a small, fast model cleans the transcript: misheard words, filler, spoken commands like 'new line'. Third, a larger model, the planner, gets the cleaned sentence and the current report split into blocks. A block is one paragraph, list item or table, and each has an id and a path such as findings / liver. Fourth, the planner does not write prose. It returns a JSON list of edit operations, and the editor applies them as yellow pending blocks.",
          "implementation": "The very first version was simpler: the model returned tidy text and the app appended it to the Findings section. That works on a blank report and fails on any other, because 'liver is normal' stays sitting next to the new 'liver is enlarged'. So I moved to operations on blocks: insert, replace-block, delete-block, rewrite-block, fill-table-cells, and later no-op for dictation that repeats what is already there. Getting reliable JSON out of a language model was its own job. The prompt spells out the exact shape with worked examples, the server pulls the JSON out of the reply, parses it and validates each operation, and anything that fails falls back to a plain insert so the doctor never loses what they said. I also added prompt caching, a shorter prompt for the common case, and a trace of every step so a bad edit could be replayed.",
          "challenges": "The model kept doing more than it was asked. One sentence about a finding and it rewrote the whole summary at the bottom of the report. It deleted normal lines that had nothing to do with the dictation. It put findings under the wrong organ. It added the same thing twice. Prompt rules alone did not stop this, so I wrote checks in code. One drops summary rewrites unless the doctor used summary language. One compares the words in the dictation with the words in the target block, and if they barely overlap, turns the replace into an insert. A second, cheaper model double-checked where each edit was going.",
          "learnings": "Each check fixed one problem and made the whole thing harder to understand. By the end, the instructions I gave the AI were 35,800 characters long. I cut them to 27,500 and nothing got worse, which told me a lot of it was doing nothing. That pushed me to measure properly, which is the next case study."
        }
      },
      {
        "id": "dictation-testbed",
        "title": "The test that proved my own work wrong",
        "deck": {
          "problem": "At Medsee AI I built smart dictation: a radiologist talks, and an AI edits their report in the right place. It worked, but every time I fixed one mistake another appeared somewhere else. All I had to go on were screenshots from doctors. I had no way to know whether a change made the feature better overall or just moved the problem.",
          "solution": "I built a testing setup. It takes 263 real reports with all personal details removed, plays hundreds of made-up dictations against them, and has a second AI grade each result as right, close or wrong. Two versions of the feature get exactly the same cases, so the comparison is fair.",
          "impact": "Wrong results fell from 52% to 34%, and text deleted by mistake fell 45%. Then the test showed something I did not expect: a short set of instructions did better than my long one. 32% wrong against 38%, at less than a fifth of the cost.",
          "tags": [
            "Testing AI",
            "Measurement",
            "Experiments",
            "Cost"
          ]
        },
        "figure": {"src": "/work/medsee-testbed.svg", "alt": "Flowchart: 263 real reports, 11 test situations, two versions run on the same cases, a judge model grades each result, results per situation."},
        "stack": {
          "context": "Smart dictation lets a doctor speak a finding, like 'small cyst in the left kidney', and have the report update itself. An AI decides what to add, replace or delete. There are many ways for that to go wrong. The finding lands in the wrong section. A line that should stay gets deleted. A measurement shows up in the summary where it does not belong. One overall score hides all of that. I wanted to see which kinds of mistake each change fixed and which it caused, so I built a way to test it.",
          "architecture": "The setup has three parts. A library of real reports, cleaned of names, signatures and anything that identifies a person. A set of 11 situations, each testing one behaviour: adding a problem to a list of normal findings, reading out several measurements, taking something back, or saying something that should change nothing. And a grader, a separate AI that compares what came out with what should have come out.",
          "implementation": "I wrote it in Python. It runs many cases at once, can rerun only the ones that failed, and makes simple web pages so a person can check the grader's decisions by eye. Later I used the same setup to compare three AI models on writing report summaries, and to test whether the grader itself could be trusted.",
          "challenges": "Small tests lied to me. A version that got 11% wrong on 100 cases got about 15% wrong on 300, so I stopped trusting small runs. One situation got worse after a fix that helped everywhere else, and it turned out most of its cases used a sentence no doctor would ever say. The grader had flaws too: it marked answers wrong for saying '7 millimeters' when it expected '7 mm'.",
          "learnings": "The result I did not want was the useful one. On the same 100 cases, my carefully built version cost $2.50 to run and was wrong 38% of the time. A version with 80 lines of instructions and three rules cost $0.45 and was wrong 32% of the time. I had been adding rules for weeks with no way to see that most of them made no difference."
        }
      },
      {
        "id": "sentence-anchored-dictation",
        "title": "Three ways to let an AI edit a document",
        "deck": {
          "problem": "At Medsee AI I built smart dictation: a radiologist talks, and an AI edits their report for them. To make an edit, the AI has to say where in the report it goes. In the second design it named that place with a block id and a section path, and it often picked the wrong one. Four layers of correction had grown around that one decision, and the feature was slow and hard to follow.",
          "solution": "Show the report to the model as numbered sentences and have it answer with a number: 'replace sentence 4', 'insert after sentence 7'. The reply must match a strict schema, so it is always valid. The server maps each number back to the real block, so the app did not change.",
          "impact": "On a test of 375 cases, correct results went from 236 to 255. Answers came back about 3 times faster. Three of the four correction layers were deleted, including the second AI model, and the prompt shrank to about 5,000 characters.",
          "tags": ["Structured Output", "LLM Pipelines", "Schema Design", "Latency"]
        },
        "figure": {"src": "/work/medsee-three-approaches.svg", "alt": "Three flowcharts. Plain text: model writes text, app appends it. Blocks: model names a block id and path, four layers correct placements, edit applied. Sentences: report shown as numbered sentences, model picks a sentence number under a schema, number looked up, edit applied."},
        "stack": {
          "context": "A radiology report has sections, and each section has lines. When a doctor dictates 'the liver is enlarged', the AI has to find the line that says the liver is normal and replace it. Over three months I tried three ways of letting it do that. Plain text: the model writes a sentence and the app appends it. Blocks: the model returns the id and section path of the block to change. Sentences: the model points at a numbered sentence. Each one was a reaction to how the one before it failed.",
          "architecture": "Approach 1 had no structure, so it could not replace anything. Approach 2 asked for free-form JSON containing a block id and a path like findings / liver. The model had to invent identifiers it could not see the logic of, and it misplaced edits often enough that I added a verifier model, a word-overlap router, a wrong-organ downgrade and a contradiction check. Approach 3 gives every paragraph and list item a number, sends the numbered report, and accepts only five operations: insert-after, replace, delete, fill-table-cells and no-op. The output is defined as a typed schema, a union of those five shapes, and the SDK rejects anything that does not fit. A translation step then turns {sentence: N} into the block id and path the editor already understood.",
          "implementation": "I released it behind a flag with the old path untouched and ran both on the same 375 cases. The prompt went from tens of thousands of characters of rules to about 5,000, because pointing at a sentence needs no rules about anatomy or sections. A few plain-code passes still run after the model. If it inserts next to a 'normal' line that the new finding contradicts, the insert becomes a replace. Near-identical inserts at the same spot are merged. Deletes are capped. Once the numbers held up, I made this the only path.",
          "challenges": "The new version passed 57 cases the old one failed, but it also failed 38 the old one passed. I read all 38. About fifteen came from a real disagreement: a radiologist had told us to keep the parts of a sentence that were still true, and the grader expected the whole sentence gone. About ten were wording, like 'dilated' against 'dilatation'. A few were the AI combining two edits into one.",
          "learnings": "Most of the complexity I had built was there to make up for one interface decision. A model is far better at choosing from what it can see, such as sentence 4, than at producing an identifier from memory. And a schema the output must satisfy beats a paragraph of instructions asking for valid JSON. I also learned to read the failures before celebrating a score, because half of mine were the grader's fault."
        }
      },
      {
        "id": "viewer-annotation-tools",
        "title": "Drawing on scans and linking it to the report",
        "deck": {
          "problem": "Medsee AI shows a radiologist a scan next to the report they are writing about it. The two did not know about each other. A doctor could write 'small lesion in the left lobe' but could not mark it on the image and tie the two together. Getting back to the right image later meant scrolling through hundreds of them.",
          "solution": "I built drawing tools for the scan viewer: a point, a line, an arrow, a freehand outline and a soft circle. Each drawing is saved and linked to the sentence that describes it. Click the sentence and the viewer jumps to that image.",
          "impact": "Doctors can mark what they see, come back to it later and edit it. When several views of the same body part are open, they scroll together. The report editor also suggests medical terms as the doctor types.",
          "tags": [
            "Medical Imaging",
            "Drawing Tools",
            "Interface",
            "Editor"
          ]
        },
        "stack": {
          "context": "Medsee AI is software radiologists use to read scans and write reports. A scan is a stack of images, often hundreds of slices through the body, and the screen shows that stack next to the report. The useful version of that pairing goes both ways: the report knows where each finding is, and the image knows what was written about it. Before this work, only the boxes drawn by the AI had that link. Anything the doctor noticed themselves had no place on the image.",
          "architecture": "Each thing a doctor finds is stored as one record. Attached to it are the marks that point at it: boxes from the AI, measurements, and the new hand-drawn shapes. The viewer draws those marks on top of the image. The image, the list of findings and the report all share the same idea of what is currently selected.",
          "implementation": "The tools started as temporary sketches. Then I made them save, and then made them editable by dragging. I added keyboard delete, a right-click option to mark a finding straight from a word in the report, a toolbar that folds up on small screens, and a measuring cursor with a gap in the middle so it does not hide the edge being measured.",
          "challenges": "Editing a freehand outline point by point was unusable, so in edit mode it shrinks to five handles. There was a bug where removing a link at the same moment as discarding a change could lose the doctor's work, and fixing it meant going carefully through the order things get saved in.",
          "learnings": "Drawing a shape was the easy day. Keeping the image, the list and the report in agreement about what is selected, what is being edited and what has been saved took the rest of the time. The same went for the term suggestions and spellcheck: the work was in making sure they did not 'correct' real medical words."
        }
      }
    ]
  },
  {
    "id": "profound",
    "name": "Profound",
    "role": "Software Engineer",
    "location": "Remote",
    "period": "Dec 2025 - Aug 2026",
    "summary": "Built a headless CMS from scratch. Designed and implemented core systems including the routing infrastructure, block system, CEL scripting engine, and request caching architecture. Owned 100% of routing, blocks, scripting, and performance layers.",
    "teamContext": "Part of a 4-person engineering team building a headless CMS. Led architecture decisions for core systems, established performance patterns, and built foundational infrastructure from Day 1 of the project.",
    "techStack": [
      "TypeScript",
      "React",
      "Next.js",
      "Supabase",
      "PostgreSQL",
      "tRPC",
      "Zustand",
      "Immer",
      "Tailwind CSS",
      "Monaco Editor",
      "CEL"
    ],
    "tasks": [
      {
        "id": "cel-scripting-engine",
        "title": "CEL Scripting Engine",
        "deck": {
          "problem": "Content teams needed dynamic field calculations and cross-document relationships without writing code. Static schemas couldn't express dependencies like 'set publishDate to today when status changes to published' or 'pull author bio from referenced author document.'",
          "solution": "Designed and built a complete expression language runtime from scratch: CEL parser integration, Monaco editor with syntax highlighting and autocomplete, field-level scripting wrapper, AST caching, dependency tracking, and batch evaluation with cache invalidation.",
          "impact": "Shipped 18 PRs building greenfield infrastructure. Enabled non-engineers to create dynamic content relationships. System handles locale-aware document fetching and batch evaluation for performance.",
          "tags": [
            "DSL Design",
            "Monaco Editor",
            "AST Caching",
            "Dependency Tracking"
          ]
        },
        "stack": {
          "context": "A headless CMS needs more than static schemas. Content relationships are dynamic: a blog post's reading time depends on body length, SEO descriptions might derive from the first paragraph, and cross-references need to resolve at edit time for preview.",
          "architecture": "Multi-layer system: (1) cel-engine package with parser/lexer integration and Zod schema type system, (2) Monaco language registry for syntax highlighting, autocomplete, and error diagnostics, (3) ScriptableField wrapper component for field-level integration, (4) documents.ref() API for cross-document fetching, (5) AST caching and dependency tracking for performance, (6) Batch evaluation with cache invalidation for bulk operations.",
          "implementation": "Built the CEL engine package with proper error handling that produces actionable messages. Integrated Monaco with a custom language registry providing real-time validation. Created ScriptableField wrapper that detects script-enabled fields and renders the expression editor. Added explicit Apply button after fixing an infinite evaluation loop bug. Implemented AST caching to avoid re-parsing unchanged expressions. Built dependency graph tracking so changes propagate correctly. Added batch evaluation for bulk operations with proper cache invalidation.",
          "challenges": "Infinite evaluation loops were the first major bug - scripts triggering re-renders that re-evaluated scripts. Fixed with explicit Apply button and evaluation gating. Race conditions in script saves required careful state management. Locale-aware fetching added complexity to the document resolution layer.",
          "learnings": "Building a DSL runtime taught me that error messages are the product. Users spend more time reading errors than writing successful expressions, so actionable diagnostics matter more than parser elegance. AST caching provided 10x speedup on complex documents. The explicit Apply button, while initially feeling like worse UX, actually gave users more control and confidence."
        }
      },
      {
        "id": "request-caching-architecture",
        "title": "Request Caching Architecture",
        "deck": {
          "problem": "Route resolution was called hundreds of times per page render, each time hitting the database. N+1 queries emerged from seemingly innocent code patterns. Individual query optimization wasn't scaling - we needed architectural intervention.",
          "solution": "Designed promise-based request deduplication with request-scoped caching. Multiple concurrent calls for the same data share a single in-flight promise. Batch route resolution collects individual requests and executes them in a single query.",
          "impact": "4x faster page loads on docs pages. Eliminated N+1 query patterns at the architecture level rather than playing whack-a-mole with individual queries. Routes page went from concurrent bottleneck to parallel execution.",
          "tags": [
            "Promise Deduplication",
            "Request Scoping",
            "Batch Resolution",
            "N+1 Prevention"
          ]
        },
        "stack": {
          "context": "React Server Components render top-down, and our route resolution was called from multiple components independently. Each call was fast, but 200 calls per render added up. Traditional caching wouldn't help because each request had different parameters.",
          "architecture": "Three-layer caching: (1) Promise-based deduplication - if a request for route X is in flight, new requests for X get the same promise rather than starting a new query, (2) Request-scoped cache - results persist for the duration of a single page render, preventing redundant fetches across components, (3) Batch resolution - collects individual route lookups during a tick and executes them as a single WHERE IN query.",
          "implementation": "The deduplication layer uses a Map keyed by serialized request parameters. In-flight promises are stored and returned for duplicate requests. The request-scoped cache leverages React's cache() for automatic cleanup. Batch resolution uses queueMicrotask to collect requests before executing, similar to DataLoader patterns.",
          "challenges": "Cache invalidation was tricky - edits needed to clear relevant entries without over-invalidating. The batching window (microtask timing) required tuning to balance latency vs. batch size. Memory pressure from caching too aggressively needed bounds.",
          "learnings": "N+1 problems are architectural, not query-level. Fixing individual queries is endless; fixing the access pattern once solves the entire class. Promise deduplication is underused - it's trivial to implement and eliminates redundant work. The DataLoader pattern (batching via microtask) is applicable far beyond GraphQL."
        }
      },
      {
        "id": "routing-system",
        "title": "Routing System",
        "deck": {
          "problem": "The CMS needed URL routing infrastructure from scratch: database schema for route definitions, tRPC procedures for CRUD operations, React Server Component integration for rendering, and an admin UI for route management. This was Day 1 foundational work.",
          "solution": "Built the complete routing stack: PostgreSQL schema with RLS policies, tRPC router with full CRUD procedures, RSC integration for route resolution during render, and admin UI with list/detail/create/edit flows.",
          "impact": "Foundational system that powers all content delivery. Every page render uses this routing infrastructure. Shipped 5 PRs establishing the architecture that carried forward into the CMS.",
          "tags": [
            "PostgreSQL",
            "tRPC",
            "RSC Integration",
            "Full Stack"
          ]
        },
        "stack": {
          "context": "A headless CMS maps URLs to content. Routes define patterns like '/blog/:slug' that resolve to specific schemas and documents. This mapping needs to be fast (called on every page load), flexible (support parameters, wildcards), and manageable (non-technical users need to configure routes).",
          "architecture": "Four layers: (1) PostgreSQL schema with routes table, parameter definitions, and schema references - RLS policies ensure multi-tenant isolation, (2) tRPC procedures handle create, read, update, delete with proper validation and authorization, (3) RSC integration resolves routes during server render without client round-trips, (4) Admin UI provides management interface with proper loading states and error handling.",
          "implementation": "Database schema supports static routes ('/about') and parameterized routes ('/blog/:slug'). Parameter validation ensures referenced schemas exist. tRPC procedures include soft delete for audit trails. RSC integration uses the caching layer for performance. Admin UI implements optimistic updates for snappy UX.",
          "challenges": "Route precedence (which route matches when multiple could) required careful ordering logic. Parameter extraction from URLs needed to handle edge cases like encoded characters. Multi-tenant isolation via RLS required testing across tenant boundaries.",
          "learnings": "Foundational systems deserve extra design time. This routing infrastructure touched every feature built afterward. Getting the schema right early prevented migrations later. The pattern of 'DB schema + tRPC + RSC + Admin UI' became the template for other features."
        }
      },
      {
        "id": "blocks-crud-system",
        "title": "Blocks CRUD Architecture",
        "deck": {
          "problem": "Needed a robust content blocks system that supports complex nested schemas, real-time editing, and handles concurrent modifications without data loss.",
          "solution": "Designed and implemented the complete Blocks CRUD architecture with schema-driven forms, optimistic locking for auto-save race conditions, and comprehensive validation guardrails.",
          "impact": "Merged foundational PR that enabled the entire content editing experience. Fixed critical auto-save race conditions and added regression tests.",
          "tags": [
            "Architecture",
            "Auto-save",
            "Optimistic Locking",
            "Schema-driven"
          ]
        },
        "stack": {
          "context": "The CMS required a flexible blocks system where content editors could compose pages from reusable components. Each block type has its own schema defining fields, validation rules, and rendering behavior.",
          "architecture": "Schema-driven architecture where block definitions drive form generation, validation, and metadata extraction. Optimistic locking prevents race conditions when multiple auto-save operations fire concurrently.",
          "implementation": "Built the blocks list, detail, create/edit flows with proper state transitions. Implemented draft validation guardrails with documented deferred RLS scope. Created demo PR with schema-driven form validation and metadata extraction.",
          "challenges": "Auto-save introduced race conditions where rapid edits could overwrite each other. Solved by implementing optimistic locking that detects version conflicts and merges changes appropriately.",
          "learnings": "Schema-driven systems provide excellent flexibility but require careful design upfront. Optimistic locking is essential for any auto-save implementation - users expect their edits to never be lost."
        }
      }
    ]
  },
  {
    "id": "puch-ai",
    "name": "Puch AI",
    "role": "AI Engineering Intern",
    "location": "Bengaluru, IN",
    "period": "Jul 2025 - Sep 2025",
    "summary": "Worked on core infrastructure for an AI-first platform serving millions of users in India. Optimized real-time inference pipelines, unified media generation systems, and extended distributed protocol architecture.",
    "teamContext": "Embedded in the core ML infrastructure team, working directly on production systems. Collaborated with senior engineers on latency-critical audio pipelines and WhatsApp-scale feature rollouts.",
    "techStack": [
      "Python",
      "CUDA",
      "PyTorch",
      "H100 GPUs",
      "FastAPI",
      "Redis",
      "MCP",
      "ComfyUI",
      "Whisper",
      "NeMo"
    ],
    "tasks": [
      {
        "id": "gpu-speech-pipeline",
        "title": "Parallelizing the Audio Stack",
        "deck": {
          "problem": "Speech-to-text pipeline ran multiple models sequentially on GPU—language detection, transcription, and transliteration. SM utilization showed bursty patterns with significant idle time between kernels.",
          "solution": "Implemented separate CUDA streams for concurrent model execution, enabling kernel overlap. Added threadpool executor for parallel request handling.",
          "impact": "~10-18% latency reduction on short clips, ~5-8% improvement on longer audio. Found optimal worker configuration through systematic benchmarking.",
          "tags": [
            "CUDA Streams",
            "GPU Optimization",
            "Speech-to-Text",
            "Inference"
          ]
        },
        "stack": {
          "context": "Voice AI requires sub-second latency for natural conversation. The existing pipeline processed models sequentially, leaving GPU cycles wasted during kernel scheduling gaps.",
          "architecture": "Multi-stream architecture with dedicated CUDA streams per model stage. Each stream uses CUDA events for synchronization. ThreadPoolExecutor wraps the pipeline for handling concurrent requests without GIL contention.",
          "implementation": "Established baseline metrics through load testing. Implemented stream-per-model pattern with careful synchronization. Profiled GPU utilization to verify improved SM occupancy. Tested across various audio lengths to find optimal parallelism.",
          "challenges": "Short utterances benefited most from overlap, but longer clips showed diminishing returns as individual kernels dominated runtime. Memory pressure increased with parallelism—had to find the sweet spot.",
          "learnings": "Profile before optimizing—baseline numbers were essential. The optimal worker count wasn't intuitive and required empirical testing. Would build automated benchmarking harness earlier to catch regressions."
        }
      },
      {
        "id": "unified-media-gen",
        "title": "Unified Media Generation Pipeline",
        "deck": {
          "problem": "Multiple media generation tools (images, videos, stickers, memes) had scattered codepaths, duplicate rate-limiting, and no user-level concurrency control—causing GPU resource contention.",
          "solution": "Built unified entry point with strict schema validation, distributed locking per user, per-type metrics, and backwards-compatible field aliasing.",
          "impact": "Consolidated codebase, eliminated resource contention from parallel requests, added granular observability.",
          "tags": [
            "Distributed Systems",
            "API Design",
            "Redis",
            "Metrics"
          ]
        },
        "stack": {
          "context": "The platform had separate tools for each media type, each with its own rate limiting and error handling. The AI often picked the wrong tool, and users could overload GPUs by triggering multiple generations.",
          "architecture": "Single unified tool with type discriminator, feature flags for enable/disable, distributed fast-fail locking via Redis, and per-type telemetry counters. Schema supports legacy field names through aliasing.",
          "implementation": "Request validation at entry point. Distributed lock acquired immediately—fast-fail if another request in flight. Metrics recorded before job dispatch. Backwards compatibility maintained for existing integrations.",
          "challenges": "Backwards compatibility with existing payloads while migrating to cleaner schema. Consolidated multiple acknowledgement patterns into consistent UX without breaking existing flows.",
          "learnings": "Unification reduces cognitive load and debugging complexity significantly. Fast-fail patterns are underused—better to reject immediately than queue indefinitely. Would consolidate earlier in future systems."
        }
      },
      {
        "id": "multi-mcp",
        "title": "Concurrent MCP Support",
        "deck": {
          "problem": "Users could only connect to a single MCP server at a time, limiting their ability to access tools from multiple providers simultaneously.",
          "solution": "Extended the MCP protocol implementation to support multiple concurrent connections with individual enable/disable controls for each server.",
          "impact": "Shipped to millions of users, enabling flexible tool ecosystems where users can selectively activate different MCP servers based on their needs.",
          "tags": [
            "MCP Protocol",
            "Multi-Connection",
            "Toggle Controls",
            "User Configuration"
          ]
        },
        "stack": {
          "context": "The Model Context Protocol (MCP) originally supported single server connections per user. We wanted to enable end-users to connect to multiple MCPs and use them together.",
          "architecture": "Redesigned connection management to handle multiple MCP servers concurrently. Each connection has independent enable/disable state. Tool discovery aggregates capabilities from all active connections with conflict resolution.",
          "implementation": "Built connection pool manager with per-server state tracking. Added toggle controls in the UI for enabling/disabling individual servers. Implemented graceful connection handling and automatic reconnection for enabled servers.",
          "challenges": "Managing connection lifecycle across multiple servers while maintaining performance. Tool name conflicts between servers required disambiguation. State synchronization between UI toggles and actual connection status.",
          "learnings": "Users prefer granular control over bulk operations—the ability to selectively enable servers is more valuable than all-or-nothing approaches. Connection pooling patterns from web development apply well to protocol management."
        }
      },
      {
        "id": "t2v-audio",
        "title": "Text-to-Video Audio Integration",
        "deck": {
          "problem": "Video generation outputs were silent—users had to manually add audio separately, breaking the creative workflow and producing mismatched content.",
          "solution": "Set up diffusion-based video generation infrastructure with integrated audio synthesis, using a custom audio node.",
          "impact": "Launch achieved 700k+ impressions across social media. Enabled end-to-end multimodal content generation.",
          "tags": [
            "Diffusion Models",
            "Video Generation",
            "Infrastructure",
            "Multimodal"
          ]
        },
        "stack": {
          "context": "AI video generation was taking off but audio was an afterthought. Users would generate video then scramble to find matching audio. The platform needed integrated multimodal generation.",
          "architecture": "Node-based generation server with custom extensions. Large diffusion models for text-to-video and image-to-video modes. VAE, text encoder, and vision encoder for conditioning. Secure tunneling for external access to GPU infrastructure.",
          "implementation": "Full infrastructure setup: generation framework, model weights management, custom nodes for audio integration. Audio generation conditioned on video semantic embeddings for coherent output.",
          "challenges": "Initial tunneling solution failed with the network setup—had to switch approaches. Large model weights required careful VRAM management for concurrent requests.",
          "learnings": "Infrastructure work is often the bottleneck, not the ML. Timing and market readiness matter as much as technical sophistication—viral reception validated the product direction."
        }
      }
    ]
  },
  {
    "id": "scoretravel",
    "name": "ScoreTravel",
    "role": "ML Intern",
    "location": "Remote",
    "period": "Mar 2025 - Jun 2025",
    "summary": "Worked directly with the founder to build ML infrastructure for a travel tech startup. Designed and implemented computer vision pipelines for video content analysis.",
    "teamContext": "Small startup environment working 1:1 with the founder on core ML capabilities. Full ownership of ML system design and implementation.",
    "techStack": [
      "Python",
      "FastAPI",
      "PaddleOCR",
      "W&B",
      "Docker",
      "MoonDream"
    ],
    "tasks": [
      {
        "id": "ocr-microservice",
        "title": "Concurrent OCR Microservice",
        "deck": {
          "problem": "Processing video frames for text extraction was slow and produced many duplicate detections, making it impractical for the volume of content being analyzed.",
          "solution": "Architected a concurrent FastAPI microservice for PaddleOCR with an O(n) sliding-window duplicate detection algorithm using dynamic thresholding.",
          "impact": "Successfully processed 3,000+ frames across 30 videos with efficient duplicate elimination.",
          "tags": [
            "FastAPI",
            "PaddleOCR",
            "Concurrency",
            "Algorithm Design"
          ]
        },
        "stack": {
          "context": "Travel content videos contain significant text (signs, menus, prices) that needs extraction for searchability. Frame-by-frame OCR produces massive redundancy as text persists across many frames.",
          "architecture": "Microservice with async request handling, worker pool for OCR inference, and a streaming duplicate detection layer. Results are deduplicated in real-time as frames are processed.",
          "implementation": "The sliding window algorithm maintains a buffer of recent text detections with their bounding boxes. New detections are compared against the window using IoU and text similarity. Dynamic thresholding adjusts based on video characteristics (scene changes, text density).",
          "challenges": "Tuning the duplicate detection was challenging—too aggressive and we lost legitimate repeated text, too lenient and duplicates flooded downstream. Solved by implementing scene-change detection to reset the window.",
          "learnings": "Simple algorithms with good heuristics often outperform complex ML approaches for problems like deduplication. The O(n) sliding window beat an embedding-based approach in both speed and accuracy."
        }
      },
      {
        "id": "mlops-pipeline",
        "title": "MLOps Evaluation Pipeline",
        "deck": {
          "problem": "No systematic way to compare OCR approaches or track model performance over time, making it impossible to make data-driven decisions about the ML stack.",
          "solution": "Built an end-to-end MLOps pipeline using W&B for Bayesian hyperparameter sweeps, tracking WER, precision, and F1-score across experiments.",
          "impact": "Benchmarked MoonDream (VLM) vs PaddleOCR using Scalene profiling, enabling informed accuracy-latency tradeoff decisions.",
          "tags": [
            "W&B",
            "MLOps",
            "Hyperparameter Optimization",
            "Benchmarking"
          ]
        },
        "stack": {
          "context": "The OCR space is evolving rapidly with VLMs offering new capabilities. Needed a rigorous way to compare traditional OCR (PaddleOCR) against vision-language models (MoonDream) for the specific use case.",
          "architecture": "Pipeline stages: (1) Dataset versioning with ground truth labels, (2) Configurable model runners, (3) W&B experiment tracking, (4) Automated metric computation, (5) Profiling integration for performance analysis.",
          "implementation": "Used Bayesian optimization via W&B Sweeps to efficiently explore hyperparameter space. Integrated Scalene profiling to capture CPU/GPU utilization and memory patterns alongside accuracy metrics.",
          "challenges": "Comparing OCR and VLM outputs required careful normalization—they have different output formats, confidence representations, and failure modes. Built a unified evaluation schema that accommodates both.",
          "learnings": "Rigorous MLOps pays dividends quickly. What started as 'we should track experiments' became the decision-making foundation. Would prioritize this infrastructure earlier in future projects."
        }
      }
    ]
  },
  {
    "id": "emory-gsoc",
    "name": "Emory University",
    "role": "Google Summer of Code Contributor",
    "location": "Remote",
    "period": "May 2024 - Sep 2024",
    "summary": "Built foundation models for EEG/iEEG analysis. Adapted multiple neural architectures for clinical biosignal datasets, implemented GAN-based data augmentation, and developed model interpretability frameworks for neuroscience research.",
    "teamContext": "Part of a computational neuroscience research lab. Collaborated with research candidate on adapting state-of-the-art models for hippocampal EEG analysis and memory recall classification tasks.",
    "techStack": [
      "Python",
      "PyTorch",
      "Transformers",
      "MNE",
      "Captum",
      "CUDA",
      "HuggingFace",
      "Distributed Training"
    ],
    "tasks": [
      {
        "id": "neurogpt-foundation",
        "title": "EEG Foundation Model Adaptation",
        "deck": {
          "problem": "Open-source EEG foundation model wasn't compatible with our clinical dataset format, had memory issues during evaluation, and lacked proper cross-validation for downstream tasks.",
          "solution": "Built data conversion pipeline, implemented gradient accumulation and evaluation batching, added LOOCV and k-fold cross-validation, integrated distilled decoder for faster training.",
          "impact": "55% training speedup with distilled model, 70% downstream accuracy, fixed evaluation stalling through careful worker tuning.",
          "tags": [
            "Foundation Models",
            "Conformer",
            "GPT-2",
            "Cross-validation"
          ]
        },
        "stack": {
          "context": "The foundation model combines a Conformer encoder with GPT-2 decoder for EEG representation learning. Our clinical dataset used different formats and channel configurations, requiring extensive adaptation of the preprocessing pipeline.",
          "architecture": "Data pipeline: clinical format → signal processing library → NumPy → PyTorch tensors. Modified encoder for our channel count and temporal structure. Switched to distilled decoder variant for efficiency while maintaining representation quality.",
          "implementation": "Fixed CUDA OOM through evaluation batching and accumulation. Added epoch-based training alongside steps-based. Created custom dataset classes for downstream tasks. Implemented multiple cross-validation strategies via command-line configuration.",
          "challenges": "Evaluation stalling on large datasets—GPU allocated but idle. Root cause: DataLoader worker count causing multiprocessing issues. Added profiling callbacks to diagnose low-level operation bottlenecks.",
          "learnings": "Profile systematically—stalling wasn't obvious from GPU metrics alone. The worker count bug is a known PyTorch issue but hard to diagnose. Epoch-based training simplifies dataset utilization calculations."
        }
      },
      {
        "id": "ieeg-data-pipeline",
        "title": "Intracranial EEG Data Pipeline",
        "deck": {
          "problem": "Public neuroscience dataset had complex directory structures, electrode mappings across multiple files, and needed preprocessing to extract specific brain regions for memory research.",
          "solution": "Built parallel processing pipeline to extract hippocampus and amygdala regions, with standardized channel naming and configurable scaling across inconsistent electrode configurations.",
          "impact": "Processed hundreds of subjects with multiprocessing parallelization. Standardized heterogeneous electrode configurations into consistent tensor format.",
          "tags": [
            "iEEG",
            "MNE",
            "Data Pipeline",
            "Parallel Processing"
          ]
        },
        "stack": {
          "context": "Dataset contained intracranial recordings with complex metadata: electrode positions, region annotations across multiple columns, and bipolar/monopolar configurations. Goal: extract channels from memory-related brain regions.",
          "architecture": "Multi-stage pipeline: (1) Load session metadata and filter electrodes by region annotations, (2) Match electrodes to channels with priority ordering, (3) Apply scaling and handle missing regions, (4) Segment into fixed-length windows. Output: standardized multi-channel tensors.",
          "implementation": "Region mapping standardizes anatomical names to abbreviations. Multiple scaling options (standard, robust, custom normalization). Zero-filling for missing regions maintains tensor consistency. Parallelized across subjects/sessions with careful error handling.",
          "challenges": "Electrode-to-channel matching was complex—needed priority ordering across multiple annotation columns. Missing regions had to be zero-filled rather than dropped to maintain consistent tensor shapes across subjects.",
          "learnings": "Extensible region mapping was key—adding new brain areas only requires config updates. The amplitude compensation channel preserved important signal characteristics that improved downstream model performance."
        }
      },
      {
        "id": "conformer-adaptation",
        "title": "EEG Conformer Architecture Adaptation",
        "deck": {
          "problem": "Standard EEG Conformer had kernel sizes tuned for different channel counts and temporal resolutions—incompatible with our clinical dataset's configuration.",
          "solution": "Modified convolutional patch embedding layers for our channel count and temporal characteristics. Implemented LOOCV training with balanced accuracy and ROC-AUC metrics.",
          "impact": "Successfully trained on clinical dataset with proper evaluation metrics. Robust error handling prevented crashes from occasional shape mismatches.",
          "tags": [
            "EEG Conformer",
            "Architecture Adaptation",
            "LOOCV",
            "ROC-AUC"
          ]
        },
        "stack": {
          "context": "EEG Conformer uses convolutional patch embedding before transformer layers. Original architecture was designed for different channel counts and temporal resolutions than our clinical data.",
          "architecture": "Modified patch embedding with adjusted kernel sizes for temporal and spatial convolutions. Standard normalization and pooling layers. Custom dataset class handles data loading with label pairing for classification tasks.",
          "implementation": "Standard training loop with validation using balanced accuracy and ROC-AUC (appropriate for imbalanced clinical data). Error handling wraps forward pass to catch shape mismatches and continue training. LOOCV for rigorous evaluation.",
          "challenges": "Shape mismatches were common during development—error handling with diagnostic logging was essential. Kernel size selection required experimentation to find receptive fields that capture relevant EEG patterns.",
          "learnings": "Balanced accuracy is crucial for imbalanced medical datasets. ROC-AUC provides threshold-independent evaluation. Continue-on-error pattern allowed training to complete even with occasional problematic samples."
        }
      },
      {
        "id": "eeg-gan-augmentation",
        "title": "GAN-based EEG Data Augmentation",
        "deck": {
          "problem": "Limited clinical samples constrained model training. Needed synthetic EEG data that preserves class-conditional characteristics for augmentation.",
          "solution": "Adapted EEG-GAN pipeline: autoencoder for dimensionality reduction, GAN for latent space generation, class-conditional sampling for both experimental conditions.",
          "impact": "Generated thousands of synthetic samples preserving temporal structure. Enabled dataset expansion while maintaining class-specific signal characteristics.",
          "tags": [
            "EEG-GAN",
            "Autoencoder",
            "Data Augmentation",
            "Generative Models"
          ]
        },
        "stack": {
          "context": "Based on published work on GAN-based EEG augmentation. Challenge: our dataset had many channels with inconsistent availability, and we needed longer temporal windows than the original paper.",
          "architecture": "Two-stage approach: (1) Autoencoder compresses temporal dimension while preserving structure, (2) GAN generates in compressed latent space then decodes. Class conditioning ensures generated samples match target experimental conditions.",
          "implementation": "Extensive autoencoder pretraining before GAN. Careful hyperparameter selection for temporal coherence. Separate generation runs per class with fixed seeds for reproducibility.",
          "challenges": "Channel inconsistency across recordings was the main blocker—some channels missing in certain subjects. Scaling to longer temporal windows required autoencoder architecture adjustments.",
          "learnings": "Autoencoder quality directly impacts GAN output—invested heavily in first stage. Patch size controls temporal coherence of generated signals. Conditional generation is essential for maintaining class-specific patterns."
        }
      },
      {
        "id": "labram-adaptation",
        "title": "Large Brain Model Modifications",
        "deck": {
          "problem": "Published brain foundation model had configurations for shorter recordings and required dynamic handling of different sampling rates and segment lengths.",
          "solution": "Scaled model capacity for longer recordings, implemented dynamic input size calculation, added automatic dataset loading for our file formats.",
          "impact": "Enabled processing of longer EEG segments. Increased decoder resolution for better feature extraction from clinical recordings.",
          "tags": [
            "Foundation Models",
            "Neural Tokenization",
            "Distributed Training"
          ]
        },
        "stack": {
          "context": "The model uses neural signal tokenization for EEG representation. Original configuration was designed for shorter temporal windows than our clinical protocol required.",
          "architecture": "Increased input size, patch size, and embedding dimensions proportionally. Dynamic configuration based on sampling rate and segment duration. Automatic dataset discovery for our file formats.",
          "implementation": "Dynamic sizing: input dimensions computed from sampling rate and duration. Automatic file discovery for batch processing. Tensor reshaping aligned with actual segment lengths. Distributed training with cross-node aggregation.",
          "challenges": "Increased model capacity requires more VRAM—balanced architecture parameters carefully. Temporal alignment is critical—mismatches cause dimension errors deep in the pipeline.",
          "learnings": "Dynamic configuration is essential for model reusability. Sampling rate should flow through the entire pipeline rather than being hardcoded. Would parameterize all constants from the start."
        }
      },
      {
        "id": "multiview-ssl",
        "title": "Self-Supervised Learning for iEEG",
        "deck": {
          "problem": "Published SSL codebase needed adaptation for our clinical dataset, proper data chunking/normalization, and rigorous evaluation protocol.",
          "solution": "Created custom dataset classes with configurable chunking, overlap, and normalization. Implemented LOOCV with comprehensive per-subject metrics.",
          "impact": "Enabled systematic comparison of SSL approaches on clinical data. Trained graph neural network with contrastive learning successfully.",
          "tags": [
            "Self-supervised Learning",
            "GNN",
            "Contrastive Learning",
            "LOOCV"
          ]
        },
        "stack": {
          "context": "Multiview SSL uses graph neural networks with contrastive learning for time series representation. Published approach needed adaptation for intracranial EEG domain and our evaluation requirements.",
          "architecture": "Custom dataset classes: configurable chunk length, overlap, normalization. Graph neural network for multiview learning. Temperature-scaled contrastive loss for representation learning.",
          "implementation": "Index generation for efficient chunking with overlap. Zero-padding for boundary handling. LOOCV with per-subject metrics (accuracy, precision, recall, F1). Early stopping based on validation performance.",
          "challenges": "Chunk boundary handling—final chunks needed padding for consistent tensor shapes. Label tensor dimensions required careful reshaping. Early stopping criterion selection impacted convergence.",
          "learnings": "Chunking strategy significantly impacts SSL—overlap provides context but increases computation. Temperature parameter in contrastive loss is sensitive and requires tuning. Progress tracking essential for long training runs."
        }
      },
      {
        "id": "deeplift-interpretability",
        "title": "Neural Network Interpretability for Clinical EEG",
        "deck": {
          "problem": "EEG classification models were black boxes—needed to identify which channels and time intervals drive predictions for clinical validation and scientific insight.",
          "solution": "Implemented attribution-based interpretability with custom model wrapper for compatibility. Built comprehensive visualization suite for spatial and temporal analysis.",
          "impact": "Identified predictive EEG channels through attribution ranking. Temporal heatmaps revealed influential time intervals for clinical validation.",
          "tags": [
            "DeepLIFT",
            "Interpretability",
            "Attribution",
            "Visualization"
          ]
        },
        "stack": {
          "context": "Attribution methods compare neuron activations to reference and propagate contribution scores. Clinical applications require interpretability—researchers need to validate that models learn meaningful patterns.",
          "architecture": "Model wrapper ensures compatible output shapes. Pipeline: input preprocessing → baseline computation → attribution → aggregation → visualization. Multiple visualization functions covering spatial (channels) and temporal patterns.",
          "implementation": "Importance heatmaps overlay attributions on EEG signals. Channel importance bar charts with sorted rankings. Box plots for distribution analysis. Mean vs median comparison to detect outliers. Positive/negative attribution separation. Per-channel histograms. Time-resolved attribution plots.",
          "challenges": "Single-output models required specific configuration for attribution computation. Attribution noise required percentile thresholding for meaningful visualization. Channel naming had to match data dimensions exactly.",
          "learnings": "Multiple visualization perspectives essential—aggregate metrics miss temporal dynamics. Mean vs median comparison reveals outliers and skewed distributions. Thresholds for visualization were empirically determined."
        }
      }
    ]
  },
  {
    "id": "digitalfortress",
    "name": "DigitalFortress",
    "role": "AI/ML Researcher",
    "location": "Amaravati, IN",
    "period": "Sep 2023 - Apr 2024",
    "summary": "Led ML initiatives at an early-stage company, building natural language interfaces, automated pipelines, and computer vision systems for production use.",
    "teamContext": "Led a 2-person team on core ML projects. First ML hire, responsible for establishing ML practices and infrastructure.",
    "techStack": [
      "Python",
      "LangChain",
      "MongoDB",
      "ESRGAN",
      "CodeFormer",
      "Google Drive API"
    ],
    "tasks": [
      {
        "id": "nl-database-interface",
        "title": "Natural Language Database Interface",
        "deck": {
          "problem": "Non-technical team members couldn't query the production database, creating bottlenecks where engineers had to write queries for every data request.",
          "solution": "Built a Natural Query Agent for MongoDB using LangChain that translates English questions into database queries.",
          "impact": "Deployed API handling 120+ queries/day with sub-200ms response time for production database interactions.",
          "tags": [
            "LangChain",
            "MongoDB",
            "NL2SQL",
            "API Design"
          ]
        },
        "stack": {
          "context": "The company had a MongoDB database with complex nested documents. Business users needed data access but the schema was too complex for direct querying.",
          "architecture": "LangChain agent with: (1) Schema introspection for context, (2) Few-shot examples for common query patterns, (3) Query validation before execution, (4) Result formatting for human readability.",
          "implementation": "Used LangChain's MongoDB toolkit with custom prompts tuned for the specific schema. Implemented query sandboxing to prevent destructive operations and rate limiting for resource protection.",
          "challenges": "Ambiguous natural language queries were the main challenge. 'Show me recent orders' could mean different things. Added clarification prompts and sensible defaults based on usage patterns.",
          "learnings": "LLM-based query interfaces need guardrails and graceful degradation. Built extensive logging to understand failure modes and iteratively improved prompts based on real queries."
        }
      },
      {
        "id": "media-pipeline",
        "title": "Automated Media Pipeline",
        "deck": {
          "problem": "Video processing workflow required 8 hours of manual effort per batch—downloading, processing, organizing, and uploading files to cloud storage.",
          "solution": "Automated the end-to-end video processing pipeline with fault-tolerant Google Drive upload and automatic retry mechanisms.",
          "impact": "Reduced processing time from 8 hours to 15 minutes per batch, achieved 99.9% upload success rate.",
          "tags": [
            "Automation",
            "Google Drive API",
            "Fault Tolerance",
            "Pipeline"
          ]
        },
        "stack": {
          "context": "The company processed large volumes of video content daily. The manual workflow involved multiple tools and frequent failures during upload, requiring constant monitoring.",
          "architecture": "Pipeline stages: (1) Automated download with progress tracking, (2) Parallel video processing, (3) Chunked upload to Google Drive with resume capability, (4) Verification and cleanup.",
          "implementation": "Used Google Drive API with resumable uploads. Implemented exponential backoff for transient failures, checkpointing for long operations, and Slack notifications for pipeline status.",
          "challenges": "Google Drive API has various quotas and rate limits that caused intermittent failures. Built a robust retry system that respects rate limits while maximizing throughput.",
          "learnings": "Automation ROI is often underestimated. This 'simple' pipeline freed up hours daily and eliminated a class of human errors. Would advocate for automation investment earlier in future roles."
        }
      },
      {
        "id": "super-resolution",
        "title": "Super-Resolution Enhancement",
        "deck": {
          "problem": "Low-resolution video frames degraded downstream face recognition accuracy, limiting the usefulness of the video analysis pipeline.",
          "solution": "Enhanced CodeFormer architecture by upgrading ESRGAN from 2x to 4x upscaling, optimized for face recognition downstream task.",
          "impact": "Processed 50k+ frames, improved face recognition accuracy by 10% (60% → 66%) on production datasets.",
          "tags": [
            "ESRGAN",
            "CodeFormer",
            "Super-Resolution",
            "Face Recognition"
          ]
        },
        "stack": {
          "context": "Video content often has low-resolution faces that fail recognition. Super-resolution can recover detail, but generic upscaling doesn't optimize for face-specific features.",
          "architecture": "Two-stage pipeline: (1) ESRGAN 4x upscaling for general enhancement, (2) CodeFormer for face-specific restoration. Face detection gates the CodeFormer stage to save compute on non-face regions.",
          "implementation": "Upgraded ESRGAN model from 2x to 4x, requiring architecture adjustments and retraining. Fine-tuned on a dataset emphasizing face regions. Integrated with existing face recognition pipeline.",
          "challenges": "4x upscaling introduces more artifacts than 2x. Had to balance resolution gain against artifact introduction. Used perceptual loss and face-specific metrics during training.",
          "learnings": "Optimizing for downstream task metrics (face recognition) rather than generic image quality metrics (PSNR/SSIM) produced better practical results. Task-specific evaluation is crucial."
        }
      }
    ]
  },
  {
    "id": "air-center",
    "name": "Center of Excellence AIR",
    "role": "Student Researcher",
    "location": "VIT-AP, IN",
    "period": "Mar 2023 - Nov 2025",
    "summary": "Long-term research position working on computer vision and generative AI systems. Built production-grade pipelines for text extraction from technical documents, face clustering, and diffusion model optimization.",
    "teamContext": "Part of a university research lab focused on applied AI. Worked on multiple research tracks simultaneously, from generative models to industrial document processing.",
    "techStack": [
      "Python",
      "PyTorch",
      "OpenCV",
      "CUDA",
      "Stable Diffusion",
      "PaddleOCR",
      "EasyOCR",
      "YOLO",
      "DBScan",
      "LoRA"
    ],
    "tasks": [
      {
        "id": "mechanical-drawing-ocr",
        "title": "OCR Pipeline for Mechanical Drawings",
        "deck": {
          "problem": "Standard OCR fails catastrophically on mechanical drawings—text appears at wildly varying scales (tiny part numbers to large titles), mixed with dense line work, symbols, and annotations that confuse detection models.",
          "solution": "Designed a multi-resolution, multi-model cascade: EAST at multiple resolutions catches different text scales, YOLO detects symbols/icons, then progressively masked PaddleOCR and EasyOCR sweep for remaining text.",
          "impact": "Achieved comprehensive text extraction from engineering drawings where single-model approaches missed 40-60% of annotations.",
          "tags": [
            "Multi-Resolution",
            "Tiled Inference",
            "Model Cascade",
            "Technical Documents"
          ]
        },
        "stack": {
          "context": "Mechanical drawings contain critical text—dimensions, part numbers, tolerances, notes—at vastly different scales in a single document. A title block might have 72pt text while a tolerance annotation is 6pt. Standard OCR assumes uniform text size and fails.",
          "architecture": "Six-stage cascade: (1) Multi-resolution EAST runs at 960, 1600, 3776, and 8192px to catch text at different scales, (2) Tiled YOLO detects symbols and icons, (3) Merge and deduplicate via IoU-based NMS, (4) Mask detected regions and run tiled PaddleOCR on remainder, (5) Mask again and run EasyOCR for final sweep, (6) Cleanup pass removes redundant large boxes that contain smaller detections.",
          "implementation": "Tiling with configurable overlap handles arbitrarily large drawings without OOM. Each model runs on GPU with pre-loaded weights to minimize inference overhead. Greedy box merging with IoU thresholding deduplicates across tiles and resolutions. Coverage-based cleanup removes spurious large detections.",
          "challenges": "Balancing recall vs. precision—aggressive detection catches more text but also noise from line intersections. The masking strategy was key: each subsequent model only sees what previous stages missed, preventing duplicate detections while ensuring coverage.",
          "learnings": "Resolution is the hidden variable in document OCR. A single resolution is always wrong for documents with varying text scales. The cascade with progressive masking outperformed any single 'best' model by a wide margin."
        }
      },
      {
        "id": "diffusion-pipelines",
        "title": "Stable Diffusion Optimization & Fine-tuning",
        "deck": {
          "problem": "Research projects required custom image generation capabilities—text-based inpainting, style adaptation, and domain-specific synthesis—but base models lacked control and ran slowly on available hardware.",
          "solution": "Built optimized inference pipelines with efficient GPU memory management, integrated LoRA fine-tuning for style adaptation, and developed context-aware inpainting workflows.",
          "impact": "Enabled domain-specific image synthesis with controllable style transfer. Optimized batch processing reduced generation time significantly for research experiments.",
          "tags": [
            "Stable Diffusion",
            "LoRA",
            "Inpainting",
            "GPU Optimization"
          ]
        },
        "stack": {
          "context": "Generative AI research requires rapid iteration—generating thousands of samples, fine-tuning on custom datasets, and experimenting with different conditioning approaches. Off-the-shelf pipelines weren't optimized for research workflows.",
          "architecture": "Modular pipeline with swappable components: base model, LoRA adapters, custom embeddings, and conditioning modules. Memory-efficient attention and fp16 inference for batch processing. Text-based inpainting uses segmentation masks derived from text prompts.",
          "implementation": "LoRA fine-tuning on domain-specific datasets for style adaptation. Custom embedding training for consistent subject generation. Batch inference with dynamic memory management to maximize GPU utilization without OOM.",
          "challenges": "Balancing generation quality against memory constraints. Aggressive optimization (lower precision, attention slicing) degrades output—found the sweet spot through systematic ablation.",
          "learnings": "LoRA is remarkably efficient for style transfer—small rank adapters capture domain characteristics without catastrophic forgetting. Custom embeddings complement LoRA well for subject consistency."
        }
      },
      {
        "id": "face-clustering",
        "title": "Multi-Face Clustering System",
        "deck": {
          "problem": "Large image datasets contained thousands of faces across varying poses, lighting, and occlusions. Manual identity labeling was infeasible, and naive clustering produced fragmented or merged identities.",
          "solution": "Engineered a DBScan-based clustering pipeline with face embeddings, optimized distance thresholds, and post-processing to handle edge cases like partial occlusions.",
          "impact": "Automated identity grouping across complex datasets, enabling downstream tasks like identity-preserving generation and retrieval.",
          "tags": [
            "DBScan",
            "Face Embeddings",
            "Clustering",
            "Identity Preservation"
          ]
        },
        "stack": {
          "context": "Identity-aware image processing requires knowing which faces belong to the same person. Face verification works for pairs, but clustering scales to entire datasets without requiring reference images.",
          "architecture": "Pipeline: face detection → alignment → embedding extraction → DBScan clustering → post-processing for outliers and small clusters.",
          "implementation": "DBScan chosen over k-means because it handles variable cluster sizes and identifies outliers (faces that don't clearly belong to any identity). Epsilon tuned on held-out data to balance precision and recall.",
          "challenges": "The embedding space isn't perfectly separable—similar-looking individuals cluster together, while the same person in very different conditions may split. Post-processing rules based on cluster size and density help.",
          "learnings": "DBScan's ability to mark outliers is underrated—forcing every face into a cluster creates more problems than accepting some uncertainty. Downstream tasks can handle 'unknown identity' better than wrong identity."
        }
      }
    ]
  }
];
