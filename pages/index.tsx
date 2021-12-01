import Link from 'next/link';

function Home(): JSX.Element {

  return (
    <>
      <h2>
        <Link href={'/categories'}><a>перейти в Категории</a></Link>
      </h2>
    </>
  );
}

export default Home;


