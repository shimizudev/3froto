import { load } from "cheerio";
import { FindBestMatchByTitles, normalize, sanitize, type Input, type Title } from "./frequency";

interface AnimeData {
  id: number;
  title: string;
  imageUrl: string;
  link: string;
  genres: string[];
  type: string;
  latestEpisode: string;
  subtitle: string;
}

export const getSearch = async (query: string) => {
  // https://animeslayerweb.com/wp-admin/admin-ajax.php
  // action: ts_ac_do_search
  // ts_ac_query: {query}

  const payload = {
    action: "ts_ac_do_search",
    ts_ac_query: `${encodeURIComponent(query)}`,
  };

  const formBody = Object.entries(payload)
    .map(
      ([key, value]) =>
        encodeURIComponent(key) + "=" + encodeURIComponent(value)
    )
    .join("&");

  const res = await fetch(
    "https://animeslayerweb.com/wp-admin/admin-ajax.php",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
        "X-Requested-With": "XMLHttpRequest",
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36",
        "Referer": "https://animeslayerweb.com/anime/tomodachi-no-imouto-ga-ore-ni-dake-uzai/"
      },
      body: formBody,
    }
  );
  const data = await res.text();

  function scrapeAnimeFromJson(jsonString: string): AnimeData[] {
    const data = JSON.parse(jsonString);
    const scrapedData: AnimeData[] = [];

    for (const animeGroup of data.anime) {
      const template = animeGroup.template;

      for (const item of animeGroup.all) {
        let html = template
          .replace("{post_link}", item.post_link)
          .replace("{post_image_html}", item.post_image_html)
          .replace("{post_title}", item.post_title)
          .replace("{post_type}", item.post_type)
          .replace("{post_latest}", item.post_latest)
          .replace("{post_sub}", item.post_sub)
          .replace("{post_genres}", item.post_genres);

        const $ = load(html);

        const link = $("a").attr("href") || "";
        const imageUrl = $(".ts-post-image").attr("src") || "";
        const title = $(".autotitle").text().trim();
        const genresText = $(".post-meta").text().trim();
        const genres = genresText
          .split(",")
          .map((g) => g.trim())
          .filter((g) => g);

        scrapedData.push({
          id: item.ID,
          title,
          imageUrl,
          link,
          genres,
          type: item.post_type,
          latestEpisode: item.post_latest,
          subtitle: item.post_sub,
        });
      }
    }

    return scrapedData;
  }
  const result = scrapeAnimeFromJson(data);

  return result;
};
const ANILIST_GRAPHQL = `
  query($mediaId: Int) {
    Media(id: $mediaId) {
      title {
        romaji
        english
        native
        userPreferred
      }
    }
  }
`;

interface AniListTitle {
  romaji?: string;
  english?: string;
  native?: string;
  userPreferred?: string;
}

interface AniListResponse {
  data?: {
    Media?: {
      title: AniListTitle;
    };
  };
}

export const getAnilistTitle = async (mediaId: number): Promise<AniListTitle | null> => {
  try {
    const response = await fetch("https://graphql.anilist.co", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify({
        query: ANILIST_GRAPHQL,
        variables: { mediaId }
      })
    });

    const json: AniListResponse = await response.json() as AniListResponse;

    return json.data?.Media?.title ?? null;
  } catch (error) {
    console.error("AniList fetch error:", error);
    return null;
  }
};

export const getAnime = async (id: number) => {
    const title = await getAnilistTitle(id);

    if (!title) throw new Error("Title not found.");

    if (!title.english && !title.romaji) throw new Error("Bruh need title");

    const search = await getSearch(sanitize(normalize(title.english ?? title.romaji as string)).slice(0, 20));

    const best = FindBestMatchByTitles(title as unknown as Title, search as unknown as Input<{ link: string }>[]);

    return best.mostCommonMatch
}

console.log(await getAnime(169927))