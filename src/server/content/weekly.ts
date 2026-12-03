export const WEEKLY = {
  title: 'The Keeper of Lost Minutes',
  intro:
    'Seven cases, seven small brass tokens, each stamped with a numeral and a letter. Someone has been at every scene. Lay the tokens out and ask who, and why. Every released token is filed here whether or not you have worked its case.',
  question: 'Who has been leaving the tokens, and what are they doing?',
  options: [
    { id: 'vane', text: 'Cassius Vane, marking places he means to rob' },
    {
      id: 'harriet',
      text: 'Harriet, keeping a record of minutes nobody wrote down',
    },
    {
      id: 'halcyon',
      text: 'HALCYON, testing whether anyone is paying attention',
    },
    { id: 'june', text: 'June Ames, drumming up business for the post office' },
  ],
  answer: 'harriet',
  epilogue: [
    'Read by their numerals, the letters spell H·A·R·R·I·E·T.',
    'Harriet Quill was the night timekeeper of the old central exchange. When it closed, she kept her ledger open: a line for every minute that went missing and that somebody, somewhere, might otherwise forget.',
    'She never solved them. She only made sure someone would look. The last page of the ledger is blank except for a numeral, VIII, and room for your name.',
  ],
} as const;
