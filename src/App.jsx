import { Header } from './components/Header/Header.jsx';
import './App.css';
import { About } from './components/About/./About.jsx';
import { education } from './data/education.js';
import { Section } from './components/Section/Section.jsx';
import { workExperience } from './data/workExperience.js';
import { languages } from './data/languages.js';

function App() {
  return (
    <div className="mx-auto my-6 w-full max-w-[800px] px-4 sm:my-10 sm:px-8 dark:background-gray-900">
      <Header name="Juliana Gonçalves" jobTitle="Frontend Engineer" />
      <About />
      <Section sessionTitle={'Work Experience'} resumeItems={workExperience} />
      <Section sessionTitle={'Education'} resumeItems={education} />
      <Section sessionTitle={'Languages'} resumeItems={languages} />
      <div>
        <p className="text-gray-700 dark:text-gray-300 mb-4 font-semibold">Contact</p>
        <div className="flex flex-row gap-4">
          <p className="text-gray-600 dark:text-white">E-mail: </p>
          <p className="text-gray-600 dark:text-white">julianacristina780@gmail.com</p>
        </div>
        <div className="flex flex-row gap-4 mt-2">
          <p className="text-gray-600 dark:text-white">Linkedin: </p>
          <a
            href="https://www.linkedin.com/in/juliana-goncalves8/"
            target="_blank"
            className="text-gray-600 dark:text-white"
          >
            juliana-goncalves8
          </a>
        </div>
      </div>
      <div>
        <p className="text-gray-500 dark:text-gray-300 text-[12px] mt-6 text-center">
          Created by Juliana Gonçalves - 2026
        </p>
      </div>
    </div>
  );
}

export default App;
