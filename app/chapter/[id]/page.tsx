import { chapters } from '@/content';
import ChapterView from './ChapterView';

export const generateStaticParams = () => chapters.map((c) => ({ id: c.id }));

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <ChapterView id={id} />;
}
