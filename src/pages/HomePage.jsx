import Hero from "../components/Hero";
import DevsAndEmps from "../components/DevsAndEmps";
import JobListings from "../components/Joblistings"; // Import JobListings component//+
import ViewAllJobs from "../components/ViewAllJobs"; // Import ViewAllJobs component//+

const HomePage = () => {
  return (
    <>
      <Hero
        title="Become a React Dev"
        titleText="Find the React job that fits your skills and needs"
      />
      <DevsAndEmps />
      <JobListings isHome="true" />
      <ViewAllJobs />
    </>
  );
};

export default HomePage;
