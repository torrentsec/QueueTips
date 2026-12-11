import type { LayoutChoice, TemplateDef, TemplateId } from '../types';
import './fonts.css';
import './base.css';
import { modern } from './modern';
import { classic } from './classic';
import { compact } from './compact';
import { tech } from './tech';
import { consultant } from './consultant';
import { graduate } from './graduate';
import { sidebar } from './sidebar';
import { editorial } from './editorial';

export const TEMPLATES: TemplateDef[] = [modern, classic, compact, tech, consultant, graduate, sidebar, editorial];
export const DEFAULT_LAYOUT: LayoutChoice = { templateId: 'modern', accent: 'navy', fontPair: 0 };
export const getTemplate = (id: TemplateId | undefined): TemplateDef => TEMPLATES.find((t) => t.id === id) ?? modern;
