/**
 * The list of CV templates and a lookup by id.
 *
 * Importing this file also loads the shared fonts and base CSS that every template uses.
 */
import type { TemplateDef, TemplateId } from '../types';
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

/** Every template, in the order the layout gallery shows them (before recommended ones are moved first). */
export const TEMPLATES: TemplateDef[] = [modern, classic, compact, tech, consultant, graduate, sidebar, editorial];
/** A template by id; unknown or missing ids give the first (Modern). */
export const getTemplate = (id: TemplateId | undefined): TemplateDef => TEMPLATES.find((t) => t.id === id) ?? modern;
