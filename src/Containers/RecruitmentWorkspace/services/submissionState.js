import { submissionState } from "./recruitmentData";
export const getSubmissionState = submissionState;

export const countSubmissionState = (submissions = [], state) =>
  submissions.filter((submission) => getSubmissionState(submission) === state).length;
