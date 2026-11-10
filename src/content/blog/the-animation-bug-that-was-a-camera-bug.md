---
{
  "id": "the-animation-bug-that-was-a-camera-bug",
  "slug": "the-animation-bug-that-was-a-camera-bug",
  "order": 10,
  "milestone_date": "2026-09-25",
  "display_date": "September 25, 2026",
  "title": "The animation bug that was a camera bug",
  "excerpt": "Jimothy looked jittery. Measuring the scrolling view changed where we looked for the fix.",
  "category": "Game feel",
  "retrospective_label": "Retrospective production note",
  "retrospective": true,
  "author": "James Schmittler",
  "author_role": "Founder, Creative Director and Lead Designer",
  "reading_minutes": 1,
  "seo_description": "Jimothy looked jittery. Measuring the scrolling view changed where we looked for the fix.",
  "publication_status": "published",
  "published_at": "2026-11-09T22:06:37-06:00"
}
---

Jimothy's run still looked jittery. The obvious suspect was the drawings.

Before replacing more art, we measured what happened in the actual stage. On the test machine, the screen refreshed at 120 Hz while physics ran at 60 Hz. The smoothing camera was updating on the rendering clock. As it followed the hero, his position on the screen rocked back and forth.

A held drawing could vibrate even when the animation itself hadn't changed.

Moving the camera update into the physics step stabilized the hero's screen position in that measurement. It did not magically fix every pose gap. The report kept the remaining art problem separate, and it also noted the trade-off: the world was still stepping at 60 Hz. Higher-refresh smoothing was a later project-wide task.

That distinction saved us from treating every visual symptom as an illustration problem. Sometimes the raccoon is holding still perfectly well. It's the view around him that can't make up its mind.
