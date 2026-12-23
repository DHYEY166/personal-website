// Industry certifications and accreditations from the resume. No dates or verify links are listed
// until they are confirmed; the two Credly-verified AWS certificates keep their year and link.
export const accreditations = {
  AWS: [
    { title: 'AWS Certified Generative AI Developer \u2013 Professional (AIP-C01)', institution: 'Amazon Web Services' },
    { title: 'AWS Certified Machine Learning Engineer \u2013 Associate', institution: 'Amazon Web Services' },
    { title: 'AWS Certified AI Practitioner', institution: 'Amazon Web Services', date: '2026', hasVerification: true, verificationLink: 'https://www.credly.com/badges/50679af5-08a1-4bc0-9fe9-80f962b9e05c' },
    { title: 'AWS Certified Cloud Practitioner', institution: 'Amazon Web Services', date: '2025', hasVerification: true, verificationLink: 'https://www.credly.com/badges/f0d1aa9a-498e-4810-adbc-1df67bbe0e05/linked_in_profile' },
  ],
  Anthropic: [
    { title: 'Claude Certified Architect \u2013 Professional', institution: 'Anthropic' },
    { title: 'Claude Certified Developer \u2013 Foundations', institution: 'Anthropic' },
  ],
  Partner: [
    { title: 'AWS Partner: Forward Deployed Engineer (FDE) \u2013 Validated and Advanced', institution: 'Amazon Web Services' },
    { title: 'SpaceX Super Intelligence Technical Architect Accreditation', institution: 'SpaceXSI' },
    { title: 'SpaceXSI Partner Network Accreditation: Forward Deployed Engineer', institution: 'SpaceXSI' },
  ],
  Microcredentials: [
    { title: 'Agentic AI', institution: 'Amazon Web Services' },
    { title: 'Securing Agent Identities', institution: 'Amazon Web Services' },
    { title: 'Data Lakehouse', institution: 'Amazon Web Services' },
    { title: 'Data Streaming', institution: 'Amazon Web Services' },
    { title: 'Databases for Agentic AI', institution: 'Amazon Web Services' },
  ],
};

// Within each year, certifications are shown newest first (sorted in CertificationsSection).
export const certifications = {
  2024: [
    {
      title: 'Introducing Generative AI with AWS',
      institution: 'Udacity',
      date: 'September 4, 2024',
      hasVerification: true,
      verificationLink: 'https://confirm.udacity.com/e/1bdd297c-5f6b-11ef-b28b-432c9a38a205',
    },
    {
      title: 'Data Visualization with Python',
      institution: 'IBM / Coursera',
      date: 'March 5, 2024',
      hasVerification: true,
      verificationLink: 'https://coursera.org/verify/5CNDL729TLLT',
    }
  ],
  2023: [
    {
      title: 'AWS Academy Graduate \u2013 AWS Academy Machine Learning for Natural Language Processing',
      institution: 'AWS Academy',
      date: 'August 15, 2023',
      hasVerification: true,
      verificationLink: 'https://www.credly.com/go/l2VNJYda',
      badge: 'Digital Badge',
    },
    {
      title: 'AWS Academy Graduate \u2013 AWS Academy Machine Learning Foundations',
      institution: 'AWS Academy',
      date: 'July 30, 2023',
      hasVerification: true,
      verificationLink: 'https://www.credly.com/go/5HzDMyCN',
      badge: 'Digital Badge',
    },
    {
      title: 'Introduction to Generative AI',
      institution: 'Google Cloud / Coursera',
      date: 'August 15, 2023',
      hasVerification: true,
      verificationLink: 'https://coursera.org/verify/N7MQUN933DHC',
    },
    {
      title: 'Data Collection and Processing with Python',
      institution: 'University of Michigan / Coursera',
      date: 'June 6, 2023',
      hasVerification: true,
      verificationLink: 'https://coursera.org/verify/RRR3EV7682NA',
    },
    {
      title: 'Organizational Behavior: How to Manage People',
      institution: 'IESE Business School, University of Navarra / Coursera',
      date: 'April 19, 2023',
      hasVerification: true,
      verificationLink: 'https://coursera.org/verify/8QDEE97WYXJR',
    },
    {
      title: 'FinTech and the Transformation in Financial Services',
      institution: 'Copenhagen Business School / Coursera',
      date: 'March 31, 2023',
      hasVerification: true,
      verificationLink: 'https://coursera.org/verify/3LXTCD7UMJL9',
    },
    {
      title: 'Python Classes and Inheritance',
      institution: 'University of Michigan / Coursera',
      date: 'August 10, 2023',
      hasVerification: true,
      verificationLink: 'https://coursera.org/verify/TQCKRSX6R4VV',
    }
  ],
  2022: [
    {
      title: 'Machine Learning',
      institution: 'Stanford University / Coursera',
      date: 'December 26, 2022',
      hasVerification: true,
      verificationLink: 'https://coursera.org/verify/D2Y9U5XZVJ7W',
    },
    {
      title: 'Supervised Machine Learning: Regression and Classification',
      institution: 'DeepLearning.AI & Stanford University / Coursera',
      date: 'December 27, 2022',
      hasVerification: true,
      verificationLink: 'https://coursera.org/verify/49RW3JQLH4J8',
    },
    {
      title: 'Dynamic Programming, Greedy Algorithms',
      institution: 'University of Colorado Boulder / Coursera',
      date: 'December 27, 2022',
      hasVerification: true,
      verificationLink: 'https://coursera.org/verify/WZXVTSEF2P9J',
    },
    {
      title: 'CCNAv7: Introduction to Networks',
      institution: 'Cisco Networking Academy / Manipal University Jaipur',
      date: 'November 2, 2022',
      hasVerification: false,
    },
    {
      title: 'CCNAv7: Switching, Routing, and Wireless Essentials',
      institution: 'Cisco Networking Academy / Manipal University Jaipur',
      date: 'November 2, 2022',
      hasVerification: false,
    },
    {
      title: 'Database Foundations',
      institution: 'Oracle Academy',
      date: 'March 4, 2022',
      hasVerification: false,
    },
    {
      title: 'Introduction to Basic Game Development using Scratch',
      institution: 'Coursera Project Network',
      date: 'January 17, 2022',
      hasVerification: true,
      verificationLink: 'https://coursera.org/verify/GWNR9SE6ZMGN',
    }
  ],
  2021: [
    {
      title: 'Introduction to Object-Oriented Programming with Java',
      institution: 'LearnQuest / Coursera',
      date: 'October 6, 2021',
      hasVerification: true,
      verificationLink: 'https://coursera.org/verify/634XAL9WR4F3',
    },
    {
      title: 'Python Basics',
      institution: 'University of Michigan / Coursera',
      date: 'July 5, 2021',
      hasVerification: true,
      verificationLink: 'https://coursera.org/verify/M5DT8XDQGBZQ',
    }
  ]
};
