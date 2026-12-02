import { useEffect } from 'react';
import { ComingSoon } from '../components/ComingSoon';
import { profile } from '../data/profile';

export default function Projects() {
  useEffect(() => {
    document.title = `Projects — ${profile.name}`;
  }, []);

  return (
    <ComingSoon
      title="Projects"
      message="I'm still cooking something good here."
      statusLabel="Case Studies Soon"
    />
  );
}
