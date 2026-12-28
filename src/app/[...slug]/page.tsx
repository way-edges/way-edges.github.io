import { get_file_under_data } from '@/lib/local_util'
import MarkdownContent from '@/widgets/md/md_content'
import type { TocItem } from '@/widgets/toc/TocState'
import { readFileSync } from 'fs'
import { getMeta } from '../cache'
import '@/app/md.css'

export const dynamicParams = false

export function generateStaticParams() {
  const slugs = (items: TocItem[]): { slug: string[] }[] =>
    items.flatMap((i) => [{ slug: i.name_path.split('/') }, ...slugs(i.children)])
  return slugs(getMeta())
}

export default function Page({ params }: { params: { slug: string[] } }) {
  const content = readFileSync(get_file_under_data(`doc/${params.slug.join('/')}.md`)).toString()
  return <MarkdownContent content={content} />
}
