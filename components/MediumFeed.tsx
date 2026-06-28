import Link from "next/link";

interface MediumArticle {
  title: string;
  pubDate: string;
  link: string;
  thumbnail: string;
  categories: string[];
  description?: string;
  content?: string;
}

async function getMediumArticles(): Promise<MediumArticle[]> {
  const username = "muhalifanhar"; // Replace with actual Medium username
  const feedUrl = `https://medium.com/feed/@${username}`;
  const apiUrl = `https://api.rss2json.com/v1/api.json?rss_url=${feedUrl}`;

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000); // 5s timeout

    const res = await fetch(apiUrl, {
      next: { revalidate: 3600 },
      signal: controller.signal,
    });
    clearTimeout(timeoutId);

    if (!res.ok) throw new Error("Failed to fetch Medium RSS");
    const data = await res.json();
    
    const items = data.items || [];
    
    // Extract thumbnail from content if it's missing or empty
    const processedItems = items.map((item: any) => {
      let thumbnail = item.thumbnail;
      if (!thumbnail) {
        const content = item.content || item.description || "";
        const imgMatch = content.match(/<img[^>]+src="([^">]+)"/);
        if (imgMatch && imgMatch[1]) {
          thumbnail = imgMatch[1];
        }
      }
      return {
        ...item,
        thumbnail
      };
    });

    return processedItems.slice(0, 6);
  } catch (error) {
    console.error("Error fetching Medium articles:", error);
    return [];
  }
}

export default async function MediumFeed() {
  const articles = await getMediumArticles();

  return (
    <section id="medium-feed" className="py-20 px-4 relative z-10 bg-slate-950">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-rpg text-yellow-400 mb-12 text-center text-glow-yellow">
          &gt; SCHOLAR JOURNALS
        </h2>

        {articles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {articles.map((article, i) => (
              <Link 
                key={i} 
                href={article.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group block bg-slate-900 border border-slate-700 rounded overflow-hidden hover:border-yellow-400 hover:shadow-[0_0_15px_rgba(250,204,21,0.5)] transition-all"
              >
                <div className="h-40 bg-slate-800 overflow-hidden relative">
                  {/* Fallback image if thumbnail is empty */}
                  {article.thumbnail ? (
                    <img src={article.thumbnail} alt={article.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-500 font-rpg text-xs">
                      [IMAGE_DATA_MISSING]
                    </div>
                  )}
                  <div className="absolute top-2 left-2 bg-yellow-400 text-slate-900 text-[10px] font-rpg px-2 py-1">
                    NEW_ENTRY
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-xs text-slate-400 font-mono mb-2">
                    {new Date(article.pubDate).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}
                  </p>
                  <h3 className="text-lg font-bold text-slate-200 group-hover:text-yellow-400 font-mono line-clamp-2">
                    {article.title}
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {article.categories.slice(0, 3).map((cat, idx) => (
                      <span key={idx} className="text-[10px] text-slate-500 border border-slate-700 px-1 rounded">
                        #{cat}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center text-slate-500 font-mono py-12 border border-dashed border-slate-700">
            <p>Archive currently inaccessible or empty.</p>
            <p className="text-xs mt-2">Check connection to Medium servers.</p>
          </div>
        )}
      </div>
    </section>
  );
}
