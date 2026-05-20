# Database Structure

## Purpose
Define the core database architecture for the BetOnU platform.

## Main Goal
Store and organize all recruiting-related player data in a scalable structure.

---

# Core Tables

---

# users

## Purpose
Authentication and account management.

## Fields
- id
- email
- password
- role
- created_at

---

# player_profiles

## Purpose
Store all player information.

## Fields
- id
- user_id
- first_name
- last_name
- country
- city
- primary_position
- secondary_position
- graduation_year
- height
- weight
- preferred_foot
- current_club
- target_division
- target_regions
- highlight_video_link
- transfermarkt_link
- preferred_major
- recruiting_status
- created_at

---

# coach_targets

## Purpose
Store all coach and school targets.

## Fields
- id
- user_id
- school_name
- division
- conference
- state
- coach_name
- coach_email
- coach_role
- outreach_status
- fit_score
- notes
- created_at

---

# outreach_logs

## Purpose
Track outreach activity and communication history.

## Fields
- id
- user_id
- coach_target_id
- message_type
- message_version
- date_sent
- response_received
- response_summary
- follow_up_date
- created_at

---

# feedback_requests

## Purpose
Manage feedback submissions and reviews.

## Fields
- id
- user_id
- feedback_type
- upload_link
- status
- admin_feedback
- submitted_at
- completed_at

---

# phase_progress

## Purpose
Track recruiting progress through phases.

## Fields
- id
- user_id
- current_phase
- completed_tasks
- total_tasks
- progress_percentage
- updated_at

---

# tasks

## Purpose
Store action items and next steps.

## Fields
- id
- user_id
- task_title
- task_description
- task_status
- due_date
- created_at

---

# Relationships

## One-to-One
- users → player_profiles

---

## One-to-Many
- users → coach_targets
- users → outreach_logs
- users → feedback_requests
- users → tasks

---

# Future Database Expansions

## Potential Tables
- schools
- universities
- scholarship_offers
- coach_activity
- analytics
- notifications
- subscriptions

---

# Goal of the Database Structure
Create a scalable foundation for the recruiting platform.