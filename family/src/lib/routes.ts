// Static paths for the catch-all page. One route renders posts and listings:
//   /<post-slug>/   /<category>/   /<category>/page/<n>/   /<category>/<sub>/   /<category>/<sub>/page/<n>/
import { allPosts, postsIn } from './posts';
import { paginate } from './related';
import { PAGE_SIZE } from './site';
import { CATEGORIES } from './taxonomy';

export type RouteProps =
  | { kind: 'post'; slug: string }
  | { kind: 'listing'; category: string; subcategory?: string; page: number; totalPages: number };

interface StaticPath {
  params: { segments: string };
  props: RouteProps;
}

export async function staticPaths(): Promise<StaticPath[]> {
  const posts = await allPosts();
  const out: StaticPath[] = posts.map((post) => ({
    params: { segments: post.slug },
    props: { kind: 'post', slug: post.slug },
  }));
  const addListing = (category: string, subcategory?: string) => {
    const pages = paginate(postsIn(posts, category, subcategory), PAGE_SIZE);
    const base = subcategory ? `${category}/${subcategory}` : category;
    pages.forEach((_, i) => {
      const page = i + 1;
      out.push({
        params: { segments: page === 1 ? base : `${base}/page/${page}` },
        props: { kind: 'listing', category, subcategory, page, totalPages: pages.length },
      });
    });
  };
  for (const category of CATEGORIES) {
    addListing(category.slug);
    for (const sub of category.subcategories) addListing(category.slug, sub.slug);
  }
  return out;
}
