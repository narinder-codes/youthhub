const schemaController = require('../db_models/employer/schema');
const dbConnection = require('../db_models/db');
const { Client } = require('pg');

test('Test skillsSchema function', async () => {
  const sampleData = [
    {
      account_login_id: 'user123',
      preferred_skill1: 'JavaScript',
      preferred_skill1_proficiency: 'Intermediate',
      preferred_skill2: 'Python',
      preferred_skill2_proficiency: 'Advanced',
      preferred_skill3: 'HTML',
      preferred_skill3_proficiency: 'Beginner',
      preferred_skill4: 'CSS',
      preferred_skill4_proficiency: 'Intermediate',
      preferred_skill5: 'React',
      preferred_skill5_proficiency: 'Advanced',
    }
  ];

  const expectedSchema = {
    "user_id": "user123",
    "preferred_skill": [
      {
        "preferred_skill_name": "JavaScript",
        "preferred_skill_proficiency": "Intermediate"
      },
      {
        "preferred_skill_name": "Python",
        "preferred_skill_proficiency": "Advanced"
      },
      {
        "preferred_skill_name": "HTML",
        "preferred_skill_proficiency": "Beginner"
      },
      {
        "preferred_skill_name": "CSS",
        "preferred_skill_proficiency": "Intermediate"
      },
      {
        "preferred_skill_name": "React",
        "preferred_skill_proficiency": "Advanced"
      }
    ]
  };

  const result = await schemaController.skillsSchema(sampleData);
  expect(result).toEqual(expectedSchema);
});

test('Test additionalInfoSchema function', async () => {
  const sampleData = [
    {
      account_login_id: 'user123',
      preferred_language1: 'English',
      language1_proficiency: 'Fluent',
      preferred_language2: 'Spanish',
      language2_proficiency: 'Intermediate',
      preferred_language3: 'French',
      language3_proficiency: 'Beginner',
      preferred_work_location4: 'Remote',
      additional_link: 'https://example.com'
    }
  ];

  const expectedSchema = {
    "user_id": "user123",
    "preferred_language": [
      {
        "preferred_language": "English",
        "preferred_language_proficiency": "Fluent"
      },
      {
        "preferred_language": "Spanish",
        "preferred_language_proficiency": "Intermediate"
      },
      {
        "preferred_language": "French",
        "preferred_language_proficiency": "Beginner"
      }
    ],
    "preferred_work_location": "Remote",
    "additional_link": "https://example.com"
  };

  const result = await schemaController.additionalInfoSchema(sampleData);
  expect(result).toEqual(expectedSchema);
});