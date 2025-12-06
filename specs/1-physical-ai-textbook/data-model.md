# Data Model: Physical AI & Humanoid Robotics Textbook

**Feature Branch**: `1-physical-ai-textbook` | **Date**: 2025-12-04 | **Spec**: specs/1-physical-ai-textbook/spec.md
**Plan**: specs/1-physical-ai-textbook/plan.md

## Summary

This data model describes the key entities involved in the Physical AI & Humanoid Robotics textbook project, focusing on user profiles, textbook content organization, and integrations for personalization and authentication.

## Entities

### 1. User Profile

*   **Description**: Represents a user interacting with the textbook. User profiles store their background for personalization.
*   **Attributes (from signup questionnaire)**:
    *   `id`: Unique identifier (UUID).
    *   `email`: User's email address (for authentication).
    *   `name`: User's display name.
    *   `python_proficiency`: Skill level (e.g., 'beginner', 'intermediate', 'advanced').
    *   `ros_proficiency`: Skill level (e.g., 'none', 'basic', 'intermediate', 'advanced').
    *   `linux_proficiency`: Skill level (e.g., 'none', 'basic', 'intermediate', 'advanced').
    *   `gpu_type`: Type of GPU (e.g., 'RTX 4070 Ti+', 'cloud-g5.2xlarge', 'none').
    *   `ram_gb`: Amount of RAM (e.g., '16GB', '32GB+').
    *   `os`: Operating System (e.g., 'Ubuntu 22.04 LTS').
    *   `edge_device`: Has access to Jetson Orin or similar (boolean).
    *   `last_active`: Timestamp of last activity.
    *   `progress`: JSONB or array storing chapter completion/progress (e.g., `[{chapter_id: 'ch1', completed: true, last_read_page: 5}]`).
    *   `bookmarks`: Array of bookmarked content references (e.g., `[{chapter_id: 'ch2', section_id: 'sec3'}]`).
    *   `notes`: JSONB or array storing user notes (e.g., `[{chapter_id: 'ch1', text: 'My note', timestamp: '...'}]`).
*   **Relationships**: Relates to `PersonalizationSettings`.
*   **Identity & Uniqueness**: `id` and `email` are unique.
*   **Lifecycle**: Created on signup, updated through profile settings and learning activities.

### 2. TextbookContent

*   **Description**: Represents the structured content of the textbook, organized into modules and chapters.
*   **Attributes**:
    *   `id`: Unique content identifier (e.g., chapter ID, section ID).
    *   `title`: Title of the chapter/section.
    *   `module`: The module it belongs to (e.g., 'ROS 2 Fundamentals').
    *   `order`: Display order within its module/chapter.
    *   `type`: Type of content (e.g., 'chapter', 'section', 'exercise', 'summary').
    *   `content_mdx`: The actual MDX content of the chapter/section.
    *   `code_examples`: Array of references to associated code examples (e.g., `[{example_id: 'ros2_talker', path: 'code_examples/ros2/talker.py'}]`).
    *   `diagrams`: Array of image paths for diagrams/screenshots.
    *   `keywords`: Array of keywords for search and personalization.
    *   `difficulty_level`: Assessed difficulty (e.g., 'foundational', 'intermediate', 'advanced').
    *   `hardware_context`: Tags indicating relevant hardware (e.g., 'CPU', 'RTX GPU', 'Jetson').
    *   `version`: Content version for updates.
    *   `last_updated`: Timestamp of last content modification.
*   **Relationships**: Contains `CodeExample` and `Diagram` references.
*   **Lifecycle**: Managed by content creation and update workflow.

### 3. PersonalizationSettings

*   **Description**: Client-side settings derived from `User` profile to dynamically adapt content.
*   **Attributes**:
    *   `user_id`: Foreign key to `User`.
    *   `active_track`: Currently selected hardware/skill track (e.g., 'RTX-GPU-Advanced').
    *   `display_hardware_warnings`: Boolean, show warnings for incompatible hardware examples.
    *   `show_cloud_alternatives`: Boolean, display cloud setup instructions.
    *   `difficulty_preference`: User's preferred content difficulty.
    *   `language_preference`: User's preferred language for translation (e.g., 'Urdu', 'English').
*   **Relationships**: One-to-one with `User`.
*   **Lifecycle**: Created/updated based on user profile and in-app interactions.

### 4. CodeExample

*   **Description**: Represents a runnable code snippet or project demonstrated in the textbook.
*   **Attributes**:
    *   `id`: Unique identifier.
    *   `path`: Relative path to the code file (e.g., `code_examples/ros2/talker.py`).
    *   `language`: Programming language (e.g., 'Python', 'XML', 'Bash').
    *   `ros_version`: Compatible ROS 2 version (e.g., 'Humble', 'Iron').
    *   `os_environment`: Required OS (e.g., 'Ubuntu 22.04 LTS').
    *   `simulation_env`: Required simulation environment (e.g., 'Gazebo', 'Isaac Sim', 'Unity').
    *   `hardware_req`: Minimum hardware requirements (e.g., 'RTX GPU', 'CPU').
    *   `validation_status`: Status of automated testing (e.g., 'passed', 'failed').
    *   `last_validated`: Timestamp of last successful validation.
*   **Relationships**: Referenced by `TextbookContent`.
*   **Validation Rules**: Must be tested in isolated Docker containers.

### 5. TranslationCacheEntry

*   **Description**: Stores translated content segments to optimize API calls and performance.
*   **Attributes**:
    *   `content_hash`: Hash of the original English content segment (for lookup).
    *   `source_language`: Language of original content (e.g., 'en').
    *   `target_language`: Language of translated content (e.g., 'ur').
    *   `translated_text`: The actual translated text.
    *   `timestamp`: When the translation was cached.
    *   `expires_at`: Expiration time for cache invalidation.
*   **Relationships**: Implicitly related to `TextbookContent`.
*   **Lifecycle**: Created on first translation request, invalidated by expiration or content changes.

### 6. ExternalAPICallLog

*   **Description**: Logs calls to external APIs (Translation, LLM, Auth) for monitoring, cost tracking, and troubleshooting.
*   **Attributes**:
    *   `id`: Unique identifier.
    *   `api_name`: Name of the API (e.g., 'Google Translate', 'OpenAI GPT-4', 'Supabase Auth').
    *   `endpoint`: Specific API endpoint called.
    *   `request_payload_summary`: Summary of request (sensitive data redacted).
    *   `response_status`: HTTP status code.
    *   `response_payload_summary`: Summary of response (sensitive data redacted).
    *   `latency_ms`: Response time in milliseconds.
    *   `cost_units`: Cost incurred for the call (e.g., characters translated, tokens used).
    *   `timestamp`: Time of the API call.
*   **Validation Rules**: No sensitive data logged directly.
