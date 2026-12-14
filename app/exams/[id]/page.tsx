import { papers } from '@/content';
import PaperView from './PaperView';

export const generateStaticParams = () => papers.map((p) => ({ id: p.id }));

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <PaperView id={id} />;
}
