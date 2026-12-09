/* Generated File DO NOT EDIT. */
/* tslint:disable */
//@ts-nocheck
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
import * as Types from './graphql';

import { gql } from '@apollo/client';
import * as Apollo from '@apollo/client';
const defaultOptions = {} as const;
export type LexiconByKeyQueryVariables = Exact<{
  lexicon: string;
  key: string;
}>;


export type LexiconByKeyQuery = { lexiconByKey: { key: string, primary: string, video: string, lexicon: string, associates: Array<string>, fields: unknown } };

export type LexFindAllQueryVariables = Exact<{ [key: string]: never; }>;


export type LexFindAllQuery = { lexFindAll: Array<{ _id: string, name: string, schema: unknown }> };


export const LexiconByKeyDocument = gql`
    query lexiconByKey($lexicon: String!, $key: String!) {
  lexiconByKey(lexicon: $lexicon, key: $key) {
    key
    primary
    video
    lexicon
    associates
    fields
  }
}
    `;

/**
 * __useLexiconByKeyQuery__
 *
 * To run a query within a React component, call `useLexiconByKeyQuery` and pass it any options that fit your needs.
 * When your component renders, `useLexiconByKeyQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useLexiconByKeyQuery({
 *   variables: {
 *      lexicon: // value for 'lexicon'
 *      key: // value for 'key'
 *   },
 * });
 */
export function useLexiconByKeyQuery(baseOptions: Apollo.QueryHookOptions<LexiconByKeyQuery, LexiconByKeyQueryVariables> & ({ variables: LexiconByKeyQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<LexiconByKeyQuery, LexiconByKeyQueryVariables>(LexiconByKeyDocument, options);
      }
export function useLexiconByKeyLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<LexiconByKeyQuery, LexiconByKeyQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<LexiconByKeyQuery, LexiconByKeyQueryVariables>(LexiconByKeyDocument, options);
        }
// @ts-ignore
export function useLexiconByKeySuspenseQuery(baseOptions?: Apollo.SuspenseQueryHookOptions<LexiconByKeyQuery, LexiconByKeyQueryVariables>): Apollo.UseSuspenseQueryResult<LexiconByKeyQuery, LexiconByKeyQueryVariables>;
export function useLexiconByKeySuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<LexiconByKeyQuery, LexiconByKeyQueryVariables>): Apollo.UseSuspenseQueryResult<LexiconByKeyQuery | undefined, LexiconByKeyQueryVariables>;
export function useLexiconByKeySuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<LexiconByKeyQuery, LexiconByKeyQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<LexiconByKeyQuery, LexiconByKeyQueryVariables>(LexiconByKeyDocument, options);
        }
export type LexiconByKeyQueryHookResult = ReturnType<typeof useLexiconByKeyQuery>;
export type LexiconByKeyLazyQueryHookResult = ReturnType<typeof useLexiconByKeyLazyQuery>;
export type LexiconByKeySuspenseQueryHookResult = ReturnType<typeof useLexiconByKeySuspenseQuery>;
export type LexiconByKeyQueryResult = Apollo.QueryResult<LexiconByKeyQuery, LexiconByKeyQueryVariables>;
export const LexFindAllDocument = gql`
    query lexFindAll {
  lexFindAll {
    _id
    name
    schema
  }
}
    `;

/**
 * __useLexFindAllQuery__
 *
 * To run a query within a React component, call `useLexFindAllQuery` and pass it any options that fit your needs.
 * When your component renders, `useLexFindAllQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useLexFindAllQuery({
 *   variables: {
 *   },
 * });
 */
export function useLexFindAllQuery(baseOptions?: Apollo.QueryHookOptions<LexFindAllQuery, LexFindAllQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<LexFindAllQuery, LexFindAllQueryVariables>(LexFindAllDocument, options);
      }
export function useLexFindAllLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<LexFindAllQuery, LexFindAllQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<LexFindAllQuery, LexFindAllQueryVariables>(LexFindAllDocument, options);
        }
// @ts-ignore
export function useLexFindAllSuspenseQuery(baseOptions?: Apollo.SuspenseQueryHookOptions<LexFindAllQuery, LexFindAllQueryVariables>): Apollo.UseSuspenseQueryResult<LexFindAllQuery, LexFindAllQueryVariables>;
export function useLexFindAllSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<LexFindAllQuery, LexFindAllQueryVariables>): Apollo.UseSuspenseQueryResult<LexFindAllQuery | undefined, LexFindAllQueryVariables>;
export function useLexFindAllSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<LexFindAllQuery, LexFindAllQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<LexFindAllQuery, LexFindAllQueryVariables>(LexFindAllDocument, options);
        }
export type LexFindAllQueryHookResult = ReturnType<typeof useLexFindAllQuery>;
export type LexFindAllLazyQueryHookResult = ReturnType<typeof useLexFindAllLazyQuery>;
export type LexFindAllSuspenseQueryHookResult = ReturnType<typeof useLexFindAllSuspenseQuery>;
export type LexFindAllQueryResult = Apollo.QueryResult<LexFindAllQuery, LexFindAllQueryVariables>;