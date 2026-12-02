import { useEffect } from 'react';
import { ComingSoon } from '../components/ComingSoon';
import { profile } from '../data/profile';

export default function Experience() {
  useEffect(() => {
    document.title = `Experience — ${profile.name}`;
  }, []);

  return (
    <ComingSoon
      title="Experience"
      message="I'm still cooking something good here."
      statusLabel="Timeline Soon"
    />
  );
}
