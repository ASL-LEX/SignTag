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
export type CreateDatasetDownloadRequest = {
  dataset: string | number;
};

export type DatasetCreate = {
  description: string;
  name: string;
};

export type DownloadStatus =
  | 'IN_PROGRESS'
  | 'READY';

export type GetDatasetsQueryVariables = Exact<{ [key: string]: never; }>;


export type GetDatasetsQuery = { getDatasets: Array<{ _id: string, name: string, description: string }> };

export type DatasetExistsQueryVariables = Exact<{
  name: string;
}>;


export type DatasetExistsQuery = { datasetExists: boolean };

export type GetDatasetsByProjectQueryVariables = Exact<{
  project: string | number;
}>;


export type GetDatasetsByProjectQuery = { getDatasetsByProject: Array<{ _id: string, name: string, description: string }> };

export type CreateDatasetMutationVariables = Exact<{
  dataset: Types.DatasetCreate;
}>;


export type CreateDatasetMutation = { createDataset: { _id: string, name: string, description: string } };

export type CreateDatasetDownloadMutationVariables = Exact<{
  downloadRequest: Types.CreateDatasetDownloadRequest;
}>;


export type CreateDatasetDownloadMutation = { createDatasetDownload: { _id: string, date: unknown, status: Types.DownloadStatus, dataset: { _id: string, name: string, description: string } } };

export type GetDatasetDownloadsQueryVariables = Exact<{
  dataset: string | number;
}>;


export type GetDatasetDownloadsQuery = { getDatasetDownloads: Array<{ _id: string, date: unknown, status: Types.DownloadStatus, entryZip: string, dataset: { _id: string, name: string, description: string } }> };


export const GetDatasetsDocument = gql`
    query getDatasets {
  getDatasets {
    _id
    name
    description
  }
}
    `;

/**
 * __useGetDatasetsQuery__
 *
 * To run a query within a React component, call `useGetDatasetsQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetDatasetsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetDatasetsQuery({
 *   variables: {
 *   },
 * });
 */
export function useGetDatasetsQuery(baseOptions?: Apollo.QueryHookOptions<GetDatasetsQuery, GetDatasetsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetDatasetsQuery, GetDatasetsQueryVariables>(GetDatasetsDocument, options);
      }
export function useGetDatasetsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetDatasetsQuery, GetDatasetsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetDatasetsQuery, GetDatasetsQueryVariables>(GetDatasetsDocument, options);
        }
// @ts-ignore
export function useGetDatasetsSuspenseQuery(baseOptions?: Apollo.SuspenseQueryHookOptions<GetDatasetsQuery, GetDatasetsQueryVariables>): Apollo.UseSuspenseQueryResult<GetDatasetsQuery, GetDatasetsQueryVariables>;
export function useGetDatasetsSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetDatasetsQuery, GetDatasetsQueryVariables>): Apollo.UseSuspenseQueryResult<GetDatasetsQuery | undefined, GetDatasetsQueryVariables>;
export function useGetDatasetsSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetDatasetsQuery, GetDatasetsQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<GetDatasetsQuery, GetDatasetsQueryVariables>(GetDatasetsDocument, options);
        }
export type GetDatasetsQueryHookResult = ReturnType<typeof useGetDatasetsQuery>;
export type GetDatasetsLazyQueryHookResult = ReturnType<typeof useGetDatasetsLazyQuery>;
export type GetDatasetsSuspenseQueryHookResult = ReturnType<typeof useGetDatasetsSuspenseQuery>;
export type GetDatasetsQueryResult = Apollo.QueryResult<GetDatasetsQuery, GetDatasetsQueryVariables>;
export const DatasetExistsDocument = gql`
    query datasetExists($name: String!) {
  datasetExists(name: $name)
}
    `;

/**
 * __useDatasetExistsQuery__
 *
 * To run a query within a React component, call `useDatasetExistsQuery` and pass it any options that fit your needs.
 * When your component renders, `useDatasetExistsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useDatasetExistsQuery({
 *   variables: {
 *      name: // value for 'name'
 *   },
 * });
 */
export function useDatasetExistsQuery(baseOptions: Apollo.QueryHookOptions<DatasetExistsQuery, DatasetExistsQueryVariables> & ({ variables: DatasetExistsQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<DatasetExistsQuery, DatasetExistsQueryVariables>(DatasetExistsDocument, options);
      }
export function useDatasetExistsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<DatasetExistsQuery, DatasetExistsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<DatasetExistsQuery, DatasetExistsQueryVariables>(DatasetExistsDocument, options);
        }
// @ts-ignore
export function useDatasetExistsSuspenseQuery(baseOptions?: Apollo.SuspenseQueryHookOptions<DatasetExistsQuery, DatasetExistsQueryVariables>): Apollo.UseSuspenseQueryResult<DatasetExistsQuery, DatasetExistsQueryVariables>;
export function useDatasetExistsSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<DatasetExistsQuery, DatasetExistsQueryVariables>): Apollo.UseSuspenseQueryResult<DatasetExistsQuery | undefined, DatasetExistsQueryVariables>;
export function useDatasetExistsSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<DatasetExistsQuery, DatasetExistsQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<DatasetExistsQuery, DatasetExistsQueryVariables>(DatasetExistsDocument, options);
        }
export type DatasetExistsQueryHookResult = ReturnType<typeof useDatasetExistsQuery>;
export type DatasetExistsLazyQueryHookResult = ReturnType<typeof useDatasetExistsLazyQuery>;
export type DatasetExistsSuspenseQueryHookResult = ReturnType<typeof useDatasetExistsSuspenseQuery>;
export type DatasetExistsQueryResult = Apollo.QueryResult<DatasetExistsQuery, DatasetExistsQueryVariables>;
export const GetDatasetsByProjectDocument = gql`
    query getDatasetsByProject($project: ID!) {
  getDatasetsByProject(project: $project) {
    _id
    name
    description
  }
}
    `;

/**
 * __useGetDatasetsByProjectQuery__
 *
 * To run a query within a React component, call `useGetDatasetsByProjectQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetDatasetsByProjectQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetDatasetsByProjectQuery({
 *   variables: {
 *      project: // value for 'project'
 *   },
 * });
 */
export function useGetDatasetsByProjectQuery(baseOptions: Apollo.QueryHookOptions<GetDatasetsByProjectQuery, GetDatasetsByProjectQueryVariables> & ({ variables: GetDatasetsByProjectQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetDatasetsByProjectQuery, GetDatasetsByProjectQueryVariables>(GetDatasetsByProjectDocument, options);
      }
export function useGetDatasetsByProjectLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetDatasetsByProjectQuery, GetDatasetsByProjectQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetDatasetsByProjectQuery, GetDatasetsByProjectQueryVariables>(GetDatasetsByProjectDocument, options);
        }
// @ts-ignore
export function useGetDatasetsByProjectSuspenseQuery(baseOptions?: Apollo.SuspenseQueryHookOptions<GetDatasetsByProjectQuery, GetDatasetsByProjectQueryVariables>): Apollo.UseSuspenseQueryResult<GetDatasetsByProjectQuery, GetDatasetsByProjectQueryVariables>;
export function useGetDatasetsByProjectSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetDatasetsByProjectQuery, GetDatasetsByProjectQueryVariables>): Apollo.UseSuspenseQueryResult<GetDatasetsByProjectQuery | undefined, GetDatasetsByProjectQueryVariables>;
export function useGetDatasetsByProjectSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetDatasetsByProjectQuery, GetDatasetsByProjectQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<GetDatasetsByProjectQuery, GetDatasetsByProjectQueryVariables>(GetDatasetsByProjectDocument, options);
        }
export type GetDatasetsByProjectQueryHookResult = ReturnType<typeof useGetDatasetsByProjectQuery>;
export type GetDatasetsByProjectLazyQueryHookResult = ReturnType<typeof useGetDatasetsByProjectLazyQuery>;
export type GetDatasetsByProjectSuspenseQueryHookResult = ReturnType<typeof useGetDatasetsByProjectSuspenseQuery>;
export type GetDatasetsByProjectQueryResult = Apollo.QueryResult<GetDatasetsByProjectQuery, GetDatasetsByProjectQueryVariables>;
export const CreateDatasetDocument = gql`
    mutation createDataset($dataset: DatasetCreate!) {
  createDataset(dataset: $dataset) {
    _id
    name
    description
  }
}
    `;
export type CreateDatasetMutationFn = Apollo.MutationFunction<CreateDatasetMutation, CreateDatasetMutationVariables>;

/**
 * __useCreateDatasetMutation__
 *
 * To run a mutation, you first call `useCreateDatasetMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateDatasetMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createDatasetMutation, { data, loading, error }] = useCreateDatasetMutation({
 *   variables: {
 *      dataset: // value for 'dataset'
 *   },
 * });
 */
export function useCreateDatasetMutation(baseOptions?: Apollo.MutationHookOptions<CreateDatasetMutation, CreateDatasetMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreateDatasetMutation, CreateDatasetMutationVariables>(CreateDatasetDocument, options);
      }
export type CreateDatasetMutationHookResult = ReturnType<typeof useCreateDatasetMutation>;
export type CreateDatasetMutationResult = Apollo.MutationResult<CreateDatasetMutation>;
export type CreateDatasetMutationOptions = Apollo.BaseMutationOptions<CreateDatasetMutation, CreateDatasetMutationVariables>;
export const CreateDatasetDownloadDocument = gql`
    mutation createDatasetDownload($downloadRequest: CreateDatasetDownloadRequest!) {
  createDatasetDownload(downloadRequest: $downloadRequest) {
    _id
    date
    status
    dataset {
      _id
      name
      description
    }
  }
}
    `;
export type CreateDatasetDownloadMutationFn = Apollo.MutationFunction<CreateDatasetDownloadMutation, CreateDatasetDownloadMutationVariables>;

/**
 * __useCreateDatasetDownloadMutation__
 *
 * To run a mutation, you first call `useCreateDatasetDownloadMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateDatasetDownloadMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createDatasetDownloadMutation, { data, loading, error }] = useCreateDatasetDownloadMutation({
 *   variables: {
 *      downloadRequest: // value for 'downloadRequest'
 *   },
 * });
 */
export function useCreateDatasetDownloadMutation(baseOptions?: Apollo.MutationHookOptions<CreateDatasetDownloadMutation, CreateDatasetDownloadMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreateDatasetDownloadMutation, CreateDatasetDownloadMutationVariables>(CreateDatasetDownloadDocument, options);
      }
export type CreateDatasetDownloadMutationHookResult = ReturnType<typeof useCreateDatasetDownloadMutation>;
export type CreateDatasetDownloadMutationResult = Apollo.MutationResult<CreateDatasetDownloadMutation>;
export type CreateDatasetDownloadMutationOptions = Apollo.BaseMutationOptions<CreateDatasetDownloadMutation, CreateDatasetDownloadMutationVariables>;
export const GetDatasetDownloadsDocument = gql`
    query getDatasetDownloads($dataset: ID!) {
  getDatasetDownloads(dataset: $dataset) {
    _id
    date
    status
    entryZip
    dataset {
      _id
      name
      description
    }
  }
}
    `;

/**
 * __useGetDatasetDownloadsQuery__
 *
 * To run a query within a React component, call `useGetDatasetDownloadsQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetDatasetDownloadsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetDatasetDownloadsQuery({
 *   variables: {
 *      dataset: // value for 'dataset'
 *   },
 * });
 */
export function useGetDatasetDownloadsQuery(baseOptions: Apollo.QueryHookOptions<GetDatasetDownloadsQuery, GetDatasetDownloadsQueryVariables> & ({ variables: GetDatasetDownloadsQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetDatasetDownloadsQuery, GetDatasetDownloadsQueryVariables>(GetDatasetDownloadsDocument, options);
      }
export function useGetDatasetDownloadsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetDatasetDownloadsQuery, GetDatasetDownloadsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetDatasetDownloadsQuery, GetDatasetDownloadsQueryVariables>(GetDatasetDownloadsDocument, options);
        }
// @ts-ignore
export function useGetDatasetDownloadsSuspenseQuery(baseOptions?: Apollo.SuspenseQueryHookOptions<GetDatasetDownloadsQuery, GetDatasetDownloadsQueryVariables>): Apollo.UseSuspenseQueryResult<GetDatasetDownloadsQuery, GetDatasetDownloadsQueryVariables>;
export function useGetDatasetDownloadsSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetDatasetDownloadsQuery, GetDatasetDownloadsQueryVariables>): Apollo.UseSuspenseQueryResult<GetDatasetDownloadsQuery | undefined, GetDatasetDownloadsQueryVariables>;
export function useGetDatasetDownloadsSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetDatasetDownloadsQuery, GetDatasetDownloadsQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<GetDatasetDownloadsQuery, GetDatasetDownloadsQueryVariables>(GetDatasetDownloadsDocument, options);
        }
export type GetDatasetDownloadsQueryHookResult = ReturnType<typeof useGetDatasetDownloadsQuery>;
export type GetDatasetDownloadsLazyQueryHookResult = ReturnType<typeof useGetDatasetDownloadsLazyQuery>;
export type GetDatasetDownloadsSuspenseQueryHookResult = ReturnType<typeof useGetDatasetDownloadsSuspenseQuery>;
export type GetDatasetDownloadsQueryResult = Apollo.QueryResult<GetDatasetDownloadsQuery, GetDatasetDownloadsQueryVariables>;