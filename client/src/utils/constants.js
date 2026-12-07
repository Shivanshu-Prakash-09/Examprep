export const BRANCHES = ['CSE', 'IT', 'ECE', 'EEE'];
export const YEARS = [1, 2, 3, 4];
export const UNIT_KEYS = ['I', 'II', 'III', 'IV', 'V'];

// Year 1 = sem 1-2, Year 2 = sem 3-4, Year 3 = sem 5-6, Year 4 = sem 7.
export const semestersOfYear = (year) => [year * 2 - 1, year * 2].filter((s) => s <= 7);

// Address of the ExamPrep AI service (the separate Python app).
// Set VITE_BOT_URL in client/.env or in Render's environment to your AI service URL.
export const BOT_URL = import.meta.env.VITE_BOT_URL || 'https://examprep-ai.onrender.com';

// Link that opens the AI with a paper preloaded.
// The AI only needs the paper id and the subject id; it fetches the PDF and syllabus itself.
export const botLinkForPaper = (paperOrUrl, subject) => {
  const isObj = paperOrUrl && typeof paperOrUrl === 'object';
  const paperId = isObj ? (paperOrUrl.id ?? paperOrUrl._id ?? '') : '';
  const subjectId = subject?.id ?? (isObj ? paperOrUrl.subject_id : '') ?? '';

  const params = new URLSearchParams({
    paperId: String(paperId),
    subjectId: String(subjectId),
  });
  return `${BOT_URL.replace(/\/$/, '')}/?${params.toString()}`;
};
