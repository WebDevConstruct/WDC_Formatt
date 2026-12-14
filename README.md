# WDC_Formatt
This code repository was created by the developers of WebDevConstruct aiming to help foster student research and academic productivity. 

TECH STACK:
1. NEXTJS: We leverage Next router for the calling of apis.
2. VERCEL: VERCEL has been used for deployment and In terms of infrastructure we use the VERCEL_AI_GATEWAY which provides variant of LLMs.
3. CLOUDFLARE: We leverage Cloudflare workers for document embeddings into the vectorize database (Ingestions), and the Cloudflare AI SEARCH for RAG to personalize and customize users responses according to both system response.
4. PRISMA: Object relations manager
5. NEON: For users signed up and generations made.
6. CLERK: For user authentication

FEATURES: 
1. QUICK RESEARCH: This feature was created and built on top of perplexity/sonar to help remove formatting barriers and be in more control of document editing.
CORE IN THE FEATURE SYSTEM are the PDF Engine, template generator, and the PDF download.

a. PDF ENGINE: This engine created to help create a well-formatted and professional documents such as indents for paragraphs, boldness in titles, font sizes, and other text formatting. It also uses text-parsing to assign roles to texts in the documents.

b.  THE USE OF LLM”s: We leverage LLM to stream responses based already system prompt which helps format it response and reduces the LLM from diversion.

c. The template generator: This was created to create and update document file structure to ensure consistency and server based document formatting, using NEON. 
d.  The PDF download which takes the necessary inputs and converts them into binary to help for better file, content and document download.


==================••• THE NEXT IDEA ===========

CORE IDEA: This is created to give users more contexts regarding academic literature and curb the challenges users have with reading wrong resources, giving more contextualized responses from academic sessions recommended literatures and contents. 

1. CLOUDFLARE S2 Object storage: The use of Cloudflare buckets to upload documents relevant to the user prompt search.
2. VECTORIZE DATABASE: The use of Cloudflare worker to store numbered vectors and index documents divisible by chunks to provide contexts to the application.
3. AI SEARCH: We leverage the Cloudflare AISearch library to fetch using prompts that match any relevant literature to the user, then we use another LLM to broaden user understanding for that feature.
4. TEXT SEARCH: This can Also be relevant for a quick literature page search without opening a 1,000 page PDF.

THE RETRIEVAL AUGEMENTED GENERATION FEATURE SCAFFOLDING:
Documents, sources, and evidence
Separate the source from the document being produced. A source is something the user uploads, selects from their course library, or discovers through literature search. A document is the output the system helps create.

User uploads document
  → ownership and checksum recorded
  → extraction and chunking
  → automated quality/safety checks
  → user reviews extracted content and metadata
  → user requests authority promotion
  → instructor/course owner or WDC reviewer approves, if required
  → source becomes COURSE_APPROVED or INSTITUTIONALLY_APPROVED
  → system records reviewer, approval time, scope, and version.

  EVIDENCE ORIGIN
• Authoritative course source — Mr. Abass, Business Finance II, Week 1
• Approved WDC library source — Corporate Finance textbook, 2024 edition
• User-provided source — Student lecture notes, uploaded 8 Dec 2026
• General academic context — Peer-reviewed journal article
• Unsupported inference — Clearly marked; not suitable as a factual citation.

Perplexity generated advice regarding legally rakind responsibility:
Responsibility boundary
Be precise about responsibility. Do not promise that WDC is legally responsible for every factual error in every generated response. Instead, state the platform’s operational responsibility clearly:

WDC is responsible for preserving source provenance.

WDC is responsible for showing whether a source is user-provided, course-approved, institutionally approved, or unverified.

WDC is responsible for preventing fabricated references from entering the final PDF.

WDC is responsible for flagging conflicts, unsupported inferences, stale sources, and out-of-scope material.

WDC is responsible for giving the user an evidence trail and the ability to reject or revise a draft.

The user is responsible for final review, academic-integrity compliance, and submission decisions.

This is consistent with institutional policies that require users to disclose AI assistance and take responsibility for verifying and submitting the final work.



EVIDENCE ORIGIN
• Authoritative course source — Mr. Abass, Business Finance II, Week 1
• Approved WDC library source — Corporate Finance textbook, 2024 edition
• User-provided source — Student lecture notes, uploaded 8 Dec 2026
• General academic context — Peer-reviewed journal article
• Unsupported inference — Clearly marked; not suitable as a factual citation


CHANGE
enum PlanTier {
  FREE
  STUDENT
  PRO
  INSTITUTION
}

enum AccessState {
  WAITLISTED
  ACTIVE
  SUSPENDED
}

model User {
  id              String      @id @default(cuid())
  clerkId         String      @unique @map("clerk_id")
  email           String      @unique
  username        String      @unique
  fullName        String?
  university      String?
  department      String?
  academicLevel   AcademicLevel?
  country         String?
  timezone        String?

  planTier        PlanTier    @default(FREE) @map("plan_tier")
  accessState     AccessState @default(WAITLISTED) @map("access_state")
  credits         Int         @default(0)
  creditsResetAt  DateTime?   @map("credits_reset_at")

  preferences     Json?
  createdAt       DateTime    @default(now()) @map("created_at")
  updatedAt       DateTime    @updatedAt @map("updated_at")

  documents       Document[]
  sources         Source[]
  assessments     Assessment[]
  citations       Citation[]
  creditLedger    CreditLedger[]

  @@index([clerkId])
  @@map("users")
}

enum AcademicLevel {
  SECONDARY
  UNDERGRADUATE
  MASTERS
  PHD
  PROFESSIONAL
}


enum CreditEventType {
  GRANT
  CONSUMPTION
  REFUND
  EXPIRY
  ADMIN_ADJUSTMENT
}

model CreditLedger {
  id           String         @id @default(cuid())
  userId       String
  user         User           @relation(fields: [userId], references: [id])
  eventType    CreditEventType @map("event_type")
  amount       Int
  balanceAfter Int            @map("balance_after")
  reason       String
  assessmentId String?
  metadata     Json?
  createdAt    DateTime       @default(now()) @map("created_at")

  @@index([userId, createdAt])
  @@map("credit_ledger")
}

//The document, source and evidences: This architecture provides clarity on the
// the user's choice of document for the formatt_AI, clearly explaining that the user,
//does not only have options to lecturer generated content but also journals,
//personal notebook, conference paper, thesis, assignment brief and so on.

enum SourceType {
  LECTURE_NOTE
  TEXTBOOK
  JOURNAL_ARTICLE
  CONFERENCE_PAPER
  THESIS
  REPORT
  ASSIGNMENT_BRIEF
  IMAGE
  WEB_PAGE
  USER_NOTE
}

enum SourceStatus {
  UPLOADED
  PROCESSING
  READY
  FAILED
  ARCHIVED
}

model Source {
  id             String       @id @default(cuid())
  ownerId        String
  owner          User         @relation(fields: [ownerId], references: [id])

  title          String
  authors        Json?
  publicationYear Int?
  publisher      String?
  doi            String?
  url            String?
  sourceType     SourceType   @map("source_type")
  status         SourceStatus @default(UPLOADED)
  visibility     Visibility   @default(PRIVATE)

  storageProvider String?      @map("storage_provider")
  storageKey      String?      @map("storage_key")
  checksum        String
  mimeType        String?      @map("mime_type")
  fileSizeBytes   Int?         @map("file_size_bytes")
  pageCount      Int?         @map("page_count")
  language        String?

  extractedTextKey String?      @map("extracted_text_key")
  extractionMethod String?      @map("extraction_method")
  metadata        Json?

  chunks         Chunk[]
  citations      Citation[]

  createdAt      DateTime     @default(now()) @map("created_at")
  updatedAt      DateTime     @updatedAt @map("updated_at")

  @@unique([ownerId, checksum])
  @@index([ownerId, status])
  @@index([sourceType])
  @@map("sources")
}

enum Visibility {
  PRIVATE
  COURSE
  PUBLIC
}
//The end of the schema for the lecture options columns

model Chunk {
  id             String   @id @default(cuid())
  sourceId       String
  source         Source   @relation(fields: [sourceId], references: [id])

  chunkIndex     Int      @map("chunk_index")
  content        String
  contentHash    String   @map("content_hash")
  summary        String?
  keywords       String[]

  pageStart      Int?     @map("page_start")
  pageEnd        Int?     @map("page_end")
  sectionPath    String?  @map("section_path")
  tokenCount     Int      @map("token_count")

  embeddingModel String   @map("embedding_model")
  embeddingDim   Int      @map("embedding_dim")
  embedding      Unsupported("vector(768)")?

  metadata       Json?
  createdAt      DateTime @default(now()) @map("created_at")

  @@unique([sourceId, chunkIndex])
  @@index([sourceId])
  @@index([embeddingModel])
  @@map("chunks")
}

enum AssessmentMode {
  QUICK_ASSESSMENT
  CRITICAL_ASSESSMENT
  IMAGE_ASSESSMENT
}

enum AssessmentStatus {
  DRAFT
  QUEUED
  RETRIEVING
  PLANNING
  DRAFTING
  CITATION_CHECK
  VALIDATING
  RENDERING
  COMPLETED
  FAILED
  CANCELLED
}

model Assessment {
  id                String          @id @default(cuid())
  userId            String
  user              User            @relation(fields: [userId], references: [id])

  mode              AssessmentMode
  title             String?
  userPrompt        String          @map("user_prompt")
  intent            String
  status            AssessmentStatus @default(DRAFT)

  targetWordCount   Int?            @map("target_word_count")
  actualWordCount   Int?            @map("actual_word_count")
  language          String          @default("en")
  citationStyle     String?         @map("citation_style")
  formatting        Json?

  selectedSourceIds String[]        @map("selected_source_ids")
  retrievalPlan     Json?
  evidenceMap       Json?
  outline           Json?
  documentIR        Json?
  validationReport  Json?           @map("validation_report")

  currentVersionId  String?         @unique @map("current_version_id")
  versions          AssessmentVersion[]

  pdfTemplateId     String?
  pdfTemplate       PDFTemplate?    @relation(fields: [pdfTemplateId], references: [id])

  modelRoute        String?         @map("model_route")
  costEstimate      Decimal?        @db.Decimal(12, 6) @map("cost_estimate")
  latencyMs         Int?            @map("latency_ms")

  createdAt         DateTime        @default(now()) @map("created_at")
  updatedAt         DateTime        @updatedAt @map("updated_at")

  citations         Citation[]

  @@index([userId, status])
  @@index([userId, createdAt])
  @@map("assessments")
}

model AssessmentSource {
  assessmentId String
  assessment   Assessment @relation(fields: [assessmentId], references: [id])
  sourceId     String
  source       Source     @relation(fields: [sourceId], references: [id])

  role         SourceRole @default(SUPPORTING)
  instruction  String?
  createdAt    DateTime   @default(now()) @map("created_at")

  @@id([assessmentId, sourceId])
  @@map("assessment_sources")
}

enum SourceRole {
  PRIMARY
  SUPPORTING
  CONTRASTING
  REFERENCE_ONLY
}

model AssessmentVersion {
  id              String   @id @default(cuid())
  assessmentId    String
  assessment      Assessment @relation(fields: [assessmentId], references: [id])

  versionNumber   Int      @map("version_number")
  status          ArtifactStatus @default(DRAFT)
  rawModelOutput  String?  @map("raw_model_output")
  documentIR      Json?
  wordCount       Int?     @map("word_count")
  changeSummary   String?  @map("change_summary")
  createdBy       String?  @map("created_by")
  createdAt       DateTime @default(now()) @map("created_at")

  @@unique([assessmentId, versionNumber])
  @@map("assessment_versions")
}

enum ArtifactStatus {
  DRAFT
  ACTIVE
  ARCHIVED
  REJECTED
}

enum JobType {
  SOURCE_UPLOAD
  TEXT_EXTRACTION
  OCR
  IMAGE_UNDERSTANDING
  CHUNKING
  EMBEDDING
  RETRIEVAL
  CITATION_VERIFICATION
  PDF_RENDERING
}

enum JobStatus {
  QUEUED
  RUNNING
  SUCCEEDED
  FAILED
  RETRYING
  CANCELLED
}

model Job {
  id           String    @id @default(cuid())
  userId       String
  type         JobType
  status       JobStatus @default(QUEUED)
  attempts     Int       @default(0)
  maxAttempts  Int       @default(3)
  payload      Json
  result       Json?
  error        Json?
  startedAt    DateTime? @map("started_at")
  completedAt  DateTime? @map("completed_at")
  createdAt    DateTime  @default(now()) @map("created_at")

  @@index([status, type])
  @@index([userId, createdAt])
  @@map("jobs")
}

model PDFTemplate {
  id          String   @id @default(cuid())
  name        String   @unique
  description String?
  version     Int      @default(1)
  isActive    Boolean  @default(true) @map("is_active")

  pageSetup   Json     @map("page_setup")
  typography  Json
  layoutRules Json     @map("layout_rules")
  brandAssets Json?

  assessments Assessment[]

  createdAt   DateTime @default(now()) @map("created_at")
  updatedAt   DateTime @updatedAt @map("updated_at")

  @@unique([name, version])
  @@map("pdf_templates")
}
//AUTHORITY CLASS:
//Definition of the document source, if user generated, institution approved,
//system generated or retrieved and if those document source are fully verified and 
//if not verified we can regard as LLM inference. This states are not to be hidden, but transparency
//is needed and it is of core importance while trying to render software and LLm drafts, summaries 
//and extraction. Each response cited, quoted or referenced from is to be tagged coorectly
//by the LLM.

