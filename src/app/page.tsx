import { getDb } from '@/db/client';
import { getHome } from '@/home/getHome';
import { Home } from '@/home/Home';

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function Page({ searchParams }: Props) {
  return <Home view={await getHome(await getDb(), await searchParams)} />;
}
