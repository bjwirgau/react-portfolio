import './MainContent.css'
import ContactForm from '../ContactForm/ContactForm.jsx'
import ContentSection from './ContentSection.jsx'
import Education from '../Education/Education.jsx'
import Experience from '../Experience/Experience.jsx'
import Project from '../Project/Project.jsx'
import SkillGroup from '../Skills/SkillGroup.jsx'

const portfolioGithubUrl =
  import.meta.env.VITE_PORTFOLIO_GITHUB_URL?.trim() ||
  'https://github.com/bjwirgau/react-portfolio'
const restaurantGithubUrl =
  import.meta.env.VITE_RESTAURANT_GITHUB_URL?.trim() ||
  'https://github.com/bjwirgau/crazycrab'

function MainContent({ sections }) {
  const getSectionProps = (id) => {
    const index = sections.findIndex((section) => section.id === id)

    return {
      ...sections[index],
      index,
    }
  }

  return (
    <main className="content" aria-label="Main content">
      <ContentSection {...getSectionProps('about')}>
        <p>
          I have always enjoyed understanding how things work and finding better
          ways to solve problems. That curiosity is what led me into software
          engineering, and for more than 10 years I have been building software
          that helps businesses grow and creates better experiences for their
          customers.
        </p>
        <p>
          My career has primarily focused on backend development and Adobe
          Commerce, but I have always enjoyed working across the entire
          application. From building APIs and integrating third party services
          to improving database performance and creating responsive user
          interfaces with React and Angular, I like taking on challenging
          problems and turning ideas into practical solutions.
        </p>
        <p>
          One of the things I enjoy most about software development is that
          there is always something new to learn. Technology is constantly
          changing, and I enjoy exploring new tools, frameworks, and ideas that
          help me grow as an engineer. That passion for learning led me to
          pursue a Master of Science in Applied Artificial Intelligence at the
          University of San Diego. As AI continues to transform the software
          industry, I am excited to explore how it can improve the way we build
          applications, automate repetitive work, and create more intelligent
          solutions.
        </p>
        <p>
          I also enjoy working with other developers and sharing knowledge. Some
          of my favorite projects have come from collaborating with talented
          teams, solving complex technical challenges, and helping deliver
          software that makes a real difference for users.
        </p>
        <p>
          Outside of work, I enjoy experimenting with new technologies,
          building personal projects, and continuing to expand my skills.
          Whether I am learning a new programming language, exploring cloud
          technologies, or keeping up with the latest advances in artificial
          intelligence, I am always looking for opportunities to grow both
          personally and professionally.
        </p>
        <p>
          Thank you for taking the time to visit my website. I hope you enjoy
          exploring my work, and if you would like to connect or collaborate, I
          would love to hear from you.
        </p>
      </ContentSection>

      <ContentSection {...getSectionProps('experience')}>
        <Experience
          title="Lead Software Engineer"
          company="Crazy Crab"
          location="El Paso, TX"
          startDate="August 2025"
          endDate="Present"
        >
          <ul>
            <li>
              Developed a full-stack e-commerce platform using Magento, PHP,
              JavaScript, LESS, MySQL, and Docker, delivering modular, testable
              features and improving deployment consistency.
            </li>
            <li>
              Designed and implemented scalable system architecture and
              software design solutions to improve performance,
              maintainability, and reliability across applications.
            </li>
            <li>
              Led technical design with cross-functional stakeholders,
              translating business needs into technical specifications and
              prioritizing scope for production releases.
            </li>
            <li>
              Provided technical guidance and mentorship to a mid-level
              engineer, coordinating tasks through pull-request reviews and
              Agile practices to raise code quality and delivery predictability.
            </li>
            <li>
              Managed ongoing Magento platform enhancements, integrations, and
              production support, including incident response and rollbacks to
              maintain availability.
            </li>
          </ul>
        </Experience>

        <Experience
          title="Magento Engineer"
          company="Insight Global"
          employmentType="Contract"
          location="Remote, US"
          startDate="March 2025"
          endDate="August 2025"
        >
          <ul>
            <li>
              Improved consumer-facing storefront performance through Varnish
              caching, CDN-backed asset delivery, image optimization, and mobile
              web performance, achieving Lighthouse scores above 90.
            </li>
            <li>
              Optimized application performance through server-side tuning and
              Varnish configuration, achieving back-end load times under one
              second.
            </li>
            <li>
              Resolved a checkout timeout caused by invalid shipping API
              credentials, restoring service and doubling conversion rate for
              affected traffic.
            </li>
            <li>
              Managed cloud infrastructure components (AWS EC2, S3), ensuring
              correct security and configuration for production services.
            </li>
            <li>
              Optimized CI/CD by replacing a manual deployment process with
              Bitbucket Pipelines, improving deployment speed by 50% and
              reliability for staging and production.
            </li>
            <li>
              Refactored a PHP product export module to follow
              single-responsibility principles, increasing readability and
              lowering technical debt.
            </li>
          </ul>
        </Experience>

        <Experience
          title="Senior Magento Engineer"
          company="Merkle"
          location="Remote, US"
          startDate="March 2022"
          endDate="September 2024"
        >
          <ul>
            <li>
              Developed and maintained clear technical documentation to ensure
              accurate knowledge transfer for full-stack engineering projects.
            </li>
            <li>
              Developed robust RESTful web services, ensuring seamless
              integration with front-end components and optimizing data
              retrieval for enhanced performance.
            </li>
            <li>
              Optimized performance of distributed systems, ensuring seamless
              user experiences across enterprise systems.
            </li>
            <li>
              Led a cross-functional initiative integrating a middleware REST
              API and customized front-end checkout components to allow users to
              look up and apply available funds.
            </li>
            <li>
              Customized bundle product behavior and checkout flows using
              JavaScript, KnockoutJS, and CSS to meet complex business rules.
            </li>
            <li>
              Integrated product data from PIM systems and CMS-driven content
              from Sitecore to enrich product detail and listing features.
            </li>
            <li>
              Performed staging and production deployments using Adobe Commerce
              Cloud and CLI tooling while supporting production incident
              response.
            </li>
            <li>
              Provided leadership and onboarding for junior developers by
              troubleshooting local Docker environments, conducting code
              reviews, and offering technical guidance.
            </li>
          </ul>
        </Experience>

        <Experience
          title="Magento Engineer"
          company="DEG Digital"
          location="Overland Park, KS"
          startDate="August 2015"
          endDate="March 2022"
        >
          <ul>
            <li>
              Conducted post-incident analysis of a client-side breach involving
              malicious scripts scraping cardholder data and remediated
              vulnerabilities to secure the checkout flow.
            </li>
            <li>
              Developed robust, scalable solutions aligned with client
              requirements using established design patterns to improve system
              performance and maintainability.
            </li>
            <li>
              Implemented internationalization features to support global user
              bases and diverse language requirements.
            </li>
            <li>
              Optimized ORM-based relational database queries for re-indexing
              and order processing, improving performance by 30% and reducing
              processing errors.
            </li>
            <li>
              Implemented automated testing with PHPUnit and test-driven
              development (TDD), improving code reliability and reducing
              regressions.
            </li>
            <li>
              Utilized DevOps and CI/CD workflows with Jenkins and Bitbucket
              Pipelines to improve deployment efficiency and build reliability.
            </li>
            <li>
              Resolved critical issues and bugs through dedicated application
              support, enhancing user experience for React projects.
            </li>
          </ul>
        </Experience>
      </ContentSection>

      <ContentSection {...getSectionProps('education')}>
        <Education
          degree="Master of Science in Applied Artificial Intelligence"
          institution="University of San Diego"
          location="San Diego, CA"
          startDate="August 2025"
          endDate="May 2027"
        />

        <Education
          degree="Bachelor of Science in Computer Engineering"
          institution="Wichita State University"
          location="Wichita, KS"
          startDate="August 2010"
          endDate="December 2014"
        />
      </ContentSection>

      <ContentSection {...getSectionProps('projects')}>
        <Project
          title="Professional Portfolio Website"
          technologies={[
            'React',
            'JavaScript',
            'Vite',
            'HTML',
            'CSS',
            'FormSubmit API',
          ]}
          startDate="July 2026"
          endDate="Present"
          githubUrl={portfolioGithubUrl}
        >
          <ul>
            <li>
              Architected and developed a responsive, component-driven
              professional portfolio that presents work experience, education,
              projects, technical skills, and contact information in a cohesive
              single-page experience.
            </li>
            <li>
              Created reusable React components for content sections, work
              experience, education, projects, and skill groups, using metadata
              props and composable children to reduce duplication and simplify
              future updates.
            </li>
            <li>
              Built a responsive two-column layout with section-specific visual
              themes, CSS scroll snapping, adaptive typography, and mobile
              breakpoints for a consistent experience across screen sizes.
            </li>
            <li>
              Implemented scroll-aware navigation that tracks the active
              section, updates the navigation state, and supports direct
              anchor-based access to portfolio content.
            </li>
            <li>
              Integrated a configurable AJAX contact workflow through the
              FormSubmit API with native validation, spam protection, and
              loading, success, error, and configuration states.
            </li>
            <li>
              Applied semantic HTML and accessibility features including form
              labels, keyboard focus indicators, live status announcements, and
              current-location navigation feedback.
            </li>
            <li>
              Configured a streamlined Vite development and production build
              workflow with environment-based contact settings.
            </li>
          </ul>
        </Project>

        <Project
          title="Restaurant Ordering App"
          technologies={['Angular', 'Ionic', 'Firebase', 'Capacitor']}
          startDate="June 2020"
          endDate="August 2020"
          githubUrl={restaurantGithubUrl}
        >
          <ul>
            <li>
              Architected and developed a cross-platform restaurant ordering
              application using Angular and Ionic, delivering a unified
              experience across iOS, Android, and the web.
            </li>
            <li>
              Designed a modular, component-based front-end architecture with
              reusable UI components, shared services, and dependency injection
              to improve maintainability and scalability.
            </li>
            <li>
              Implemented secure user authentication and account management
              workflows, including customer registration, login, profile
              management, and session persistence.
            </li>
            <li>
              Developed a complete e-commerce ordering experience including
              product catalog, category navigation, shopping cart, checkout,
              and order submission.
            </li>
            <li>
              Integrated RESTful APIs for product management, customer accounts,
              authentication, and order processing while implementing robust
              client-side error handling.
            </li>
            <li>
              Built responsive mobile-first interfaces optimized for varying
              screen sizes and touch interactions using Ionic UI components.
            </li>
            <li>
              Managed application state across authentication, cart, and
              ordering workflows to provide a seamless customer experience.
            </li>
            <li>
              Organized the application using Angular routing, lazy-loaded
              modules, and service-based architecture to improve performance
              and maintainability.
            </li>
            <li>
              Leveraged TypeScript, RxJS, and asynchronous programming patterns
              to build responsive, data-driven user interfaces.
            </li>
            <li>
              Applied Git-based version control and modern front-end development
              practices throughout the application lifecycle.
            </li>
          </ul>
        </Project>
      </ContentSection>

      <ContentSection {...getSectionProps('skills')}>
        <div className="skills-grid">
          <SkillGroup
            title="Languages & Front End"
            skills={[
              'PHP',
              'JavaScript',
              'TypeScript',
              'CSS',
              'LESS',
              'React',
              'Redux',
              'Angular',
              'Ionic',
              'KnockoutJS',
              'RxJS',
              'Responsive UI',
              'Mobile-First Development',
            ]}
          />

          <SkillGroup
            title="Commerce & Content Platforms"
            skills={[
              'Magento',
              'Adobe Commerce',
              'Adobe Commerce Cloud',
              'Firebase',
              'Capacitor',
              'Sitecore',
              'PIM Integrations',
              'CMS Integrations',
              'E-commerce Workflows',
              'Internationalization',
            ]}
          />

          <SkillGroup
            title="APIs, Data & Integrations"
            skills={[
              'REST APIs',
              'RESTful Web Services',
              'Middleware Integrations',
              'Third-Party Services',
              'MySQL',
              'ORM',
              'Relational Database Optimization',
              'Scalable Data Models',
              'Authentication',
              'Session Management',
              'Application State Management',
            ]}
          />

          <SkillGroup
            title="Cloud, DevOps & Testing"
            skills={[
              'Docker',
              'AWS EC2',
              'AWS S3',
              'Varnish',
              'CDN',
              'Lighthouse',
              'CI/CD',
              'Bitbucket Pipelines',
              'Jenkins',
              'Git',
              'CLI Tooling',
              'PHPUnit',
              'Test-Driven Development',
              'Production Deployments',
              'Rollbacks',
            ]}
          />

          <SkillGroup
            title="Architecture & Quality"
            skills={[
              'Full-Stack Development',
              'Backend Services',
              'Large-Scale Web Applications',
              'System Architecture',
              'Software Design',
              'Design Patterns',
              'Component-Based Architecture',
              'Reusable UI Components',
              'Dependency Injection',
              'Asynchronous Programming',
              'Angular Routing',
              'Lazy-Loaded Modules',
              'Performance Optimization',
              'Client-Side Error Handling',
              'Security Remediation',
              'Production Incident Response',
            ]}
          />

          <SkillGroup
            title="Leadership & Delivery"
            skills={[
              'Technical Design',
              'Requirements Translation',
              'Technical Specifications',
              'Agile Delivery',
              'Cross-Functional Collaboration',
              'Pull-Request Reviews',
              'Code Reviews',
              'Technical Documentation',
              'Knowledge Transfer',
              'Engineer Mentoring',
              'Production Support',
            ]}
          />
        </div>
      </ContentSection>

      <ContentSection {...getSectionProps('contact')}>
        <ContactForm />
      </ContentSection>
    </main>
  )
}

export default MainContent
