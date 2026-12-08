import Link from 'next/link';

export default function ErrorPage() {
  return (
    <main className='text-center'>
      <h1 className='text-2xl font-bold'>Something went wrong</h1>
      <p className='mt-2 text-gray-600'>
        We could not load the requested data. Please try again later.
      </p>
      <Link href='/' className='mt-4 inline-block text-blue-600 hover:underline'>
        Return to rooms
      </Link>
    </main>
  );
}
