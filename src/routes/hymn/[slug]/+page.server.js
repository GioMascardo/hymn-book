import { request, gql } from "graphql-request";

export async function load({ params, setHeaders }) {
  setHeaders({
    'cache-control': 'public, max-age=3600'
  });

  const query = gql`
    query Hymn {
      hymn(where: {slug: "${params.slug}"}) {
        hymnName
        hymnNumber
        slug
        lyrics {
          html
        }
      }
    }
  `;
  const data = await request(
    "https://api-ap-northeast-1.graphcms.com/v2/ckw3avyfo66d101wcgai50uyd/master",
    query
  );

  return {
    hymn: data.hymn,
  };
}
