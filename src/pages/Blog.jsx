import { useEffect } from 'react';
import { ComingSoon } from '../components/ComingSoon';
import { profile } from '../data/profile';

export default function Blog() {
  useEffect(() => {
    document.title = `Blog — ${profile.name}`;
  }, []);

  return (
    <ComingSoon
      title="Blog"
      message="I'm still cooking something good here."
      statusLabel="Notes Soon"
    />
  );
}
