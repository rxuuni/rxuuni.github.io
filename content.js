window.PORTFOLIO = {
  name: 'Wadah Mohammed Ahmed Hassan',
  role: 'Data Science & Machine Learning',
  about: 'I’m a Computer and Data Science graduate from Alexandria University. I use Python, SQL, and PySpark to analyze data, build machine learning pipelines, and forecast demand. My project work spans e-commerce analytics at HVIA, NLP, and backend integrations for AI-powered applications.',
  photo: 'assets/profile.jpg',
  experience: [
    {
      role: 'Data Science, AI & Machine Learning Intern',
      company: 'HVIA',
      date: 'Started Oct 2026',
      description: 'Worked on four e-commerce and retail case studies. Analyzed customer behavior, delivery performance, sales, and returns. Validated joins and reporting totals, explored demand forecasting, and translated findings into business recommendations.'
    },
    {
      role: 'AI Intern',
      company: 'FlyRank AI',
      date: 'Aug 2026',
      description: 'Joined the FlyRank AI internship program. FlyRank builds tools to help brands improve their visibility in traditional search engines and AI-powered search.'
    },
    {
      role: 'Vice President, Faculty of Computers and Data Science',
      company: 'Sudanese Students’ Union',
      date: 'Oct 2025 – Jun 2026',
      description: 'Co-organized an orientation event for incoming international students.'
    }
  ],
  documents: [],
  projects: [
    {
      title: 'Amira El Sebou | Retail Analytics',
      image: 'assets/projects/amira-retail.jpg',
      imageAlt: 'Wrapped gift box',
      description: 'HVIA case study covering sales, pricing, cash reconciliation, and demand forecasting. Used Ollama to suggest standardized Arabic product names, reviewed the suggestions, and verified that grouping offers preserved all 1,213 invoice items and their total value. The project included an interactive dashboard and a management report.'
    },
    {
      title: 'Cottonil | Sales & Returns Analytics',
      image: 'assets/projects/cottonil-apparel.jpg',
      imageAlt: 'Clothing on display in a retail store',
      description: 'Validated order and line-item totals, matched returns to orders, and analyzed sales across products and channels. Separated the effects of price and volume on sales changes. The broader case study included demand forecasting and an interactive dashboard.'
    },
    {
      title: 'Sharnouby Insights 360 | Business Intelligence',
      image: 'assets/projects/sharnouby-business-intelligence.jpg',
      imageAlt: 'Laptop displaying charts beside a notebook',
      description: 'Explored monthly sales, seasonality, and performance by sales channel and customer region. The HVIA case study used 20 linked training datasets to address ten business questions. The dashboard and report covered customer segmentation, retention, and inventory planning. The 90-day demand forecast recorded 17.5% aggregate error on held-out data.'
    },
    {
      title: 'Olist | E-commerce Analytics',
      image: 'assets/projects/olist-fulfillment.jpg',
      imageAlt: 'Cardboard packages stacked in a warehouse',
      description: 'Analyzed roughly 100,000 public Brazilian marketplace orders across nine tables. Validated joins and examined repeat purchasing, delivery delays, and customer reviews. Submitted a business discovery report proposing analytics and AI use cases for customer retention, delivery risk, and customer experience.'
    },
    {
      title: 'Retail Sales Analysis & Demand Forecasting',
      image: 'assets/projects/retail-demand.jpg',
      imageAlt: 'Supermarket shelves stocked with products',
      description: 'Processed 3,000,888 sales records with PySpark and stored the prepared data in Parquet. Compared three Spark ML models, with gradient-boosted trees reducing RMSE by 2.2% versus linear regression on an 80/20 random split. Used Prophet to forecast 30 days of aggregate daily sales.',
      url: 'https://github.com/rxuuni/End-to-End-Retail-Sales-Forecasting-Pipeline'
    },
    {
      title: 'SMS Spam Detection',
      image: 'assets/projects/sms-spam-detection.jpg',
      imageAlt: 'Person typing a text message on a phone',
      description: 'Built a Spark ML text classification pipeline with tokenization, stop-word removal, TF-IDF, and logistic regression. Reached 98.41% accuracy and 98.38% weighted F1 on an 80/20 random split, then saved the pipeline and tested it on new messages.',
      url: 'https://github.com/rxuuni/SMS-Spam-Ham-Detection'
    },
    {
      title: 'Njerka.fit | AI-Powered Health & Nutrition Platform',
      image: 'assets/projects/njerka-fitness.jpg',
      imageAlt: 'People exercising with dumbbells on yoga mats',
      description: 'For my Alexandria University graduation project, I contributed to the TypeScript and Express backend, including REST APIs, JWT authentication, and email verification. Integrated ExerciseDB through RapidAPI and refined LLM prompts so generated exercise names could be matched to exercise images.',
      url: 'https://github.com/ahmedG3far44/njrk.fit'
    },
    {
      title: 'Event Management Web App',
      image: 'assets/projects/event-management.jpg',
      imageAlt: 'Audience at a live event',
      description: 'Built a full-stack app during my training with MAIM Digital Solutions using React, Express.js, and Tailwind CSS. Attendees can browse events, reserve seats, and buy tickets. Organizers can manage events, bookings, and ticket sales through an admin dashboard.'
    }
  ],
  photoAlbum: {
    title: 'Techne Summit Alexandria 2026',
    date: '2026-10-05',
    details: 'October 5, 2026 · Bibliotheca Alexandrina, Egypt',
    description: 'I attended Techne Summit Alexandria as part of Middle East Innovation Week. I spent time exploring the startup booths and seeing how teams presented their products, from AI tools to e-commerce platforms. I wanted to share these photos as a look back at the event and the ideas on display in Alexandria.'
  },
  photos: [
    { url: 'assets/techne-summit/img-7880.jpg', caption: 'Portrait at the Techne Summit sponsor wall' },
    { url: 'assets/techne-summit/img-7866.jpg', caption: 'Attendees and booths on the Bibliotheca Alexandrina plaza' },
    { url: 'assets/techne-summit/img-7884.jpg', caption: 'Outdoor panel on what female founders need to scale' },
    { url: 'assets/techne-summit/img-7855.jpg', caption: 'Exhibitor displays in the startup area' },
    { url: 'assets/techne-summit/img-7852.jpg', caption: 'Glancers booth in the outdoor exhibition area' },
    { url: 'assets/techne-summit/img-7861.jpg', caption: 'Signs for the plaza, matchmaking, and registration' },
    { url: 'assets/techne-summit/img-7849.jpg', caption: 'Seating area beneath the blue and white canopy' },
    { url: 'assets/techne-summit/img-7878.jpg', caption: 'Portrait beside the Techne Summit sponsor backdrop' },
    { url: 'assets/techne-summit/img-7867.jpg', caption: 'A second view of the outdoor exhibition plaza' },
    { url: 'assets/techne-summit/img-7860.jpg', caption: 'Attendees walking past the matchmaking area' },
    { url: 'assets/techne-summit/img-7885.jpg', caption: 'The outdoor stage under the summit canopy' }
  ],
  skills: [
    'Python · SQL · TypeScript · Java',
    'PySpark · Spark ML · Pandas · NumPy · Parquet',
    'Scikit-learn · Feature Engineering · Model Evaluation',
    'NLP · TF-IDF · Prophet',
    'Prompt Engineering · LLM API Integration',
    'Matplotlib · Seaborn · Power BI · Tableau',
    'Node.js · Express.js · REST APIs · JWT · Git'
  ],
  contact: {
    email: 'wadahni133@gmail.com',
    phone: '',
    location: 'Alexandria, Egypt',
    github: 'https://github.com/rxuuni',
    linkedin: 'https://www.linkedin.com/in/wadah-abdelrahman-5767b730b'
  }
};
