---
id: 3
title: Physical AI Textbook Implementation Plan
stage: plan
date: 2025-12-04
surface: agent
model: claude-sonnet-4-5-20250929
feature: 1-physical-ai-textbook
branch: 1-physical-ai-textbook
user:
command: /sp.plan
labels: ["plan", "design", "architecture", "textbook", "physical-ai", "robotics"]
links:
  spec: specs/1-physical-ai-textbook/spec.md
  ticket: null
  adr: null
  pr: null
files:
- specs/1-physical-ai-textbook/plan.md
- specs/1-physical-ai-textbook/research.md
- specs/1-physical-ai-textbook/data-model.md
- specs/1-physical-ai-textbook/contracts/api.yaml
tests:

---

## Prompt

Create comprehensive plan covering:

Architecture sketch:
- Docusaurus v3.x frontend with MDX chapter content
- Better Auth integration with Supabase backend for user authentication
- User profile system storing hardware/software background from signup questionnaire
- Client-side personalization engine that adapts content based on user profile
- Translation service integration (Google Cloud Translation API or OpenAI GPT-4) for Urdu translation
- React components for personalization button and translation button at chapter start
- GitHub Pages deployment with CI/CD pipeline
- Component hierarchy: Auth Layer → Personalization Engine → Translation Service → Content Rendering

Section structure:
- Phase 1 (Weeks 1-2): Foundation & Infrastructure - Docusaurus setup, Better Auth integration, signup questionnaire (hardware: GPU/RAM/OS/edge-device, software: Python/ROS/Linux proficiency), user profile storage
- Phase 2 (Weeks 3-10): Core Content Development - Write 13 chapters covering 4 modules (ROS 2, Simulation, Isaac, VLA), test all code examples concurrently, create diagrams and exercises
- Phase 3 (Weeks 11-12): Personalization Engine - Implement content adaptation logic, dynamic rendering based on user background, hardware-specific instructions, difficulty level adjustment
- Phase 4 (Week 13): Translation Integration - Urdu translation API setup, caching strategy, toggle button component, RTL text support, technical term glossary
- Phase 5 (Week 14): Interactive Features - Code playgrounds, 3D URDF viewer, progress tracking, bookmarking
- Phase 6 (Weeks 15-16): QA & Deployment - Testing, validation against acceptance criteria, GitHub Pages deployment

Research approach:
- Research-concurrent methodology: write chapter → validate code in Ubuntu 22.04 → test in simulation → iterate
- Do not research all upfront; validate technical accuracy as content is written
- Test ROS 2 commands in Docker containers for reproducibility
- Verify Isaac Sim examples with RTX GPU requirements
- Document hardware workarounds and cloud alternatives during development
- Update content immediately when discovering version compatibility issues

Quality validation:
- Code validation: All ROS 2/Gazebo/Isaac examples tested in isolated environments
- Content accuracy: Technical review by ROS 2 practitioner before publication
- Build validation: npm run build completes without errors, zero broken links
- Accessibility: WCAG 2.1 AA compliance, keyboard navigation, screen reader compatible
- Performance: Lighthouse scores (Performance 90+, Accessibility 95+, SEO 100)
- Authentication testing: Signup → questionnaire → personalized content flow
- Personalization testing: Content adapts correctly for different user profiles (beginner/advanced, local GPU/cloud, Jetson/no-edge-device)
- Translation testing: Urdu translation preserves formatting, code blocks untranslated, caching works across sessions
- User journey testing: First-time user and returning user end-to-end flows

Decisions needing documentation:

1. Translation Service Provider
   Options: (a) Google Cloud Translation API - $20/1M chars, high accuracy, (b) OpenAI GPT-4 - $45/1M chars, context-aware but slower, (c) Azure Translator - enterprise-grade but complex
   Tradeoffs: Cost vs accuracy vs technical term handling

2. Better Auth Backend Storage
   Options: (a) Supabase - free tier, easy setup, vendor lock-in, (b) Self-hosted PostgreSQL - full control, DevOps overhead, (c) GitHub as storage - no dependencies but not scalable
   Tradeoffs: Convenience vs control vs cost

3. Personalization Data Storage
   Options: (a) localStorage only - no backend but lost on cache clear, (b) Database only - persistent but slower, (c) Hybrid - fast local + cloud backup
   Tradeoffs: Performance vs persistence vs complexity

4. Code Example Validation
   Options: (a) Manual testing - simple but error-prone, (b) Automated Docker - repeatable but setup overhead, (c) GitHub Codespaces - standardized but usage limits
   Tradeoffs: Effort vs reliability vs cost

5. Hardware Requirem
ent Strategy
   Options: (a) Strict RTX GPU requirement - consistent experience but excludes users, (b) Flexible cloud alternatives - inclusive but complex docs, (c) Tiered tracks - clear but duplication
   Tradeoffs: User experience vs accessibility vs maintenance

Testing strategy:
- Unit tests: Auth flows, personalization rules, translation caching, React components
- Integration tests: Auth + personalization, translation + caching, Docusaurus + custom components
- E2E tests: First-time user journey (signup → questionnaire → personalized chapter → translation), returning user journey (signin → progress dashboard → continue learning)
- Performance tests: Page load <3s on 3G, translation API response <2s, Lighthouse audit targets
- Acceptance validation: ✓ 13+ chapters, ✓ working code examples, ✓ voice-controlled humanoid capstone, ✓ hardware docs, ✓ zero build errors, ✓ responsive design, ✓ working auth/personalization/translation

Technical details:
- Development timeline: 16 weeks (Foundation 2w → Content 8w → Personalization 2w → Translation 1w → Features 1w → QA 2w)
- Claude Code Subagent organization: Separate agents for content-writer, code-validator, diagram-creator, auth-engineer, personalization-dev, translation-engineer
- Reusable agent skills: setup-docusaurus-project, write-ros2-chapter, validate-code-examples, create-personalization-engine, setup-translation-service
- Tech stack: Docusaurus 3.6.3, React 18, TypeScript 5, Better Auth, Supabase, Google Cloud Translation, GitHub Pages, GitHub Actions CI/CD
- Quality gates: Each phase requires deliverables complete, code tested, peer review, docs updated, descriptive git commits before proceeding
- Risk mitigation: Isaac Sim GPU requirement → cloud alternatives, translation rate limits → caching, outdated content → timestamps + quarterly reviews

## Response snapshot

Completed the `/sp.plan` phase by creating `plan.md`, `research.md`, `data-model.md`, and `contracts/api.yaml`. The agent's internal context has been updated with new technical and architectural information. The project is now ready for task generation.

## Outcome

- ✅ Impact: Comprehensive implementation plan is complete, including architectural decisions, data model, and API contracts. Research for key decisions is documented. Agent context is updated.
- 🧪 Tests: N/A
- 📁 Files: Created `specs/1-physical-ai-textbook/plan.md`, `specs/1-physical-ai-textbook/research.md`, `specs/1-physical-ai-textbook/data-model.md`, and `specs/1-physical-ai-textbook/contracts/api.yaml`.
- 🔁 Next prompts: /sp.tasks
- 🧠 Reflection: Successfully navigated script execution failures by manually creating necessary files and updating context. The planning phase effectively translated high-level requirements into a detailed implementation strategy, addressing key architectural choices.

## Evaluation notes (flywheel)

- Failure modes observed: PowerShell scripts for `setup-plan.ps1` and `update-agent-context.ps1` were not executable due to environment issues (pwsh not found).
- Graders run and results (PASS/FAIL): N/A
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): Investigate and resolve PowerShell execution issues in the environment for more seamless script-based workflows.
