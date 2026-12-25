# Manual browser verification checklist

These are **manual checks**. None of the items below is claimed as passed. Use a dedicated test
account and a test Supabase project where possible. Do not delete or overwrite another user's
data. Keep paid AI/voice providers disabled unless provider use and billing have been separately
approved. Browser-only fallbacks can be checked with all paid providers disabled.

Record the browser/OS, date, result, and any visible error for each check. Stop if a check would
require changing production authentication, database policy, provider billing, or real user data.

## Desktop and mobile layout

- [ ] Open the dashboard at a desktop width. Check sidebar, cards, unfinished sessions, Recent
      Interviews, theme toggle, and report links for clipping or overlap.
- [ ] Open the dashboard at a narrow mobile width and a tablet width. Check the navigation,
      dashboard cards, history rows, and action buttons remain readable and operable.
- [ ] Open an interview room at desktop and mobile widths. Check question text, transcript
      editor, voice controls, save state, skip, and finish actions.
- [ ] Open a report at desktop and mobile widths. Check the score card, strengths, improvements,
      every question/answer, and rubric ratings when present. Confirm the Interview Summary
      section is absent and spacing remains comfortable.
- [ ] Switch light and dark themes on dashboard, interview room, and report. Confirm text,
      controls, focus rings, and status messages remain legible.

## Login, logout, and protected pages

- [ ] In a test account, open the login page, sign in, and confirm the dashboard opens.
- [ ] Log out and confirm protected dashboard, room, and report URLs return to login.
- [ ] While logged out, open a report URL and sign in. Confirm the safe `next` path returns to
      the same report URL.
- [ ] Expire or clear only the test account's session, then retry an authenticated action.
      Confirm the app asks for login and does not display another user's saved information.
- [ ] If using two test accounts, confirm each account sees only its own dashboard and report
      history. Do not use existing real user data for this check.

## Setup, questions, and navigation

- [ ] Start an interview using mock questions. Check selected topics, difficulty, question count,
      ordering, and displayed question source.
- [ ] Move forward and back between questions. Confirm the correct saved answer appears for each
      question and remains editable.
- [ ] Use Skip Question and confirm it advances without adding an answer.
- [ ] Finish with at least one blank answer. Confirm the app asks before finishing and the report
      labels skipped questions and assigns zero.
- [ ] With AI questions disabled/unconfigured, confirm the mock question path is identified as
      mock. Do not enable a paid question provider for this checklist.

## Microphone, playback, and transcription

- [ ] Deny microphone access in the browser. Confirm the room shows a useful explanation and
      still allows typing or available browser transcription.
- [ ] Test with no microphone available, if a safe test device/environment is available. Confirm
      the app shows an unavailable-device message and remains usable by typing.
- [ ] With voice providers disabled, replay a question and confirm browser speech synthesis is
      identified as the fallback. Also check muting and unmuting.
- [ ] Try browser SpeechRecognition where the browser supports it. Confirm interim/final text is
      editable and can be submitted. If unsupported, confirm the UI offers typing or recording.
- [ ] With server transcription disabled, record an answer if supported. Confirm the error keeps
      a retry option while the page remains open, and that typing remains available.
- [ ] Do not enable OpenAI Realtime or `gpt-transcribe` for a manual test unless the provider,
      key configuration, and potential charges have been separately approved.

## Saving, retries, and recovery

- [ ] Enter an answer and wait for its saved state. Navigate away and back, then confirm the
      saved answer and current question are recovered.
- [ ] Using browser network controls and only test data, interrupt an answer save. Confirm the
      UI indicates an unsaved state, retains the draft, and can retry after reconnection.
- [ ] Refresh after a successfully saved answer. Confirm the interview resumes at the correct
      question with its previous answers.
- [ ] Open a report-pending interview from the dashboard. Confirm it offers report completion
      instead of reopening the active question flow.
- [ ] After a failed transcription, check whether the completed recording is available for retry
      after refresh when IndexedDB is supported. If storage is unavailable, keep the page open;
      the in-memory recording can be lost on refresh. Confirm saved text answers recover independently.

## Local mock report preview (development only)

- [ ] Run the development server, finish a test interview with a mix of answered and skipped
      questions, and select **Generate Report** from the report-pending view.
- [ ] Confirm the preview displays **Local mock preview · Not saved** and explains that it may
      disappear after refresh. Confirm it identifies the scores as heuristic mock scoring, not AI
      assessment or verified technical correctness.
- [ ] Check that the preview shows the actual questions and answers, individual scores and feedback,
      the overall score, and zero scores for skipped questions.
- [ ] Refresh and confirm the preview is no longer displayed. Reopen it if needed and confirm no
      saved report or Recent Interviews entry was created by previewing.
- [ ] Confirm a production build does not offer the preview. Saved production reports require the
      configured server-side database writer and corresponding migration.

## Report and dashboard history

- [ ] Complete a test interview using the explicit mock evaluation option. Confirm the report
      labels it as mock, explains its text-check score calculation, and says it cannot verify
      technical correctness.
- [ ] If an approved AI provider is available, test an AI report only after separately approving
      credentials and usage. Confirm all four ratings appear for answered questions and the
      overall score explanation matches the saved rubric data.
- [ ] Open an older report without rubric data. Confirm no dimensions are fabricated and the UI
      explains their unavailability.
- [ ] Use “Try Again” after a report-generation failure. Confirm saved answers remain present.
- [ ] From Recent Interviews, open a report and use its dashboard return link. Confirm the
      correct report and history row are selected.
- [ ] With a test account that has no completed reports, confirm the dashboard empty state and
      start-interview link appear.

## Keyboard and visible states

- [ ] Complete setup, question navigation, answer editing, skip, report actions, and dashboard
      navigation using only the keyboard. Confirm focus is visible and moves to the next question
      heading when navigation changes questions.
- [ ] Check loading indicators, microphone/transcription errors, save failures, report errors,
      empty states, and successful saved/report states. Confirm messages are visible and not
      conveyed by color alone.
- [ ] If available, use a screen reader to check form labels, microphone states, save status,
      progress, and report headings. This is a manual check; there is no automated accessibility
      scanner configured in the project.
