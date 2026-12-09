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
export type UploadStatus =
  | 'ERROR'
  | 'SUCCESS'
  | 'WARNING';

export type CreateUploadSessionMutationVariables = Exact<{
  dataset: string | number;
}>;


export type CreateUploadSessionMutation = { createUploadSession: { _id: string, dataset: string, created: unknown } };

export type GetCsvUploadUrlQueryVariables = Exact<{
  session: string | number;
}>;


export type GetCsvUploadUrlQuery = { getCSVUploadURL: string };

export type ValidateCsvQueryVariables = Exact<{
  session: string | number;
}>;


export type ValidateCsvQuery = { validateCSV: { status: Types.UploadStatus, message: string | null } };

export type GetEntryUploadUrlQueryVariables = Exact<{
  session: string | number;
  filename: string;
  contentType: string;
}>;


export type GetEntryUploadUrlQuery = { getEntryUploadURL: string };

export type CompleteUploadSessionMutationVariables = Exact<{
  session: string | number;
}>;


export type CompleteUploadSessionMutation = { completeUploadSession: { status: Types.UploadStatus, message: string | null } };


export const CreateUploadSessionDocument = gql`
    mutation createUploadSession($dataset: ID!) {
  createUploadSession(dataset: $dataset) {
    _id
    dataset
    created
  }
}
    `;
export type CreateUploadSessionMutationFn = Apollo.MutationFunction<CreateUploadSessionMutation, CreateUploadSessionMutationVariables>;

/**
 * __useCreateUploadSessionMutation__
 *
 * To run a mutation, you first call `useCreateUploadSessionMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateUploadSessionMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createUploadSessionMutation, { data, loading, error }] = useCreateUploadSessionMutation({
 *   variables: {
 *      dataset: // value for 'dataset'
 *   },
 * });
 */
export function useCreateUploadSessionMutation(baseOptions?: Apollo.MutationHookOptions<CreateUploadSessionMutation, CreateUploadSessionMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreateUploadSessionMutation, CreateUploadSessionMutationVariables>(CreateUploadSessionDocument, options);
      }
export type CreateUploadSessionMutationHookResult = ReturnType<typeof useCreateUploadSessionMutation>;
export type CreateUploadSessionMutationResult = Apollo.MutationResult<CreateUploadSessionMutation>;
export type CreateUploadSessionMutationOptions = Apollo.BaseMutationOptions<CreateUploadSessionMutation, CreateUploadSessionMutationVariables>;
export const GetCsvUploadUrlDocument = gql`
    query getCSVUploadURL($session: ID!) {
  getCSVUploadURL(session: $session)
}
    `;

/**
 * __useGetCsvUploadUrlQuery__
 *
 * To run a query within a React component, call `useGetCsvUploadUrlQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetCsvUploadUrlQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetCsvUploadUrlQuery({
 *   variables: {
 *      session: // value for 'session'
 *   },
 * });
 */
export function useGetCsvUploadUrlQuery(baseOptions: Apollo.QueryHookOptions<GetCsvUploadUrlQuery, GetCsvUploadUrlQueryVariables> & ({ variables: GetCsvUploadUrlQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetCsvUploadUrlQuery, GetCsvUploadUrlQueryVariables>(GetCsvUploadUrlDocument, options);
      }
export function useGetCsvUploadUrlLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetCsvUploadUrlQuery, GetCsvUploadUrlQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetCsvUploadUrlQuery, GetCsvUploadUrlQueryVariables>(GetCsvUploadUrlDocument, options);
        }
// @ts-ignore
export function useGetCsvUploadUrlSuspenseQuery(baseOptions?: Apollo.SuspenseQueryHookOptions<GetCsvUploadUrlQuery, GetCsvUploadUrlQueryVariables>): Apollo.UseSuspenseQueryResult<GetCsvUploadUrlQuery, GetCsvUploadUrlQueryVariables>;
export function useGetCsvUploadUrlSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetCsvUploadUrlQuery, GetCsvUploadUrlQueryVariables>): Apollo.UseSuspenseQueryResult<GetCsvUploadUrlQuery | undefined, GetCsvUploadUrlQueryVariables>;
export function useGetCsvUploadUrlSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetCsvUploadUrlQuery, GetCsvUploadUrlQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<GetCsvUploadUrlQuery, GetCsvUploadUrlQueryVariables>(GetCsvUploadUrlDocument, options);
        }
export type GetCsvUploadUrlQueryHookResult = ReturnType<typeof useGetCsvUploadUrlQuery>;
export type GetCsvUploadUrlLazyQueryHookResult = ReturnType<typeof useGetCsvUploadUrlLazyQuery>;
export type GetCsvUploadUrlSuspenseQueryHookResult = ReturnType<typeof useGetCsvUploadUrlSuspenseQuery>;
export type GetCsvUploadUrlQueryResult = Apollo.QueryResult<GetCsvUploadUrlQuery, GetCsvUploadUrlQueryVariables>;
export const ValidateCsvDocument = gql`
    query validateCSV($session: ID!) {
  validateCSV(session: $session) {
    status
    message
  }
}
    `;

/**
 * __useValidateCsvQuery__
 *
 * To run a query within a React component, call `useValidateCsvQuery` and pass it any options that fit your needs.
 * When your component renders, `useValidateCsvQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useValidateCsvQuery({
 *   variables: {
 *      session: // value for 'session'
 *   },
 * });
 */
export function useValidateCsvQuery(baseOptions: Apollo.QueryHookOptions<ValidateCsvQuery, ValidateCsvQueryVariables> & ({ variables: ValidateCsvQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<ValidateCsvQuery, ValidateCsvQueryVariables>(ValidateCsvDocument, options);
      }
export function useValidateCsvLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<ValidateCsvQuery, ValidateCsvQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<ValidateCsvQuery, ValidateCsvQueryVariables>(ValidateCsvDocument, options);
        }
// @ts-ignore
export function useValidateCsvSuspenseQuery(baseOptions?: Apollo.SuspenseQueryHookOptions<ValidateCsvQuery, ValidateCsvQueryVariables>): Apollo.UseSuspenseQueryResult<ValidateCsvQuery, ValidateCsvQueryVariables>;
export function useValidateCsvSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<ValidateCsvQuery, ValidateCsvQueryVariables>): Apollo.UseSuspenseQueryResult<ValidateCsvQuery | undefined, ValidateCsvQueryVariables>;
export function useValidateCsvSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<ValidateCsvQuery, ValidateCsvQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<ValidateCsvQuery, ValidateCsvQueryVariables>(ValidateCsvDocument, options);
        }
export type ValidateCsvQueryHookResult = ReturnType<typeof useValidateCsvQuery>;
export type ValidateCsvLazyQueryHookResult = ReturnType<typeof useValidateCsvLazyQuery>;
export type ValidateCsvSuspenseQueryHookResult = ReturnType<typeof useValidateCsvSuspenseQuery>;
export type ValidateCsvQueryResult = Apollo.QueryResult<ValidateCsvQuery, ValidateCsvQueryVariables>;
export const GetEntryUploadUrlDocument = gql`
    query getEntryUploadURL($session: ID!, $filename: String!, $contentType: String!) {
  getEntryUploadURL(
    session: $session
    filename: $filename
    contentType: $contentType
  )
}
    `;

/**
 * __useGetEntryUploadUrlQuery__
 *
 * To run a query within a React component, call `useGetEntryUploadUrlQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetEntryUploadUrlQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetEntryUploadUrlQuery({
 *   variables: {
 *      session: // value for 'session'
 *      filename: // value for 'filename'
 *      contentType: // value for 'contentType'
 *   },
 * });
 */
export function useGetEntryUploadUrlQuery(baseOptions: Apollo.QueryHookOptions<GetEntryUploadUrlQuery, GetEntryUploadUrlQueryVariables> & ({ variables: GetEntryUploadUrlQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetEntryUploadUrlQuery, GetEntryUploadUrlQueryVariables>(GetEntryUploadUrlDocument, options);
      }
export function useGetEntryUploadUrlLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetEntryUploadUrlQuery, GetEntryUploadUrlQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetEntryUploadUrlQuery, GetEntryUploadUrlQueryVariables>(GetEntryUploadUrlDocument, options);
        }
// @ts-ignore
export function useGetEntryUploadUrlSuspenseQuery(baseOptions?: Apollo.SuspenseQueryHookOptions<GetEntryUploadUrlQuery, GetEntryUploadUrlQueryVariables>): Apollo.UseSuspenseQueryResult<GetEntryUploadUrlQuery, GetEntryUploadUrlQueryVariables>;
export function useGetEntryUploadUrlSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetEntryUploadUrlQuery, GetEntryUploadUrlQueryVariables>): Apollo.UseSuspenseQueryResult<GetEntryUploadUrlQuery | undefined, GetEntryUploadUrlQueryVariables>;
export function useGetEntryUploadUrlSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetEntryUploadUrlQuery, GetEntryUploadUrlQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<GetEntryUploadUrlQuery, GetEntryUploadUrlQueryVariables>(GetEntryUploadUrlDocument, options);
        }
export type GetEntryUploadUrlQueryHookResult = ReturnType<typeof useGetEntryUploadUrlQuery>;
export type GetEntryUploadUrlLazyQueryHookResult = ReturnType<typeof useGetEntryUploadUrlLazyQuery>;
export type GetEntryUploadUrlSuspenseQueryHookResult = ReturnType<typeof useGetEntryUploadUrlSuspenseQuery>;
export type GetEntryUploadUrlQueryResult = Apollo.QueryResult<GetEntryUploadUrlQuery, GetEntryUploadUrlQueryVariables>;
export const CompleteUploadSessionDocument = gql`
    mutation completeUploadSession($session: ID!) {
  completeUploadSession(session: $session) {
    status
    message
  }
}
    `;
export type CompleteUploadSessionMutationFn = Apollo.MutationFunction<CompleteUploadSessionMutation, CompleteUploadSessionMutationVariables>;

/**
 * __useCompleteUploadSessionMutation__
 *
 * To run a mutation, you first call `useCompleteUploadSessionMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCompleteUploadSessionMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [completeUploadSessionMutation, { data, loading, error }] = useCompleteUploadSessionMutation({
 *   variables: {
 *      session: // value for 'session'
 *   },
 * });
 */
export function useCompleteUploadSessionMutation(baseOptions?: Apollo.MutationHookOptions<CompleteUploadSessionMutation, CompleteUploadSessionMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CompleteUploadSessionMutation, CompleteUploadSessionMutationVariables>(CompleteUploadSessionDocument, options);
      }
export type CompleteUploadSessionMutationHookResult = ReturnType<typeof useCompleteUploadSessionMutation>;
export type CompleteUploadSessionMutationResult = Apollo.MutationResult<CompleteUploadSessionMutation>;
export type CompleteUploadSessionMutationOptions = Apollo.BaseMutationOptions<CompleteUploadSessionMutation, CompleteUploadSessionMutationVariables>;