'use server';
/**
 * @fileOverview This file provides a Genkit flow for generating natural language explanations
 * for detected anomalies and threats within the SentinelAI platform. It helps security analysts
 * understand the context, potential impact, and suggested next steps for security incidents.
 *
 * - genaiThreatExplanation - A function that generates a detailed explanation for a given threat.
 * - GenaiThreatExplanationInput - The input type for the genaiThreatExplanation function.
 * - GenaiThreatExplanationOutput - The return type for the genaiThreatExplanation function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenaiThreatExplanationInputSchema = z.object({
  anomalyDetails: z.string().describe('A general description of the detected anomaly.'),
  threatType: z.string().describe('The classification of the threat (e.g., Suspicious Activity, Critical Malware).'),
  severity: z.string().describe('The severity level of the threat (e.g., Low Risk, Suspicious Activity, Critical Malware).'),
  riskScore: z.number().describe('A numeric risk score associated with the anomaly (0-100).'),
  device_id: z.string().describe('The unique identifier of the device where the anomaly was detected.'),
  timestamp: z.string().describe('The timestamp when the anomaly event occurred.'),
  process_name: z.string().optional().describe('The name of the process involved in the anomaly, if applicable.'),
  file_activity: z.string().optional().describe('Details about file-related activities during the anomaly.'),
  network_activity: z.string().optional().describe('Details about network-related activities during the anomaly.'),
  cpu_usage: z.string().optional().describe('Details about CPU usage during the anomaly.'),
  currentThreatStatus: z.string().describe('The current status of the threat on the device (e.g., Safe, Suspicious, Malware).'),
});

export type GenaiThreatExplanationInput = z.infer<typeof GenaiThreatExplanationInputSchema>;

const GenaiThreatExplanationOutputSchema = z.object({
  explanation: z.string().describe('A detailed natural language explanation of the anomaly/threat.'),
  potentialImpact: z.string().describe('An explanation of the potential consequences if the threat is not addressed.'),
  suggestedNextSteps: z.array(z.string()).describe('A list of actionable steps recommended to mitigate or investigate the threat.'),
});

export type GenaiThreatExplanationOutput = z.infer<typeof GenaiThreatExplanationOutputSchema>;

export async function genaiThreatExplanation(input: GenaiThreatExplanationInput): Promise<GenaiThreatExplanationOutput> {
  return genaiThreatExplanationFlow(input);
}

const genaiThreatExplanationPrompt = ai.definePrompt({
  name: 'genaiThreatExplanationPrompt',
  input: { schema: GenaiThreatExplanationInputSchema },
  output: { schema: GenaiThreatExplanationOutputSchema },
  prompt: `You are an AI-powered cybersecurity analyst for SentinelAI. Your task is to provide detailed, natural language explanations for detected anomalies and threats based on the provided telemetry data.

Explain the detected threat, its potential impact, and suggest actionable next steps for a security analyst. Be concise but comprehensive. Focus on clarity and practical advice.

Here are the details of the anomaly/threat:
Device ID: {{{device_id}}}
Timestamp: {{{timestamp}}}
Anomaly Details: {{{anomalyDetails}}}
Threat Type: {{{threatType}}}
Severity: {{{severity}}}
Risk Score: {{{riskScore}}}/100
Current Threat Status: {{{currentThreatStatus}}}

{{#if process_name}}
Involved Process: {{{process_name}}}
{{/if}}
{{#if file_activity}}
File Activity: {{{file_activity}}}
{{/if}}
{{#if network_activity}}
Network Activity: {{{network_activity}}}
{{/if}}
{{#if cpu_usage}}
CPU Usage: {{{cpu_usage}}}
{{/if}}

Based on this information, provide the explanation, potential impact, and suggested next steps in JSON format.`,
});

const genaiThreatExplanationFlow = ai.defineFlow(
  {
    name: 'genaiThreatExplanationFlow',
    inputSchema: GenaiThreatExplanationInputSchema,
    outputSchema: GenaiThreatExplanationOutputSchema,
  },
  async (input) => {
    const { output } = await genaiThreatExplanationPrompt(input);
    return output!;
  },
);
