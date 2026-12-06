import { ArticleSection } from '../../services/api.models';

interface Page {
  url: string;
  title: string;
  description: string;
  paragraphs: ArticleSection[];
}

export const services: Page[] = [
  {
    url: 'BrainTraining', title: 'Brain Training',
    description: 'Practice attention, memory, and problem-solving with structured exercises linked to the tasks you face every day.',
    paragraphs: [
      { title: 'Choose a goal', description: 'Start with a specific challenge, such as following several instructions, staying focused on a task, or remembering what you read.' },
      { title: 'Practice in manageable steps', description: 'Work through activities that relate to your goal. Review what feels easier, where you get stuck, and what to adjust.' },
      { title: 'Use what you learn', description: 'Choose a routine at home, school, or work where you can try a strategy between sessions.' }
    ]
  },
  {
    url: 'FamilyProgram', title: 'Family Program',
    description: 'Explore ways to communicate clearly and create routines that fit the people in your household.',
    paragraphs: [
      { title: 'Start with one routine', description: 'Bring a situation you want to make easier, such as starting homework, getting out the door, or getting ready for bed.' },
      { title: 'Agree on simple steps', description: 'Work together on clear instructions, predictable routines, and ways to notice what helps each person participate.' },
      { title: 'Adjust at home', description: 'Try one change at a time and discuss how it works for your family.' }
    ]
  },
  {
    url: 'PASSPrograms', title: 'PASS Programs',
    description: 'Explore the Planning, Attention, Simultaneous, and Successive processes in the PASS framework.',
    paragraphs: [
      { title: 'Planning and attention', description: 'Planning concerns choosing, applying, and checking a strategy. Attention concerns staying focused on what matters to the task.' },
      { title: 'Putting information together', description: 'Simultaneous processing concerns recognizing how pieces of information fit together. Successive processing concerns handling information in a particular order.' },
      { title: 'Discuss where to begin', description: 'Share an example from school, work, or everyday life so you can discuss which activities fit your goals.' }
    ]
  },
  {
    url: 'Assessments', title: 'Assessments',
    description: 'Discuss your learning goals and explore an assessment to better understand strengths and areas for support.',
    paragraphs: [
      { title: 'Initial conversation', description: 'Tell us what prompted your inquiry and what questions you would like an assessment to help answer.' },
      { title: 'Review and next steps', description: 'Discuss the findings, what they mean for your goals, and which coaching or support options to explore.' }
    ]
  }
];

export const audiences: Page[] = [
  {
    url: 'help1', title: 'Students',
    description: 'Develop practical ways to approach studying, stay organized, and follow through on assignments.',
    paragraphs: [{ title: 'Bring a real assignment', description: 'Explore how to break a task into smaller steps, make a study plan, or check that you understand a new topic.' }]
  },
  {
    url: 'help2', title: 'Professionals',
    description: 'Explore strategies for attention, organization, and working through demanding tasks.',
    paragraphs: [{ title: 'Connect practice to work', description: 'Bring a recurring challenge such as juggling tasks, following meeting notes, or returning to a project after an interruption.' }]
  },
  {
    url: 'help3', title: 'Children',
    description: 'Build skills for participation, communication, and learning through manageable activities.',
    paragraphs: [{ title: 'Work with familiar activities', description: 'Use examples from play, home, or the classroom to choose a useful goal and ways to practice it.' }]
  },
  {
    url: 'help4', title: 'Parents',
    description: 'Find practical ways to support learning and communication at home.',
    paragraphs: [{ title: 'Discuss what happens at home', description: 'Share an everyday situation you want to make easier. Explore routines, simpler instructions, and ways to build on what already helps.' }]
  },
  {
    url: 'help5', title: 'Individuals',
    description: 'Start with a personal goal for attention, organization, or learning.',
    paragraphs: [{ title: 'Set your own priorities', description: 'Choose a task you want to handle more comfortably and explore strategies you can practice in daily life.' }]
  }
];
