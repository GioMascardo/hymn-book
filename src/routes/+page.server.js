import { request, gql } from "graphql-request";

export async function load({ setHeaders }) {
  setHeaders({
    'cache-control': 'public, max-age=3600'
  });

  const nameQuery = gql`
    {
      hymns(orderBy: hymnName_ASC, first: 300) {
        hymnName
        slug
      }
    }
  `;

  const numberQuery = gql`
    {
      hymns(orderBy: hymnNumber_ASC, first: 300) {
        hymnNumber
        slug
      }
    }
  `;

  const { hymns: hymnsByName } = await request(
    "https://api-ap-northeast-1.graphcms.com/v2/ckw3avyfo66d101wcgai50uyd/master",
    nameQuery
  );

  const { hymns: hymnsByNumber } = await request(
    "https://api-ap-northeast-1.graphcms.com/v2/ckw3avyfo66d101wcgai50uyd/master",
    numberQuery
  );

  return {
    hymnsByName,
    hymnsByNumber,
  };
}
