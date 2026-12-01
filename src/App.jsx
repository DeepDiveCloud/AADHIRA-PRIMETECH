import { Suspense, lazy, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import { COURSES } from './data/siteData';
import PageProgress from './components/PageProgress';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Courses from './components/Courses';
import CourseModal from './components/CourseModal';
import WhyChooseUs from './components/WhyChooseUs';
import Placements from './components/Placements';
import Testimonials from './components/Testimonials';
import CtaBanner from './components/CtaBanner';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';

const CourseDetail = lazy(() => import('./pages/CourseDetail'));
const NotFound = lazy(() => import('./pages/NotFound'));

function RouteSkeleton() {
  return (
    <div className="min-h-[75vh] bg-[var(--bg-canvas)] pt-32 pb-20 px-4">
      <div className="mx-auto max-w-5xl space-y-6 animate-pulse">
        <div className="h-10 w-1/3 rounded-xl bg-[var(--bg-surface)]" />
        <div className="h-52 w-full rounded-2xl bg-[var(--bg-surface)]" />
        <div className="h-52 w-full rounded-2xl bg-[var(--bg-surface)]" />
      </div>
    </div>
  );
}

export default function App() {
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [enquiryCourse, setEnquiryCourse] = useState('');

  const handleSelectCourseById = (courseId) => {
    const found = COURSES.find((c) => c.id === courseId);
    if (found) {
      setSelectedCourse(found);
    }
  };

  const handleEnquireFromModal = (courseTitle) => {
    setEnquiryCourse(courseTitle);
    setSelectedCourse(null);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      const top = contactEl.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const homeElement = (
    <>
      <Hero />
      <Features />
      <Courses onSelectCourse={setSelectedCourse} />
      <WhyChooseUs />
      <Placements />
      <Testimonials />
      <CtaBanner />
      <Contact preselectedCourse={enquiryCourse} />
    </>
  );

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] transition-colors duration-200">
      <PageProgress />
      <Navbar onSelectCourse={handleSelectCourseById} />

      <main>
        <Suspense fallback={<RouteSkeleton />}>
          <Routes>
            <Route path="/" element={homeElement} />
            <Route
              path="/courses"
              element={
                <div className="pt-16">
                  <Courses onSelectCourse={setSelectedCourse} />
                  <CtaBanner />
                </div>
              }
            />
            <Route
              path="/courses/:courseId"
              element={<CourseDetail onEnquireCourse={setEnquiryCourse} />}
            />
            <Route
              path="/about"
              element={
                <div className="pt-16">
                  <WhyChooseUs />
                  <Features />
                  <CtaBanner />
                </div>
              }
            />
            <Route
              path="/placements"
              element={
                <div className="pt-16">
                  <Placements />
                  <Testimonials />
                  <CtaBanner />
                </div>
              }
            />
            <Route
              path="/contact"
              element={
                <div className="pt-16">
                  <Contact preselectedCourse={enquiryCourse} />
                </div>
              }
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>

      <Footer />
      <FloatingActions />

      <CourseModal
        course={selectedCourse}
        onClose={() => setSelectedCourse(null)}
        onEnquire={handleEnquireFromModal}
      />
    </div>
  );
}
