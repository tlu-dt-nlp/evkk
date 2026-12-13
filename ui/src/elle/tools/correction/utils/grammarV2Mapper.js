import { errorTypes } from '../constants/tabValues';

// Maps a TartuNLP grammar API v2 response (https://api.tartunlp.ai/grammar/docs) to the token format the corrector
// editor uses ({ grammatika, grammatikaVead }, as returned by stanza-server's generate_grammar_output).

const ERROR_TYPE_MAP = {
  spelling: 'spellingError',
  case_error: 'caseError',
  capitalization: 'capitalizationError',
  verb_form: 'verbFormError',
  word_choice: 'wordChoiceError',
  word_order: 'wordOrderError',
  word_boundary: 'wordCountError',
  missing_word: 'missingWordError',
  extra_word: 'extraWordError',
  missing_punctuation: 'missingPunctuation',
  extra_punctuation: 'extraPunctuation',
  wrong_punctuation: 'wrongPunctuation'
};
const FALLBACK_ERROR_TYPE = 'multipleErrors';
// errorTypes.spellingError is labelled "word replacement", a single spelling error needs the "spelling" label
const SINGLE_ERROR_TYPE_OVERRIDES = { spellingError: 'spellingErrorTest' };

const SPACE = /\s/;
const HORIZONTAL_SPACE = /[^\S\n\r]/;
const LINE_BREAK = /[\n\r]/;
const CLOSING_PUNCTUATION = /^[,.;:!?…)\]»”]/;
const OPENING_PUNCTUATION = /[([«„“]$/;

const isSpace = char => char !== undefined && SPACE.test(char);
const isHorizontalSpace = char => char !== undefined && HORIZONTAL_SPACE.test(char);
const escapeRegExp = value => value.replaceAll(/[.*+?^${}()|[\]\\]/g, String.raw`\$&`);
const normalizeSpaces = value => value.replaceAll(/\s+/g, ' ').trim();

const sameParts = (a, b) => a.length === b.length && a.every(part => b.includes(part));

const toElleErrorType = apiErrorType => {
  const parts = [...new Set((apiErrorType ?? '').split('+').map(part => ERROR_TYPE_MAP[part.trim()]).filter(Boolean))];
  if (parts.length === 0) return FALLBACK_ERROR_TYPE;
  if (parts.length === 1) return SINGLE_ERROR_TYPE_OVERRIDES[parts[0]] ?? parts[0];

  // combined keys in errorTypes may list the parts in a different order than the API
  const combined = Object.keys(errorTypes).find(key => sameParts(key.split('+'), parts));
  return combined ?? SINGLE_ERROR_TYPE_OVERRIDES[parts[0]] ?? parts[0];
};

// Returns the text index for every index 0..sentence.length of the sentence, or null if the sentence is not found.
// The API does not return the whitespace between sentences, and may normalise whitespace inside a sentence (e.g. a
// line break), so any run of whitespace in the sentence matches any run of whitespace in the text.
const locateSentence = (text, sentence, from) => {
  const exact = text.indexOf(sentence, from);
  if (exact !== -1) return Array.from({ length: sentence.length + 1 }, (_, i) => exact + i);

  const words = sentence.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return null;
  const regex = new RegExp(words.map(escapeRegExp).join(String.raw`\s+`), 'g');
  regex.lastIndex = from;
  const match = regex.exec(text);
  if (!match) return null;

  const map = new Array(sentence.length + 1);
  let i = 0;
  let j = match.index;
  while (i < sentence.length && isSpace(sentence[i])) map[i++] = j;
  while (i < sentence.length) {
    if (isSpace(sentence[i])) {
      const runStart = j;
      while (j < text.length && isSpace(text[j])) j++;
      while (i < sentence.length && isSpace(sentence[i])) map[i++] = runStart;
    } else {
      map[i++] = j++;
    }
  }
  map[sentence.length] = j;
  return map;
};

// Joins the text before an insertion point with the inserted text, fixing the spaces around it. `nextChar` is the
// first character of the text after the mark, which stays in the editor unchanged.
const joinInsertion = (before, inserted, nextChar) => {
  if (CLOSING_PUNCTUATION.test(inserted)) {
    const needsTrailingSpace = isHorizontalSpace(before.at(-1)) && nextChar !== undefined && !isSpace(nextChar);
    return before.trimEnd() + inserted + (needsTrailingSpace ? ' ' : '');
  }
  const lead = before === '' || isSpace(before.at(-1)) ? '' : ' ';
  const needsTrailingSpace = nextChar !== undefined && !isSpace(nextChar) && !CLOSING_PUNCTUATION.test(nextChar)
    && !OPENING_PUNCTUATION.test(inserted);
  return before + lead + inserted + (needsTrailingSpace ? ' ' : '');
};

const joinDeletion = (before, nextChar) =>
  nextChar === undefined || isSpace(nextChar) || CLOSING_PUNCTUATION.test(nextChar) ? before.trimEnd() : before;

// Start of the word before `position` (skipping the spaces between them), or null if there is none on the same line.
const previousWordStart = (text, position) => {
  let j = position;
  while (j > 0 && isHorizontalSpace(text[j - 1])) j--;
  let k = j;
  while (k > 0 && !isSpace(text[k - 1])) k--;
  return k === j ? null : k;
};

// End of the word after `position` (skipping the spaces between them), or null if there is none on the same line.
const nextWordEnd = (text, position) => {
  let j = position;
  while (j < text.length && isHorizontalSpace(text[j])) j++;
  let k = j;
  while (k < text.length && !isSpace(text[k])) k++;
  return k === j ? null : k;
};

// A mark needs some original text to highlight and some replacement text, but an insertion has no original text and
// a deletion has no replacement. Those are widened to the neighbouring word (or merged into the previous mark when
// that word is already marked): "ütles et" + "," → "ütles" → "ütles,".
const buildMark = (text, change, previousMark) => {
  const { start, end, corrected } = change;
  const inserted = corrected.trim();
  const nextChar = text[end];

  // overlaps the previous mark, the two corrections cannot both be applied
  if (previousMark && start < previousMark.end) return null;

  if (start < end && corrected !== '') {
    return { start, end, corrected };
  }

  // an inserted space (a missing space between two words or after punctuation) is added after the word before it:
  // "tuli,kuid" → "tuli," → "tuli, "; it is not needed where the text already has a space
  const isSpaceInsertion = start === end && inserted === '' && corrected !== '';
  if (start === end && inserted === '' && !isSpaceInsertion) return null;
  if (isSpaceInsertion && (start === 0 || isSpace(text[start - 1]) || nextChar === undefined || isSpace(nextChar))) {
    return null;
  }

  const join = before => {
    if (isSpaceInsertion) return before + ' ';
    return inserted === '' ? joinDeletion(before, nextChar) : joinInsertion(before, inserted, nextChar);
  };

  const wordStart = previousWordStart(text, start);
  if (previousMark && previousMark.end > (wordStart ?? start)) {
    return {
      start: previousMark.start,
      end,
      corrected: join(previousMark.corrected + text.slice(previousMark.end, start)),
      merged: true
    };
  }

  if (wordStart !== null) {
    return { start: wordStart, end, corrected: join(text.slice(wordStart, start)) };
  }

  const wordEnd = nextWordEnd(text, end);
  if (wordEnd === null) return null;
  const after = text.slice(end, wordEnd);
  if (inserted === '') return { start, end: wordEnd, corrected: after.trimStart() };
  const separator = isSpace(after[0]) || CLOSING_PUNCTUATION.test(after) || OPENING_PUNCTUATION.test(inserted) ? '' : ' ';
  return { start, end: wordEnd, corrected: inserted + separator + after };
};

// UTF-16 index in the string for every code point index 0..(number of code points)
const toCodeUnitIndexes = value => {
  const indexes = [0];
  for (const char of value) indexes.push(indexes.at(-1) + char.length);
  return indexes;
};

const collectMarks = (text, corrections) => {
  const marks = [];
  let searchFrom = 0;
  // the API got the editor's line breaks inside a paragraph (\r) as spaces, so the sentences are searched for in the
  // same text (the offsets stay the same); otherwise such a sentence could match a later identical sentence instead
  const apiText = text.replaceAll('\r', ' ');

  for (const sentence of corrections) {
    const original = sentence.original ?? '';
    const map = locateSentence(apiText, original, searchFrom);
    if (!map) continue;
    searchFrom = map[original.length];

    const changes = [...(sentence.changes ?? [])]
      .sort((a, b) => a.char_start_original - b.char_start_original || a.char_end_original - b.char_end_original);

    // the API's character offsets count code points, JS strings UTF-16 code units: they differ after an emoji or
    // another character outside the BMP, which takes two code units
    const codeUnitIndexes = toCodeUnitIndexes(original);

    for (const change of changes) {
      const sentenceStart = codeUnitIndexes[change.char_start_original];
      const sentenceEnd = codeUnitIndexes[change.char_end_original];
      if (!(sentenceStart >= 0 && sentenceStart <= sentenceEnd && sentenceEnd <= original.length)) continue;

      const start = map[sentenceStart];
      const end = sentenceStart === sentenceEnd ? start : map[sentenceEnd];
      // skip changes whose offsets do not point at the text the API says it changed
      if (normalizeSpaces(text.slice(start, end)) !== normalizeSpaces(change.original_text ?? '')) continue;

      const previousMark = marks.at(-1);
      const mark = buildMark(text, { start, end, corrected: change.corrected_text ?? '' }, previousMark);
      if (!mark) continue;

      const markText = text.slice(mark.start, mark.end);
      if (markText === mark.corrected || LINE_BREAK.test(markText) || LINE_BREAK.test(mark.corrected)) continue;

      const explanation = {
        short: change.explanation?.short ?? '',
        long: change.explanation?.long ?? ''
      };

      if (mark.merged) {
        previousMark.end = mark.end;
        previousMark.corrected = mark.corrected;
        previousMark.explanations.push(explanation);
        // the merged mark is classified by all of its changes, e.g. a spelling fix and a missing comma
        previousMark.apiErrorTypes.push(change.error_type);
        previousMark.type = toElleErrorType(previousMark.apiErrorTypes.join('+'));
      } else {
        marks.push({
          ...mark,
          type: toElleErrorType(change.error_type),
          apiErrorTypes: [change.error_type],
          explanations: [explanation]
        });
      }
    }
  }

  return marks;
};

const splitTextWithBreaks = (text, errorIdPrefix) => {
  const tokens = [];
  let chunk = '';
  for (const char of text) {
    if (char === '\n' || char === '\r') {
      if (chunk) {
        tokens.push({ corrected: false, text: chunk, error_id: `${errorIdPrefix}_unmarked` });
        chunk = '';
      }
      tokens.push({ type: char === '\n' ? 'paragraphBreak' : 'lineBreak' });
    } else {
      chunk += char;
    }
  }
  if (chunk) tokens.push({ corrected: false, text: chunk, error_id: `${errorIdPrefix}_unmarked` });
  return tokens;
};

const joinExplanations = (explanations, key, separator) =>
  explanations.map(explanation => explanation[key]).filter(Boolean).join(separator) || null;

export const mapGrammarV2Response = (text, response) => {
  const marks = collectMarks(text, response?.corrections ?? []);

  const grammatika = [];
  const grammatikaVead = {};
  let position = 0;

  marks.forEach((mark, index) => {
    if (position < mark.start) grammatika.push(...splitTextWithBreaks(text.slice(position, mark.start), index));

    const token = {
      corrected: true,
      text: text.slice(mark.start, mark.end),
      corrected_text: mark.corrected,
      correction_type: mark.type,
      error_id: `${mark.start}_marked`,
      short_explanation: joinExplanations(mark.explanations, 'short', ' '),
      long_explanation: joinExplanations(mark.explanations, 'long', '\n\n')
    };
    grammatika.push(token);
    (grammatikaVead[mark.type] ??= []).push(token);
    position = mark.end;
  });

  if (position < text.length) grammatika.push(...splitTextWithBreaks(text.slice(position), marks.length));

  return { grammatika, grammatikaVead };
};
