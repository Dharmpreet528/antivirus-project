'use server';
/**
 * @fileOverview A Genkit flow for generating concise incident summaries.
 *
 * - generateIncidentSummary - A function that handles the incident summary generation process.
 * - IncidentSummaryInput - The input type for the generateIncidentSummary function.
 * - IncidentSummaryOutput - The return type for the generateIncidentSummary function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const IncidentSummaryInputSchema = z.object({
  incident_id: z.string().describe('Unique identifier for the incident.'),
  device_id: z.string().describe('Identifier of the device affected by the incident.'),
  threat_type: z.string().describe('The type of threat detected (e.g., Malware, Suspicious Activity).'),
  severity: z.string().describe('The severity level of the incident (e.g., Low Risk, Critical Malware).'),
  detection_time: z.string().describe('Timestamp when the threat was detected.'),
  response_action: z.string().describe('The action taken in response to the incident (e.g., Quarantined file, Isolated device).'),
  analyst_notes: z.string().optional().describe('Any additional notes provided by the security analyst.'),
  telemetry_logs: z.string().describe('A summary or snippet of relevant telemetry logs associated with the incident.'),
  anomaly_details: z.string().describe('Detailed description of the detected abnormal patterns and anomalies.'),
});
export type IncidentSummaryInput = z.infer<typeof IncidentSummaryInputSchema>;

const IncidentSummaryOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the incident, detailing the threat, anomalies, and response actions.'),
});
export type IncidentSummaryOutput = z.infer<typeof IncidentSummaryOutputSchema>;

export async function generateIncidentSummary(input: IncidentSummaryInput): Promise<IncidentSummaryOutput> {
  return incidentSummaryFlow(input);
}

const incidentSummaryPrompt = ai.definePrompt({
  name: 'incidentSummaryPrompt',
  input: { schema: IncidentSummaryInputSchema },
  output: { schema: IncidentSummaryOutputSchema },
  prompt: `You are an AI assistant tasked with generating concise incident summaries for cybersecurity reports.
Given the incident details, generate a summary that highlights the threat, detected anomalies, and response actions taken.
The summary should be professional, factual, and no longer than 3-4 sentences.

Incident Details:
Incident ID: {{{incident_id}}}
Device ID: {{{device_id}}}
Threat Type: {{{threat_type}}}
Severity: {{{severity}}}
Detection Time: {{{detection_time}}}
Response Action: {{{response_action}}}
Analyst Notes: {{{analyst_notes}}}
Relevant Telemetry Logs:
{{{telemetry_logs}}}
Anomaly Details:
{{{anomaly_details}}}

Generated Summary:`,
});

const incidentSummaryFlow = ai.defineFlow(
  {
    name: 'incidentSummaryFlow',
    inputSchema: IncidentSummaryInputSchema,
    outputSchema: IncidentSummaryOutputSchema,
  },
  async (input) => {
    const { output } = await incidentSummaryPrompt(input);
    return output!;
  }
);
