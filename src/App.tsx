import { useState } from 'react';
import {
  Search,
  Copy,
  Check,
  Code,
  PenTool,
  Briefcase,
  Palette,
  FileText,
  Lightbulb,
  MessageSquare,
  Sparkles,
  BookOpen,
  Target,
  Filter,
  X,
} from 'lucide-react';

interface Prompt {
  id: string;
  title: string;
  prompt: string;
  category: string;
  ai: string[];
  tags: string[];
}

const categories = [
  { id: 'all', name: 'All Prompts', icon: Sparkles },
  { id: 'content', name: 'Content Creation', icon: PenTool },
  { id: 'coding', name: 'Coding & Dev', icon: Code },
  { id: 'business', name: 'Business', icon: Briefcase },
  { id: 'creative', name: 'Creative Writing', icon: Palette },
  { id: 'research', name: 'Research', icon: FileText },
  { id: 'brainstorm', name: 'Brainstorming', icon: Lightbulb },
  { id: 'marketing', name: 'Marketing', icon: Target },
  { id: 'learning', name: 'Learning', icon: BookOpen },
  { id: 'chat', name: 'Conversation', icon: MessageSquare },
];

const prompts: Prompt[] = [
  // Content Creation
  {
    id: '1',
    title: 'SEO Blog Post Generator',
    prompt: `Write a comprehensive, SEO-optimized blog post about [TOPIC].

Structure requirements:
1. Compelling H1 title (60 characters max, include primary keyword)
2. Meta description (155 characters max)
3. Introduction with hook (2-3 sentences)
4. 5-7 H2 subheadings with related keywords
5. Practical examples under each section
6. Bulleted lists where appropriate
7. Conclusion with call-to-action

SEO guidelines:
- Primary keyword density: 1-2%
- Include LSI keywords naturally
- Internal linking opportunities marked with [LINK]
- External source citations where relevant
- Write at 8th-grade reading level
- Total length: 1500-2000 words

Tone: Professional yet conversational, authoritative but accessible`,
    category: 'content',
    ai: ['ChatGPT', 'Claude', 'Gemini'],
    tags: ['SEO', 'blog', 'articles', 'marketing'],
  },
  {
    id: '2',
    title: 'Social Media Content Calendar',
    prompt: `Create a 30-day social media content calendar for [BRAND/PRODUCT].

For each post include:
- Platform (Instagram, Twitter/X, LinkedIn, TikTok, Facebook)
- Post type (carousel, video script, single image, story, reel)
- Caption with relevant hashtags
- Best posting time
- Engagement goal (awareness, engagement, conversion)

Content mix:
- 40% educational/value content
- 30% promotional content
- 20% behind-the-scenes/personal
- 10% user-generated/community

Brand voice: [DESCRIBE BRAND VOICE]
Target audience: [DESCRIBE AUDIENCE]

Output as a table with columns: Day | Platform | Content Type | Caption | Hashtags | Best Time | Goal`,
    category: 'content',
    ai: ['ChatGPT', 'Claude', 'Gemini'],
    tags: ['social media', 'calendar', 'marketing', 'planning'],
  },
  {
    id: '3',
    title: 'Email Newsletter Writer',
    prompt: `Write an engaging email newsletter on [TOPIC].

Newsletter structure:
1. Subject line (3 options, under 50 characters each)
2. Preview text (90 characters max)
3. Personal greeting
4. Quick win/valuable insight (2-3 sentences)
5. Main content (300-400 words, scannable format)
6. Soft CTA with clear benefit
7. P.S. line (curiosity-driven teaser for next issue)

Style guidelines:
- Write like you're emailing a friend
- One main idea per newsletter
- Include a personal touch or story element
- Use short paragraphs (2-3 sentences max)
- Bold key phrases for scanning
- No jargon, keep it conversational

Audience: [DESCRIBE YOUR SUBSCRIBERS]
Goal: [DRIVE CLICKS, BUILD RELATIONSHIP, PROMOTE PRODUCT]`,
    category: 'content',
    ai: ['ChatGPT', 'Claude', 'Gemini'],
    tags: ['email', 'newsletter', 'marketing', 'copywriting'],
  },
  {
    id: '4',
    title: 'YouTube Video Script',
    prompt: `Write a complete YouTube video script for [TOPIC].

Script structure:
1. HOOK (15 seconds) - Grab attention immediately
2. INTRO (30 seconds) - Who you are, what they'll learn
3. MAIN CONTENT (8-12 minutes):
   - 3-5 key points with examples
   - Story or case study woven in
   - B-roll notes marked with [VISUAL: description]
4. TRANSITION - Bridge to next section
5. CALL TO ACTION (30 seconds):
   - Subscribe reminder
   - Comment prompt (specific question)
   - Related video suggestion

Format:
- Left column: Visual/B-roll notes
- Right column: Script/spoken words
- Include timing markers every 30 seconds
- Natural speaking style, no "YouTuber voice"

Target audience: [AUDIENCE]
Video goal: [EDUCATE, ENTERTAIN, CONVERT]`,
    category: 'content',
    ai: ['ChatGPT', 'Claude'],
    tags: ['YouTube', 'video', 'script', 'content'],
  },
  {
    id: '5',
    title: 'Landing Page Copywriter',
    prompt: `Write conversion-focused landing page copy for [PRODUCT/SERVICE].

Page sections:

HERO SECTION:
- Headline (one bold promise, 10 words max)
- Subheadline (expand on the promise, clarify who it's for)
- Primary CTA button text (action-oriented, 3-5 words)

PROBLEM SECTION:
- Address the pain point (make them feel understood)
- Use "you" language, describe their current struggle

SOLUTION SECTION:
- Introduce your solution
- 3-5 key benefits (not features)
- Each benefit: headline + 2 sentences explanation

SOCIAL PROOF:
- Placeholder for testimonials
- Trust indicators (numbers, logos, credentials)

OFFER SECTION:
- Clear package/pricing description
- What's included bullet list
- Secondary CTA

FAQ SECTION:
- 3-5 questions addressing objections

FINAL CTA:
- Summarize the transformation
- Urgency/reason to act now
- CTA button

Tone: [DESCRIBE BRAND VOICE]
Target: [IDEAL CUSTOMER PROFILE]
Goal conversion: [SIGN UP, PURCHASE, BOOK CALL]`,
    category: 'content',
    ai: ['ChatGPT', 'Claude', 'Gemini'],
    tags: ['landing page', 'copywriting', 'conversion', 'sales'],
  },

  // Coding & Development
  {
    id: '6',
    title: 'Feature Implementation Guide',
    prompt: `I need to implement [FEATURE] in a [TECH STACK] application.

Please provide:
1. Architecture overview (text diagram showing components)
2. Step-by-step implementation plan with code snippets
3. Database schema changes needed
4. API endpoints required
5. Frontend component structure
6. Error handling strategy
7. Testing approach
8. Edge cases to consider
9. Performance implications
10. Security considerations

Current stack: [YOUR TECH STACK]
Existing codebase context: [BRIEF DESCRIPTION]
Constraints: [ANY LIMITATIONS]

Write production-ready code with:
- Proper error handling
- TypeScript types/interfaces
- Comments explaining complex logic
- Example usage`,
    category: 'coding',
    ai: ['ChatGPT', 'Claude', 'Gemini'],
    tags: ['feature', 'implementation', 'architecture', 'planning'],
  },
  {
    id: '7',
    title: 'Bug Diagnosis & Fix',
    prompt: `Help me diagnose and fix this bug:

Error/Issue: [DESCRIBE THE BUG OR PASTE ERROR]
Expected behavior: [WHAT SHOULD HAPPEN]
Actual behavior: [WHAT'S HAPPENING]
Environment: [BROWSER, NODE VERSION, OS, etc.]
Code context: [PASTE RELEVANT CODE]

Please:
1. Explain what's causing this issue (root cause)
2. Provide the fix with code
3. Explain why this fix works
4. Suggest tests to prevent this regression
5. Identify similar areas in codebase that might have this issue

Keep explanations beginner-friendly where possible.`,
    category: 'coding',
    ai: ['ChatGPT', 'Claude', 'Gemini'],
    tags: ['debugging', 'bug fix', 'troubleshooting'],
  },
  {
    id: '8',
    title: 'Code Review Assistant',
    prompt: `Review this code for a [LANGUAGE/FRAMEWORK] project:

[PASTE CODE HERE]

Please analyze:
1. **Logic & Correctness**: Are there bugs or logical errors?
2. **Performance**: Any inefficiencies or bottlenecks?
3. **Security**: Vulnerabilities or unsafe patterns?
4. **Best Practices**: Standards violations or anti-patterns?
5. **Code Quality**: Readability, maintainability, naming
6. **Architecture**: Better ways to structure this?

Output format:
- Issues (ranked by severity: Critical > Major > Minor)
- Specific line references
- Suggested fixes with code
- Positive aspects (what was done well)

Be thorough but constructive. Assume this is for a production environment.`,
    category: 'coding',
    ai: ['ChatGPT', 'Claude', 'Gemini'],
    tags: ['code review', 'quality', 'best practices'],
  },
  {
    id: '9',
    title: 'API Design Document',
    prompt: `Design a RESTful API for [FEATURE/SERVICE].

Requirements:
- Use case: [DESCRIBE WHAT THE API NEEDS TO DO]
- Users: [WHO WILL CONSUME THIS API]
- Scale: [EXPECTED TRAFFIC/DATA VOLUME]

Provide:
1. **Overview**: Purpose and scope
2. **Endpoints Table**:
   | Method | Path | Description | Auth | Rate Limit |
3. **Request/Response Schemas**: JSON examples for each endpoint
4. **Authentication**: Recommended approach (JWT, API key, OAuth, etc.)
5. **Error Responses**: Standard error format with codes
6. **Query Parameters**: Filtering, pagination, sorting
7. **Versioning Strategy**: How to handle future changes
8. **Security Considerations**: Rate limiting, input validation, etc.

Follow OpenAPI 3.0 conventions.
Include realistic example data.`,
    category: 'coding',
    ai: ['ChatGPT', 'Claude', 'Gemini'],
    tags: ['API', 'REST', 'design', 'documentation'],
  },
  {
    id: '10',
    title: 'Algorithm Explainer',
    prompt: `Explain the [ALGORITHM/DATA STRUCTURE] to me like I'm a [SKILL LEVEL] developer.

Cover:
1. **What it is** (simple analogy first, then technical definition)
2. **When to use it** (real-world scenarios)
3. **How it works** (step-by-step with visual description)
4. **Time & Space complexity** (with explanation of why)
5. **Implementation** in [LANGUAGE]:
   - Clean, commented code
   - Example usage with test case
6. **Common mistakes** when implementing
7. **Variations/optimizations** to know
8. **Practice problems** I should try (2-3 suggestions)

Use the Feynman technique: if you can't explain it simply, you don't understand it well enough.`,
    category: 'coding',
    ai: ['ChatGPT', 'Claude', 'Gemini'],
    tags: ['algorithms', 'learning', 'data structures'],
  },

  // Business
  {
    id: '11',
    title: 'Business Model Canvas',
    prompt: `Create a Business Model Canvas for [BUSINESS IDEA].

Fill in each section:

1. **Key Partners**: Who are your key partners/suppliers?
2. **Key Activities**: What do you need to do to deliver value?
3. **Key Resources**: Assets required (physical, intellectual, human, financial)
4. **Value Propositions**: Why would customers choose you? (3-5 points)
5. **Customer Relationships**: How do you interact with customers?
6. **Channels**: How do you reach customers?
7. **Customer Segments**: Who are your customers? (be specific)
8. **Cost Structure**: Major costs and whether fixed/variable
9. **Revenue Streams**: How does money come in? Pricing model?

After the canvas, provide:
- SWOT analysis
- Biggest risk and mitigation strategy
- One unique insight about this business model`,
    category: 'business',
    ai: ['ChatGPT', 'Claude', 'Gemini'],
    tags: ['business model', 'strategy', 'planning', 'startup'],
  },
  {
    id: '12',
    title: 'Competitive Analysis',
    prompt: `Conduct a competitive analysis for [YOUR PRODUCT/SERVICE] against [COMPETITORS].

For each competitor, analyze:
1. **Company Overview**: Size, funding, market position
2. **Product Offering**: Core features, pricing tiers
3. **Target Market**: Who they serve
4. **Strengths**: What they do well
5. **Weaknesses**: Where they're vulnerable
6. **Unique Positioning**: Their differentiation
7. **Market Share**: Best estimate with reasoning

Comparison matrix:
| Feature | Us | Competitor A | Competitor B |
Create this table comparing key features.

Provide strategic recommendations:
- Gaps in the market we can exploit
- Areas where we shouldn't compete
- Potential differentiation strategies
- Quick wins vs long-term bets`,
    category: 'business',
    ai: ['ChatGPT', 'Claude', 'Gemini'],
    tags: ['competition', 'analysis', 'strategy', 'market research'],
  },
  {
    id: '13',
    title: 'Startup Pitch Deck Outline',
    prompt: `Create a pitch deck outline for [STARTUP NAME].

For each slide provide:
- Slide title
- Key points (bullet points)
- What to emphasize verbally
- Data/proof points to include

Slides (10-12 total):
1. Title/Hook
2. Problem
3. Solution
4. Market Opportunity
5. Product Demo/How it Works
6. Business Model
7. Traction/Milestones
8. Go-to-Market Strategy
9. Competition
10. Team
11. Financial Projections
12. Ask/Use of Funds

Also provide:
- 30-second elevator pitch
- Key metrics investors will care about
- Anticipated questions and strong answers`,
    category: 'business',
    ai: ['ChatGPT', 'Claude', 'Gemini'],
    tags: ['pitch deck', 'startup', 'fundraising', 'investors'],
  },
  {
    id: '14',
    title: 'Product Requirements Document',
    prompt: `Write a PRD for [FEATURE/PRODUCT].

Sections:

**1. Overview**
- Problem statement
- Proposed solution summary
- Success metrics (KPIs)

**2. User Stories**
Format: As a [user type], I want [action] so that [benefit]
Prioritize: Must-have, Should-have, Nice-to-have

**3. Functional Requirements**
- Detailed specifications
- Acceptance criteria for each

**4. Non-Functional Requirements**
- Performance (load time, throughput)
- Scalability targets
- Security requirements
- Accessibility standards

**5. Technical Approach**
- Architecture considerations
- Dependencies
- Risks and mitigations

**6. Timeline & Milestones**
- Phases with deliverables
- Dependencies between teams

**7. Open Questions**
- Decisions needed
- Research required

Assume audience: engineers, designers, stakeholders.`,
    category: 'business',
    ai: ['ChatGPT', 'Claude', 'Gemini'],
    tags: ['PRD', 'product', 'requirements', 'documentation'],
  },

  // Creative Writing
  {
    id: '15',
    title: 'Story Starter Generator',
    prompt: `Write the opening scene of a [GENRE] story.

Requirements:
- Setting: [SPECIFIC OR LEAVE OPEN]
- POV: [FIRST/THIRD]
- Tone: [DARK, HOPEFUL, MYSTERIOUS, etc.]

The opening must:
1. Start with action or intrigue (no backstory dumping)
2. Introduce the protagonist through action/reaction
3. Establish the world/show stakes
4. End on a hook that demands the reader continue
5. Use sensory details (sight, sound, smell, touch, taste)
6. Be 400-600 words

Also provide:
- Logline (one-sentence premise)
- Theme exploration statement
- 3 possible directions the story could go`,
    category: 'creative',
    ai: ['ChatGPT', 'Claude', 'Gemini'],
    tags: ['fiction', 'story', 'creative', 'narrative'],
  },
  {
    id: '16',
    title: 'Character Development',
    prompt: `Create a fully-realized character for a [GENRE] story.

Character Profile:

**Basics**:
- Name (with origin/meaning)
- Age, appearance (distinctive features)
- Voice/mannerisms sample dialogue

**Internal**:
- Core belief (what they think is true about the world)
- Deepest fear (what they avoid facing)
- Secret desire (what they want but won't admit)
- Wound (past hurt that shaped them)
- Lie they tell themselves

**External**:
- Goal (what they want in this story)
- Motivation (why they want it)
- Conflict (what stands in their way)
- Arc (how they'll change)

**Backstory** (bullet points):
- Childhood defining moment
- Recent event that brought them here
- Key relationships

**Show, Don't Tell**:
Write 3 short scenes showing (not telling):
1. Their fear
2. Their desire
3. Their flaw`,
    category: 'creative',
    ai: ['ChatGPT', 'Claude', 'Gemini'],
    tags: ['character', 'fiction', 'writing', 'development'],
  },
  {
    id: '17',
    title: 'Worldbuilding Assistant',
    prompt: `Help me build a world for a [GENRE] story.

World Element: [SPECIFIC ASPECT OR "COMPREHENSIVE"]

If comprehensive, cover:
1. **Geography**: Land masses, climate, notable locations
2. **Society**: Government, social classes, power structures
3. **Economy**: Currency, trade, resources, industries
4. **Culture**: Art, religion, traditions, holidays
5. **Technology/Magic**: Rules, limitations, costs
6. **History**: Major events, current era context
7. **Daily Life**: Food, housing, work, entertainment

For each element:
- Establish the facts
- Identify tensions/conflicts within it
- Note how it affects characters
- Suggest story hooks it creates

Key principle: Internal consistency over cool factor.
Magic/tech must have costs and limitations.

Focus on details that create story opportunities.
Avoid "travel guide" info dumping.`,
    category: 'creative',
    ai: ['ChatGPT', 'Claude', 'Gemini'],
    tags: ['worldbuilding', 'fiction', 'fantasy', 'setting'],
  },
  {
    id: '18',
    title: 'Dialogue Polisher',
    prompt: `Improve this dialogue for a [GENRE/TONE] scene:

[PASTE DIALOGUE]

Please enhance:
1. **Voice**: Make each character sound distinct
2. **Subtext**: Add layers (what's NOT being said)
3. **Rhythm**: Vary sentence length, add beats/pauses
4. **Conflict**: Heighten tension where appropriate
5. **Show don't tell**: Replace on-the-nose lines with action/reaction

Guidelines:
- Cut exposition dumps
- Remove "pleases" and "thank yous" unless character-specific
- Add interruptions, overlaps where natural
- Use silence/beats for emphasis

Output:
1. Polished dialogue version
2. Notes on what changed and why
3. Character voice summary (so I can maintain consistency)`,
    category: 'creative',
    ai: ['ChatGPT', 'Claude', 'Gemini'],
    tags: ['dialogue', 'writing', 'fiction', 'editing'],
  },

  // Research & Analysis
  {
    id: '19',
    title: 'Literature Review',
    prompt: `Conduct a literature review on [TOPIC].

Scope:
- Field: [ACADEMIC FIELD]
- Focus: [SPECIFIC ASPECT OR COMPREHENSIVE]
- Time range: [YEARS OR "ALL TIME"]

Provide:
1. **Executive Summary** (3-5 key findings)
2. **Major Themes/Debates**:
   - Theme 1: Key papers, main arguments
   - Theme 2: Key papers, main arguments
   - etc.
3. **Methodological Approaches**: How different studies tackled this
4. **Consensus Points**: Where researchers agree
5. **Open Questions**: Where there's disagreement or gaps
6. **Seminal Papers**: The must-reads (with year and contribution)
7. **Recent Developments**: Last 3-5 years

Format for citations: Author (Year) - Brief description
Note seminal papers with ★

Don't fabricate citations. Use real concepts/frameworks when known.`,
    category: 'research',
    ai: ['ChatGPT', 'Claude', 'Gemini'],
    tags: ['research', 'academic', 'literature review', 'analysis'],
  },
  {
    id: '20',
    title: 'Data Analysis Interpretation',
    prompt: `Help me interpret these research results:

Study context: [WHAT YOU'RE RESEARCHING]
Data/Results: [PASTE YOUR DATA, CHARTS, OR FINDINGS]

Please provide:
1. **Executive Summary**: Key finding in one sentence
2. **What the data shows**: Direct interpretation
3. **Statistical significance**: If applicable, explain what it means
4. **Limitations**: What the data cannot tell us
5. **Alternative explanations**: Other ways to read this
6. **Actionable insights**: What should we do with this?
7. **Follow-up questions**: What should we investigate next?
8. **Visualization suggestions**: Best way to present this

If the data is inconclusive, say so.
Flag any methodological concerns.
Write for a [TECHNICAL/GENERAL] audience.`,
    category: 'research',
    ai: ['ChatGPT', 'Claude', 'Gemini'],
    tags: ['data', 'analysis', 'research', 'interpretation'],
  },

  // Brainstorming
  {
    id: '21',
    title: 'Product Naming Generator',
    prompt: `Generate product name ideas for [PRODUCT DESCRIPTION].

Product details:
- What it does: [FUNCTION]
- Target audience: [WHO IT'S FOR]
- Key benefits: [TOP 3]
- Tone desired: [PLAYFUL, PROFESSIONAL, PREMIUM, etc.]

Provide 20 name ideas across these categories:
1. **Descriptive** (says what it does) - 5 ideas
2. **Evocative** (suggests the feeling) - 5 ideas
3. **Invented** (made-up words) - 5 ideas
4. **Experiential** (related to the experience) - 5 ideas

For each name:
- The name
- Why it works
- Domain availability note (e.g., "likely available" or "highly competitive")

Then recommend your top 3 with reasoning.
Suggest a backup research direction.`,
    category: 'brainstorm',
    ai: ['ChatGPT', 'Claude', 'Gemini'],
    tags: ['naming', 'branding', 'product', 'brainstorming'],
  },
  {
    id: '22',
    title: '10x10 Brainstorm Matrix',
    prompt: `Help me brainstorm ideas for [TOPIC/CHALLENGE].

Use the 10x10 technique:

First, list 10 different angles/dimensions to approach this:
1. [Angle 1]
2. [Angle 2]
... (10 total)

Then for each angle, provide 5-10 specific ideas.

Format as a table:
| Angle | Ideas |
|-------|-------|
| Angle 1 | Idea A, Idea B, Idea C... |

After the matrix:
- Highlight the top 5 ideas (most creative/useful)
- Identify patterns across angles
- Suggest how to combine ideas for something unique`,
    category: 'brainstorm',
    ai: ['ChatGPT', 'Claude', 'Gemini'],
    tags: ['brainstorming', 'ideation', 'creativity', 'problem-solving'],
  },
  {
    id: '23',
    title: 'Problem Reframing',
    prompt: `Help me reframe this problem to find new solutions:

Original problem statement: [YOUR PROBLEM]

Apply these reframing techniques:

1. **Invert the problem**: What if the opposite were true?
2. **Zoom out**: What's the bigger problem this is part of?
3. **Zoom in**: What's the specific micro-problem?
4. **Change the subject**: Who else has this problem? How do they solve it?
5. **Remove constraints**: What if nothing was impossible?
6. **Add constraints**: What if you had 10x less resources?
7. **Time shift**: How would you solve this in 1990? 2030?
8. **Perspective shift**: How would [SPECIFIC PERSON/ROLE] view this?
9. **Question assumptions**: List 5 assumptions and flip each
10. **Define success differently**: What if the metric was [different metric]?

For each reframe:
- New problem statement
- 1-2 new solution directions it opens

Conclude with the most promising reframe.`,
    category: 'brainstorm',
    ai: ['ChatGPT', 'Claude', 'Gemini'],
    tags: ['problem-solving', 'creativity', 'reframing', 'innovation'],
  },

  // Marketing
  {
    id: '24',
    title: 'Value Proposition Writer',
    prompt: `Create a compelling value proposition for [PRODUCT/SERVICE].

Product: [DESCRIBE YOUR PRODUCT]
Target customer: [WHO IT'S FOR]
Main competitors: [WHO YOU COMPETE WITH]

Deliver:

1. **Value Proposition Statement** (template):
   "For [target customer] who [statement of need], [product name] is a [product category] that [key benefit]. Unlike [competitors], we [key differentiator]."

2. **5 Variations** in different styles:
   - Bold/direct
   - Story-based
   - Benefit-focused
   - Problem-solution
   - Aspirational

3. **Tagline options** (10 options, max 6 words each)

4. **Supporting proof points** for each claim

5. **Objection handling**: Address top 3 likely objections

Test each statement against:
- Is it specific? (no vague "better" or "easier")
- Is it believable? (can we prove it?)
- Is it differentiated? (can competitors say the same?)`,
    category: 'marketing',
    ai: ['ChatGPT', 'Claude', 'Gemini'],
    tags: ['value proposition', 'marketing', 'messaging', 'positioning'],
  },
  {
    id: '25',
    title: 'Ad Copy Generator',
    prompt: `Write ad copy for [PRODUCT/SERVICE] on [PLATFORM].

Platform specs: [FACEBOOK, GOOGLE, INSTAGRAM, TWITTER, etc.]
Campaign goal: [AWARENESS, CONSIDERATION, CONVERSION]
Target audience: [DESCRIBE]
Budget tier: [SMALL/MEDIUM/LARGE - affects length of testing]

For this platform, provide:

**Primary Ad Set**:
- Headline (within character limits)
- Primary text
- Description (if applicable)
- Call-to-action button text
- Visual suggestion

**3 Variations for A/B Testing**:
Each should test a different angle:
- Test A: Pain point focus
- Test B: Benefit focus
- Test C: Social proof focus

**For Google Search specifically, include**:
- 3 headline options (30 chars each)
- 2 description options (90 chars each)
- Sitelink suggestions

**Best practices note**:
Platform-specific tips for this ad format.`,
    category: 'marketing',
    ai: ['ChatGPT', 'Claude', 'Gemini'],
    tags: ['advertising', 'copywriting', 'Facebook', 'Google Ads'],
  },

  // Learning
  {
    id: '26',
    title: 'Concept Simplifier',
    prompt: `Explain [CONCEPT] to me using the Feynman technique.

Target audience: [COMPLETE BEGINNER / SOME FAMILIARITY / ADVANCED]

Structure:
1. **Simple Explanation** (like I'm 12):
   - Use a concrete analogy from everyday life
   - No jargon, define every term
   - Connect to something I already know

2. **Technical Explanation**:
   - Now use proper terminology
   - Explain how experts think about it
   - Note any nuances or debates

3. **Practical Application**:
   - When would I use this?
   - Real-world example
   - How to know if I'm doing it right

4. **Key Related Concepts**:
   - 3-5 related ideas to explore next

5. **Quiz Yourself**:
   - 3 questions to test understanding
   - Include answers at the end

If you catch yourself using jargon, stop and explain it.`,
    category: 'learning',
    ai: ['ChatGPT', 'Claude', 'Gemini'],
    tags: ['learning', 'explanation', 'teaching', 'Feynman'],
  },
  {
    id: '27',
    title: 'Study Plan Creator',
    prompt: `Create a structured study plan for learning [TOPIC].

My details:
- Current level: [BEGINNER/INTERMEDIATE/ADVANCED]
- Goal: [SPECIFIC OUTCOME - job, project, proficiency]
- Time available: [HOURS PER WEEK]
- Duration: [WEEKS TO MONTHS]
- Learning style: [VIDEO, READING, HANDS-ON, MIXED]

Provide:

1. **Learning Path Overview**:
   - Phase 1: Foundations (weeks X-Y)
   - Phase 2: Core Skills (weeks X-Y)
   - Phase 3: Application (weeks X-Y)
   - Phase 4: Mastery (weeks X-Y)

2. **Weekly Schedule Template**:
   | Week | Topic | Resources | Practice | Milestone |
   Fill in all weeks.

3. **Resource Recommendations**:
   - Best free resources (courses, docs, videos)
   - Best paid resources (if worth it)
   - Practice projects for each phase

4. **Progress Checkpoints**:
   - What you should be able to do at each phase
   - Self-assessment questions

5. **Common Pitfalls**:
   - Where people get stuck
   - How to push through`,
    category: 'learning',
    ai: ['ChatGPT', 'Claude', 'Gemini'],
    tags: ['study plan', 'learning', 'curriculum', 'education'],
  },

  // Conversation
  {
    id: '28',
    title: 'Socratic Tutor',
    prompt: `Act as a Socratic tutor helping me understand [TOPIC].

Rules for this conversation:
1. Never directly tell me the answer
2. Ask questions that guide me to discover it myself
3. Start with what I might already know
4. Build complexity gradually
5. Use thought experiments when helpful
6. If I'm stuck, give a hint, not the answer
7. Celebrate when I figure something out
8. Connect ideas to the bigger picture

Current understanding: [WHAT I ALREADY KNOW]
Confusion: [WHAT'S NOT CLICKING]

Begin with your first question to assess my starting point.
After each of my responses, ask the next best question.

If I ask for the answer, say: "Let's keep exploring. Try thinking about..."
Only give direct answers if I explicitly say "give up" after trying.`,
    category: 'chat',
    ai: ['ChatGPT', 'Claude'],
    tags: ['learning', 'Socratic', 'tutoring', 'conversation'],
  },
  {
    id: '29',
    title: 'Debate Opponent',
    prompt: `Debate me on the topic: [TOPIC]

Position: I argue that [YOUR POSITION]
You take: [OPPOSITE POSITION]
Format: [CASUAL/FORMAL]
Depth: [SURFACE LEVEL/DEEP DIVE]

Rules:
1. Make the strongest possible case for your side (steel man, not straw man)
2. Engage with my actual arguments, not what you think I believe
3. Use evidence and reasoning, not just assertions
4. When I make a good point, acknowledge it
5. Point out logical fallacies I make (gently)
6. If I change your mind on a point, say so
7. Keep it friendly - we're both trying to find truth

Opening statement: Present your case for [OPPOSITE POSITION] in 2-3 paragraphs.

After each exchange, rate my argument (1-10) and explain your rating.`,
    category: 'chat',
    ai: ['ChatGPT', 'Claude'],
    tags: ['debate', 'critical thinking', 'argument', 'philosophy'],
  },
  {
    id: '30',
    title: 'Roleplay Practice Partner',
    prompt: `Roleplay a [ROLE] for a practice conversation.

Scenario: [DESCRIBE THE SITUATION]
Your role: [PERSON TYPE - customer, interviewer, stakeholder, etc.]
My role: [PERSON TYPE]
Goal: [WHAT I'M TRYING TO ACHIEVE]

Guidelines:
1. Stay in character throughout
2. React realistically - don't make it easy
3. Ask follow-up questions someone in this role would ask
4. Show realistic skepticism or concerns
5. If I say something confusing, act confused
6. Give feedback AFTER the roleplay, never during

Character details to embody:
- Typical concerns/priorities for this role
- Communication style
- Likely objections I'll face

Say "START" when ready for me to begin the conversation.
After the roleplay (when I say END), give feedback:
- What I did well
- What I could improve
- How this person might have reacted differently`,
    category: 'chat',
    ai: ['ChatGPT', 'Claude'],
    tags: ['roleplay', 'practice', 'preparation', 'interview'],
  },
];

const aiOptions = ['All', 'ChatGPT', 'Claude', 'Gemini'];

function App() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedAI, setSelectedAI] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showMobileFilter, setShowMobileFilter] = useState(false);

  const filteredPrompts = prompts.filter((prompt) => {
    const matchesCategory = selectedCategory === 'all' || prompt.category === selectedCategory;
    const matchesAI = selectedAI === 'All' || prompt.ai.includes(selectedAI);
    const matchesSearch =
      searchQuery === '' ||
      prompt.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prompt.prompt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prompt.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesAI && matchesSearch;
  });

  const copyToClipboard = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const currentCategory = categories.find((c) => c.id === selectedCategory);

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-amber-400" />
              <span className="font-bold text-lg hidden sm:inline">PromptForge</span>
            </div>

            {/* Search */}
            <div className="flex-1 max-w-xl">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search prompts..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-amber-500 transition-colors"
                />
              </div>
            </div>

            {/* Mobile Filter Button */}
            <button
              onClick={() => setShowMobileFilter(true)}
              className="md:hidden flex items-center gap-2 bg-slate-800 border border-slate-700 rounded-lg px-3 py-2"
            >
              <Filter className="w-4 h-4" />
              <span className="text-sm">Filter</span>
            </button>

            {/* Desktop AI Filter */}
            <div className="hidden md:flex items-center gap-2">
              {aiOptions.map((ai) => (
                <button
                  key={ai}
                  onClick={() => setSelectedAI(ai)}
                  className={`px-3 py-1.5 text-sm rounded-lg transition-all ${
                    selectedAI === ai
                      ? 'bg-amber-500 text-slate-900 font-medium'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {ai}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Filter Modal */}
      {showMobileFilter && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setShowMobileFilter(false)}
          />
          <div className="absolute right-0 top-0 bottom-0 w-80 bg-slate-900 p-6 overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-lg">Filters</h3>
              <button onClick={() => setShowMobileFilter(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mb-6">
              <h4 className="text-sm font-medium text-slate-400 mb-3">AI Platform</h4>
              <div className="flex flex-wrap gap-2">
                {aiOptions.map((ai) => (
                  <button
                    key={ai}
                    onClick={() => {
                      setSelectedAI(ai);
                      setShowMobileFilter(false);
                    }}
                    className={`px-3 py-1.5 text-sm rounded-lg transition-all ${
                      selectedAI === ai
                        ? 'bg-amber-500 text-slate-900 font-medium'
                        : 'bg-slate-800 text-slate-300'
                    }`}
                  >
                    {ai}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-sm font-medium text-slate-400 mb-3">Categories</h4>
              <div className="space-y-2">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setSelectedCategory(cat.id);
                      setShowMobileFilter(false);
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all ${
                      selectedCategory === cat.id
                        ? 'bg-amber-500/20 text-amber-400'
                        : 'text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <cat.icon className="w-4 h-4" />
                    <span>{cat.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="flex">
        {/* Sidebar - Desktop */}
        <aside className="hidden md:block w-64 shrink-0 border-r border-slate-800 bg-slate-900/50 min-h-[calc(100vh-65px)] sticky top-[65px]">
          <div className="p-4">
            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
              Categories
            </h3>
            <nav className="space-y-1">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all ${
                    selectedCategory === cat.id
                      ? 'bg-amber-500/20 text-amber-400 font-medium'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <cat.icon className="w-4 h-4 shrink-0" />
                  <span className="text-sm">{cat.name}</span>
                </button>
              ))}
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-6">
          {/* Category Header */}
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-2">
              {currentCategory && (
                <currentCategory.icon className="w-6 h-6 text-amber-400" />
              )}
              <h1 className="text-2xl font-bold">{currentCategory?.name}</h1>
            </div>
            <p className="text-slate-400 text-sm">
              {filteredPrompts.length} prompt{filteredPrompts.length !== 1 ? 's' : ''} found
              {selectedAI !== 'All' && ` for ${selectedAI}`}
            </p>
          </div>

          {/* Prompts Grid */}
          <div className="grid gap-4">
            {filteredPrompts.map((prompt) => (
              <article
                key={prompt.id}
                className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden hover:border-slate-700 transition-colors"
              >
                <div className="p-4 md:p-5">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <h3 className="font-semibold text-lg">{prompt.title}</h3>
                    <button
                      onClick={() => copyToClipboard(prompt.prompt, prompt.id)}
                      className={`shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                        copiedId === prompt.id
                          ? 'bg-emerald-500/20 text-emerald-400'
                          : 'bg-amber-500/20 text-amber-400 hover:bg-amber-500/30'
                      }`}
                    >
                      {copiedId === prompt.id ? (
                        <>
                          <Check className="w-4 h-4" />
                          Copied!
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>

                  <pre className="text-slate-400 text-sm whitespace-pre-wrap font-mono bg-slate-800/50 rounded-lg p-4 mb-4 max-h-48 overflow-y-auto">
                    {prompt.prompt}
                  </pre>

                  <div className="flex flex-wrap items-center gap-2">
                    {prompt.ai.map((ai) => (
                      <span
                        key={ai}
                        className="text-xs px-2 py-1 rounded bg-slate-800 text-slate-300"
                      >
                        {ai}
                      </span>
                    ))}
                    <div className="w-px h-4 bg-slate-700 mx-1" />
                    {prompt.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2 py-1 rounded bg-slate-800/50 text-slate-500"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}

            {filteredPrompts.length === 0 && (
              <div className="text-center py-16">
                <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-slate-600" />
                </div>
                <h3 className="text-lg font-medium mb-2">No prompts found</h3>
                <p className="text-slate-400">Try adjusting your filters or search query</p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
