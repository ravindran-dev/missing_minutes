export type WeeklyArc = {
  /** 1-based week: arc 1 covers cases 1-7, arc 2 covers cases 8-14. */
  arc: number;
  title: string;
  intro: string;
  question: string;
  options: readonly { id: string; text: string }[];
  answer: string;
  epilogue: readonly string[];
};

export const WEEKLY_SIZE = 7;
export const arcOfCase = (caseNumber: number) =>
  Math.ceil(caseNumber / WEEKLY_SIZE);

export const ARCS: readonly WeeklyArc[] = [
  {
    arc: 1,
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
      {
        id: 'june',
        text: 'June Ames, drumming up business for the post office',
      },
    ],
    answer: 'harriet',
    epilogue: [
      'Read by their numerals, the letters spell H·A·R·R·I·E·T.',
      'Harriet Quill was the night timekeeper of the old central exchange. When it closed, she kept her ledger open: a line for every minute that went missing and that somebody, somewhere, might otherwise forget.',
      'She never solved them. She only made sure someone would look. The last page of the ledger is blank except for a numeral, VIII, and room for your name.',
    ],
  },
  {
    arc: 2,
    title: 'The Page Nobody Filled',
    intro:
      'The ledger has a new hand. Seven brighter tokens have turned up, and whoever stamps them writes about someone who came before. Put them in numeral order.',
    question: 'Who has picked up the ledger, and what are they changing?',
    options: [
      { id: 'idris', text: 'Idris, repaying a casserole' },
      { id: 'wren', text: 'Wren Linnet, buying back lost pictures' },
      {
        id: 'freddie',
        text: 'Freddie, Harriet\u2019s grandchild, writing down the minutes people shared',
      },
      { id: 'vasquez', text: 'Marco Vasquez, cataloguing things to bid on' },
    ],
    answer: 'freddie',
    epilogue: [
      'Read by their numerals, the new letters spell F·R·E·D·D·I·E.',
      'Freddie Quill inherited a ledger of minutes that went missing, and a habit of arriving just afterward.',
      'Harriet recorded what nobody saw. Freddie has started a second column: who helped.',
    ],
  },
];
