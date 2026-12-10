/* Generated File DO NOT EDIT. */
/* tslint:disable */
//@ts-nocheck
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
import * as Types from '../graphql';

import { gql } from '@apollo/client';
import * as Apollo from '@apollo/client';
const defaultOptions = {} as const;
export type EntryForDatasetQueryVariables = Exact<{
  dataset: string | number;
  page?: number | null | undefined;
  pageSize?: number | null | undefined;
}>;


export type EntryForDatasetQuery = { entryForDataset: Array<{ _id: string, organization: string, entryID: string, contentType: string, dataset: string, creator: string, dateCreated: unknown, meta: unknown, signedUrl: string, signedUrlExpiration: number, isTraining: boolean }> };

export type CountEntryForDatasetQueryVariables = Exact<{
  dataset: string | number;
}>;


export type CountEntryForDatasetQuery = { countEntryForDataset: number };

export type EntryFromIdQueryVariables = Exact<{
  entry: string | number;
}>;


export type EntryFromIdQuery = { entryFromID: { _id: string, organization: string, entryID: string, contentType: string, dataset: string, creator: string, dateCreated: unknown, meta: unknown, signedUrl: string, signedUrlExpiration: number, isTraining: boolean } };

export type DeleteEntryMutationVariables = Exact<{
  entry: string | number;
}>;


export type DeleteEntryMutation = { deleteEntry: boolean };

export type GetEntryIDsForDatasetQueryVariables = Exact<{
  dataset: string | number;
}>;


export type GetEntryIDsForDatasetQuery = { getEntryIDsForDataset: Array<string> };


export const EntryForDatasetDocument = gql`
    query entryForDataset($dataset: ID!, $page: Int, $pageSize: Int) {
  entryForDataset(dataset: $dataset, page: $page, pageSize: $pageSize) {
    _id
    organization
    entryID
    contentType
    dataset
    creator
    dateCreated
    meta
    signedUrl
    signedUrlExpiration
    isTraining
  }
}
    `;

/**
 * __useEntryForDatasetQuery__
 *
 * To run a query within a React component, call `useEntryForDatasetQuery` and pass it any options that fit your needs.
 * When your component renders, `useEntryForDatasetQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useEntryForDatasetQuery({
 *   variables: {
 *      dataset: // value for 'dataset'
 *      page: // value for 'page'
 *      pageSize: // value for 'pageSize'
 *   },
 * });
 */
export function useEntryForDatasetQuery(baseOptions: Apollo.QueryHookOptions<EntryForDatasetQuery, EntryForDatasetQueryVariables> & ({ variables: EntryForDatasetQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<EntryForDatasetQuery, EntryForDatasetQueryVariables>(EntryForDatasetDocument, options);
      }
export function useEntryForDatasetLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<EntryForDatasetQuery, EntryForDatasetQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<EntryForDatasetQuery, EntryForDatasetQueryVariables>(EntryForDatasetDocument, options);
        }
// @ts-ignore
export function useEntryForDatasetSuspenseQuery(baseOptions?: Apollo.SuspenseQueryHookOptions<EntryForDatasetQuery, EntryForDatasetQueryVariables>): Apollo.UseSuspenseQueryResult<EntryForDatasetQuery, EntryForDatasetQueryVariables>;
export function useEntryForDatasetSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<EntryForDatasetQuery, EntryForDatasetQueryVariables>): Apollo.UseSuspenseQueryResult<EntryForDatasetQuery | undefined, EntryForDatasetQueryVariables>;
export function useEntryForDatasetSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<EntryForDatasetQuery, EntryForDatasetQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<EntryForDatasetQuery, EntryForDatasetQueryVariables>(EntryForDatasetDocument, options);
        }
export type EntryForDatasetQueryHookResult = ReturnType<typeof useEntryForDatasetQuery>;
export type EntryForDatasetLazyQueryHookResult = ReturnType<typeof useEntryForDatasetLazyQuery>;
export type EntryForDatasetSuspenseQueryHookResult = ReturnType<typeof useEntryForDatasetSuspenseQuery>;
export type EntryForDatasetQueryResult = Apollo.QueryResult<EntryForDatasetQuery, EntryForDatasetQueryVariables>;
export const CountEntryForDatasetDocument = gql`
    query countEntryForDataset($dataset: ID!) {
  countEntryForDataset(dataset: $dataset)
}
    `;

/**
 * __useCountEntryForDatasetQuery__
 *
 * To run a query within a React component, call `useCountEntryForDatasetQuery` and pass it any options that fit your needs.
 * When your component renders, `useCountEntryForDatasetQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useCountEntryForDatasetQuery({
 *   variables: {
 *      dataset: // value for 'dataset'
 *   },
 * });
 */
export function useCountEntryForDatasetQuery(baseOptions: Apollo.QueryHookOptions<CountEntryForDatasetQuery, CountEntryForDatasetQueryVariables> & ({ variables: CountEntryForDatasetQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<CountEntryForDatasetQuery, CountEntryForDatasetQueryVariables>(CountEntryForDatasetDocument, options);
      }
export function useCountEntryForDatasetLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<CountEntryForDatasetQuery, CountEntryForDatasetQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<CountEntryForDatasetQuery, CountEntryForDatasetQueryVariables>(CountEntryForDatasetDocument, options);
        }
// @ts-ignore
export function useCountEntryForDatasetSuspenseQuery(baseOptions?: Apollo.SuspenseQueryHookOptions<CountEntryForDatasetQuery, CountEntryForDatasetQueryVariables>): Apollo.UseSuspenseQueryResult<CountEntryForDatasetQuery, CountEntryForDatasetQueryVariables>;
export function useCountEntryForDatasetSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<CountEntryForDatasetQuery, CountEntryForDatasetQueryVariables>): Apollo.UseSuspenseQueryResult<CountEntryForDatasetQuery | undefined, CountEntryForDatasetQueryVariables>;
export function useCountEntryForDatasetSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<CountEntryForDatasetQuery, CountEntryForDatasetQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<CountEntryForDatasetQuery, CountEntryForDatasetQueryVariables>(CountEntryForDatasetDocument, options);
        }
export type CountEntryForDatasetQueryHookResult = ReturnType<typeof useCountEntryForDatasetQuery>;
export type CountEntryForDatasetLazyQueryHookResult = ReturnType<typeof useCountEntryForDatasetLazyQuery>;
export type CountEntryForDatasetSuspenseQueryHookResult = ReturnType<typeof useCountEntryForDatasetSuspenseQuery>;
export type CountEntryForDatasetQueryResult = Apollo.QueryResult<CountEntryForDatasetQuery, CountEntryForDatasetQueryVariables>;
export const EntryFromIdDocument = gql`
    query entryFromID($entry: ID!) {
  entryFromID(entry: $entry) {
    _id
    organization
    entryID
    contentType
    dataset
    creator
    dateCreated
    meta
    signedUrl
    signedUrlExpiration
    isTraining
  }
}
    `;

/**
 * __useEntryFromIdQuery__
 *
 * To run a query within a React component, call `useEntryFromIdQuery` and pass it any options that fit your needs.
 * When your component renders, `useEntryFromIdQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useEntryFromIdQuery({
 *   variables: {
 *      entry: // value for 'entry'
 *   },
 * });
 */
export function useEntryFromIdQuery(baseOptions: Apollo.QueryHookOptions<EntryFromIdQuery, EntryFromIdQueryVariables> & ({ variables: EntryFromIdQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<EntryFromIdQuery, EntryFromIdQueryVariables>(EntryFromIdDocument, options);
      }
export function useEntryFromIdLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<EntryFromIdQuery, EntryFromIdQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<EntryFromIdQuery, EntryFromIdQueryVariables>(EntryFromIdDocument, options);
        }
// @ts-ignore
export function useEntryFromIdSuspenseQuery(baseOptions?: Apollo.SuspenseQueryHookOptions<EntryFromIdQuery, EntryFromIdQueryVariables>): Apollo.UseSuspenseQueryResult<EntryFromIdQuery, EntryFromIdQueryVariables>;
export function useEntryFromIdSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<EntryFromIdQuery, EntryFromIdQueryVariables>): Apollo.UseSuspenseQueryResult<EntryFromIdQuery | undefined, EntryFromIdQueryVariables>;
export function useEntryFromIdSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<EntryFromIdQuery, EntryFromIdQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<EntryFromIdQuery, EntryFromIdQueryVariables>(EntryFromIdDocument, options);
        }
export type EntryFromIdQueryHookResult = ReturnType<typeof useEntryFromIdQuery>;
export type EntryFromIdLazyQueryHookResult = ReturnType<typeof useEntryFromIdLazyQuery>;
export type EntryFromIdSuspenseQueryHookResult = ReturnType<typeof useEntryFromIdSuspenseQuery>;
export type EntryFromIdQueryResult = Apollo.QueryResult<EntryFromIdQuery, EntryFromIdQueryVariables>;
export const DeleteEntryDocument = gql`
    mutation deleteEntry($entry: ID!) {
  deleteEntry(entry: $entry)
}
    `;
export type DeleteEntryMutationFn = Apollo.MutationFunction<DeleteEntryMutation, DeleteEntryMutationVariables>;

/**
 * __useDeleteEntryMutation__
 *
 * To run a mutation, you first call `useDeleteEntryMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeleteEntryMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deleteEntryMutation, { data, loading, error }] = useDeleteEntryMutation({
 *   variables: {
 *      entry: // value for 'entry'
 *   },
 * });
 */
export function useDeleteEntryMutation(baseOptions?: Apollo.MutationHookOptions<DeleteEntryMutation, DeleteEntryMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<DeleteEntryMutation, DeleteEntryMutationVariables>(DeleteEntryDocument, options);
      }
export type DeleteEntryMutationHookResult = ReturnType<typeof useDeleteEntryMutation>;
export type DeleteEntryMutationResult = Apollo.MutationResult<DeleteEntryMutation>;
export type DeleteEntryMutationOptions = Apollo.BaseMutationOptions<DeleteEntryMutation, DeleteEntryMutationVariables>;
export const GetEntryIDsForDatasetDocument = gql`
    query getEntryIDsForDataset($dataset: ID!) {
  getEntryIDsForDataset(dataset: $dataset)
}
    `;

/**
 * __useGetEntryIDsForDatasetQuery__
 *
 * To run a query within a React component, call `useGetEntryIDsForDatasetQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetEntryIDsForDatasetQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetEntryIDsForDatasetQuery({
 *   variables: {
 *      dataset: // value for 'dataset'
 *   },
 * });
 */
export function useGetEntryIDsForDatasetQuery(baseOptions: Apollo.QueryHookOptions<GetEntryIDsForDatasetQuery, GetEntryIDsForDatasetQueryVariables> & ({ variables: GetEntryIDsForDatasetQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetEntryIDsForDatasetQuery, GetEntryIDsForDatasetQueryVariables>(GetEntryIDsForDatasetDocument, options);
      }
export function useGetEntryIDsForDatasetLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetEntryIDsForDatasetQuery, GetEntryIDsForDatasetQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetEntryIDsForDatasetQuery, GetEntryIDsForDatasetQueryVariables>(GetEntryIDsForDatasetDocument, options);
        }
// @ts-ignore
export function useGetEntryIDsForDatasetSuspenseQuery(baseOptions?: Apollo.SuspenseQueryHookOptions<GetEntryIDsForDatasetQuery, GetEntryIDsForDatasetQueryVariables>): Apollo.UseSuspenseQueryResult<GetEntryIDsForDatasetQuery, GetEntryIDsForDatasetQueryVariables>;
export function useGetEntryIDsForDatasetSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetEntryIDsForDatasetQuery, GetEntryIDsForDatasetQueryVariables>): Apollo.UseSuspenseQueryResult<GetEntryIDsForDatasetQuery | undefined, GetEntryIDsForDatasetQueryVariables>;
export function useGetEntryIDsForDatasetSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetEntryIDsForDatasetQuery, GetEntryIDsForDatasetQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<GetEntryIDsForDatasetQuery, GetEntryIDsForDatasetQueryVariables>(GetEntryIDsForDatasetDocument, options);
        }
export type GetEntryIDsForDatasetQueryHookResult = ReturnType<typeof useGetEntryIDsForDatasetQuery>;
export type GetEntryIDsForDatasetLazyQueryHookResult = ReturnType<typeof useGetEntryIDsForDatasetLazyQuery>;
export type GetEntryIDsForDatasetSuspenseQueryHookResult = ReturnType<typeof useGetEntryIDsForDatasetSuspenseQuery>;
export type GetEntryIDsForDatasetQueryResult = Apollo.QueryResult<GetEntryIDsForDatasetQuery, GetEntryIDsForDatasetQueryVariables>;