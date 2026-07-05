/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface TranslationPair {
  before: string;
  after: string;
  reason: string;
}

export interface DeliverableItem {
  id: string;
  title: string;
  description: string;
}

export interface DiagnosticInput {
  hospitalName: string;
  specialty: string;
  contactName: string;
  email: string;
  phone: string;
  snsUrl: string;
  currentIssues: string;
}
